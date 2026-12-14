import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

export default function FoodDetailScreen({ route, navigation }) {
  const { food, source } = route.params; // Parameter diterima daripada HomeScreen
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(food);
    navigation.navigate('MainTabs', { screen: 'Cart', params: { addedFoodName: food.name } });
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.hero}><Text style={styles.emoji}>{food.emoji}</Text></View>
      <Text style={styles.category}>{food.category.toUpperCase()} · Dibuka dari {source}</Text>
      <Text style={styles.name}>{food.name}</Text>
      <Text style={styles.rating}>⭐ {food.rating}  ·  {food.time}</Text>
      <Text style={styles.description}>{food.description}</Text>
      <View style={styles.bottom}>
        <View><Text style={styles.small}>PRICE</Text><Text style={styles.price}>RM {food.price.toFixed(2)}</Text></View>
        <Pressable style={styles.button} onPress={handleAdd}><Ionicons name="add" size={19} color="#fff" /><Text style={styles.buttonText}>Add to cart</Text></Pressable>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fffaf6' }, content: { padding: 20 }, hero: { height: 240, backgroundColor: '#fff0e7', borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 112 }, category: { color: '#f26b38', fontWeight: '800', fontSize: 11, marginTop: 24, letterSpacing: 1 },
  name: { color: '#222', fontSize: 25, fontWeight: '800', marginTop: 8 }, rating: { color: '#888', marginTop: 9 },
  description: { color: '#666', fontSize: 15, lineHeight: 24, marginTop: 20 }, bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 35 },
  small: { color: '#999', fontSize: 10, fontWeight: '700' }, price: { color: '#f26b38', fontSize: 23, fontWeight: '800', marginTop: 4 },
  button: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f26b38', borderRadius: 13, paddingVertical: 14, paddingHorizontal: 20 },
  buttonText: { color: '#fff', fontWeight: '800', marginLeft: 6 }
});