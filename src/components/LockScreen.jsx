import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { formatTime, formatDate } from '../utils/helpers';

const LockScreen = () => {
  const { state, dispatch } = useContext(AppContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch({ type: 'SET_USERNAME', payload: username });
      dispatch({ type: 'SET_LOGGED_IN', payload: true });
    } else {
      setError('Please enter a username');
    }
  };

  const [currentTime, setCurrentTime] = useState(new Date());
  React.useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 bg-cover bg-center z-50 flex items-center justify-center backdrop-blur-sm"
      style={{ backgroundImage: `url(${state.wallpaper})` }}
    >
      <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 w-96 text-white shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-7xl mb-2">{formatTime(currentTime)}</div>
          <div className="text-xl">{formatDate(currentTime)}</div>
        </div>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-3 px-4 py-2 bg-white/20 rounded-lg border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 px-4 py-2 bg-white/20 rounded-lg border border-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-blue-500"
          />
          {error && <p className="text-red-300 text-sm mb-3">{error}</p>}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg transition font-semibold"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default LockScreen;