import * as motion from "motion/react-client";
import { useCallback, useRef, useState } from "react";
import Bubble from "../animation/Bubble";
import Button, { buttonType } from "../buttons/Button";
import Header, { headerType } from "../typography/Header";
import ImageSlider from "./ImageSlider";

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
        width: "50%"
    }
};

const extensionVariants = {
    horizontal: {
        expanded: {
            width: 0
        },
        collapsed: {
            width: "48%"
        }
    },
    vertical: {
        expanded: {
            height: 0
        },
        collapsed: {
            height: "auto"
        }
    }
}

const ExpandCard = ({ sliderClassName, containerClassName, pictures, references, extension = null, children, handler }) => {
    const [collapsed, setCollapsed] = useState(true);
    const cardRef = useRef();
    const expandHandler = useCallback(
        () => {
            setCollapsed(!collapsed);
            handler(!collapsed);
        },
        [collapsed, handler]
    );
    const previewHandler = useCallback(
        () => {
            if (!collapsed) {
                cardRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
            }

        },
        [collapsed]
    );
    return (
        <div ref={cardRef} className={`${containerClassName} comp-card w-auto lg:w-full max-w-fit lg:max-w-[1000px] items-center flex-col lg:flex-row overflow-hidden`}>
            <motion.div onAnimationComplete={previewHandler} variants={sliderVariants} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}
                className="flex flex-col items-center justify-start lg:min-w-[30%] min-w-full">
                <ImageSlider pictures={pictures} wrapperClassName={`max-w-[400px] ${sliderClassName}`} />
                <Bubble collapsed={collapsed}>
                    <div className="util-spacing-t-sm flex items-center util-gap-sm flex-col">
                        <Header label={references.label} type={headerType.subheader} />
                        <div className="flex flex-wrap justify-center util-gap-sm">
                            {references.items}
                        </div>
                    </div>
                </Bubble>
            </motion.div>
            <div className="lg:w-[50%] lg:util-spacing-l lg:pt-0 util-spacing-t flex flex-row flex-nowrap self-stretch items-center flex-grow">
                {
                    extension !== null &&
                    <motion.div className="hidden lg:block" variants={extensionVariants.horizontal} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}>
                        <Bubble className="util-spacing-l-sm flex items-center justify-center" collapsed={!collapsed} initial="expanded">
                            {extension}
                        </Bubble>
                    </motion.div>
                }
                <motion.div layout="" style={{ justifyContent: collapsed ? "center" : "space-between" }}
                    variants={contentVariants}
                    initial={"collapsed"}
                    animate={collapsed ? "collapsed" : "expanded"}
                    className={`flex-grow flex self-stretch flex-col flex-wrap items-center util-gap-sm`}>
                    <motion.div className="justify-self-center flex flex-col justify-center items-center util-gap-sm">
                        {children}
                    </motion.div>
                    {
                        extension !== null &&
                        <motion.div className="block lg:hidden" variants={extensionVariants.vertical} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}>
                            <Bubble className="flex items-center justify-center" collapsed={!collapsed} initial="expanded">
                                {extension}
                            </Bubble>
                        </motion.div>
                    }
                    <motion.div className={`items-stretch justify-center flex ${collapsed ? "flex-col" : "flex-row"} lg:flex-col util-gap-sm`}>
                        <Button className="text-nowrap" label="buy-tickets" />
                        <Button className="text-nowrap" type={buttonType.yellow} label={collapsed ? "see-more" : "collapse"} onClick={expandHandler} />
                    </motion.div>
                </motion.div>
                
            </div>
        </div>
    ); 
};

export default ExpandCard;