import React, { useContext, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

const DesktopIcon = ({ id, name, icon, x, y, onDoubleClick }) => {
  const { dispatch } = useContext(AppContext);
  const [dragging, setDragging] = React.useState(false);
  const [pos, setPos] = React.useState({ x, y });
  const dragRef = useRef();

  useEffect(() => {
    setPos({ x, y });
  }, [x, y]);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const startX = e.clientX - pos.x;
    const startY = e.clientY - pos.y;
    setDragging(true);

    const onMouseMove = (moveEvent) => {
      const newX = moveEvent.clientX - startX;
      const newY = moveEvent.clientY - startY;
      setPos({ x: newX, y: newY });
    };

    const onMouseUp = () => {
      setDragging(false);
      dispatch({
        type: 'UPDATE_DESKTOP_ICON',
        payload: { id, updates: { x: pos.x, y: pos.y } },
      });
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  return (
    <div
      ref={dragRef}
      onMouseDown={handleMouseDown}
      onDoubleClick={onDoubleClick}
      className="absolute flex flex-col items-center w-20 cursor-pointer group"
      style={{ left: pos.x, top: pos.y, transition: dragging ? 'none' : 'left 0.05s, top 0.05s' }}
    >
      <div className="text-4xl drop-shadow-lg group-hover:scale-105 transition-transform">{icon}</div>
      <span className="text-xs text-white bg-black/50 px-2 py-0.5 rounded mt-1 backdrop-blur-sm group-hover:bg-black/70">
        {name}
      </span>
    </div>
  );
};

export default DesktopIcon;