import { useSearchParams } from "react-router-dom"

const useParameters = () => {
    const [searchParams] = useSearchParams();
    return Object.fromEntries([...searchParams.entries()]);
};

export default useParameters;