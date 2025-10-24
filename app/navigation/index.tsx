import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ListScreen } from "../presentation/screens/ListScreen";
import { DetailsScreen } from "../presentation/screens/DetailsScreen";
import type { RootStackParamList } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => (
    <Stack.Navigator
        screenOptions={{
            headerStyle: { backgroundColor: "#0f172a" },
            headerTintColor: "#fff",
        }}
    >
        <Stack.Screen
            name="List"
            component={ListScreen}
            options={{ title: "Characters" }}
        />
        <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{ title: "Details" }}
        />
    </Stack.Navigator>
);
