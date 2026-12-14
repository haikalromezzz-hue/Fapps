import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation, route }) {
  const { items, changeQuantity } = useCart();
  const [totalPrice, setTotalPrice] = useState(0);

  // useEffect mengira semula jumlah apabila kandungan cart berubah
  useEffect(() => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setTotalPrice(total);
  }, [items]);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>RM {item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.counter}>
        <Pressable onPress={() => changeQuantity(item.id, -1)}><Ionicons name="remove-circle" size={25} color="#f26b38" /></Pressable>
        <Text style={styles.qty}>{item.quantity}</Text>
        <Pressable onPress={() => changeQuantity(item.id, 1)}><Ionicons name="add-circle" size={25} color="#f26b38" /></Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.page}>
      {route.params?.addedFoodName ? <Text style={styles.notice}>{route.params.addedFoodName} ditambah ke cart.</Text> : null}
      <FlatList data={items} keyExtractor={item => item.id} renderItem={renderItem}
        ListEmptyComponent={<View style={styles.empty}><Text style={{ fontSize: 52 }}>🛒</Text><Text style={styles.emptyText}>Your cart is empty</Text><Text style={styles.muted}>Add delicious food from Home.</Text></View>}
        contentContainerStyle={{ padding: 18, flexGrow: 1 }} />
      <View style={styles.footer}>
        <View style={styles.totalRow}><Text style={styles.totalLabel}>Total price</Text><Text style={styles.total}>RM {totalPrice.toFixed(2)}</Text></View>
        <Pressable disabled={!items.length} style={[styles.checkout, !items.length && { opacity: 0.45 }]}
          onPress={() => navigation.navigate('Checkout', { totalPrice, itemCount: items.reduce((n, item) => n + item.quantity, 0) })}>
          <Text style={styles.checkoutText}>Proceed to checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fffaf6' }, notice: { backgroundColor: '#fff0e7', color: '#c65327', padding: 10, textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 15, padding: 12, marginBottom: 12 },
  emoji: { fontSize: 35, marginRight: 12 }, name: { fontWeight: '700', color: '#333' }, price: { color: '#f26b38', marginTop: 5, fontWeight: '700' },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 9 }, qty: { fontWeight: '800', minWidth: 15, textAlign: 'center' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' }, emptyText: { fontSize: 18, fontWeight: '800', marginTop: 10, color: '#333' }, muted: { color: '#999', marginTop: 6 },
  footer: { backgroundColor: '#fff', padding: 18, borderTopLeftRadius: 20, borderTopRightRadius: 20 }, totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { color: '#777', fontWeight: '600' }, total: { color: '#f26b38', fontSize: 20, fontWeight: '800' },
  checkout: { backgroundColor: '#f26b38', borderRadius: 13, padding: 16, alignItems: 'center' }, checkoutText: { color: '#fff', fontWeight: '800' }
});