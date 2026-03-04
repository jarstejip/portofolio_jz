// ===== SECURITY VERIFICATION =====
(function () {
    'use strict';

    const checks = [
        { id: 'c1', label: 'Verifying SSL/TLS Certificate', duration: 600 },
        { id: 'c2', label: 'Checking Browser Integrity', duration: 800 },
        { id: 'c3', label: 'Scanning for Threats', duration: 1000 },
        { id: 'c4', label: 'Validating Connection', duration: 700 },
        { id: 'c5', label: 'Authenticating Session', duration: 900 },
    ];

    // Create gate HTML
    const gate = document.getElementById('security-gate');
    if (!gate) return;

    const totalDuration = checks.reduce((a, b) => a + b.duration, 0) + 600;
    let progress = 0;
    let elapsed = 0;

    const fill = document.getElementById('gate-fill');
    const percent = document.getElementById('gate-percent');
    const statusEl = document.getElementById('gate-status');
    const checksContainer = document.getElementById('gate-checks');

    // Build check items
    if (checksContainer) {
        checks.forEach(c => {
            const div = document.createElement('div');
            div.className = 'gate-check';
            div.id = c.id;
            div.innerHTML = `
        <div class="gate-check-icon">○</div>
        <span>${c.label}</span>
      `;
            checksContainer.appendChild(div);
        });
    }

    // Progressive reveal
    function runChecks() {
        let delay = 400;
        const texts = ['Initializing...', 'Scanning...', 'Verifying...', 'Authenticating...', 'Authorizing...', 'Access Granted'];

        checks.forEach((c, i) => {
            // Activate
            setTimeout(() => {
                const el = document.getElementById(c.id);
                if (el) {
                    el.classList.add('active');
                    el.querySelector('.gate-check-icon').textContent = '◌';
                    if (statusEl) statusEl.textContent = texts[i] || 'Processing...';
                }
            }, delay);

            // Complete
            setTimeout(() => {
                const el = document.getElementById(c.id);
                if (el) {
                    el.classList.remove('active');
                    el.classList.add('done');
                    el.querySelector('.gate-check-icon').textContent = '✓';
                }
            }, delay + c.duration - 80);

            delay += c.duration;
        });

        // Final
        setTimeout(() => {
            if (statusEl) statusEl.textContent = texts[5];
            if (fill) fill.style.width = '100%';
            if (percent) percent.textContent = '100%';

            setTimeout(() => {
                gate.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 500);
        }, delay);
    }

    // Animate progress bar
    function animateProgress() {
        const interval = setInterval(() => {
            elapsed += 60;
            const rawPct = Math.min((elapsed / totalDuration) * 100, 98);
            if (fill) fill.style.width = rawPct.toFixed(1) + '%';
            if (percent) percent.textContent = Math.floor(rawPct) + '%';
            if (elapsed >= totalDuration - 200) clearInterval(interval);
        }, 60);
    }

    // Block scroll until done
    document.body.style.overflow = 'hidden';

    // Start
    setTimeout(() => {
        animateProgress();
        runChecks();
    }, 300);

})();
