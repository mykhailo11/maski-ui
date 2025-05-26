import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";

const variants = {
    expanded: {
        opacity: 1,
        height: "auto",
        // width: "auto",
        scale: 1
    },
    collapsed: {
        opacity: 0,
        height: 0,
        // width: 0,
        scale: 0
    }
};

const Bubble = ({ collapsed, children, className, initial = "collapsed" }) => {
    return (
        <AnimatePresence>
            {
                !collapsed &&
                <motion.div className={className} variants={variants} initial={initial} animate="expanded" exit="collapsed" >
                    {children}
                </motion.div>
            }
        </AnimatePresence>
    );
};

export default Bubble;