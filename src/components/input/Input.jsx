import { useCallback, useState } from "react";
import useTranslator from "../../hooks/useTranslator";

const Input = ({ type, name, value, placeholder, className }) => {
    const translator = useTranslator();
    const [current, setCurrent] = useState(value);
    return (
        type === "textarea" ?
        <textarea className={`${className} comp-textarea`} onChange={(event) => setCurrent(event.target.value)} placeholder={translator(placeholder)} type={type} name={name} value={current} /> :
        <input className={`${className} comp-input`} onChange={(event) => setCurrent(event.target.value)} placeholder={translator(placeholder)} type={type} name={name} value={current} />
    )
};

export default Input;