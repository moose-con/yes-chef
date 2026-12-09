import { DISHES } from '../content/dishes';
import { candidates, dishName, recipeOf, type DraftCourse, type MenuInput } from './capstone';
import type { CourseRole } from '../types';

// ============================================================================================
// Local Ollama + DeepSeek R1 (§8 primary path). The model chooses dishes from the library and
// writes the "why this course" notes; the app builds the timeline, mise and checks itself.
// ============================================================================================

export interface AiConfig {
  endpoint: string;
  model: string;
}

const base = (e: string) => e.trim().replace(/\/+$/, '');

/** Couldn't connect at all (network, CORS, mixed content): worth trying the next address. */
export class Unreachable extends Error {}

/** Browsers block an https page from calling plain http, except on localhost. */
export function mixedContentProblem(endpoint: string): string | null {
  try {
    const u = new URL(base(endpoint));
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
    if (location.protocol === 'https:' && u.protocol === 'http:' && !local)
      return `The browser will block ${u.host} because it's plain http:// and this app is served over https://. Use the https://…ts.net address from \`tailscale serve\` instead (see “How to connect”).`;
    return null;
  } catch {
    return 'That doesn’t look like a web address. Example: https://moore-ai.your-tailnet.ts.net';
  }
}

function explain(e: unknown, endpoint: string): string {
  const mc = mixedContentProblem(endpoint);
  if (mc) return mc;
  if ((e as Error)?.name === 'AbortError') return 'Cancelled.';
  if (e instanceof TypeError)
    return `Couldn’t reach Ollama at ${base(endpoint)}. Check that it’s running, that this device can reach it (Tailscale on?), and that Ollama allows this app’s origin (OLLAMA_ORIGINS). See “How to connect” in Settings.`;
  return (e as Error)?.message ?? String(e);
}

export async function testConnection(cfg: AiConfig): Promise<{ ok: boolean; message: string; models?: string[] }> {
  const mc = mixedContentProblem(cfg.endpoint);
  if (mc) return { ok: false, message: mc };
  try {
    const res = await fetch(`${base(cfg.endpoint)}/api/tags`, { cache: 'no-store' });
    if (res.status === 403) return { ok: false, message: 'Ollama refused this app (403). Set OLLAMA_ORIGINS to include this app’s address (and, behind tailscale serve, OLLAMA_HOST=0.0.0.0), then restart Ollama.' };
    if (!res.ok) return { ok: false, message: `Ollama answered with error ${res.status}.` };
    const models: string[] = ((await res.json()).models ?? []).map((m: { name: string }) => m.name);
    const has = models.some((m) => m === cfg.model || m.startsWith(cfg.model + ':') || m.split(':')[0] === cfg.model);
    return has
      ? { ok: true, message: `Connected. ${cfg.model} is installed and ready.`, models }
      : { ok: false, message: `Connected, but ${cfg.model} isn’t installed. Installed: ${models.join(', ') || 'none'}. Run: ollama pull ${cfg.model}`, models };
  } catch (e) {
    return { ok: false, message: explain(e, cfg.endpoint) };
  }
}

export interface AiProgress {
  phase: 'connecting' | 'thinking' | 'writing';
  thinkingChars: number;
  tail: string;
}

const ROLES_FOR = (n: 3 | 4): CourseRole[] => (n === 4 ? ['starter', 'middle', 'main', 'dessert'] : ['starter', 'main', 'dessert']);

function catalogue(input: MenuInput, equipment: string[]): string {
  const roles = ['starter', 'middle', 'main', 'side', 'dessert'] as const;
  const ids = new Set(roles.flatMap((r) => candidates(r, input.constraints, equipment)));
  return [...ids]
    .map((id) => {
      const m = DISHES[id];
      const r = recipeOf(id);
      return `${id} | ${dishName(id)} | can be: ${m.roles.join('/')} | ${r.cuisine} | ${r.season.length === 4 ? 'all year' : r.season.join('/')} | richness ${m.rich}/3 | served ${m.temp} | protein ${r.protein ?? 'none'} | technique ${m.tech} | ${m.service === 'ahead' ? 'made ahead' : m.service === 'hold' ? 'holds well' : 'last-minute'}${m.complete ? ' | complete plate, no side' : ''}`;
    })
    .join('\n');
}

function prompts(input: MenuInput, equipment: string[]) {
  const c = input.constraints;
  const roles = ROLES_FOR(c.courses);
  const system = `You are a classically trained chef-instructor planning a student's graduation dinner (a "capstone").
Choose dishes ONLY from the catalogue, using their exact ids. Never invent dishes.

Menu rules (lesson 13.1):
- Pace: light → rich → light. The main is the richest course; the dessert lands gently.
- Contrast: never repeat the main protein or the cooking technique across courses; vary temperature and texture (include at least one cold or room-temperature element).
- Build: each course should make the next one taste better.
- Logistics for a home cook: at most one last-minute item per course; the dessert must be made ahead.
- A main may take 0–2 sides from dishes that "can be: side"; a "complete plate" main takes none.
- Honor the theme or the cook's ingredients: use as many of the listed ingredients as sensibly possible, and anchor the main on any protein they list.

Write each "why" in 1–2 plain sentences, as a chef explaining the course to the cook: why this dish, in this position, for this theme.
Reply with JSON only.`;
  const user = `Courses, in order: ${roles.join(', ')}${roles.includes('middle') ? ' ("middle" = a soup or pasta/risotto course between appetizer and main)' : ''}.
${input.theme.trim() ? `Theme: ${input.theme.trim()}` : ''}
${input.ingredients.trim() ? `Ingredients the cook has: ${input.ingredients.trim()}` : ''}
Cuisine focus: ${c.cuisine || 'any'}. Dietary: ${c.dietary.join(', ') || 'none'}. Guests: ${c.guests}.${c.timeBudget ? ` Hands-on time budget on the day: ${c.timeBudget} minutes.` : ''}

Catalogue (id | name | course roles | cuisine | season | richness | temperature | protein | technique | timing):
${catalogue(input, equipment)}`;
  return { system, user, roles };
}

const SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    courses: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          role: { type: 'string', enum: ['starter', 'middle', 'main', 'dessert'] },
          recipeId: { type: 'string' },
          sideIds: { type: 'array', items: { type: 'string' } },
          why: { type: 'string' }
        },
        required: ['role', 'recipeId', 'why']
      }
    }
  },
  required: ['title', 'courses']
};

/** Pull the JSON object out of a reply that may contain <think>…</think> or code fences. */
export function extractJson(text: string): { title?: string; courses?: DraftCourse[] } {
  const t = text.replace(/<think>[\s\S]*?<\/think>/g, '').replace(/```(json)?/g, '');
  const a = t.indexOf('{');
  const b = t.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error('The model didn’t return a menu (no JSON found).');
  return JSON.parse(t.slice(a, b + 1));
}

export async function generateAi(
  input: MenuInput,
  equipment: string[],
  cfg: AiConfig,
  signal: AbortSignal,
  onProgress: (p: AiProgress) => void
): Promise<{ title: string; courses: DraftCourse[] }> {
  const mc = mixedContentProblem(cfg.endpoint);
  if (mc) throw new Unreachable(mc);
  const { system, user } = prompts(input, equipment);
  onProgress({ phase: 'connecting', thinkingChars: 0, tail: '' });
  let res: Response;
  try {
    res = await fetch(`${base(cfg.endpoint)}/api/chat`, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: cfg.model,
        stream: true,
        think: true,
        format: SCHEMA,
        options: { temperature: 0.6, num_ctx: 8192 },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user }
        ]
      })
    });
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    throw new Unreachable(explain(e, cfg.endpoint));
  }
  if (res.status === 404) throw new Error(`Model ${cfg.model} isn’t installed on that Ollama. Run: ollama pull ${cfg.model}`);
  if (res.status === 403) throw new Error('Ollama refused this app (403). Add this app’s address to OLLAMA_ORIGINS and restart Ollama.');
  if (!res.ok || !res.body) throw new Error(`Ollama error ${res.status}: ${(await res.text().catch(() => '')).slice(0, 200)}`);

  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = '', thinking = '', content = '';
  const push = () => {
    const inThink = content.includes('<think>') && !content.includes('</think>');
    const thinkText = thinking || (content.match(/<think>([\s\S]*)/)?.[1] ?? '');
    const answer = content.replace(/<think>[\s\S]*?(<\/think>|$)/, '');
    onProgress({
      phase: answer.trim() && !inThink ? 'writing' : 'thinking',
      thinkingChars: thinkText.length,
      tail: (answer.trim() && !inThink ? answer : thinkText).replace(/\s+/g, ' ').slice(-180)
    });
  };
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line) continue;
        const msg = JSON.parse(line);
        if (msg.error) throw new Error(`Ollama: ${msg.error}`);
        thinking += msg.message?.thinking ?? '';
        content += msg.message?.content ?? '';
        push();
      }
    }
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    throw new Error(explain(e, cfg.endpoint));
  }
  const parsed = extractJson(content);
  if (!Array.isArray(parsed.courses) || !parsed.courses.length) throw new Error('The model’s reply had no courses.');
  return { title: (parsed.title || '').trim(), courses: parsed.courses };
}
