import { useState } from 'react';
import { useStore } from '../lib/store';
import { DEFAULT_SYNC, loadSyncConfig, testConnection, SyncError } from '../lib/sync';
import { go, href } from '../lib/router';

const TOKEN_URL = 'https://github.com/settings/personal-access-tokens/new';

export function SyncSetup() {
  const { connectSync, disconnectSync, sync, syncNow, progress } = useStore();
  const existing = loadSyncConfig();
  const [token, setToken] = useState('');
  const [repo, setRepo] = useState(existing ? `${existing.owner}/${existing.repo}` : `${DEFAULT_SYNC.owner}/${DEFAULT_SYNC.repo}`);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const back = progress.settings.onboarded ? href('settings') : href('onboarding');

  async function connect() {
    setError(null);
    const [owner, name] = repo.trim().split('/');
    if (!owner || !name) return setError('Enter the repository as owner/name, e.g. moose-con/yes-chef-data.');
    if (!token.trim()) return setError('Paste your token first.');
    const cfg = { owner, repo: name, path: DEFAULT_SYNC.path, token: token.trim() };
    setBusy(true);
    try {
      await testConnection(cfg);
      await connectSync(cfg);
      setToken('');
      go('');
    } catch (e) {
      setError(e instanceof SyncError ? e.message : 'Couldn’t reach GitHub. Check you’re online and try again.');
    } finally {
      setBusy(false);
    }
  }

  if (existing) {
    return (
      <div className="page">
        <a className="back" href={back}>← Back</a>
        <div className="kicker">Sync</div>
        <h1>Sync is on</h1>
        <div className="card">
          <p>
            This device syncs with <strong>{existing.owner}/{existing.repo}</strong>.{' '}
            {sync.lastSyncedAt ? `Last synced ${new Date(sync.lastSyncedAt).toLocaleTimeString()}.` : ''}
          </p>
          {sync.status === 'error' && <p className="error small">{sync.error}</p>}
          <div className="row">
            <button className="btn primary" onClick={() => syncNow()} disabled={sync.status === 'syncing'}>
              {sync.status === 'syncing' ? 'Syncing…' : 'Sync now'}
            </button>
            <button
              className="btn"
              onClick={() => {
                if (confirm('Turn off sync on this device? Your progress stays here; it just stops updating the other device.')) disconnectSync();
              }}
            >
              Turn off sync on this device
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page sync-setup">
      <a className="back" href={back}>← Back</a>
      <div className="kicker">Sync between Mac & iPhone</div>
      <h1>Keep both devices in step</h1>
      <p className="muted">
        Your progress is saved as one file in your private GitHub repository <strong>{DEFAULT_SYNC.owner}/{DEFAULT_SYNC.repo}</strong>. Each device reads and writes it, so a box ticked on the iPhone shows up on the Mac. Each device needs a key (a GitHub “token”) that can open only that one repository.
      </p>

      <section className="card">
        <h2>1. Make the key (once, on the Mac)</h2>
        <ol className="steps">
          <li>
            Open <a href={TOKEN_URL} target="_blank" rel="noreferrer">GitHub → new fine-grained token</a> and sign in if asked.
          </li>
          <li><strong>Token name:</strong> Yes Chef sync. <strong>Expiration:</strong> pick the longest offered (you’ll redo this step when it expires).</li>
          <li><strong>Repository access:</strong> choose <em>Only select repositories</em>, then pick <strong>{DEFAULT_SYNC.repo}</strong>.</li>
          <li><strong>Permissions → Repository permissions → Contents:</strong> set to <em>Read and write</em>. Leave everything else alone.</li>
          <li>Click <strong>Generate token</strong> and copy it (it starts with <code>github_pat_</code>). GitHub shows it only once. Keep it in Notes or Passwords so you can paste it on the iPhone too.</li>
        </ol>
      </section>

      <section className="card">
        <h2>2. Connect this device</h2>
        <label className="field">
          <span className="small">Token</span>
          <input
            type="password"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="github_pat_…"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
        </label>
        <details className="small">
          <summary>Advanced</summary>
          <label className="field">
            <span className="small">Repository</span>
            <input value={repo} onChange={(e) => setRepo(e.target.value)} autoCapitalize="off" spellCheck={false} />
          </label>
        </details>
        {error && <p className="error small">{error}</p>}
        <button className="btn primary" onClick={connect} disabled={busy}>
          {busy ? 'Connecting…' : 'Connect & sync'}
        </button>
        <p className="muted small">
          Then do the same on the other device. If both already have progress, it’s combined: nothing is lost.
        </p>
      </section>

      <p className="muted small">
        The key is stored only on this device and is sent only to GitHub. It can’t touch any other repository or your account.
      </p>
    </div>
  );
}
