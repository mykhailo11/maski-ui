import useTranslator from "../../hooks/useTranslator";

const Loading = ({ loaded, children, className }) => {
    const translator = useTranslator();
    return (
        <>
            { loaded ? children : <p className={className}>{translator("loading")}</p> }
        </>
    )
};

export default Loading;