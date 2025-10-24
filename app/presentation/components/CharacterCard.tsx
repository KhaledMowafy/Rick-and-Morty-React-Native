import React, { useState } from "react";
import {
    Image,
    Pressable,
    Text,
    View,
    LayoutAnimation,
    Platform,
    UIManager,
} from "react-native";
import type { Character } from "../../domain/entities/Character";

if (
    Platform.OS === "android" &&
    UIManager.setLayoutAnimationEnabledExperimental
) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const CharacterCard: React.FC<{
    data: Character;
    onPress(): void;
}> = ({ data, onPress }) => {
    const [expanded, setExpanded] = useState(false);

    const toggle = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded((prev) => !prev);
    };

    return (
        <View
            style={{
                marginHorizontal: 16,
                marginVertical: 8,
                borderRadius: 12,
                backgroundColor: "#111827",
                overflow: "hidden",
                borderWidth: 1,
                borderColor: "#1f2937",
            }}
            accessibilityLabel={`card-${data.id}`}
        >
            <Pressable
                onPress={onPress}
                style={{ flexDirection: "row", padding: 12, gap: 12 }}
            >
                <Image
                    source={{ uri: data.image }}
                    style={{
                        width: 72,
                        height: 72,
                        borderRadius: 12,
                        backgroundColor: "#0b1220",
                    }}
                />
                <View style={{ flex: 1 }}>
                    <Text
                        style={{
                            color: "white",
                            fontWeight: "700",
                            fontSize: 18,
                        }}
                        numberOfLines={1}
                    >
                        {data.name}
                    </Text>
                    <Text style={{ color: "#9ca3af", marginTop: 2 }}>
                        {data.species} • {data.status}
                    </Text>
                    <Text
                        style={{ color: "#9ca3af", marginTop: 2 }}
                        numberOfLines={1}
                    >
                        Last seen: {data.location}
                    </Text>
                </View>
                <Pressable
                    onPress={toggle}
                    accessibilityLabel={`quickview-${data.id}`}
                    hitSlop={8}
                    style={{ padding: 8 }}
                >
                    <Text style={{ color: "#93c5fd", fontWeight: "700" }}>
                        {expanded ? "Hide" : "Quick"}
                    </Text>
                </Pressable>
            </Pressable>

            {expanded && (
                <View
                    style={{ paddingHorizontal: 12, paddingBottom: 12, gap: 6 }}
                >
                    <Text style={{ color: "#cbd5e1" }}>
                        Origin: {data.origin}
                    </Text>
                    <Text style={{ color: "#cbd5e1" }}>
                        Gender: {data.gender}
                    </Text>
                </View>
            )}
        </View>
    );
};
