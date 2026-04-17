import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import DesktopIcon from './DesktopIcon';
import ContextMenu from './ContextMenu';
import { apps } from '../data/appsData';

const Desktop = () => {
  const { state, dispatch } = useContext(AppContext);
  const [selectedIcon, setSelectedIcon] = useState(null);

  const handleIconDoubleClick = (appId) => {
    const app = apps.find(a => a.id === appId);
    if (app) {
      dispatch({
        type: 'OPEN_WINDOW',
        payload: {
          id: app.id,
          title: app.name,
          component: app.component,
          width: app.defaultSize.width,
          height: app.defaultSize.height,
          x: 100,
          y: 100,
        },
      });
      dispatch({ type: 'ADD_NOTIFICATION', payload: { title: app.name, message: `Opened ${app.name}`, type: 'info' } });
    }
  };

  const handleDesktopRightClick = (e) => {
    e.preventDefault();
    dispatch({
      type: 'SHOW_CONTEXT_MENU',
      payload: { x: e.clientX, y: e.clientY, target: 'desktop' },
    });
  };

  return (
    <div
      className="fixed inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${state.wallpaper})` }}
      onContextMenu={handleDesktopRightClick}
      onClick={() => dispatch({ type: 'HIDE_CONTEXT_MENU' })}
    >
      {state.desktopIcons.map(icon => (
        <DesktopIcon
          key={icon.id}
          id={icon.id}
          name={icon.name}
          icon={icon.icon}
          x={icon.x}
          y={icon.y}
          onDoubleClick={() => handleIconDoubleClick(icon.id)}
        />
      ))}
      {state.contextMenu.visible && state.contextMenu.target === 'desktop' && (
        <ContextMenu x={state.contextMenu.x} y={state.contextMenu.y} />
      )}
    </div>
  );
};

export default Desktop;