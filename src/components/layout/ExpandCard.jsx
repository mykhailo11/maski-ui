import * as motion from "motion/react-client";
import { useCallback, useRef, useState } from "react";
import Slider from "./Slider";
import Bubble from "../animation/Bubble";
import Button from "../buttons/Button";
import Header, { headerType } from "../typography/Header";
import Image from "../image/Image";

const sliderVariants = {
    expanded: {
        width: "50%"
    },
    collapsed: {
        width: "30%"
    }
};

const contentVariants = {
    expanded: {
        width: "50%"
    },
    collapsed: {
        width: "70%"
    }
};

const ExpandCard = ({ containerClassName, pictures, references, children, handler }) => {
    const [collapsed, setCollapsed] = useState(true);
    const cardRef = useRef();
    const expandHandler = useCallback(
        () => {
            setCollapsed(!collapsed);
            handler(!collapsed);
        },
        [collapsed, handler]
    );
    const scrollHandler = useCallback(
        (latest) => {
            if (!collapsed) {
                cardRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
            }
        },
        [collapsed]
    );
    return (
        <div ref={cardRef} className={`${containerClassName} border util-spacing-sm w-full max-w-[1000px] items-center flex flex-row util-gap overflow-hidden`}>
            <motion.div onAnimationComplete={scrollHandler} variants={sliderVariants} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}
                className="flex flex-col items-center justify-start"
                style={sliderVariants.collapsed}>
                <Slider items={pictures.map((item, index) => <Image key={index} image={item} className="h-full object-cover aspect-[3/2]" />)} />
                <Bubble collapsed={collapsed}>
                    <div className="util-spacing-top-sm flex items-center util-gap-sm flex-col flex-wrap">
                        <Header label={references.label} type={headerType.subheader} />
                        <div className="flex util-gap-sm">
                            {references.items}
                        </div>
                    </div>
                </Bubble>
            </motion.div>
            <motion.div layout="position" style={{ justifyContent: collapsed ? "center" : "space-between" }}
                variants={contentVariants}
                initial={"collapsed"}
                animate={collapsed ? "collapsed" : "expanded"}
                className="flex self-stretch flex-col flex-wrap items-center util-gap-sm">
                <motion.div className="justify-self-center flex flex-col justify-center items-center util-gap-sm">
                    {children}
                </motion.div>
                <div className={`w-full flex-row self-end justify-center items-stretch lg:items-stretch flex util-gap-sm`}>
                    <Button className="text-nowrap" label={collapsed ? "see-more" : "collapse"} onClick={expandHandler} />
                    <Button className="text-nowrap" label="buy-tickets"/>
                </div>
            </motion.div>
        </div>
    ); 
};

export default ExpandCard;