import { useCallback, useState } from "react";

const useDissolve = (provider) => {
    const [state, setState] = useState({ fade: false, content: provider() });
    const contentResolver = useCallback(
        () => {
            console.log(state.fade);
            if (state.fade) {
                const content = provider();
                setState({ fade: false, content })
            }
        },
        [provider, state]
    )
    return {
        setContent: () => setState((value) => ({ ...value, fade: true })),
        getContent: contentResolver,
        ...state
    };
};

export default useDissolve;