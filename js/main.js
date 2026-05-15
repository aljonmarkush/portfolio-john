// 1. Initialize Smooth Scroll (Lenis)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

// 3. Hero Entrance Animation
gsap.from(".hero-title", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    delay: 0.5
});

// 4. Lava Blob System (Background Effect)
const flameContainer = document.getElementById('flame-particles');
const colors = ['#ff4d00', '#8a4fff', '#ff9d00', '#4e00ff'];

function createLavaBlob() {
    if (!flameContainer) return;

    const blob = document.createElement('div');
    blob.classList.add('fire-blob');
    
    const size = Math.random() * 400 + 300; 
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    blob.style.width = `${size}px`;
    blob.style.height = `${size * 0.7}px`;
    blob.style.background = color;
    blob.style.left = `${Math.random() * 100}%`;
    blob.style.bottom = `-${size / 4}px`;

    flameContainer.appendChild(blob);

    gsap.to(blob, {
        x: '+=200',
        y: -200,
        scale: 1.5,
        opacity: 0,
        duration: Math.random() * 4 + 4,
        ease: "sine.inOut",
        onComplete: () => blob.remove()
    });
}

// Generate blobs periodically
setInterval(createLavaBlob, 500);

// 5. Marquee Scroll Animations
// Top Track moves Left
gsap.to(".top-track .marquee-content", {
    xPercent: -50,
    ease: "none",
    scrollTrigger: {
        trigger: ".marquee-container",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
    }
});

// Bottom Track moves Right
gsap.from(".bottom-track .marquee-content", {
    xPercent: -50,
    ease: "none",
    scrollTrigger: {
        trigger: ".marquee-container",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
    }
});

// 6. About Section Reveal
gsap.from(".about-image-wrapper", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 60%",
    },
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: "expo.out"
});

gsap.from(".about-content", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 60%",
    },
    x: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
});

// 7. Scrollytelling (Horizontal Work Section)
const track = document.querySelector('.work-horizontal-track');
const workSection = document.querySelector('.work-scrolly');

if (track && workSection) {
    // We calculate the move distance: Total width of track MINUS the visible screen width
    // We add a small offset (5vw) to match your CSS padding-left
    const getScrollAmount = () => {
        let trackWidth = track.scrollWidth;
        return -(trackWidth - window.innerWidth);
    };

    gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
            trigger: ".work-scrolly",
            start: "top top",
            // This 'end' value controls how long the section stays pinned.
            // Using '+=' makes it relative to the start.
            end: () => `+=${track.scrollWidth}`, 
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true, // Crucial for responsive resizing
        }
    });
}
// 8. Case Study Button Interactions
const workItems = document.querySelectorAll('.work-item');

workItems.forEach(item => {
    const btn = item.querySelector('.case-study-btn');
    
    // Initial State
    gsap.set(btn, { opacity: 0.6, y: 10 });

    item.addEventListener('mouseenter', () => {
        gsap.to(btn, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out"
        });
    });

    item.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            opacity: 0.6,
            y: 10,
            duration: 0.4,
            ease: "power2.in"
        });
    });
});
// 9. Magnetic Text Animation for "Let's Connect"
const magneticWrap = document.querySelector('.magnetic-wrap');
const magneticText = document.querySelector('.contact-title');

if (magneticWrap && magneticText) {
    magneticWrap.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = magneticWrap.getBoundingClientRect();
        
        // Calculate center of the element
        const x = e.clientX - (left + width / 2);
        const y = e.clientY - (top + height / 2);

        // Move the text (multipliers control intensity)
        gsap.to(magneticText, {
            x: x * 0.4, 
            y: y * 0.4,
            duration: 0.6,
            ease: "power2.out"
        });
    });

    magneticWrap.addEventListener('mouseleave', () => {
        // Snap back to center
        gsap.to(magneticText, {
            x: 0,
            y: 0,
            duration: 1,
            ease: "elastic.out(1, 0.3)"
        });
    });
}
// Add to your global.js or at the bottom of every page
document.addEventListener("DOMContentLoaded", () => {
    // We use 'load' instead of 'DOMContentLoaded' to wait for images/fonts
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        
        // Short timeout to allow the "Slide" animation to be seen
        setTimeout(() => {
            document.body.classList.add('loaded');
            document.body.classList.remove('loading');
        }, 1000); 
    });
});
// Smooth Page Exit
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        
        // Only trigger for internal links, not external ones or # anchors
        if (href && !href.startsWith('http') && !href.startsWith('#')) {
            e.preventDefault();
            document.body.classList.remove('loaded');
            document.body.classList.add('loading');
            
            setTimeout(() => {
                window.location.href = href;
            }, 500); // Matches the CSS transition time
        }
    });
});