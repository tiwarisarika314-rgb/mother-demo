const homeScreen = document.querySelector('#home-screen');
const menuScreen = document.querySelector('#menu-screen');
const audio = document.querySelector('#bg-song');

// Start Navigation
homeScreen.addEventListener('click', () => {
    audio.play().catch(() => {});
    gsap.to(homeScreen, { 
        y: -window.innerHeight, 
        duration: 1, 
        ease: "power2.inOut",
        onComplete: () => {
            homeScreen.classList.add('hidden');
            menuScreen.classList.remove('hidden');
            gsap.from(".menu-block", { y: 50, opacity: 0, stagger: 0.3, duration: 0.8 });
        }
    });
});

// Heart Animation Logic
function spawnHearts() {
    const container = document.querySelector('#heart-overlay');
    container.innerHTML = '';
    const heartTypes = ['❤️', '💖', '💗', '💕'];

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        container.appendChild(heart);

        gsap.to(heart, {
            y: -window.innerHeight - 100,
            x: "random(-40, 40)",
            opacity: "random(0.2, 0.7)",
            scale: "random(0.5, 1.5)",
            duration: "random(4, 7)",
            delay: Math.random() * 5,
            repeat: -1,
            ease: "none"
        });
    }
}

// Open Letter
document.querySelector('.letter-trigger').addEventListener('click', () => {
    const letter = document.querySelector('#letter-popup');
    letter.classList.remove('hidden');
    letter.querySelector('.letter-scroll-area').scrollTop = 0;
    
    gsap.from(".letter-card", { scale: 0.8, opacity: 0, duration: 0.6 });
    gsap.from(".big-side-rose", { x: 60, rotation: 15, opacity: 0, duration: 0.8, delay: 0.2 });
    spawnHearts();
});

// Open Memories
document.querySelector('.memories-trigger').addEventListener('click', () => {
    document.querySelector('#memories-popup').classList.remove('hidden');
    gsap.from(".mem-card", { opacity: 0, y: 50, stagger: 0.3, duration: 1 });
});

// Close Popups
document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const popup = e.target.closest('.popup');
        popup.classList.add('hidden');
    });
});