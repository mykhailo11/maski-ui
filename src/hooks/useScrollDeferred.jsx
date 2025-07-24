import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const useScrollDeferred = (loaded, dependencies = []) => {
    const { hash } = useLocation();
    useEffect(
        () => {
            console.log(loaded);
            if (loaded) {
                hash && document.querySelector(hash)?.scrollIntoView({ block: "center", behavior: "smooth" });
            }
        },
        [hash, loaded, ...dependencies]
    )
};

export default useScrollDeferred;