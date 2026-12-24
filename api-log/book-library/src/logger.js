const LOG_API = 'http://localhost:3001/logs';

export function sendLog(level, message, source = 'book-library') {
    fetch(LOG_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level, message, source }),
    }).catch(() => {});
}

export function initErrorLogging() {
    window.addEventListener('error', (e) => {
        sendLog('error', `JS error: ${e.message} (${e.filename}:${e.lineno})`);
    });

    window.addEventListener('unhandledrejection', (e) => {
        sendLog('error', `Unhandled promise: ${e.reason}`);
    });
}