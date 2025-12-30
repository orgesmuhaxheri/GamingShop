import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductScreen({ route }) {
  const { product, addToCart } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>
      <TouchableOpacity style={styles.button} onPress={() => addToCart(product)}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1c1c', padding: 20, alignItems: 'center' },
  image: { width: '100%', height: 300, borderRadius: 20, resizeMode: 'cover', marginBottom: 20 },
  name: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  price: { fontSize: 22, color: '#ff4500', marginBottom: 10 },
  description: { fontSize: 16, textAlign: 'center', color: '#ccc', marginBottom: 20 },
  button: { backgroundColor: '#ff4500', paddingVertical: 15, paddingHorizontal: 50, borderRadius: 15 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});
