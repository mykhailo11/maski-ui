import useTranslator from "../../hooks/useTranslator";

export const buttonType = {
    default: "bg-[var(--clr-red)] text-white hover:bg-white border border-[var(--clr-red)] hover:text-[var(--clr-red)]",
    yellow: "bg-[var(--clr-yellow)] text-black hover:bg-white border border-[var(--clr-yellow)] hover:text-[var(--clr-yellow)]"
};

const Button = ({ label, onClick, className, type }) => {
    const translator = useTranslator();
    return (
        <button className={`${className} ${type ?? buttonType.default} comp-button`} onClick={onClick}>{translator(label)}</button>
    );
}

export default Button;