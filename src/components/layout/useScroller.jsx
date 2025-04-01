import { useCallback, useLayoutEffect, useRef, useState } from "react";

const useScroller = ({ fraction = 1.0, min = 0, snap = false }) => {
    const scrollerRef = useRef();
    const [width, setWidth] = useState(0);
    useLayoutEffect(
        () => {
            const resizeObserver = new ResizeObserver(() => setWidth(scrollerRef.current?.offsetWidth ?? 0));
            resizeObserver.observe(scrollerRef?.current);
            return () => scrollerRef.current ?? resizeObserver.unobserve(scrollerRef.current);
        },
        []
    );
    const scroller = useCallback(
        (direction) => {
            const offset = direction * Math.max(fraction * width, min);
            const scroll = scrollerRef.current?.scrollLeft;
            const slider = scroll / width;
            const value = offset + (snap ? Math.round(slider) * width : scroll);
            scrollerRef
                .current?.scroll({ left: value, behavior: "smooth" });
        },
        [width]
    );
    return {
        scrollerRef,
        scroller
    }
};

export default useScroller;