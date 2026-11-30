import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Content is visible by default, including when scripts or animations are unavailable.
const motion = gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)', () => {
    if (window.scrollY < 80) {
        gsap.from('.hero-copy > *, .hero-visual', {
            opacity: 0.55,
            y: 12,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'opacity,transform'
        });
    }

    gsap.utils.toArray('.work-item').forEach((item) => {
        ScrollTrigger.create({
            trigger: item,
            start: 'top 88%',
            once: true,
            onEnter: () => {
                // Never hide content before it reaches the viewport.
                gsap.fromTo(item, { opacity: 0.75, y: 10 }, {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power2.out',
                    clearProps: 'opacity,transform'
                });
            }
        });
    });
});
