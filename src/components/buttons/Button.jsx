import useTranslator from "../../hooks/useTranslator";

const Button = ({ label }) => {
    const translator = useTranslator();
    return (
        <button className="comp-button">{translator(label)}</button>
    );
}

export default Button;