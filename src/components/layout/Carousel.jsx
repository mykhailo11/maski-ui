import { useCallback, useLayoutEffect, useRef, useState } from "react";
import arrowRight from "../../assets/icons/dark/chevron-right.svg";
import arrowLeft from "../../assets/icons/dark/chevron-left.svg";

const Carousel = ({ items, id, containerClassName, itemClassName }) => {
    const carouselRef = useRef();
    const [ width, setWidth ] = useState(0);
    useLayoutEffect(
        () => {
            const resizeHandler = () => setWidth(carouselRef.current?.scrollWidth ?? 0);
            window.addEventListener("resize", resizeHandler);
            resizeHandler();
            return () => window.removeEventListener("resize", resizeHandler);
        },
        []
    );
    const scroller = useCallback(
        (direction) => carouselRef.current?.scrollBy({ left: direction * Math.max(width * 0.3, 100), behavior: "smooth" }),
        [width, items]
    );
    return (
        <div id={id} className="w-full flex flex-row util-gap-sm justify-center flex-grow">
            <img src={arrowLeft} className="lg:block hidden" onClick={() => scroller(-1)} />
            <div className={`${containerClassName} util-switch util-gap-sm items-center carousel`} ref={carouselRef}>
                {items.map((item, index) => <div id={`${id}-${index}`} className={`${itemClassName} carousel-item`} key={index}>{item}</div>)}
            </div>
            <img src={arrowRight} className="lg:block hidden" onClick={() => scroller(1)} />
        </div>
    )
};

export default Carousel;