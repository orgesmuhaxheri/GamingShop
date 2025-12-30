import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function CartScreen({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {cart.length === 0 ? (
        <Text style={{ color: '#ccc', fontSize: 16 }}>Your cart is empty</Text>
      ) : (
        cart.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
            <TouchableOpacity style={styles.removeButton} onPress={() => removeFromCart(item.id)}>
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      {cart.length > 0 && <Text style={styles.total}>Total: ${total}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1c1c', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c2c2c',
    borderRadius: 15,
    marginBottom: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  image: { width: 100, height: 100, borderRadius: 15, resizeMode: 'cover', marginRight: 10 },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  price: { fontSize: 16, color: '#ff4500', marginTop: 5 },
  removeButton: { backgroundColor: '#ff4500', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  removeText: { color: '#fff', fontWeight: 'bold' },
  total: { fontSize: 22, fontWeight: 'bold', marginTop: 20, textAlign: 'right', color: '#ff4500' },
});
