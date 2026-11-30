import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Content is visible by default, including when scripts or animations are unavailable.
const motion = gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)', () => {
    if (window.scrollY < 80) {
        const hero = gsap.timeline({ defaults: { duration: 0.7, ease: 'power2.out' } });
        hero.from('.hero-copy > *', {
            opacity: 0.45,
            y: 24,
            stagger: 0.12,
            clearProps: 'opacity,transform'
        }).from('.hero-visual', {
            opacity: 0.5,
            y: 14,
            scale: 0.98,
            duration: 0.85,
            clearProps: 'opacity,transform'
        }, 0.12);
    }

    gsap.utils.toArray('.work-item').forEach((item) => {
        ScrollTrigger.create({
            trigger: item,
            start: 'top 88%',
            once: true,
            onEnter: () => {
                // Never hide content before it reaches the viewport.
                gsap.fromTo(item, { opacity: 0.5, y: 24 }, {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    clearProps: 'opacity,transform'
                });
            }
        });
    });
});
