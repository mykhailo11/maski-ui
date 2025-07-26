import { useEffect, useState } from "react";
import { api } from "../service/Service";

const useContentFetch = (entityGroup) => {
    const [state, setState] = useState({ loaded: false });
    useEffect(
        () => {
            console.log("some")
            setState({ loaded: false });
            api.documents.getContent(entityGroup)
                .then(content => setState({ loaded: true, content }))
                .catch(console.error);
        },
        [entityGroup]
    );
    return state;
};

export default useContentFetch;