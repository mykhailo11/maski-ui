import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";
import { useCallback, useRef } from "react";

const previewVariants = {
    collapsed: {
        minWidth: "35%",
        width: "35%",
        transition: {
            delay: 0.3,
        }
    },
    expanded: {
        minWidth: "40%",
        width: "40%"
    }
};

const referencesVariants = {
    collapsed: {
        height: 0
    },
    expanded: {
        height: "auto",
        transition: {
            delay: 0.3,
        }
    }
}

const heightVariants = {
    collapsed: {
        height: 0, 
        scale: 0,
        opacity: 0
    },
    expanded: {
        height: "auto",
        opacity: 1,
        scale: 1,
        transition: {
            delay: 0.3,
        }
    }
};

const ExpandCard2 = ({
    containerClassName="",
    contentClassName="",
    preview=(<></>),
    references=(<></>),
    title=(<></>),
    shortContent=(<></>),
    longContent=(<></>),
    collapsed,
    scrollOnExpand=true,
    children
}) => {
    const blockRef = useRef();
    const scrollHandler = useCallback(
        () => {
            if (!collapsed) {
                blockRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
            }

        },
        [collapsed]
    );
    return (
        <div ref={blockRef} className={`${containerClassName} flex flex-col md:flex-row`}>
            <motion.div
                className="hidden md:block self-start overflow-hidden"
                variants={previewVariants}
                initial="collapsed"
                animate={collapsed ? "collapsed" : "expanded"}>
                {preview}
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            layout="preserve-aspect"
                            variants={referencesVariants}
                            initial="collapsed"
                            animate="expanded"
                            exit="collapsed">
                            {references}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            <div className="block md:hidden overflow-hidden">
                {preview}
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            layout="preserve-aspect"
                            variants={referencesVariants}
                            initial="collapsed"
                            animate="expanded"
                            exit="collapsed">
                            {references}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className={`${contentClassName} items-center md:items-start flex-grow flex flex-col ${collapsed ? "justify-center" : ""}`}>
                {title}
                <motion.div
                    onAnimationComplete={() => scrollOnExpand && scrollHandler()}
                    variants={heightVariants}
                    initial="expanded"
                    animate={collapsed ? "expanded" : "collapsed"}
                    className="overflow-hidden">
                    {shortContent}
                </motion.div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            variants={heightVariants}
                            initial="collapsed"
                            animate="expanded"
                            exit="collapsed"
                            className="overflow-hidden flex-grow">
                            {longContent}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            {children}
        </div>
    )
};

export default ExpandCard2;