import arrowRight from "../../assets/icons/dark/chevron-right.svg";
import arrowLeft from "../../assets/icons/dark/chevron-left.svg";
import useScroller from "./useScroller";

const Carousel = ({ items, containerClassName, itemClassName, rate = 0.5, iconClassName = "bg-[var(--clr-red)]" }) => {
    const { scrollerRef, scroller } = useScroller({ fraction: rate, min: 100.0 });
    return (
        <div className="w-full flex flex-row util-gap-sm">
            <img src={arrowLeft} className={`self-center size-12 lg:block hidden rounded-full ${iconClassName}`} onClick={() => scroller(-1)} />
            <div className={`${containerClassName} lg:justify-start justify-center flex lg:flex-nowrap flex-wrap util-gap-sm items-baseline carousel`} ref={scrollerRef}>
                {items.map((item, index) => <div className={`${itemClassName} carousel-item`} key={index}>{item}</div>)}
            </div>
            <img src={arrowRight} className={`self-center size-12 lg:block hidden rounded-full ${iconClassName}`} onClick={() => scroller(1)} />
        </div>
    )
};

export default Carousel;