// Initialize Animate On Scroll
AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-in-out'
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Change Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '15px 8%';
        nav.style.background = 'rgba(11, 11, 11, 0.95)';
    } else {
        nav.style.padding = '20px 8%';
        nav.style.background = 'rgba(11, 11, 11, 0.8)';
    }
});

document.addEventListener("DOMContentLoaded", function () {

    const menu = document.querySelector('#mobile-menu');
    const menuLinks = document.querySelector('.nav-links');

    if (menu) {
        menu.addEventListener('click', function () {
            menu.classList.toggle('is-active');
            menuLinks.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-links a').forEach(n =>
        n.addEventListener('click', () => {
            menu.classList.remove('is-active');
            menuLinks.classList.remove('active');
        })
    );

});



