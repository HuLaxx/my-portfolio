'use client';

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

/**
 * Rises content into place the first time it enters the viewport, then leaves it
 * alone. Content never fades or blurs out again while someone is reading or
 * scrolling back up.
 */
export const RevealOnScroll = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      // Start the rise slightly before the element is fully on screen so text
      // is settled by the time the eye reaches it.
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx(
        className,
        isVisible ? "reveal-visible" : "reveal-hidden"
      )}
      style={isVisible && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
