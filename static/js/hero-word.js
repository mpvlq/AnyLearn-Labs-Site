// The changing word in the home page headline: "Ucz się <word> - świadomie, ...".
// Swaps every few seconds, resizing smoothly so the rest of the line glides.
// Adapted from the "Landing - animated word" design.
(function () {
    const head = document.getElementById('hero-head');
    if (!head) return;
    const line = head.querySelector('.hero-word-line');
    const box = head.querySelector('.hero-word');
    const cur = head.querySelector('.hero-word-cur');
    const old = head.querySelector('.hero-word-old');
    const measure = head.querySelector('.hero-word-measure');

    const BASE = 'wszystkiego';
    const INTERVAL = 3000;
    // The opening sequence runs first; after that words are picked at random
    // and the base word returns every 2-5 other words.
    const queue = ['do pracy', 'francuskiego', 'do szkoły', 'fizyki', BASE, 'rysunku'];
    const others = [
        'do pracy', 'francuskiego', 'do szkoły', 'fizyki', 'rysunku', 'do egzaminu',
        'programowania', 'historii', 'ogrodnictwa', 'prawa', 'gotować', 'stolarstwa',
        'rzeźby', 'włoskiego', 'na zaliczenie', 'relaksu', 'oddechu', 'partnera',
        'nowej roli', 'macierzyństwa', 'smakowania', 'fotografii', 'jeździectwa',
        'anatomii', 'biologii', 'krawiectwa', 'wędkarstwa', 'planowania', 'tańca',
        'fortepianu', 'rozmawiać', 'zielarstwa', 'elektroniki', 'kodować',
        'geometrii', 'zarządzania'
    ];

    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rnd = n => Math.floor(Math.random() * n);
    let word = BASE, bag = [], since = 0, gap = 4, anims = [];

    const lineWidth = w => {
        measure.textContent = 'Ucz się ' + w + ' -';
        return measure.getBoundingClientRect().width;
    };

    // A word is only used if "Ucz się <word> -" fits on one line; otherwise it is skipped.
    // (fitSize aims 2px narrower, so rounding never makes the base word fail this check.)
    const fits = w => lineWidth(w) <= head.clientWidth;

    // The base word must always sit on one line: if it is too wide,
    // the whole headline shrinks to fit it (down to 28px).
    const fitSize = () => {
        head.style.fontSize = '';
        measure.style.fontSize = '';
        const def = parseFloat(getComputedStyle(head).fontSize);
        const avail = head.clientWidth - 2;
        const width = lineWidth(BASE);
        const size = width > avail ? Math.max(28, def * avail / width) : def;
        if (size !== def) head.style.fontSize = size.toFixed(2) + 'px';
        line.style.whiteSpace = width * size / def <= avail + 2 ? 'nowrap' : 'normal';
    };

    const take = w => {
        if (w === BASE) { since = 0; gap = 2 + rnd(4); } else since++;
        return w;
    };

    const shuffled = list => {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = rnd(i + 1);
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };

    const nextWord = () => {
        const usable = w => w !== word && fits(w);
        while (queue.length) {
            const w = queue.shift();
            if (usable(w)) return take(w);
        }
        if (since >= gap && usable(BASE)) return take(BASE);
        // Use up the words left in the bag, then try once more with a full one
        for (let round = 0; round < 2; round++) {
            if (!bag.length) bag = shuffled(others);
            const i = bag.findIndex(usable);
            if (i !== -1) return take(bag.splice(i, 1)[0]);
            bag = [];
        }
        return usable(BASE) ? take(BASE) : null;
    };

    const animate = () => {
        if (!cur.animate) return;
        anims.forEach(a => a.cancel());
        if (calm) {
            // Reduced motion: a plain cross-fade, no movement or resizing
            anims = [
                cur.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: 'backwards' }),
                old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' })
            ];
            return;
        }
        const t = { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)' };
        const below = { opacity: 0, transform: 'translateY(0.35em)', filter: 'blur(6px)' };
        const above = { opacity: 0, transform: 'translateY(-0.35em)', filter: 'blur(6px)' };
        const shown = { opacity: 1, transform: 'none', filter: 'blur(0px)' };
        anims = [
            box.animate([{ width: old.offsetWidth + 'px' }, { width: cur.offsetWidth + 'px' }], t),
            cur.animate([below, shown], { ...t, fill: 'backwards', delay: 120 }),
            old.animate([shown, above], { ...t, duration: 520, fill: 'forwards' })
        ];
    };

    const swap = w => {
        if (!w || w === word) return;
        old.textContent = word;
        cur.textContent = word = w;
        animate();
    };

    // After a resize or font load: keep the word on one line, or fall back to the base word
    const fitCheck = () => {
        fitSize();
        if (!fits(word)) swap(nextWord() || BASE);
    };

    window.addEventListener('resize', fitCheck);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCheck);
    fitCheck();

    setInterval(() => {
        if (!document.hidden) swap(nextWord());
    }, INTERVAL);
})();
