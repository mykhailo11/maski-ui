import { useEffect, useState } from "react";

const useDataFetch = (url, mapping) => {
    const [state, setState] = useState({ loaded: false, collection: [] });
    useEffect(
        () => {
            setState({ loaded: false, collection: [] });
            fetch(`${url}?page=-1&size=-1`)
                .then(response => response.json())
                .then(data => setState({ loaded: true, collection: mapping?.(data) ?? data }))
                .catch(console.error);
        },
        [url, mapping]
    );
    return state;
};

export default useDataFetch;