window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const particles = document.getElementById('particles-js');
    const scrollPos = window.scrollY;

    if(navbar) {
        if (scrollPos > 50) navbar.classList.add('shadow-lg', 'bg-black/95');
        else navbar.classList.remove('shadow-lg', 'bg-black/60');
    }

    if (scrollPos > 200) particles.style.opacity = '0.3';
    else particles.style.opacity = '1';
});