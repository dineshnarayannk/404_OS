import React, { createContext, useReducer, useEffect } from 'react';
import { saveToLocalStorage, loadFromLocalStorage } from '../utils/helpers';

const initialState = {
  booted: false,
  loggedIn: false,
  username: '',
  wallpaper: loadFromLocalStorage('wallpaper', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&h=1080&fit=crop'),
  theme: loadFromLocalStorage('theme', 'light'),
  accentColor: loadFromLocalStorage('accentColor', '0, 120, 212'),
  desktopIcons: loadFromLocalStorage('desktopIcons', [
    { id: 'recycle', name: 'Recycle Bin', icon: '🗑️', x: 20, y: 20 },
    { id: 'documents', name: 'Documents', icon: '📁', x: 20, y: 120 },
  ]),
  openWindows: [],
  activeWindowId: null,
  notifications: [],
  startMenuOpen: false,
  contextMenu: { visible: false, x: 0, y: 0, target: null },
  notificationPanelOpen: false,
  searchOpen: false,
  volume: 70,
  wifiEnabled: true,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_BOOTED':
      return { ...state, booted: action.payload };
    case 'SET_LOGGED_IN':
      return { ...state, loggedIn: action.payload };
    case 'SET_USERNAME':
      return { ...state, username: action.payload };
    case 'SET_WALLPAPER':
      saveToLocalStorage('wallpaper', action.payload);
      return { ...state, wallpaper: action.payload };
    case 'SET_THEME':
      saveToLocalStorage('theme', action.payload);
      return { ...state, theme: action.payload };
    case 'SET_ACCENT_COLOR':
      saveToLocalStorage('accentColor', action.payload);
      return { ...state, accentColor: action.payload };
    case 'UPDATE_DESKTOP_ICON':
      const updatedIcons = state.desktopIcons.map(icon =>
        icon.id === action.payload.id ? { ...icon, ...action.payload.updates } : icon
      );
      saveToLocalStorage('desktopIcons', updatedIcons);
      return { ...state, desktopIcons: updatedIcons };
    case 'OPEN_WINDOW':
      if (state.openWindows.some(w => w.id === action.payload.id)) return state;
      const newWindow = {
        ...action.payload,
        zIndex: Math.max(...state.openWindows.map(w => w.zIndex), 0) + 1,
        isMinimized: false,
        isMaximized: false,
        width: action.payload.width || 800,
        height: action.payload.height || 600,
        x: action.payload.x || 100,
        y: action.payload.y || 100,
      };
      return { ...state, openWindows: [...state.openWindows, newWindow], activeWindowId: newWindow.id };
    case 'CLOSE_WINDOW':
      return { ...state, openWindows: state.openWindows.filter(w => w.id !== action.payload) };
    case 'UPDATE_WINDOW':
      return {
        ...state,
        openWindows: state.openWindows.map(w =>
          w.id === action.payload.id ? { ...w, ...action.payload.updates } : w
        ),
      };
    case 'FOCUS_WINDOW':
      let newZ = state.openWindows.map(w => w.zIndex);
      const maxZ = Math.max(...newZ, 0);
      return {
        ...state,
        openWindows: state.openWindows.map(w =>
          w.id === action.payload ? { ...w, zIndex: maxZ + 1 } : w
        ),
        activeWindowId: action.payload,
      };
    case 'TOGGLE_START_MENU':
      return { ...state, startMenuOpen: !state.startMenuOpen };
    case 'SET_START_MENU':
      return { ...state, startMenuOpen: action.payload };
    case 'SHOW_CONTEXT_MENU':
      return { ...state, contextMenu: { visible: true, x: action.payload.x, y: action.payload.y, target: action.payload.target } };
    case 'HIDE_CONTEXT_MENU':
      return { ...state, contextMenu: { visible: false, x: 0, y: 0, target: null } };
    case 'ADD_NOTIFICATION':
      const id = Date.now();
      return { ...state, notifications: [{ id, ...action.payload }, ...state.notifications].slice(0, 20) };
    case 'REMOVE_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) };
    case 'TOGGLE_NOTIFICATION_PANEL':
      return { ...state, notificationPanelOpen: !state.notificationPanelOpen };
    case 'TOGGLE_SEARCH':
      return { ...state, searchOpen: !state.searchOpen };
    default:
      return state;
  }
}

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.setProperty('--accent-color', state.accentColor);
  }, [state.theme, state.accentColor]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};