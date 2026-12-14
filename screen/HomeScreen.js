import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FOODS } from '../data/foods';
import FoodCard from '../components/FoodCard';

const CATEGORIES = ['All', 'Burger', 'Rice', 'Pizza', 'Pasta', 'Chicken', 'Drinks'];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const filteredFoods = useMemo(() => FOODS.filter(food =>
    (category === 'All' || food.category === category) &&
    food.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View><Text style={styles.eyebrow}>DELIVER TO</Text><Text style={styles.location}>Kuala Lumpur <Ionicons name="chevron-down" size={15} /></Text></View>
        <View style={styles.avatar}><Ionicons name="person" size={20} color="#f26b38" /></View>
      </View>
      <Text style={styles.heading}>Find your{'\n'}favorite food <Text style={styles.orange}>🍴</Text></Text>
      <View style={styles.search}>
        <Ionicons name="search" size={20} color="#999" />
        <TextInput placeholder="Search food..." value={search} onChangeText={setSearch} style={styles.searchInput} />
        {search.length > 0 && <Pressable onPress={() => setSearch('')}><Ionicons name="close-circle" size={18} color="#999" /></Pressable>}
      </View>
      <Text style={styles.section}>Categories</Text>
      <FlatList horizontal data={CATEGORIES} keyExtractor={item => item} showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 17 }} renderItem={({ item }) => (
          <Pressable onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.chipActive]}>
            <Text style={[styles.chipText, category === item && styles.chipTextActive]}>{item}</Text>
          </Pressable>
        )} />
      <Text style={styles.section}>Popular menu</Text>
      <FlatList data={filteredFoods} keyExtractor={item => item.id} showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.empty}>No food found. Try another search.</Text>}
        renderItem={({ item }) => <FoodCard food={item} onPress={() => navigation.navigate('FoodDetail', { food: item, source: 'Home' })} />} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffaf6', paddingHorizontal: 20, paddingTop: 14 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, eyebrow: { color: '#999', fontSize: 10, letterSpacing: 1.5, fontWeight: '700' },
  location: { color: '#333', fontWeight: '700', marginTop: 4 }, avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff0e7', alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 30, lineHeight: 37, fontWeight: '800', color: '#252525', marginTop: 22, marginBottom: 18 }, orange: { color: '#f26b38' },
  search: { backgroundColor: '#fff', borderRadius: 13, height: 50, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 22, elevation: 1 },
  searchInput: { flex: 1, marginLeft: 9, color: '#333' }, section: { fontSize: 18, fontWeight: '800', color: '#252525', marginBottom: 12 },
  chip: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 8 },
  chipActive: { backgroundColor: '#f26b38' }, chipText: { color: '#777', fontWeight: '600', fontSize: 12 }, chipTextActive: { color: '#fff' },
  empty: { textAlign: 'center', color: '#888', padding: 25 }
});