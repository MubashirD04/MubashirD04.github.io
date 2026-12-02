export function setupProfileStats() {
    const statsSection = document.querySelector('.game-card');
    if (!statsSection) return;

    const fillBars = statsSection.querySelectorAll('.fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                fillBars.forEach(bar => {
                    // Read from data-val, not an inline style attribute, so the
                    // page needs no style-src 'unsafe-inline' in its CSP.
                    const val = bar.dataset.val;
                    if (val) {
                        bar.style.width = val.trim();
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    observer.observe(statsSection);
}
