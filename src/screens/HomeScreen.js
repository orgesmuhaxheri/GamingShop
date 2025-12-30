import React from 'react';
import { FlatList, TouchableOpacity, Text, Image, StyleSheet, Dimensions, View } from 'react-native';
import PRODUCTS from '../data/products.json';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation, addToCart }) {
  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={PRODUCTS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('ProductDetail', { product: item, addToCart })}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  card: {
    backgroundColor: '#2c2c2c',
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  image: { width: '100%', height: 200, resizeMode: 'cover' },
  info: { padding: 10 },
  name: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  price: { color: '#ff4500', fontSize: 16 },
});
