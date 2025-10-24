import React from "react";
import { Provider } from "react-redux";
import { SafeAreaView, StatusBar } from "react-native";
import { store } from "../store";
import { RootNavigator } from "../navigation";

export default function App() {
    return (
        <Provider store={store}>
                <StatusBar barStyle="light-content" />
                <SafeAreaView style={{ flex: 1, backgroundColor: "#0f172a" }}>
                    <RootNavigator />
                </SafeAreaView>
        </Provider>
    );
}
