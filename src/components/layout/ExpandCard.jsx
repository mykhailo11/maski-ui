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
        width: "100%"
    },
    collapsed: {
        width: "70%"
    }
};

const extensionVariants = {
    expanded: {
        width: 0
    },
    collapsed: {
        width: "30%"
    }
}

const ExpandCard = ({ containerClassName, pictures, references, extension = null, children, handler }) => {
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
        () => {
            if (!collapsed) {
                cardRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
            }
        },
        [collapsed]
    );
    return (
        <div ref={cardRef} className={`${containerClassName} border util-spacing-sm w-full max-w-[400px] lg:max-w-[1000px] items-center flex flex-col lg:flex-row overflow-hidden`}>
            <motion.div onAnimationComplete={scrollHandler} variants={sliderVariants} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}
                className="flex flex-col items-center justify-start lg:min-w-[30%] min-w-full"
                style={sliderVariants.collapsed}>
                <Slider items={pictures.map((item, index) => <Image key={index} image={item} className="h-full object-cover aspect-[3/2]" />)} />
                <Bubble collapsed={collapsed}>
                    <div className="util-spacing-t-sm flex items-center util-gap-sm flex-col flex-wrap">
                        <Header label={references.label} type={headerType.subheader} />
                        <div className="flex util-gap-sm">
                            {references.items}
                        </div>
                    </div>
                </Bubble>
            </motion.div>
            <div className="lg:w-[50%] lg:util-spacing-l lg:pt-0 util-spacing-t flex flex-row flex-nowrap self-stretch items-center flex-grow">
                <motion.div layout="position" style={{ justifyContent: collapsed ? "center" : "space-between" }}
                    variants={contentVariants}
                    initial={"collapsed"}
                    animate={collapsed ? "collapsed" : "expanded"}
                    className={`flex-grow flex self-stretch flex-col flex-wrap items-center util-gap-sm`}>
                    <motion.div className="justify-self-center flex flex-col justify-center items-center util-gap-sm">
                        {children}
                    </motion.div>
                    <div className={`w-full flex-row self-end justify-center items-stretch lg:items-stretch flex util-gap-sm`}>
                        <Button className="text-nowrap" label={collapsed ? "see-more" : "collapse"} onClick={expandHandler} />
                        <Button className="text-nowrap" label="buy-tickets" />
                    </div>
                </motion.div>
                {
                    extension !== null &&
                    <motion.div variants={extensionVariants} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}>
                        <Bubble className="util-spacing-l-sm flex items-center justify-center" collapsed={!collapsed}>
                            {extension}
                        </Bubble>
                    </motion.div>
                }
            </div>
        </div>
    ); 
};

export default ExpandCard;