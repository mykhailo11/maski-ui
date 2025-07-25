import { useEffect, useState } from "react";

const dataFetch = async (url, mapping) => {
    const result = { loaded: false, collection: [] };
    const response = await fetch(`${url}?page=-1&size=-1`);
    try {
        const data = await response.json();
        result.collection = mapping?.(data) ?? data;
        result.loaded = true;
    } catch (error) {
        console.error(error);
    }
    return result;
}

const useDataFetch = (url, mapping) => {
    const [state, setState] = useState({ loaded: false, collection: [] });
    useEffect(() => { dataFetch(url, mapping).then(setState) }, [url, mapping]);
    return state;
};

export default useDataFetch;