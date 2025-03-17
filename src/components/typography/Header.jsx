import useTranslator from "../../hooks/useTranslator";

export const headerType = {
    title: "text-8xl",
    header: "text-6xl",
    subheader: "text-4xl"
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