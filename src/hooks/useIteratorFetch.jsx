import { useEffect, useState } from "react";
import properties from "../config/properties.json";

const useIteratorFetch = (ids, link, mapping) => {
    const [current, setCurrent] = useState(0);
    const [item, setItem] = useState({ loaded: false, item: null });
    useEffect(
        () => {
            if (ids.loaded) {
                setItem((state) => ({ item: state.item, loaded: false }));
                fetch(`${link}/${ids.collection[current]}`)
                    .then(response =>response.json())
                    .then(data => setItem({ loaded: true, item: mapping?.(data) ?? data }));
            }
        },
        [current, ids]
    );
    useEffect(
        () => {
            const intervalId = setInterval(
                () => setCurrent((state) => (state + 1) % ids.collection.length),
                properties.timeout
            );
            return () => clearInterval(intervalId);
        },
        [ids]
    );
    return item;
};

export default useIteratorFetch;