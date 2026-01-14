// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Floating Herbs Animation (Home)
gsap.to('.herb', {
    y: 'random(-20, 20)',
    x: 'random(-20, 20)',
    duration: 3,
    ease: 'power1.inOut',
    repeat: -1,
    yoyo: true,
    stagger: 0.5
});

// Scroll Reveals (About & Home)
gsap.utils.toArray('.reveal-section').forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Product Hover Effects
gsap.set('.product-card', { scale: 1 });
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => gsap.to(card, { scale: 1.05, duration: 0.3 }));
    card.addEventListener('mouseleave', () => gsap.to(card, { scale: 1, duration: 0.3 }));
});

// Modal Logic (Product Page)
function openModal(product) {
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');
    if (product === 'product1') {
        content.innerHTML = `
            <h2 class="text-2xl font-playfair mb-4">Herbal Glow Serum</h2>
            <p>Ingredients: Neem, Turmeric, Aloe Vera. Benefits: Deep hydration and natural glow.</p>
        `;
    } else {
        content.innerHTML = `
            <h2 class="text-2xl font-playfair mb-4">Ayurvedic Face Mask</h2>
            <p>Ingredients: Clay, Honey, Herbs. Benefits: Detoxification and balanced skin.</p>
        `;
    }
    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

// Mobile Menu Toggle
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}