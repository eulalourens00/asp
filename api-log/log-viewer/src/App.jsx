import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API = 'http://localhost:3001';

function App() {
  const [logs, setLogs] = useState([]);
  const [level, setLevel] = useState('');
  const [search, setSearch] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchLogs = useCallback(async () => {
    try {
      const params = {};
      if (level) params.level = level;
      if (search) params.search = search;
      const res = await axios.get(`${API}/logs`, { params });
      setLogs(res.data);
    } catch (e) {
      console.error('Не удалось загрузить логи', e);
    }
  }, [level, search]);

  //фильтр
  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  //3 секунды
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchLogs, 3000);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchLogs]);

  const clearLogs = async () => {
    await axios.delete(`${API}/logs`);
    fetchLogs();
  };

  const levelColor = (lvl) => {
    if (lvl === 'error') return '#ff4d4f';
    if (lvl === 'warn') return '#faad14';
    return '#52c41a';
  };

  return (
    <div style={{ padding: 20, fontFamily: 'monospace', maxWidth: 1000, margin: '0 auto' }}>
      <h1>Мониторинг логов</h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <select value={level} onChange={e => setLevel(e.target.value)} style={{ padding: 8 }}>
          <option value="">Все уровни</option>
          <option value="error">Error</option>
          <option value="warn">Warn</option>
          <option value="info">Info</option>
        </select>

        <input
          placeholder="Поиск по сообщению..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, padding: 8, minWidth: 200 }}
        />

        <button onClick={fetchLogs} style={{ padding: '8px 16px' }}>
          Обновить
        </button>

        <button onClick={clearLogs} style={{ padding: '8px 16px' }}>
          Очистить
        </button>

        <label style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={e => setAutoRefresh(e.target.checked)}
          />
          Авто
        </label>
      </div>

      <div>
        {logs.length === 0 && <p style={{ color: '#888' }}>Логов пока нет</p>}

        {logs.map(log => (
          <div key={log.id} style={{
            borderLeft: `4px solid ${levelColor(log.level)}`,
            padding: '8px 12px',
            marginBottom: 8,
            background: '#fafafa',
            borderRadius: 4,
          }}>
            <div style={{ fontSize: 12, color: '#888' }}>
              {new Date(log.timestamp).toLocaleString()} · {log.source}
            </div>
            <div>
              <span style={{
                color: levelColor(log.level),
                fontWeight: 'bold',
                marginRight: 8,
              }}>
                [{log.level.toUpperCase()}]
              </span>
              {log.message}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;