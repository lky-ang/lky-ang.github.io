document.getElementById('copyright-year').textContent = new Date().getFullYear();

// ===== Navigation Toggle (Mobile) =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    const expanded = navMenu.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', String(expanded));
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// ===== Active Nav Link Highlight =====
const navLinks = document.querySelectorAll('.nav-link');
const sectionElements = document.querySelectorAll('section[id]');

function highlightNavLink() {
    let currentSection = '';

    sectionElements.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

highlightNavLink();
