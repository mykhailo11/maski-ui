import { useEffect, useState } from "react";

const useDataFetch = (url) => {
    const [state, setState] = useState(
        {
            loaded: false,
            collection: []
        }
    );
    useEffect(
        () => {
            fetch(`${url}?page=-1&size=-1`)
                .then(response => response.json())
                .then(data => setState((state) => ({  loaded: true, collection: data })))
        },
        []
    );
    return state;
};

export default useDataFetch;