(() => {
    'use strict';

    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const uptimeEl = document.getElementById('uptime');
    if (uptimeEl) {
        const start = Date.now();
        const format = (sec) => {
            if (sec < 60) return `${sec}s`;
            const m = Math.floor(sec / 60);
            const s = sec % 60;
            return `${m}m ${s}s`;
        };
        setInterval(() => {
            const elapsed = Math.floor((Date.now() - start) / 1000);
            uptimeEl.textContent = format(elapsed);
        }, 1000);
    }

    const visitsEl = document.getElementById('visits');
    if (visitsEl) {
        const key = 'docker-apache-dio:visits';
        const current = parseInt(localStorage.getItem(key) || '0', 10) + 1;
        localStorage.setItem(key, String(current));
        visitsEl.textContent = current.toLocaleString('pt-BR');
    }

    const copyBtn = document.getElementById('copy-cmd');
    const copyHint = document.getElementById('copy-hint');
    if (copyBtn && copyHint && navigator.clipboard) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText('docker compose up -d');
                const original = copyHint.textContent;
                copyHint.textContent = 'copiado ✓';
                copyHint.style.color = 'var(--ok)';
                setTimeout(() => {
                    copyHint.textContent = original;
                    copyHint.style.color = '';
                }, 1600);
            } catch (err) {
                copyHint.textContent = 'erro';
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            const id = link.getAttribute('href').slice(1);
            const target = document.getElementById(id);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
