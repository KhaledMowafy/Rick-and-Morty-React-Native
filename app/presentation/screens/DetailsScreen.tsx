import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../types/navigation";
import type { Character } from "../../domain/entities/Character";
import { di } from "../../core/di";

export const DetailsScreen: React.FC<
    NativeStackScreenProps<RootStackParamList, "Details">
> = ({ route }) => {
    const [item, setItem] = useState<Character | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const run = async () => {
            setLoading(true);
            try {
                const res = await di.getCharacterById.execute(route.params.id);
                setItem(res);
            } finally {
                setLoading(false);
            }
        };
        run();
    }, [route.params.id]);

    if (loading || !item) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#0f172a",
                }}
            >
                <ActivityIndicator color="#60a5fa" />
            </View>
        );
    }

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: "#0f172a" }}
            contentContainerStyle={{ padding: 16 }}
        >
            <Image
                source={{ uri: item.image }}
                style={{ width: "100%", height: 280, borderRadius: 16 }}
            />
            <Text
                style={{
                    color: "white",
                    fontWeight: "800",
                    fontSize: 28,
                    marginTop: 12,
                }}
            >
                {item.name}
            </Text>
            <Text style={{ color: "#93c5fd", marginTop: 4 }}>
                {item.species} • {item.status}
            </Text>

            <View style={{ marginTop: 16, gap: 6 }}>
                <Text style={{ color: "#cbd5e1" }}>Gender: {item.gender}</Text>
                <Text style={{ color: "#cbd5e1" }}>Origin: {item.origin}</Text>
                <Text style={{ color: "#cbd5e1" }}>
                    Last known location: {item.location}
                </Text>
            </View>
        </ScrollView>
    );
};
