import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function FoodCard({ food, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.emojiBox}><Text style={styles.emoji}>{food.emoji}</Text></View>
      <View style={styles.info}>
        <Text style={styles.name}>{food.name}</Text>
        <Text style={styles.meta}>⭐ {food.rating}  ·  {food.time}</Text>
        <Text style={styles.price}>RM {food.price.toFixed(2)}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 16, marginBottom: 12, elevation: 2 },
  emojiBox: { width: 76, height: 76, borderRadius: 14, backgroundColor: '#fff1e8', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 42 }, info: { flex: 1, marginLeft: 13 }, name: { fontSize: 15, fontWeight: '700', color: '#252525' },
  meta: { color: '#888', marginTop: 5, fontSize: 12 }, price: { color: '#f26b38', fontWeight: '800', marginTop: 7 },
  arrow: { color: '#aaa', fontSize: 28, paddingHorizontal: 5 }
});