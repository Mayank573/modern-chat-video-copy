// src/screens/Home.js

import React from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const groups = [
    { id: "1", name: "USA Trip", members: 3 },
    { id: "2", name: "Europe Adventure", members: 5 },
];

export default function Home() {
    const navigation = useNavigation();

    // @ts-ignore

    return (
        <View style={styles.container}>

            {/* Groups Section */}
            <Text style={styles.sectionTitle}>Groups</Text>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={groups}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.groupCard}
                        // @ts-ignore
                        onPress={() => navigation.navigate("Group", { groupId: item.id })}
                    >
                        <Text style={styles.groupName}>{item.name}</Text>
                        <Text style={styles.groupMembers}>{item.members} members</Text>
                    </TouchableOpacity>
                )}
            />

            {/* Map Section */}
            <Text style={styles.sectionTitle}>Map</Text>
            <TouchableOpacity
                style={styles.mapCard}
                // @ts-ignore
                onPress={() => navigation.navigate("Map")}
            >
                <Ionicons name="map-outline" size={40} color="green" />
                <Text style={styles.mapText}>View Map</Text>
            </TouchableOpacity>

            {/* Trips Section */}
            <Text style={styles.sectionTitle}>Trips</Text>
            <TouchableOpacity
                style={styles.tripCard}
                // @ts-ignore
                onPress={() => navigation.navigate("Trips")}
            >
                <View style={styles.tripRow}>
                    <Ionicons name="compass-outline" size={24} color="purple" />
                    <Text style={styles.tripText}>Suggestions</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "black",
        paddingHorizontal: 16,
        paddingTop: 40,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 8,
        marginTop: 16,
    },
    groupCard: {
        backgroundColor: "#dbeafe",
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginRight: 12,
    },
    groupName: {
        fontWeight: "600",
        fontSize: 16,
    },
    groupMembers: {
        fontSize: 12,
        color: "#555",
    },
    mapCard: {
        height: 130,
        backgroundColor: "#dcfce7",
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    mapText: {
        marginTop: 8,
        fontSize: 14,
        color: "#333",
    },
    tripCard: {
        backgroundColor: "#f3e8ff",
        borderRadius: 16,
        padding: 16,
    },
    tripRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    tripText: {
        marginLeft: 8,
        fontSize: 16,
        fontWeight: "500",
    },
});
