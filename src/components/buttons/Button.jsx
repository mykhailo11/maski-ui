import useTranslator from "../../hooks/useTranslator";

const Button = ({ label, onClick, className }) => {
    const translator = useTranslator();
    return (
        <button className={`${className} comp-button`} onClick={onClick}>{translator(label)}</button>
    );
}

export default Button;