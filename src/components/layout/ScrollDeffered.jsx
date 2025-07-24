import useScrollDeferred from "../../hooks/useScrollDeferred"

const ScrollDeffered = ({ children, loaded = true }) => {
    useScrollDeferred(loaded);
    return (
        <>{children}</>
    );
}

export default ScrollDeffered;