export const fileSystem = {
  'Desktop': {
    type: 'folder',
    children: {
      'Sample.txt': { type: 'file', content: 'Hello from Windows 11 Clone!' },
      'Project': { type: 'folder', children: {} },
    }
  },
  'Documents': {
    type: 'folder',
    children: {
      'Notes.txt': { type: 'file', content: 'Your notes go here...' },
    }
  },
  'Downloads': { type: 'folder', children: {} },
  'Pictures': { type: 'folder', children: {} },
};

export let currentPath = ['Desktop'];

export function getCurrentFolder() {
  let current = fileSystem;
  for (const segment of currentPath) {
    current = current[segment]?.children;
    if (!current) return {};
  }
  return current;
}

export function navigateTo(pathSegments) {
  currentPath = pathSegments;
}

export function goBack() {
  if (currentPath.length > 1) currentPath.pop();
}