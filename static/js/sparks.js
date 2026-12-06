// Background sparkles: tiny sparks that start inside one of the background lights
// (the two radial glows in body::before, style.css) and run outwards along
// branching, vein-like paths. Adapted from the "Landing with sparkles" design.
(function () {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cv = document.createElement('canvas');
    cv.className = 'bg-sparks';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    // Light centres and radii, matching the gradients in body::before
    const LIGHTS = [
        { x: 0.5, y: 0.15, r: 750 },
        { x: 0.9, y: 0.2, r: 900 }
    ];

    const rnd = (a, b) => a + Math.random() * (b - a);
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    let W = 0, H = 0, list = [], next = 0;

    const fit = () => {
        const d = Math.min(window.devicePixelRatio || 1, 2);
        W = cv.clientWidth; H = cv.clientHeight;
        cv.width = W * d; cv.height = H * d;
        ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    fit();
    window.addEventListener('resize', fit);

    const grow = (x, y, angle, steps, t, depth) => {
        for (let i = 0; i < steps; i++) {
            angle += rnd(-0.5, 0.5);
            const len = rnd(4, 9), nx = x + Math.cos(angle) * len, ny = y + Math.sin(angle) * len;
            const k = 1 - i / steps;
            t += rnd(18, 40);
            list.push({ x0: x, y0: y, x: nx, y: ny, t, k, life: rnd(500, 1000), r: 0.35 + 0.55 * k });
            x = nx; y = ny;
            if (depth < 2 && Math.random() < 0.16) {
                const side = Math.random() < 0.5 ? -1 : 1;
                grow(x, y, angle + side * rnd(0.5, 1.1), Math.round((steps - i) * 0.6), t, depth + 1);
            }
        }
    };

    const fire = now => {
        const l = LIGHTS[Math.floor(Math.random() * LIGHTS.length)];
        const spread = l.r * 0.44;
        const x = clamp(W * l.x + rnd(-spread, spread), 12, W - 12);
        const y = clamp(H * l.y + rnd(-spread, spread), 12, H * 0.7);
        grow(x, y, rnd(0, Math.PI * 2), Math.round(rnd(12, 28)), now, 0);
    };

    const frame = now => {
        if (now >= next) { fire(now); next = now + rnd(200, 1000); }
        ctx.clearRect(0, 0, W, H);
        list = list.filter(s => now < s.t + s.life);
        ctx.lineWidth = 0.5;
        list.forEach(s => {
            if (now < s.t) return;
            const fade = Math.pow(1 - (now - s.t) / s.life, 2);
            ctx.strokeStyle = 'rgba(250,203,141,' + (0.055 * fade * s.k) + ')';
            ctx.beginPath(); ctx.moveTo(s.x0, s.y0); ctx.lineTo(s.x, s.y); ctx.stroke();
            ctx.fillStyle = 'rgba(255,227,191,' + (0.1875 * fade) + ')';
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        });
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
})();
