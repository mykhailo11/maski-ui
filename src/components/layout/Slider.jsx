import arrowRight from "../../assets/icons/dark/chevron-right.svg";
import arrowLeft from "../../assets/icons/dark/chevron-left.svg";
import useScroller from "./useScroller";

const Slider = ({ items, containerClassName, itemClassName, wrapperClassName, full=true }) => {
    const { scrollerRef, scroller } = useScroller({ fraction: 1.0, min: 100.0, snap: true });
    return (
        <div className={`${full ? "w-full" : ""} flex items-center relative ${wrapperClassName}`}>
            {
                items.length > 1 && (
                    <div className="px-4 absolute flex flex-row justify-between w-full">
                        <img src={arrowLeft} className="block rounded-full bg-[var(--clr-red)]" onClick={() => scroller(-1)} />
                        <img src={arrowRight} className="block rounded-full bg-[var(--clr-red)]" onClick={() => scroller(1)} />
                    </div>
                )
            }
            <div ref={scrollerRef} className={`${containerClassName} flex flex-row carousel`}>
                {items.map((item, index) => <div className={`${itemClassName} w-full carousel-item`} key={index}>{item}</div>)}
            </div>
        </div>
    );
};

export default Slider;