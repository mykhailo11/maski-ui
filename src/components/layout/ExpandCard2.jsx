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
        width: "40%",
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
        opacity: 0,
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
    id,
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
                blockRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
            }

        },
        [collapsed]
    );
    return (
        <div id={id} className={`${containerClassName} flex flex-col md:flex-row`}>
            <motion.div
                className={`hidden md:block justify-center ${collapsed ? 'self-center' : 'self-start'}`}
                variants={previewVariants}
                initial="collapsed"
                animate={collapsed ? "collapsed" : "expanded"}>
                {preview}
                {/* strange bug with animation not being performed */}
                <div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                layout="preserve-aspect"
                                variants={referencesVariants}
                                initial="collapsed"
                                animate="expanded"
                                className="overflow-hidden"
                                exit="collapsed">
                                {references}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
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

            <div ref={blockRef} className={`${contentClassName} items-center md:items-start flex-grow flex flex-col ${collapsed ? "justify-center" : ""}`}>
                {title}
                <motion.div
                    onAnimationComplete={() => scrollOnExpand && scrollHandler()}
                    variants={heightVariants}
                    initial="expanded"
                    animate={collapsed ? "expanded" : "collapsed"}
                    className="overflow-hidden text-ellipsis">
                    {shortContent}
                </motion.div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            variants={heightVariants}
                            initial="collapsed"
                            animate="expanded"
                            exit="collapsed"
                            className="overflow-hidden flex-grow w-full">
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