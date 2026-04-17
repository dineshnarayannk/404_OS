export const apps = [
  { id: 'explorer', name: 'File Explorer', icon: '📁', component: 'FileExplorer', defaultSize: { width: 900, height: 550 } },
  { id: 'notepad', name: 'Notepad', icon: '📝', component: 'Notepad', defaultSize: { width: 600, height: 450 } },
  { id: 'calculator', name: 'Calculator', icon: '🧮', component: 'Calculator', defaultSize: { width: 400, height: 550 } },
  { id: 'settings', name: 'Settings', icon: '⚙️', component: 'Settings', defaultSize: { width: 700, height: 550 } },
  { id: 'browser', name: 'Browser', icon: '🌐', component: 'Browser', defaultSize: { width: 1000, height: 650 } },
  { id: 'music', name: 'Music Player', icon: '🎵', component: 'MusicPlayer', defaultSize: { width: 550, height: 500 } },
  { id: 'gallery', name: 'Gallery', icon: '🖼️', component: 'Gallery', defaultSize: { width: 800, height: 550 } },
  { id: 'terminal', name: 'Terminal', icon: '💻', component: 'Terminal', defaultSize: { width: 700, height: 500 } },
];

export const pinnedApps = apps.slice(0, 6);