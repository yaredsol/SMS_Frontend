import React, { useReducer, createContext, useContext } from "react";

import {
    initialState,
    AUTHENTICATION_REDUCER,
} from "../state/reducers/authenticationReducer";

const AuthStateContext = createContext({});
const AuthDispatchContext = createContext({});

export function useAuthState() {
    const context = useContext(AuthStateContext);
    if (context === undefined) {
        throw new Error("Some Error (pertaining to State ) within a AuthProvider");
    }

    return context;
}

export function useAuthDispatch() {
    const context = React.useContext(AuthDispatchContext);
    if (context === undefined) {
        throw new Error(
            "Some Error (pertaining to Dispach ) within a AuthProvider"
        );
    }

    return context;
}
//@ts-expect-error
export const AuthProvider = ({ children }) => {
    //@ts-expect-error
    const [user, dispatch] = useReducer(AUTHENTICATION_REDUCER, initialState);
    return (
        <AuthStateContext.Provider value={user}>
            <AuthDispatchContext.Provider value={dispatch}>
                {children}
            </AuthDispatchContext.Provider>
        </AuthStateContext.Provider>
    );
};
