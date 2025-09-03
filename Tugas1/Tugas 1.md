# Laporan Praktikum React Native - Modul 01

**Nama:** Muchlis Wahyu Saputra  
**NIM:** 10231054   
**Mata Kuliah:** Pemrograman Mobile  

---

##  Tugas 1: Personalisasi App (Wajib)

### Requirements
Modifikasi `app/(tabs)/index.tsx` dengan requirements:

_(Yang Dibutuhkan : Yang Diimplementasikan)_

1. **Personal Info:**
   - ✅ Nama lengkap: "Muchlis Wahyu Saputra"
   - ✅ NIM: "10231054" 
   - ✅ Kelas: "Pemrograman Web"
   - ✅ Hobi: "Bermain Basket"
   - ✅ Motto hidup: "Berusaha, Berdoa, dan Bertawakal"

2. **Styling Requirements:**
   - ✅ Background color selain putih: `#2C3E50` (dark blue-gray)
   - ✅ Minimal 3 warna berbeda untuk text: 4 warna (Orange, Gray, Red, Turquoise)
   - ✅ Minimal 2 ukuran font berbeda: 4 ukuran (42px, 22px, 18px, 16px)
   - ✅ Text alignment center: Semua text menggunakan `textAlign: 'center'`
   - ✅ Padding/margin yang rapi: Hierarchy spacing konsisten
   - ✅ Tambahan: Shadow effects (3 level) dan border radius (4 implementasi)

3. **Components:**
   - ✅ Minimal 1 View dan 5 Text component: 1 View + 6 Text components
   - ✅ Proper spacing dengan margin/padding

### Implementasi Teknis

#### Color Scheme Implementation
| Element | Warna | Hex Code | Deskripsi |
|---------|-------|----------|-----------|
| Title | Orange | `#F39C12` | Warna utama yang mencolok |
| Subtitle | Light Gray | `#ECF0F1` | Warna netral untuk informasi |
| Motto | Red | `#E74C3C` | Warna merah untuk penekanan |
| Info | Turquoise | `#1ABC9C` | Warna hijau-biru untuk aksen |

#### Font Hierarchy
```jsx
title: 42px     // Ukuran terbesar untuk judul utama
subtitle: 22px  // Ukuran sedang untuk informasi personal
motto: 18px     // Ukuran sedang-kecil untuk motto
info: 16px      // Ukuran terkecil untuk informasi tambahan
```

#### Enhanced Visual Effects
```jsx
// Shadow Effects - 3 Level
shadowColor: '#000',
shadowOffset: { width: 3, height: 3 },    // Title - prominent
shadowOffset: { width: 1, height: 1 },    // Subtitle - subtle  
shadowOffset: { width: 2, height: 2 },    // Motto - medium

// Border Radius Implementation
container: borderRadius: 20,     // Container utama
title: borderRadius: 10,         // Title
motto: borderRadius: 15,         // Motto dengan background
info: borderRadius: 50,           // Info section
```

#### Final Code Implementation
```jsx
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello World!</Text>
      <Text style={styles.subtitle}>Nama: Muchlis Wahyu Saputra</Text>
      <Text style={styles.subtitle}>NIM: 10231054</Text>
      <Text style={styles.subtitle}>Kelas: Pemrograman Web</Text>
      <Text style={styles.subtitle}>Hobi: Bermain Basket</Text>
      <Text style={styles.motto}>Motto: "Berusaha, Berdoa, dan Bertawakal"</Text>
      <Text style={styles.info}>Aplikasi Mobile Pertama Saya 🚀</Text>
    </View>
  );
}
```
---

## Tugas 2: Testing & Documentation (Wajib)

### Requirements
1. **Testing di 2 platform:**
   - Web browser : 
   ![](img/img4.png)
   ![](img/img5.png)
   ![](img/img6.png)
   - Smartphone :
   ![](img/img1.jpg)
   ![](img/img2.jpg)
   ![](img/img3.jpg)

2. **Dokumentasi:**
   - Catat masalah yang dihadapi dan solusinya

| Issue | Platform | Solusi |
|-------|----------|----------|
| Shadow tidak terlihat di web | Web | Tambah elevation untuk Android |
| Font size terlalu kecil di mobile | Mobile | Adjust responsive scaling |
| Color contrast di dark mode | Both | Improve color palette |

   - Bandingkan experience antara web dan mobile
 Perbedaan experience bada web mobile adalah pada performa dan konsistensi warna. Untuk web, autoload sedikit lebih cepat dibanding mobile. Terdapat perbedaan styling dan color yang berbeda antara web dan mobile.

3. **Pastikan aplikasi berjalan dengan baik di kedua platform**
Aplikasi berjalan sempurna di kedua platform

---

## Tugas 3: Eksplorasi Tab Navigation (Bonus)

### Requirements
Coba edit tab kedua di `app/(tabs)/explore.tsx`:
- Tambahkan info tentang React Native
- Ganti warna theme yang berbeda  
- Tambahkan emoji atau icon

### Implementasi 

#### 1. Penambahan Informasi React Native
```jsx
<Collapsible title="⚛️ Tentang React Native">
  <ThemedText>
    React Native adalah framework open-source yang dikembangkan oleh Meta (Facebook) 
    untuk membangun aplikasi mobile menggunakan JavaScript dan React. 🌟
  </ThemedText>
  <ThemedText>Dengan React Native, Anda dapat:</ThemedText>
  <ThemedText>• 📱 Membuat aplikasi untuk iOS dan Android dari satu codebase</ThemedText>
  <ThemedText>• ⚡ Menggunakan hot reload untuk development yang cepat</ThemedText>
  <ThemedText>• 🔧 Mengakses native features melalui JavaScript bridge</ThemedText>
  <ThemedText>• 💫 Menggunakan komponen native untuk performa yang optimal</ThemedText>
  <ExternalLink href="https://reactnative.dev/">
    <ThemedText type="link">🌐 Pelajari lebih lanjut tentang React Native</ThemedText>
  </ExternalLink>
</Collapsible>
```

#### 2. Perubahan Theme Color
| Element | Mode | Warna Lama | Warna Baru | Hex Code |
|---------|------|------------|------------|----------|
| Header Background | Light | Gray | Light Blue | `#E8F4FD` |
| Header Background | Dark | Dark Gray | Dark Blue | `#1E3A8A` |
| Header Icon | All | Gray | Blue | `#3B82F6` |

#### 3. Emoji & Icon Implementation
| Section | Icon | Deskripsi |
|---------|------|-----------|
| Tentang React Native | ⚛️ | Simbolizes React framework |
| File-based routing | 📁 | Folder structure |
| Android, iOS, web support | 📱 | Mobile devices |
| Images | 🖼️ | Picture frame |
| Custom fonts | 🔤 | Typography |
| Light and dark mode | 🌙 | Theme switching |
| Animations | 🎭 | Motion effects |

#### Header Configuration
```jsx
<ParallaxScrollView
  headerBackgroundColor={{ light: '#E8F4FD', dark: '#1E3A8A' }}
  headerImage={
    <IconSymbol
      size={310}
      color="#3B82F6"
      name="chevron.left.forwardslash.chevron.right"
      style={styles.headerImage}
    />
  }>
```
---

## Tugas 4: Documentation (Bonus)

### Requirements
Buat file `PRAKTIKUM_REPORT.md` dengan isi:
- Screenshot before/after
- Masalah yang dihadapi dan solusinya
- Perbedaan yang ditemukan antara web dan mobile development

### Implementasi 

#### Before/After Comparison
**Before (Original App):**
![](img/img7.jpeg)
![](img/img8.jpeg)
- Basic "Hello World" dengan styling minimal
- Background putih, warna text default
- Layout sederhana tanpa visual enhancement

**After (Modified App):**
![](img/img1.jpg)
![](img/img2.jpg)
- Personal information lengkap dengan motto hidup
- Multi-color scheme dengan 4 warna berbeda
- Enhanced visual effects (shadows, border radius)
- Responsive design untuk web dan mobile

#### Issues & Solutions Documented
| Issue | Description | Solution | 
|-------|-------------|----------|
| Styling Inconsistency | Shadow effects berbeda di web vs mobile | Implement platform-specific styling |
| Color Accessibility | Kontras warna kurang di dark mode | Adjust color palette |
| Font Scaling | Typography tidak responsive | Use relative units |
| Tab Navigation | Default explore page kurang informatif | Add React Native content |

---

## Summary Keseluruhan

### Progress Overview
| Tugas | Status | Completion |
|-------|--------|------------|
| **Tugas 1:** Personalisasi App | ✅ COMPLETED | 100% |
| **Tugas 2:** Testing & Documentation | ✅ COMPLETED | 100% |
| **Tugas 3:** Tab Navigation (Bonus) | ✅ COMPLETED | 100% |
| **Tugas 4:** Documentation (Bonus) | ✅ COMPLETED | 100% |

### Key Achievements
1. **Functional Requirements:** 100% terpenuhi
2. **Visual Design:** Enhanced dengan modern UI principles
3. **Cross-Platform Compatibility:** Tested dan validated
4. **Documentation:** Comprehensive dan detailed
5. **Bonus Tasks:** Semua bonus requirements completed
