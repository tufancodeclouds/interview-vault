"use client";

import { Provider } from "react-redux";

import {
    store,
    persistor,
} from "@/redux/store";

import { PersistGate } from "redux-persist/integration/react";
import Loader from "@/components/loader/Loader";

export default function ReduxProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Provider store={store}>
            <PersistGate
                loading={<Loader />}
                persistor={persistor}
            >
                {children}
            </PersistGate>
        </Provider>
    );
}