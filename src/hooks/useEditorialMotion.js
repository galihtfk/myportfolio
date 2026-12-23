import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useEditorialMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    // ================================================================
    // 0. SMOOTH INERTIA SCROLL (Lenis synced 1:1 with GSAP ScrollTrigger)
    // ================================================================
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);

    // Smoothly handle internal #anchor links via Lenis
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (!targetEl) return;
      e.preventDefault();
      lenis.scrollTo(targetEl, { duration: 1.1 });
    };
    document.addEventListener('click', handleAnchorClick);

    // Pause Lenis background scroll whenever a modal locks body overflow
    const bodyObserver = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    const ctx = gsap.context(() => {
      // ================================================================
      // 1. HOME ENTRANCE — Tactile Paper-Cutout Assembly (Inner Elements)
      // ================================================================
      const enterTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.08,
      });

      const unBuildingIn = root.querySelector('[data-hero-enter="un-building"]');
      const buildingIn = root.querySelector('[data-hero-enter="building"]');
      const wordTopIn = root.querySelector('[data-hero-enter="word-top"]');
      const portraitIn = root.querySelector('[data-hero-enter="portrait"]');
      const wordBottomIn = root.querySelector('[data-hero-enter="word-bottom"]');
      const metaIn = root.querySelectorAll('[data-hero-enter="meta"]');

      if (buildingIn) {
        enterTl.fromTo(
          buildingIn,
          { x: -72, y: 28, rotationZ: -8.5, scale: 1.04, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotationZ: -2,
            scale: 1,
            opacity: 1,
            duration: 0.82,
            ease: 'back.out(1.22)',
          },
          0.14
        );
      }

      if (unBuildingIn) {
        enterTl.fromTo(
          unBuildingIn,
          { x: 72, y: 28, rotationZ: 7.5, scale: 1.04, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotationZ: 2,
            scale: 1,
            opacity: 1,
            duration: 0.82,
            ease: 'back.out(1.22)',
          },
          0.18
        );
      }

      if (wordTopIn) {
        enterTl.fromTo(
          wordTopIn,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.72, ease: 'power4.out' },
          0.05
        );
      }

      if (portraitIn) {
        // Paper photo cutout lifting down onto the page with 3D paper-unfold settle
        enterTl.fromTo(
          portraitIn,
          {
            y: 52,
            scale: 1.08,
            rotationZ: -4.2,
            rotationX: 16,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            rotationZ: 0,
            rotationX: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'back.out(1.28)',
          },
          0.2
        );
      }

      if (wordBottomIn) {
        // Cutout sticker headline ("Policy Analyst") pasting crisply over the lower portrait
        enterTl.fromTo(
          wordBottomIn,
          {
            y: 36,
            scale: 1.13,
            rotationZ: 3.4,
            rotationX: -20,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            rotationZ: 0,
            rotationX: 0,
            opacity: 1,
            duration: 0.62,
            ease: 'back.out(1.55)',
          },
          0.42
        );
      }

      if (metaIn.length > 0) {
        enterTl.fromTo(
          metaIn,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
          0.6
        );
      }

      // ================================================================
      // 2. HOME SCROLL-EXIT — Multi-Plane Paper Peel & Lift (Outer Wrappers)
      // ================================================================
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      const wordTopOut = root.querySelector('[data-hero-exit="word-top"]');
      const buildingOut = root.querySelector('[data-hero-exit="building"]');
      const unBuildingOut = root.querySelector('[data-hero-exit="un-building"]');
      const portraitOut = root.querySelector('[data-hero-exit="portrait"]');
      const wordBottomOut = root.querySelector('[data-hero-exit="word-bottom"]');
      const metaOut = root.querySelectorAll('[data-hero-exit="meta"]');

      if (buildingOut) {
        // Left B&W building paper cutout peels outward left as page scrolls
        exitTl.to(
          buildingOut,
          {
            x: -95,
            y: -48,
            rotationZ: -7.5,
            scale: 0.94,
            ease: 'none',
          },
          0
        );
      }

      if (unBuildingOut) {
        // Right UN building + blue flag paper cutout peels symmetrically outward right
        exitTl.to(
          unBuildingOut,
          {
            x: 95,
            y: -48,
            rotationZ: 6.5,
            scale: 0.94,
            ease: 'none',
          },
          0
        );
      }

      if (wordTopOut) {
        exitTl.to(
          wordTopOut,
          { y: -105, scale: 0.94, opacity: 0.15, ease: 'none' },
          0
        );
      }

      if (portraitOut) {
        // Solid opaque photo-paper cutout lifts & tilts left off the desk (no ghostly transparency!)
        exitTl.to(
          portraitOut,
          {
            y: -75,
            x: -24,
            rotationZ: -6,
            rotationX: 12,
            scale: 0.94,
            ease: 'none',
          },
          0
        );
      }

      if (wordBottomOut) {
        // Solid opaque "Policy Analyst" paper sticker peels right & upward in counter-tilt
        exitTl.to(
          wordBottomOut,
          {
            y: -130,
            x: 34,
            rotationZ: 5.2,
            rotationX: -10,
            scale: 0.96,
            ease: 'none',
          },
          0
        );
      }

      if (metaOut.length > 0) {
        exitTl.to(
          metaOut,
          { y: -26, opacity: 0, ease: 'none' },
          0
        );
      }

      // ================================================================
      // 3. VOX DARK ARCHIVAL BACKDROP & FLOATING CUTOUTS PARALLAX
      // ================================================================
      const darkBg = root.querySelector('[data-dark-parallax]');
      if (darkBg) {
        gsap.fromTo(
          darkBg,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: darkBg.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      root.querySelectorAll('[data-sticker-float]').forEach((el) => {
        const dy = parseFloat(el.getAttribute('data-sticker-float')) || 12;
        gsap.fromTo(
          el,
          { y: dy },
          {
            y: -dy,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // 4. Perspective Highlighter Sweep (Warm Yellow Wash on Editorial Paper)
      root.querySelectorAll('[data-highlight-bar="true"]').forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      // 5. Serene Editorial Content Reveals
      root.querySelectorAll('[data-reveal-card="true"]').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      bodyObserver.disconnect();
      gsap.ticker.remove(tickLenis);
      lenis.destroy();
      ctx.revert();
    };
  }, [rootRef]);
}
