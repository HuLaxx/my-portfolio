'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export const SmoothScroll = ({ children }) => {
    useEffect(() => {
        // People who ask their OS for less motion get native scrolling.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            // Phones keep native touch scrolling: smoothing touch makes text keep
            // drifting after the finger lifts, which is hard to read.
            syncTouch: false,
        });

        let rafId = 0;
        function raf(time) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return children;
};
