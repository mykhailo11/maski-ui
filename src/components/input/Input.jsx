import { useCallback, useState } from "react";
import useTranslator from "../../hooks/useTranslator";

const Input = ({ type, name, value, placeholder, className, required = false }) => {
    const translator = useTranslator();
    const [current, setCurrent] = useState(value);
    return (
        type === "textarea" ?
        <textarea required={required} className={`${className} comp-textarea`} onChange={(event) => setCurrent(event.target.value)} placeholder={translator(placeholder)} type={type} name={name} value={current} /> :
        <input required={required} className={`${className} comp-input`} onChange={(event) => setCurrent(event.target.value)} placeholder={translator(placeholder)} type={type} name={name} value={current} />
    )
};

export default Input;