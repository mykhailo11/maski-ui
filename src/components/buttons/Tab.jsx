import { Link } from "react-router-dom";
import useTranslator from "../../hooks/useTranslator";

const Tab = ({ label, link, className }) => {
    const translator = useTranslator();
    return (
        <div className={`uppercase text-2xl ${link ? "util-highlight" : ""} font-semibold ${className}`}>
            <Link to={link}>{translator(label)}</Link>
        </div>
    )
};

export default Tab;