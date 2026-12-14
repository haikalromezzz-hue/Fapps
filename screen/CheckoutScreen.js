import React from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';

export default function CheckoutScreen({ route, navigation }) {
  const { totalPrice, itemCount } = route.params; // Terima parameter dari CartScreen
  return (
    <View style={styles.page}>
      <Text style={styles.icon}>🧾</Text>
      <Text style={styles.title}>Order summary</Text>
      <View style={styles.row}><Text style={styles.label}>Items</Text><Text style={styles.value}>{itemCount}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Total payment</Text><Text style={styles.total}>RM {totalPrice.toFixed(2)}</Text></View>
      <Pressable style={styles.button} onPress={() => Alert.alert('Demo checkout', 'Order berjaya dihantar (demo).', [{ text: 'OK', onPress: () => navigation.popToTop() }])}>
        <Text style={styles.buttonText}>Confirm order</Text>
      </Pressable>
      <Text style={styles.note}>Demo sahaja — tiada pembayaran sebenar.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fffaf6', padding: 24, justifyContent: 'center' }, icon: { fontSize: 60, textAlign: 'center', marginBottom: 15 },
  title: { fontSize: 25, fontWeight: '800', textAlign: 'center', marginBottom: 30, color: '#252525' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 17, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { color: '#777', fontSize: 15 }, value: { color: '#333', fontWeight: '700' }, total: { color: '#f26b38', fontWeight: '800', fontSize: 18 },
  button: { backgroundColor: '#f26b38', borderRadius: 13, padding: 16, alignItems: 'center', marginTop: 30 }, buttonText: { color: '#fff', fontWeight: '800' },
  note: { color: '#aaa', textAlign: 'center', marginTop: 13, fontSize: 11 }
});