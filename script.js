const cursor = document.querySelector('.cursor');
const cursorTrail = document.querySelector('.cursor-trail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX - 10 + 'px';
    cursor.style.top = mouseY - 10 + 'px';
});

function animateTrail() {
    trailX += (mouseX - trailX) * 0.1;
    trailY += (mouseY - trailY) * 0.1;
    
    cursorTrail.style.left = trailX - 7.5 + 'px';
    cursorTrail.style.top = trailY - 7.5 + 'px';
    cursorTrail.style.opacity = '0.5';
    
    requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('a, button, .photo-upload, .social-link').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursor.style.background = 'linear-gradient(135deg, #764ba2, #667eea)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    });
});

const photoInput = document.getElementById('photoInput');
const photoDisplay = document.getElementById('photoDisplay');
const photoUpload = document.querySelector('.photo-upload');

photoUpload.addEventListener('click', () => {
    photoInput.click();
});

photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            photoDisplay.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
        };
        reader.readAsDataURL(file);
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Animate child elements
            const children = entry.target.querySelectorAll('.section-title, .about-text, .stat-card, .profile-item, .timeline-item, .experience-card, .skill-card, .contact-text, .contact-item, .social-link');
            children.forEach(child => {
                child.classList.add('animate');
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.photo-section, .about, .profile, .education, .experience, .skills, .contact').forEach(section => {
    observer.observe(section);
});

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});