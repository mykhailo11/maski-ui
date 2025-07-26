import { a } from "motion/react-client";
import useTranslator from "../../hooks/useTranslator";

export const buttonType = {
    default: "bg-[var(--clr-red)] text-white hover:bg-white border border-[var(--clr-red)] hover:text-[var(--clr-red)]",
    yellow: "bg-[var(--clr-yellow)] text-black hover:bg-white border border-[var(--clr-yellow)] hover:text-[var(--clr-yellow)]"
};

const Button = ({ label, onClick, className, type, link, blank = true, disabled = false }) => {
    const translator = useTranslator();
    return (
        <a className="block" target={blank ? '_blank' : '_self'} href={link}><button disabled={disabled} className={`${className} ${type ?? buttonType.default} comp-button w-full`} onClick={onClick}>{translator(label)}</button></a>
    );
}

export default Button;