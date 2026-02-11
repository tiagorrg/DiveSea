import { useCallback, useEffect } from 'react';

type Ref<T> = {
    current: T | null;
};

type Options = {
    infinite?: boolean;
    duplicates?: number;
};

export function useHorizontalScroll(
    containerRef: Ref<HTMLElement | null>,
    contentRef?: Ref<HTMLElement | null>,
    options: Options = {}
) {
    const { infinite = false, duplicates = 2 } = options;

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handler = (e: WheelEvent) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                container.scrollLeft += e.deltaY;
                e.preventDefault();
            }
        };

        container.addEventListener('wheel', handler as EventListener, { passive: false });

        return () => {
            try { container.removeEventListener('wheel', handler as EventListener); } catch (e) {}
        };
    }, [containerRef]);

    const isOverflowing = useCallback(() => {
        const container = containerRef.current;
        const content = contentRef ? contentRef.current : container?.firstElementChild as HTMLElement | null;
        if (!container || !content) return false;
        return content.scrollWidth > container.clientWidth;
    }, [containerRef, contentRef]);

    const scrollNext = useCallback(() => {
        const container = containerRef.current;
        if (!container) return;
        container.scrollBy({ left: Math.floor(container.offsetWidth * 0.8), behavior: 'smooth' });
    }, [containerRef]);

    const scrollPrev = useCallback(() => {
        const container = containerRef.current;
        if (!container) return;
        container.scrollBy({ left: -Math.floor(container.offsetWidth * 0.8), behavior: 'smooth' });
    }, [containerRef]);

    useEffect(() => {
        if (!infinite) return;
        const container = containerRef.current;
        const content = contentRef?.current ?? null;
        if (!container || !content) return;

        const setToMiddle = () => {
            const originalWidth = content.scrollWidth / duplicates;
            container.scrollLeft = originalWidth;
        };

        let initTimer = window.setTimeout(() => setToMiddle(), 50);

        let rafId: number | null = null;
        const onScroll = () => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const originalWidth = content.scrollWidth / duplicates;
                if (originalWidth === 0) return;
                if (container.scrollLeft <= 0) {
                    container.scrollLeft += originalWidth;
                } else if (container.scrollLeft >= originalWidth * (duplicates - 0)) {
                    container.scrollLeft -= originalWidth;
                }
            });
        };

        container.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            clearTimeout(initTimer);
            container.removeEventListener('scroll', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [infinite, duplicates, containerRef, contentRef]);

    const getDisplayed = useCallback((items: any[]) => {
        if (!infinite) return items;
        if (!Array.isArray(items) || items.length === 0) return [];
        const arr = [] as any[];
        for (let i = 0; i < duplicates; i++) arr.push(...items);
        return arr;
    }, [infinite, duplicates]);

    return { scrollNext, scrollPrev, isOverflowing, getDisplayed };
}

export default useHorizontalScroll;
