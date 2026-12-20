const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuButton && siteNav) {
	menuButton.addEventListener('click', () => {
		const isOpen = siteNav.classList.toggle('is-open');
		menuButton.setAttribute('aria-expanded', String(isOpen));
		menuButton.textContent = isOpen ? 'Tutup' : 'Menu';
	});

	siteNav.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => {
			siteNav.classList.remove('is-open');
			menuButton.setAttribute('aria-expanded', 'false');
			menuButton.textContent = 'Menu';
		});
	});
}

const revealTargets = document.querySelectorAll(
	'.hero-copy, .hero-image, .about-content, .section-heading, .facility-card, .room-cta > div, .footer-top > div, .map-wrap'
);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

	revealTargets.forEach((target) => {
		target.classList.add('reveal-on-scroll');
		revealObserver.observe(target);
	});
}
