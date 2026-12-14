# Food App — React Native + Expo Go

Aplikasi demo food ordering menggunakan React Native, Expo SDK 54, React Navigation, Ionicons dan FlatList.

## 1. Setup environment

1. Install **Node.js LTS** dari https://nodejs.org/
2. Install **Expo Go** pada telefon Android/iPhone melalui Play Store / App Store.
3. Extract folder projek ini.
4. Buka terminal di dalam folder projek dan jalankan:

```bash
npm install
npx expo install --fix
npx expo start
```

5. Scan QR code menggunakan Expo Go (Android) atau Camera app (iOS). Pastikan komputer dan telefon berada pada rangkaian Wi-Fi yang sama.
6. Jika sambungan LAN bermasalah, cuba:

```bash
npx expo start --tunnel
```

> Gunakan Node.js LTS yang disokong oleh versi Expo semasa. `npx expo install --fix` membantu menyelaraskan versi pakej native dengan SDK projek.

## 2. Struktur folder

```text
food-app-expo/
├── App.js
├── app.json
├── package.json
├── components/
│   └── FoodCard.js
├── context/
│   └── CartContext.js
├── data/
│   └── foods.js
├── navigation/
│   └── RootNavigator.js
└── screen/
    ├── HomeScreen.js
    ├── FoodDetailScreen.js
    ├── CartScreen.js
    ├── CheckoutScreen.js
    └── ProfileScreen.js
```

## 3. Ciri yang dimasukkan

- **Environment Expo Go:** `package.json`, `app.json`, arahan install dan run.
- **Bottom tab navigation:** Home, Cart, Profile.
- **Stack navigation:** FoodDetail dan Checkout.
- **FlatList:** senarai menu, kategori dan item cart.
- **Ionicons:** ikon tab, carian, profil dan butang.
- **Hantar parameter:** `HomeScreen` menghantar `food` dan `source` melalui `navigation.navigate('FoodDetail', { ... })`.
- **Terima parameter:** `FoodDetailScreen` membaca `route.params`.
- **Hantar parameter seterusnya:** Cart menghantar `totalPrice` dan `itemCount` ke Checkout.
- **useEffect:** Cart mengira jumlah harga apabila `items` berubah.
- **Komponen asas:** `View`, `Text`, `TextInput`, `Pressable`, `ScrollView`, `StyleSheet`, `useState`, `useMemo`, Context API.

## 4. Bahagian penting: useEffect kira jumlah

Dalam `screen/CartScreen.js`:

```js
useEffect(() => {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  setTotalPrice(total);
}, [items]);
```

## 5. Nota

Ini ialah frontend demo. Data makanan disimpan secara local dalam `data/foods.js`; login, database, API, alamat sebenar dan pembayaran belum disambungkan.
