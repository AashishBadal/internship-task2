import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverOptions {
    threshold?: number;
    root?: Element | null;
    rootMargin?: string;
}

/**
 * Custom hook for Intersection Observer API
 * Useful for lazy loading, infinite scroll, and viewport detection
 * 
 * @param options - Intersection Observer options
 * @returns [ref, isIntersecting] - Ref for target element and intersection state
 * 
 * @example
 * const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 });
 * 
 * return (
 *   <div ref={ref}>
 *     {isVisible && <LazyLoadedContent />}
 *   </div>
 * );
 */
export function useIntersectionObserver<T extends Element>(
    options: UseIntersectionObserverOptions = {}
): [React.RefObject<T>, boolean] {
    const { threshold = 0, root = null, rootMargin = '0px' } = options;

    const [isIntersecting, setIsIntersecting] = useState(false);
    const targetRef = useRef<T>(null);

    useEffect(() => {
        const target = targetRef.current;
        if (!target) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsIntersecting(entry.isIntersecting);
            },
            {
                threshold,
                root,
                rootMargin,
            }
        );

        observer.observe(target);

        // Cleanup
        return () => {
            if (target) {
                observer.unobserve(target);
            }
        };
    }, [threshold, root, rootMargin]);

    return [targetRef as React.RefObject<T>, isIntersecting];
}
