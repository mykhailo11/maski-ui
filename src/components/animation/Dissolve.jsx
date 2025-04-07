import * as motion from "motion/react-client";

const variants = {
    fade: {
        opacity: 0,
        height: 0
    },
    normal: {
        opacity: 1,
        height: "auto"
    }
};

const Dissolve = ({ controller }) => {
    const {getContent, content, fade} = controller;
    return (
        <motion.div transition={{ duration: 0.2 }} onAnimationComplete={(latest) => latest === "fade" && getContent()} variants={variants} initial="normal" animate={fade ? "fade" : "normal"}>
            {content}
        </motion.div>
    );
};

export default Dissolve;