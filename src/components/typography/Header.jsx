import useTranslator from "../../hooks/useTranslator";

export const headerType = {
    title: "text-7xl comp-caption",
    header: "text-4xl",
    subheader: "text-3xl"
};

const Header = ({ label, type, className }) => {
    const translator = useTranslator();
    return (
        <div className={`${type} w-fit ${className}`}>
            {translator(label)}
        </div>
    );
}

export default Header;