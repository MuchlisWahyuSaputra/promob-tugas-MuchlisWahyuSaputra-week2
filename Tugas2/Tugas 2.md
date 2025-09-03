# Week 2 Report - React Native Fundamentals
## Core Components & Styling

**Nama:** Muchlis Wahyu Saputra  
**NIM:** 10231054  
**Mata Kuliah:** Pemrograman Mobile  
**Week:** 2  

---

## 📋 Overview

Week 2 berfokus pada penguasaan core components React Native dan sistem styling yang efektif. Praktikum ini mencakup tiga tugas utama yang membangun fondasi kuat untuk pengembangan aplikasi mobile.

---

## 🎯 Tugas 1: Personal Profile Card (Wajib)

### ✅ Implementasi
Profile card personal telah dibuat dengan data:
- **Nama:** Muchlis Wahyu Saputra
- **NIM:** 10231054 sebagai subtitle
- **Program Studi:** Sistem Informasi sebagai company
- **Avatar:** Inisial "MW" dengan background biru

### 🎨 Design Choices
- **Color Scheme:** Menggunakan palette biru-putih yang clean dan professional
- **Layout:** Card-based design dengan shadow dan border radius untuk depth
- **Typography:** Hierarchical text sizing (28px untuk nama, 18px untuk title)
- **Spacing:** Consistent padding dan margin menggunakan sistem 8-point grid

### 🔧 Technical Implementation
```typescript
// Key styling features
profileCard: {
  backgroundColor: 'white',
  margin: 20,
  borderRadius: 15,
  padding: 20,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 5,
}
```

---

## 🧮 Tugas 2: Enhanced Calculator (Bonus)

### ✅ Implementasi
Calculator layout telah ditingkatkan dengan:
- **Visual Enhancements:** Shadow pada buttons, proper spacing
- **Additional Buttons:** Decimal (.), Clear (C), backspace (⌫)
- **Display Improvements:** Large display area, proper button sizing

### 🎨 Design Choices
- **Color Scheme:** Dark theme (#000 background) dengan orange accents (#ff9500)
- **Button Design:** Circular buttons dengan proper touch targets (70x70)
- **Layout:** Grid-based dengan flexbox untuk responsive design
- **Typography:** Large numbers (48px) untuk display, readable button text

### 🔧 Technical Implementation
```typescript
// Responsive button sizing
button: {
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: '#333',
  justifyContent: 'center',
  alignItems: 'center',
}
```

---

## 🧪 Tugas 3: Component Experimentation (Bonus)

### ✅ Implementasi
Halaman eksperimen komponen telah dibuat dengan fitur lengkap:

#### 1. Text Styles Experimentation
- **Font Weights:** 8 variasi dari Thin (100) hingga Extra Bold (800)
- **Font Sizes:** 5 variasi dari Small (12px) hingga Huge (36px)
- **Text Colors:** Primary, Secondary, Success, Warning, Error
- **Text Backgrounds:** Highlighted text dengan background colors
- **Text Alignment:** Left, Center, Right, Justify

#### 2. Layout Patterns
- **Card Layouts:**
  - Horizontal card dengan icon, content, dan action button
  - Vertical card dengan header, body, dan footer
  - Grid card dengan 2x2 layout
- **List Items:** Menu items dengan icons dan arrows
- **Grid Patterns:** 3x2 grid dengan numbered items

#### 3. ScrollView Demos
- **Horizontal Scroll:** Cards yang bisa di-swipe horizontal
- **Vertical Scroll:** Sections yang stack vertically
- **Nested Scroll:** Horizontal scroll di dalam vertical container

#### 4. Interactive Elements
- **Touchable Buttons:** Primary dan secondary buttons
- **Interactive Cards:** Tap-able cards dengan visual feedback

### 🎨 Design Choices
- **Color Palette:** Menggunakan Tailwind CSS color system
- **Section Design:** Card-based sections dengan shadows dan borders
- **Visual Hierarchy:** Clear grouping dengan labels dan spacing
- **Responsive Layout:** Menggunakan Dimensions API untuk grid sizing

### 🔧 Technical Implementation
```typescript
// Responsive grid layout
gridItem2: {
  width: (width - 80) / 3, // Responsive width calculation
  height: 60,
  backgroundColor: '#e0e7ff',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 8,
  marginBottom: 10,
}

// Nested ScrollView implementation
<ScrollView horizontal showsHorizontalScrollIndicator={false}>
  <View style={styles.nestedItem}>
    <Text style={styles.nestedItemText}>Item A</Text>
  </View>
  {/* More items... */}
</ScrollView>
```

---

## 🚀 Challenges & Solutions

### Challenge 1: Icon Mapping untuk Tab Bar
**Problem:** Icon 'flask.fill' tidak tersedia di IconSymbol component
**Solution:** Menambahkan mapping baru di `IconSymbol.tsx`:
```typescript
'flask.fill': 'science'
```

### Challenge 2: Responsive Grid Layout
**Problem:** Grid items tidak responsive terhadap screen width
**Solution:** Menggunakan Dimensions API:
```typescript
const { width } = Dimensions.get('window');
gridItem2: {
  width: (width - 80) / 3, // Responsive calculation
}
```

### Challenge 3: Nested ScrollView Implementation
**Problem:** ScrollView horizontal di dalam ScrollView vertical
**Solution:** Proper nesting dengan contentContainerStyle dan proper styling

---

## 📱 Perbandingan Styling RN vs CSS Web

| Aspek | React Native | CSS Web |
|-------|-------------|---------|
| **Units** | Unitless numbers | px, em, rem, % |
| **Flexbox** | Default: column | Default: row |
| **Properties** | camelCase (backgroundColor) | kebab-case (background-color) |
| **Selectors** | Direct style props | Class/ID selectors |
| **Shadows** | shadowColor, shadowOffset | box-shadow |
| **Elevation** | elevation (Android) | z-index |

### Key Differences Experienced:
1. **Flexbox Direction:** RN default column vs web default row
2. **Shadow Implementation:** RN memerlukan multiple properties vs CSS single property
3. **Responsive Design:** RN menggunakan Dimensions API vs CSS media queries
4. **Color System:** RN menggunakan hex codes vs CSS named colors

---

## 🎯 Key Learnings

### 1. Core Components Mastery
- **View:** Container utama untuk layout dan grouping
- **Text:** Typography system dengan berbagai styling options
- **ScrollView:** Essential untuk content yang panjang
- **TouchableOpacity:** Interactive elements dengan proper feedback

### 2. Styling Best Practices
- **StyleSheet.create():** Performance optimization
- **Consistent Spacing:** 8-point grid system
- **Color Palette:** Systematic color management
- **Shadow & Elevation:** Depth creation techniques

### 3. Layout Patterns
- **Card Design:** Reusable component patterns
- **Grid Systems:** Responsive layout techniques
- **Flexbox Mastery:** Understanding main/cross axis
- **Nested Components:** Complex layout structures

### 4. Performance Considerations
- **StyleSheet vs Inline:** Performance benefits
- **ScrollView Optimization:** Proper indicator management
- **Touch Target Sizing:** Accessibility considerations

---

## 🔮 Next Steps & Improvements

### Immediate Improvements
1. **State Management:** Implement useState untuk interactive elements
2. **Animation:** Add Animated API for smooth transitions
3. **Accessibility:** Improve screen reader support
4. **Testing:** Add component testing

### Future Enhancements
1. **Theme System:** Dark/light mode support
2. **Component Library:** Reusable component system
3. **Performance:** Implement FlatList for large lists
4. **Navigation:** Add navigation between screens

---

## 🎉 Conclusion

Week 2 telah berhasil memberikan fondasi kuat dalam:
- **Component Architecture:** Understanding of core RN components
- **Styling System:** Mastery of StyleSheet and layout patterns
- **Design Patterns:** Card layouts, grids, and interactive elements
- **Best Practices:** Performance, accessibility, and maintainability

Semua tugas telah selesai dengan implementasi yang comprehensive dan siap untuk development lanjutan. Component Experimentation khususnya memberikan insight mendalam tentang berbagai pattern yang bisa digunakan dalam pengembangan aplikasi mobile.

**Key Achievement:** Berhasil membuat 3 halaman yang berbeda dengan styling yang konsisten dan responsive, menunjukkan pemahaman mendalam tentang React Native fundamentals.

---

# Eksperimen Komponen - Minggu 2
## Dasar React Native

**File:** `app/(tabs)/component-experiment.tsx`  
**Tugas:** Tugas 3 - Eksperimen Komponen (Bonus)  
**Status:** ✅ Selesai

---

## 🎯 Gambaran Umum

Halaman Eksperimen Komponen ini adalah halaman demo yang menampilkan berbagai teknik styling, pola layout, dan penggunaan komponen React Native. Tujuannya adalah untuk memperlihatkan seberapa fleksibel React Native dalam membangun tampilan aplikasi (UI) yang menarik dan fungsional.

---

## 🧪 Fitur yang Diimplementasikan

### 1. Eksperimen Gaya Teks 🎨

#### Ketebalan Font (Font Weight)
- **Tipis (100):** `fontWeight: '100'`
- **Ringan (300):** `fontWeight: '300'`
- **Normal (400):** `fontWeight: '400'`
- **Sedang (500):** `fontWeight: '500'`
- **Semi Tebal (600):** `fontWeight: '600'`
- **Tebal (700):** `fontWeight: '700'`
- **Sangat Tebal (800):** `fontWeight: '800'`

#### Ukuran Font
- **Kecil:** 12px - untuk teks detail
- **Sedang:** 16px - untuk teks utama
- **Besar:** 20px - untuk subjudul
- **Sangat Besar:** 28px - untuk judul
- **Raksasa:** 36px - untuk judul utama

#### Warna Teks & Latar Belakang
- **Utama:** Biru (#3b82f6) - untuk konten utama
- **Sekunder:** Abu-abu (#6b7280) - untuk konten sekunder
- **Sukses:** Hijau (#10b981) - untuk aksi positif
- **Peringatan:** Oranye (#f59e0b) - untuk peringatan
- **Error:** Merah (#ef4444) - untuk pesan error
- **Dengan Latar:** Teks yang diberi warna latar belakang
- **Seperti Gradasi:** Teks dengan latar belakang menarik

#### Perataan Teks
- **Kiri:** Perataan default
- **Tengah:** Teks di tengah
- **Kanan:** Teks di kanan
- **Justify:** Teks rata kiri-kanan untuk paragraf panjang

### 2. Pola Layout 🏗️

#### Layout Kartu (Card)
- **Kartu Horizontal:**
  - Icon di sebelah kiri
  - Konten di tengah
  - Tombol aksi di kanan
  - Garis aksen di kiri

- **Kartu Vertikal:**
  - Header berisi judul dan tanggal
  - Isi konten di tengah
  - Footer berisi tombol aksi

- **Kartu Grid:**
  - Layout grid 2x2
  - Icon dan label di setiap item
  - Jarak antar item konsisten

#### List Item
- **Menu Item:** Icon + teks + panah
- **Gaya Navigasi:** Desain bersih dan modern
- **Area Sentuh:** Ukuran area sentuh yang sesuai untuk mobile

#### Pola Grid
- **Grid 3x2:** Grid responsif dengan item bernomor
- **Ukuran Dinamis:** Menggunakan API Dimensions
- **Jarak Konsisten:** Margin dan padding seragam

### 3. Demo ScrollView 📜

#### Scroll Horizontal
- **Carousel Kartu:** Kartu bisa digeser ke samping
- **Scroll Halus:** `showsHorizontalScrollIndicator={false}`
- **Jarak Rapi:** Padding konten agar tepi tidak terpotong

#### Scroll Vertikal
- **Tumpukan Section:** Beberapa section bisa discroll ke bawah
- **Organisasi Konten:** Pemisahan visual yang jelas
- **Performa:** Scroll dioptimalkan

#### Nested ScrollView
- **Layout Kompleks:** Scroll horizontal di dalam kontainer vertikal
- **Penempatan Benar:** Implementasi yang tepat agar tidak bentrok
- **Hirarki Visual:** Hubungan parent-child yang jelas

### 4. Elemen Interaktif 🎯

#### Tombol Sentuh (Touchable Button)
- **Tombol Utama:** Latar biru, teks putih
- **Tombol Sekunder:** Latar abu-abu, teks putih
- **Feedback Sentuh:** Efek visual saat ditekan

#### Kartu Interaktif
- **Kartu Bisa Ditekan:** Kartu yang bisa disentuh
- **Petunjuk Visual:** Garis putus-putus menandakan interaktif
- **Aksesibilitas:** Area sentuh yang cukup besar

---

## 🎨 Sistem Desain

### Palet Warna
Mengadopsi sistem warna Tailwind CSS agar konsisten:
- **Utama:** #6366f1 (Indigo)
- **Sekunder:** #6b7280 (Abu-abu)
- **Sukses:** #10b981 (Hijau Emerald)
- **Peringatan:** #f59e0b (Kuning Amber)
- **Error:** #ef4444 (Merah)
- **Latar:** #f8f9fa, #ffffff, #f9fafb

### Tipografi
- **Hirarki:** Ukuran font bertingkat jelas (12px → 36px)
- **Ketebalan:** Mulai dari tipis hingga sangat tebal
- **Keterbacaan:** Kontras warna yang baik
- **Konsistensi:** Pola styling seragam

### Spasi
- **8-Point Grid:** Sistem spasi konsisten
- **Margin:** 15px untuk section, 20px untuk konten utama
- **Padding:** 20px untuk section, 15px untuk kartu
- **Jarak:** 8px, 10px, 15px untuk berbagai elemen

---

## 🔧 Implementasi Teknis

### Komponen Utama yang Digunakan

Halaman ini memberikan foundation yang solid untuk pengembangan UI yang sophisticated di React Native, dengan emphasis pada best practices, performance, dan user experience.

---

