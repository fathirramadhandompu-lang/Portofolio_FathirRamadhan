const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

// 1. Observer untuk animasi geser ke kanan saat section terscroll
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active-section');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.classList.add('section-animate');
    sectionObserver.observe(section);
});

// 2. Observer untuk warna menu navigasi aktif
window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = 'var(--text-light)';
        link.style.textShadow = 'none';
        if (link.getAttribute('href').includes(current)) {
            link.style.color = 'var(--accent)';
            link.style.textShadow = '0 0 10px var(--accent-glow)';
        }
    });
});