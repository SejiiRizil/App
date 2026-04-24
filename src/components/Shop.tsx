import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";

type Props = {
  onLogout: () => void;
};

const products = [
  { id: "1", name: "Air Max Sneakers", price: "₱2,499" },
  { id: "2", name: "Street Hoodie", price: "₱1,299" },
  { id: "3", name: "Minimal Cap", price: "₱499" },
  { id: "4", name: "Classic Tee", price: "₱699" },
];

export default function Shop({ onLogout }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Shop</Text>

        <TouchableOpacity onPress={onLogout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>Trending Products 🔥</Text>

      {/* Product List */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>

            <TouchableOpacity style={styles.buyButton}>
              <Text style={styles.buyText}>Buy</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  logout: {
    color: "#ef4444",
    fontWeight: "600",
  },
  subtitle: {
    color: "#94a3b8",
    marginTop: 10,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    color: "#94a3b8",
    marginTop: 4,
  },
  buyButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  buyText: {
    color: "#fff",
    fontWeight: "bold",
  },
}); 