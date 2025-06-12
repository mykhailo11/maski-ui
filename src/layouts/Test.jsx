import { useState } from "react";
import placeholder from "../assets/img-placeholder.svg";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";

const sliderVariants = {
    collapsed: {
        minWidth: "30%",
        width: "30%",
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
        opacity: 0,
    },
    expanded: {
        height: "auto",
        opacity: 1,
        transition: {
            delay: 0.3,
        }
    }
};

const widthVariants = {
    collapsed: {
        width: 0, 
        opacity: 0,
    },
    expanded: {
        width: "auto",
        opacity: 1
    }
};

const Test = () => {
    const [collapsed, setCollapsed] = useState(true);

    

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <div className="max-w-[500px] p-4 border border-slate-300 rounded-xl flex">
                <motion.div className="self-start overflow-hidden" variants={sliderVariants} initial="collapsed" animate={collapsed ? "collapsed" : "expanded"}>
                    <img src={placeholder} />
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div layout="preserve-aspect" variants={referencesVariants} initial="collapsed" animate="expanded" exit="collapsed" className="">
                                <div className="pt-3">
                                    <h2 className="text-xl text-center">References</h2>
                                    <div className="flex gap-3 flex-wrap justify-center pt-3">
                                        <img className="w-14" src={placeholder} />
                                        <img className="w-14" src={placeholder} />
                                        <img className="w-14" src={placeholder} />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
                
                <div className={`flex-grow px-3 flex flex-col ${collapsed ? "justify-center" : ""}`}>
                    <h1 className="text-3xl">Some Title</h1>
                    <motion.div variants={heightVariants} initial="expanded" animate={collapsed ? "expanded" : "collapsed"} className="overflow-hidden">
                        <div className="pt-3">Some Schedule</div>
                    </motion.div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                variants={heightVariants}
                                initial="collapsed"
                                animate="expanded"
                                exit="collapsed"
                                className="overflow-hidden flex flex-col flex-grow justify-between">
                                <div className="pt-3">
                                    Another content that is shown when expanded. This can be a longer description or additional information about the item. It can include more details, images, or any other relevant content that enhances the user experience when they choose to expand the view. 
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="text-center border p-2 hover:bg-slate-400">
                                        Buy
                                    </div>
                                    <div className="text-center border p-2 hover:bg-slate-400" onClick={() => setCollapsed(!collapsed)}>
                                        Expand
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                
                {collapsed && (
                    <div className="min-w-fit overflow-hidden flex flex-col items-stretch justify-center gap-3">
                        <div className="text-center border p-2 hover:bg-slate-400">
                            Buy
                        </div>
                        <div className="text-center border p-2 hover:bg-slate-400" onClick={() => setCollapsed(!collapsed)}>
                            Expand
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
};

export default Test;