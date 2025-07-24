import { useEffect, useState } from "react";

const useDataFetch = (url, mapping) => {
    const [state, setState] = useState(
        {
            loaded: false,
            collection: []
        }
    );
    useEffect(
        () => {
            console.log("fetched")
            fetch(`${url}?page=-1&size=-1`)
                .then(response => response.json())
                .then(data => setState({ loaded: true, collection: mapping?.(data) ?? data }))
        },
        []
    );
    return state;
};

export default useDataFetch;