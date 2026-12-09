// The final to-do list for the home AI machine, the Mac's browser and the iPhone (Phases 4–5).

export interface SetupItem {
  id: string;
  title: string;
  body?: string;
  cmd?: string;
  alt?: { label: string; cmd: string };
}
export interface SetupGroup {
  id: string;
  title: string;
  where: string;
  items: SetupItem[];
}

const ORIGIN = 'https://moose-con.github.io';

const PLIST = [
  'mkdir -p ~/Library/LaunchAgents',
  `cat > ~/Library/LaunchAgents/com.yeschef.ollama-env.plist <<'PLIST'`,
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
  '<plist version="1.0"><dict>',
  '  <key>Label</key><string>com.yeschef.ollama-env</string>',
  '  <key>ProgramArguments</key><array>',
  `    <string>/bin/launchctl</string><string>setenv</string><string>OLLAMA_ORIGINS</string><string>${ORIGIN}</string>`,
  '  </array>',
  '  <key>RunAtLoad</key><true/>',
  '</dict></plist>',
  'PLIST',
  'launchctl load ~/Library/LaunchAgents/com.yeschef.ollama-env.plist'
].join('\n');

export const SETUP: SetupGroup[] = [
  {
    id: 'ai',
    title: 'On the home AI machine (the Mac running Ollama)',
    where: 'Open Terminal on that Mac. Anything you copy here on the iPhone can be pasted there with Universal Clipboard (Handoff on, same Apple ID).',
    items: [
      {
        id: 'model',
        title: 'Check that DeepSeek R1 32B is installed',
        body: 'Look for deepseek-r1:32b in the list. If it isn’t there, run the second command (about 20 GB; the Mac needs 32 GB of memory or more).',
        cmd: 'ollama list',
        alt: { label: 'Install it', cmd: 'ollama pull deepseek-r1:32b' }
      },
      {
        id: 'run',
        title: 'Make sure the model answers',
        body: 'It thinks for a while, then replies. Press Ctrl+D to exit.',
        cmd: 'ollama run deepseek-r1:32b "Say yes, chef in one line."'
      },
      {
        id: 'origins',
        title: 'Let Ollama accept requests from the app',
        body: 'This allows the Yes, Chef! web address to talk to Ollama.',
        cmd: `launchctl setenv OLLAMA_ORIGINS "${ORIGIN}"`
      },
      {
        id: 'persist',
        title: 'Keep that setting after a restart',
        body: 'launchctl setenv is forgotten at reboot. This adds a small login item that sets it again each time you log in. Paste all of it at once.',
        cmd: PLIST
      },
      {
        id: 'restart',
        title: 'Quit and reopen Ollama',
        body: 'Click the llama icon in the menu bar → Quit Ollama, then open Ollama again from Applications. (After a future reboot, if the app can’t connect, do this once more.)'
      },
      {
        id: 'localcheck',
        title: 'Check that Ollama now accepts the app',
        body: 'It should print 200. A 403 means the origin setting didn’t take: redo the last two steps.',
        cmd: `curl -s -o /dev/null -w "%{http_code}\\n" -H "Origin: ${ORIGIN}" http://localhost:11434/api/tags`
      },
      {
        id: 'tsstatus',
        title: 'Check that this Mac is on your tailnet',
        body: 'You should see this Mac (moore-ai) and your iPhone in the list. If “tailscale” isn’t found, use the second form.',
        cmd: 'tailscale status',
        alt: { label: 'If “command not found”', cmd: '/Applications/Tailscale.app/Contents/MacOS/Tailscale status' }
      },
      {
        id: 'https',
        title: 'Turn on HTTPS certificates for your tailnet (one-time, in a browser)',
        body: 'Go to login.tailscale.com → DNS. Make sure MagicDNS is on, then click “Enable HTTPS” under HTTPS Certificates. You can do this from the iPhone.'
      },
      {
        id: 'serve',
        title: 'Give Ollama an https address on your tailnet',
        body: 'It prints an address like https://moore-ai.tail1234.ts.net. Note it down: the iPhone needs it. It keeps running in the background, including after restarts.',
        cmd: 'tailscale serve --bg 11434',
        alt: { label: 'If “command not found”', cmd: '/Applications/Tailscale.app/Contents/MacOS/Tailscale serve --bg 11434' }
      },
      {
        id: 'servecheck',
        title: 'Check the https address',
        body: 'Replace the address with yours. It should print a list of models. If you get a 403 or nothing, run the second command, quit and reopen Ollama, and check again.',
        cmd: 'curl -s https://moore-ai.YOUR-TAILNET.ts.net/api/tags',
        alt: { label: 'Only if that gave a 403', cmd: 'launchctl setenv OLLAMA_HOST 0.0.0.0' }
      },
      {
        id: 'awake',
        title: 'Keep the Mac awake when you want AI menus on the iPhone',
        body: 'System Settings → Energy (or Battery → Options) → turn on “Prevent automatic sleeping when the display is off.” If the Mac is asleep, the iPhone simply uses the instant menu.'
      }
    ]
  },
  {
    id: 'mac',
    title: 'On the Mac, in Chrome',
    where: 'Open the app at moose-con.github.io/yes-chef.',
    items: [
      {
        id: 'macaddr',
        title: 'Point the Mac’s app at Ollama',
        body: 'Settings → Capstone AI → “Ollama address on this computer”: http://localhost:11434 → Test. If Chrome asks to “access other apps and services on this device”, click Allow. Put your https://…ts.net address in “Backup address”.'
      },
      { id: 'macinstall', title: 'Install the app on the Mac (optional)', body: 'Click the install icon at the right end of Chrome’s address bar. It opens in its own window.' },
      {
        id: 'mactry',
        title: 'Generate a menu with DeepSeek R1',
        body: 'Capstone → theme “a rainy Sunday” → Generate with DeepSeek R1. The first run loads the model and can take a few minutes.'
      }
    ]
  },
  {
    id: 'phone',
    title: 'On the iPhone',
    where: 'Have the https://…ts.net address from the “https address” step handy.',
    items: [
      { id: 'tsapp', title: 'Tailscale app on and connected', body: 'Install Tailscale from the App Store, sign in with the same account as the Mac, and switch it on.' },
      {
        id: 'install',
        title: 'Add Yes, Chef! to the Home Screen',
        body: 'In Safari: open the app → Share (square with arrow) → Add to Home Screen → Add. From now on, open it from the icon. It runs full-screen.'
      },
      {
        id: 'phoneaddr',
        title: 'Point the iPhone’s app at Ollama',
        body: 'In the installed app: Settings → Capstone AI → paste the https://…ts.net address → Test. (A plain http:// address won’t work on iPhone; iOS blocks it.)'
      },
      {
        id: 'phonetry',
        title: 'Generate a menu with DeepSeek R1 on the iPhone',
        body: 'Capstone → Ingredients I have → “a whole chicken, root vegetables, apples” → Generate with DeepSeek R1.'
      },
      { id: 'offline', title: 'Check it works offline', body: 'Turn on Airplane Mode, open the app from the icon, open any lesson, and make an instant menu. Then turn Airplane Mode off.' }
    ]
  },
  {
    id: 'backup',
    title: 'Last step',
    where: 'On either device.',
    items: [
      {
        id: 'export',
        title: 'Save a backup of your progress',
        body: 'Settings → Backup file → Export progress. On iPhone, choose Save to Files. Sync already keeps both devices in step; this is a spare copy.'
      }
    ]
  }
];

export const SETUP_COUNT = SETUP.reduce((n, g) => n + g.items.length, 0);
