const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

const smoothLinks = document.querySelectorAll('a[href^="#"]');
for (const link of smoothLinks) {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            event.preventDefault();
            document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('open');
        }
    });
}
