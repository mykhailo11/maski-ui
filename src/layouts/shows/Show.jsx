import { useCallback, useEffect, useRef, useState } from "react";
import * as motion from "motion/react-client";
import Slider from "../../components/layout/Slider";
import Image from "../../components/image/Image";
import Header, { headerType } from "../../components/typography/Header";
import Button from "../../components/buttons/Button";
import Bubble from "../../components/animation/Bubble";
import Profile from "../../components/image/Profile";
import { AnimatePresence } from "motion/react";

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

const textVariants = {
    fade: {
        opacity: 0,
        height: 0
    },
    normal: {
        opacity: 1,
        height: "auto"
    }
};

const Show = ({ show }) => {
    const [collapsed, setCollapsed] = useState(true);
    const [fade, setFade] = useState(false);
    const showRef = useRef();
    const scrollHandler = useCallback(
        () => {
            if (!collapsed && !fade) {
                console.log("scrolling")
                showRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
            }
        },
        [collapsed, fade]
    );
    const expandHandler = useCallback(
        () => {
            setCollapsed(!collapsed);
            setFade(true);
        },
        [collapsed]
    );
    return (
        <div ref={showRef} className="border util-spacing-sm w-full max-w-[1000px] items-center flex flex-row util-gap overflow-hidden">
            <motion.div
                className="flex flex-col items-center justify-start"
                variants={sliderVariants}
                initial={"collapsed"}
                animate={collapsed ? "collapsed" : "expanded"}>
                <Slider items={[show.logo, show.logo, show.logo].map((item, index) => <Image key={index} image={item} className="h-full object-cover aspect-[3/2]" />)} />
                <Bubble collapsed={collapsed}>
                    <div className="util-spacing-top-sm flex items-center util-gap-sm flex-col flex-wrap">
                        <Header label="actors" type={headerType.subheader} />
                        <div className="flex util-gap-sm">
                            {
                                show.actors.map(
                                    (item, index) => <Profile key={index}
                                        textClassName="text-nowrap"
                                        pictureClassName="w-20"
                                        picture={item.picture}
                                        title={item.fullName} />
                                )
                            }
                        </div>
                    </div>
                </Bubble>
            </motion.div>
            <motion.div onAnimationComplete={() => setFade(false)} layout="position" style={{ justifyContent: collapsed ? "center" : "space-between" }}
                variants={contentVariants}
                initial={"collapsed"}
                animate={collapsed ? "collapsed" : "expanded"}
                className="flex self-stretch flex-col flex-wrap items-center util-gap-sm">
                <div className="justify-self-center flex flex-col justify-center items-center util-gap-sm">
                    <Header label={show.title} type={headerType.subheader} />
                    <AnimatePresence>
                        {
                            !fade &&
                            <motion.p onAnimationComplete={scrollHandler} variants={textVariants} initial="normal" exit="fade">
                                {collapsed ? show.description : show.longDescription}
                            </motion.p>
                        }
                    </AnimatePresence>
                </div>
                <div className={`w-full flex-row self-end justify-center items-stretch lg:items-stretch flex util-gap-sm`}>
                    <Button className="text-nowrap" label={collapsed ? "see-more" : "collapse"} onClick={expandHandler} />
                    <Button className="text-nowrap" label="buy-tickets"/>
                </div>
            </motion.div>
        </div>
    );
};

export default Show;