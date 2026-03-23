// ==========================================
// 公共工具函数 (所有控制台页面共享)
// ==========================================

function formatRelativeTime(date) {
    const diff = Math.floor((new Date() - date) / 1000);
    if (diff < 5) return '刚刚';
    if (diff < 60) return `${diff} 秒前`;
    return `${Math.floor(diff/60)} 分钟前`;
}

const CONSOLE_THRESHOLD_STORAGE_KEY = 'console_thresholds_v1';
const DEFAULT_CONSOLE_THRESHOLDS = {
    temp: { min: 15, max: 35, unit: '°C' },
    hum: { min: 40, max: 70, unit: '%' },
    smoke: { min: 0, max: 200, unit: 'ppm' }
};

function formatDateTime(date = new Date()) {
    return new Intl.DateTimeFormat('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(date);
}

function setText(id, value, fallback) {
    fallback = fallback || '--';
    var el = document.getElementById(id);
    if (el) el.textContent = value != null && value !== '' ? value : fallback;
}

function setTag(elementId, text, className) {
    var el = document.getElementById(elementId);
    if (el) { el.textContent = text; el.className = 'tag ' + className; }
}

function getConsoleThresholds() {
    try {
        const raw = localStorage.getItem(CONSOLE_THRESHOLD_STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CONSOLE_THRESHOLDS));
        const parsed = JSON.parse(raw);
        return {
            temp: {
                min: Number.isFinite(Number(parsed?.temp?.min)) ? Number(parsed.temp.min) : DEFAULT_CONSOLE_THRESHOLDS.temp.min,
                max: Number.isFinite(Number(parsed?.temp?.max)) ? Number(parsed.temp.max) : DEFAULT_CONSOLE_THRESHOLDS.temp.max,
                unit: DEFAULT_CONSOLE_THRESHOLDS.temp.unit
            },
            hum: {
                min: Number.isFinite(Number(parsed?.hum?.min)) ? Number(parsed.hum.min) : DEFAULT_CONSOLE_THRESHOLDS.hum.min,
                max: Number.isFinite(Number(parsed?.hum?.max)) ? Number(parsed.hum.max) : DEFAULT_CONSOLE_THRESHOLDS.hum.max,
                unit: DEFAULT_CONSOLE_THRESHOLDS.hum.unit
            },
            smoke: {
                min: Number.isFinite(Number(parsed?.smoke?.min)) ? Number(parsed.smoke.min) : DEFAULT_CONSOLE_THRESHOLDS.smoke.min,
                max: Number.isFinite(Number(parsed?.smoke?.max)) ? Number(parsed.smoke.max) : DEFAULT_CONSOLE_THRESHOLDS.smoke.max,
                unit: DEFAULT_CONSOLE_THRESHOLDS.smoke.unit
            }
        };
    } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_CONSOLE_THRESHOLDS));
    }
}

function saveConsoleThresholds(nextThresholds) {
    localStorage.setItem(CONSOLE_THRESHOLD_STORAGE_KEY, JSON.stringify(nextThresholds));
}

async function checkLogin() {
    try {
        const res = await fetch('/api/check-login');
        const data = await res.json();
        if (!data.loggedIn) { window.location.href = '/login.html'; return false; }
        var userEl = document.getElementById('current-user');
        if (userEl) userEl.textContent = data.username || '--';
        return true;
    } catch (e) { return true; }
}

// 退出按钮
document.addEventListener('DOMContentLoaded', function() {
    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', function() { window.location.href = '/login.html'; });
});
