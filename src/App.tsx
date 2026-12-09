import { useEffect } from 'react';
import { useStore } from './lib/store';
import { href, useRoute } from './lib/router';
import { Home } from './screens/Home';
import { Course, ModuleView } from './screens/Course';
import { LessonView } from './screens/LessonView';
import { RecipeView } from './screens/RecipeView';
import { Settings } from './screens/Settings';
import { Onboarding } from './screens/Onboarding';
import { CapstoneHome } from './screens/Capstone';
import { CapstoneMenu } from './screens/CapstoneMenu';
import { Service } from './screens/Service';
import { Setup } from './screens/Setup';
import { useDevice } from './lib/device';
import { UpdatePrompt } from './components/UpdatePrompt';
import { SyncSetup } from './screens/SyncSetup';
import { SkillMap, SkillView } from './screens/SkillMap';
import { RecipeLibrary } from './screens/RecipeLibrary';
import { Search } from './screens/Search';

const NAV: [string, string, string][] = [
  ['', 'Home', '⌂'],
  ['course', 'Course', '☰'],
  ['skills', 'Passport', '★'],
  ['recipes', 'Recipes', '❦'],
  ['search', 'Search', '⌕'],
  ['settings', 'Settings', '⚙']
];

export function App() {
  const { progress } = useStore();
  const route = useRoute();
  const [section, arg, sub] = route;
  const { theme } = progress.settings;
  const { textSize } = useDevice();
  useEffect(() => {
    document.documentElement.setAttribute('data-text', textSize);
  }, [textSize]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
  }, [theme]);

  if (!progress.settings.onboarded || section === 'onboarding') {
    return (
      <main className="shell solo">
        {section === 'sync' ? <SyncSetup /> : <Onboarding />}
        <UpdatePrompt />
      </main>
    );
  }

  let screen;
  switch (section) {
    case undefined:
      screen = <Home />;
      break;
    case 'course':
      screen = <Course />;
      break;
    case 'module':
      screen = <ModuleView id={arg} />;
      break;
    case 'lesson':
      screen = <LessonView key={arg} id={arg} />;
      break;
    case 'recipe':
      screen = <RecipeView id={arg} />;
      break;
    case 'settings':
      screen = <Settings />;
      break;
    case 'sync':
      screen = <SyncSetup />;
      break;
    case 'skills':
      screen = <SkillMap />;
      break;
    case 'skill':
      screen = <SkillView key={arg} id={arg} />;
      break;
    case 'recipes':
      screen = <RecipeLibrary />;
      break;
    case 'search':
      screen = <Search />;
      break;
    case 'setup':
      screen = <Setup />;
      break;
    case 'capstone':
      screen = !arg ? <CapstoneHome /> : sub === 'service' ? <Service key={arg} id={arg} /> : <CapstoneMenu key={arg} id={arg} />;
      break;
    default:
      screen = <Home />;
  }

  const active = section === 'module' || section === 'lesson' ? 'course' : section === 'recipe' ? 'recipes' : section === 'skill' ? 'skills' : section === 'sync' || section === 'setup' ? 'settings' : section ?? '';

  return (
    <div className="shell">
      <aside className="sidebar">
        <a className="brand" href={href()}>
          <span className="brand-mark">Yes, Chef!</span>
          <span className="brand-sub">École de cuisine</span>
        </a>
        <nav aria-label="Main">
          {NAV.map(([to, label, icon]) => (
            <a key={label} href={href(...(to ? [to] : []))} className={active === to ? 'active' : ''} aria-current={active === to ? 'page' : undefined}>
              <span className="nav-icon" aria-hidden>{icon}</span>
              <span>{label}</span>
            </a>
          ))}
          <a href={href('capstone')} className={active === 'capstone' ? 'active desk-only' : 'desk-only'}>
            <span className="nav-icon" aria-hidden>♛</span>
            <span>Capstone</span>
          </a>
        </nav>
      </aside>
      <main className="content">{screen}</main>
      <UpdatePrompt />
    </div>
  );
}
