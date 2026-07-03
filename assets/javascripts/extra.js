/* DBN Macroeconomic Analytics — Extra JavaScript */

document.addEventListener('DOMContentLoaded', function () {
  // ── MathJax configuration for equations ──
  window.MathJax = {
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
    },
    svg: { fontCache: 'global' },
  };

  // ── Animate cards on scroll ──
  const cards = document.querySelectorAll('.md-typeset .grid.cards > ul > li');
  if ('IntersectionObserver' in window && cards.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach((card) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      observer.observe(card);
    });
  }

  // ── Copy feedback enhancement ──
  document.querySelectorAll('.md-clipboard').forEach((btn) => {
    btn.addEventListener('click', () => {
      const original = btn.title;
      btn.title = 'Copied!';
      setTimeout(() => { btn.title = original; }, 2000);
    });
  });
});
