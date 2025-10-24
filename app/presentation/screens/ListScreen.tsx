import React, { useEffect, useCallback } from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { CharacterCard } from "../components/CharacterCard";
import {
    fetchCharacters,
    incrementPage,
    reset,
} from "../../store/slices/characterSlice";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../types/navigation";

export const ListScreen: React.FC<
    NativeStackScreenProps<RootStackParamList, "List">
> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { items, loading, nextPage } = useSelector(
        (s: RootState) => s.characters
    );

    const load = useCallback(() => {
        dispatch(fetchCharacters());
    }, [dispatch]);

    useEffect(() => {
        load();
        return () => {
            dispatch(reset());
        };
    }, [load, dispatch]);

    return (
        <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
            <FlatList
                data={items}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <CharacterCard
                        data={item}
                        onPress={() =>
                            navigation.navigate("Details", { id: item.id })
                        }
                    />
                )}
                onEndReachedThreshold={0.4}
                onEndReached={() => {
                    if (nextPage && !loading) {
                        dispatch(incrementPage());
                        dispatch(fetchCharacters());
                    }
                }}
                refreshControl={
                    <RefreshControl
                        tintColor="#fff"
                        refreshing={loading}
                        onRefresh={() => {
                            dispatch(reset());
                            dispatch(fetchCharacters());
                        }}
                    />
                }
                ListFooterComponent={
                    loading ? (
                        <View style={{ paddingVertical: 16 }}>
                            <ActivityIndicator color="#60a5fa" />
                        </View>
                    ) : null
                }
                contentContainerStyle={{ paddingVertical: 8 }}
            />
        </View>
    );
};
