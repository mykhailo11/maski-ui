import arrowRight from "../../assets/icons/dark/chevron-right.svg";
import arrowLeft from "../../assets/icons/dark/chevron-left.svg";
import useScroller from "./useScroller";

const Slider = ({ items, containerClassName, itemClassName, wrapperClassName }) => {
    const { scrollerRef, scroller } = useScroller({ fraction: 1.0, min: 100.0, snap: true });
    return (
        <div className={`w-full flex items-center relative ${wrapperClassName}`}>
            <div className="absolute flex flex-row justify-between w-full">
                <img src={arrowLeft} className="block" onClick={() => scroller(-1)} />
                <img src={arrowRight} className="block" onClick={() => scroller(1)} />
            </div>
            <div ref={scrollerRef} className={`${containerClassName} flex flex-row carousel`}>
                {items.map((item, index) => <div className={`${itemClassName} w-full carousel-item`} key={index}>{item}</div>)}
            </div>
        </div>
    );
};

export default Slider;