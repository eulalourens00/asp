import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '@/providers/ThemeProvider';
import { ToastContainer } from './ToastContainer';
import { sendLog } from '../logger';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    sendLog('info', 'Сайт открыт');
  }, []);

useEffect(() => {
    sendLog('info', `Навигация ${location.pathname}`);
  }, [location.pathname]);

const handleToggleTheme = () => {
    sendLog('info', `Тема: ${theme} → ${theme === 'light' ? 'dark' : 'light'}`);
    toggleTheme();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Моя библиотека</h1>
        <nav>
          <NavLink to="/" end>Библиотека</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
        </nav>
        <button
          onClick={() => {
            sendLog('warn', 'Тестовое предупреждение: мало книг');
            sendLog('error', 'Тестовая ошибка: не удалось загрузить книгу');
          }}
          style={{ marginLeft: 8 }}
        >
          Ошибка
        </button>
        <button
          className="theme-toggle"
          onClick={handleToggleTheme}
          aria-label="Сменить тему"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <ToastContainer />
    </div>    
  );
}