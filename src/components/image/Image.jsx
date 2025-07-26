import * as motion from "motion/react-client";
import { useEffect, useRef, useState } from "react";

const Image = ({ image, className, style, animateLoad = false }) => {
    const [loaded, setLoaded] = useState(!animateLoad ? 1 : 0);
    const ref = useRef();
    useEffect(
        () => {
            if (animateLoad) {
                setLoaded(ref.current?.complete ? 1 : 0);
            }
        },
        [image, animateLoad]
    );
    return (
        <motion.img ref={ref}
            animate={{ opacity: loaded }}
            initial={{ opacity: loaded }}
            src={image} key={image}
            className={`block ${className}`} style={style}
            alt="picture" onLoad={() => setLoaded(1)} />
    );
};

export default Image;