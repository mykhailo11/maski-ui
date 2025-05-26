import { Link } from "react-router-dom";
import useTranslator from "../../hooks/useTranslator";

const Tab = ({ label, link }) => {
    const translator = useTranslator();
    return (
        <div className="uppercase text-2xl util-highlight font-semibold">
            <Link to={link}>{translator(label)}</Link>
        </div>
    )
};

export default Tab;