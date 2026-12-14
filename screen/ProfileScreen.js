import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <View style={styles.page}>
      <View style={styles.avatar}><Ionicons name="person" size={38} color="#f26b38" /></View>
      <Text style={styles.name}>Foodie Guest</Text>
      <Text style={styles.email}>guest@foodapp.demo</Text>
      <View style={styles.option}><Ionicons name="location-outline" size={21} color="#f26b38" /><Text style={styles.optionText}>Delivery address</Text></View>
      <View style={styles.option}><Ionicons name="receipt-outline" size={21} color="#f26b38" /><Text style={styles.optionText}>Order history</Text></View>
      <View style={styles.option}><Ionicons name="help-circle-outline" size={21} color="#f26b38" /><Text style={styles.optionText}>Help & support</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fffaf6', alignItems: 'center', padding: 25 }, avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#fff0e7', alignItems: 'center', justifyContent: 'center', marginTop: 35 },
  name: { fontSize: 22, fontWeight: '800', marginTop: 15, color: '#252525' }, email: { color: '#999', marginTop: 5, marginBottom: 35 },
  option: { width: '100%', backgroundColor: '#fff', borderRadius: 13, padding: 17, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  optionText: { color: '#444', fontWeight: '600', marginLeft: 12 }
});