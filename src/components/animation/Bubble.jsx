import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { useEffect, useState } from "react";

const variants = {
    expanded: {
        opacity: 1,
        height: "auto",
        width: "auto"
    },
    collapsed: {
        opacity: 0,
        height: 0,
        width: 0
    }
};

const Bubble = ({ collapsed, children, completeHandler, className }) => {
    return (
        <AnimatePresence>
            {
                !collapsed &&
                <motion.div onAnimationComplete={completeHandler} className={className} variants={variants} initial="collapsed" exit="collapsed" >
                    {children}
                </motion.div>
            }
        </AnimatePresence>
    );
};

export default Bubble;