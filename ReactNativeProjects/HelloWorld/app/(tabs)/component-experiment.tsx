import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity,
  Dimensions 
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ComponentExperimentScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
             {/* Header Section */}
       <View style={styles.header}>
         <Text style={styles.headerTitle}>Eksperimen Komponen</Text>
         <Text style={styles.headerSubtitle}>Week 2 - Dasar React Native</Text>
       </View>

             {/* Text Styles Section */}
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>🎨 Eksperimen Gaya Teks</Text>
         
         {/* Font Weights */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Ketebalan Font:</Text>
           <Text style={[styles.textDemo, styles.textThin]}>Teks Tipis (100)</Text>
           <Text style={[styles.textDemo, styles.textLight]}>Teks Ringan (300)</Text>
           <Text style={[styles.textDemo, styles.textRegular]}>Teks Biasa (400)</Text>
           <Text style={[styles.textDemo, styles.textMedium]}>Teks Sedang (500)</Text>
           <Text style={[styles.textDemo, styles.textSemiBold]}>Teks Semi Tebal (600)</Text>
           <Text style={[styles.textDemo, styles.textBold]}>Teks Tebal (700)</Text>
           <Text style={[styles.textDemo, styles.textExtraBold]}>Teks Sangat Tebal (800)</Text>
         </View>

                 {/* Font Sizes */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Ukuran Font:</Text>
           <Text style={[styles.textDemo, styles.textSmall]}>Teks Kecil (12px)</Text>
           <Text style={[styles.textDemo, styles.textMediumSize]}>Teks Sedang (16px)</Text>
           <Text style={[styles.textDemo, styles.textLarge]}>Teks Besar (20px)</Text>
           <Text style={[styles.textDemo, styles.textExtraLarge]}>Teks Sangat Besar (28px)</Text>
           <Text style={[styles.textDemo, styles.textHuge]}>Teks Raksasa (36px)</Text>
         </View>

                 {/* Text Colors & Backgrounds */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Warna & Latar Belakang:</Text>
           <Text style={[styles.textDemo, styles.textPrimary]}>Teks Warna Utama</Text>
           <Text style={[styles.textDemo, styles.textSecondary]}>Teks Warna Sekunder</Text>
           <Text style={[styles.textDemo, styles.textSuccess]}>Teks Warna Sukses</Text>
           <Text style={[styles.textDemo, styles.textWarning]}>Teks Warna Peringatan</Text>
           <Text style={[styles.textDemo, styles.textError]}>Teks Warna Error</Text>
           <Text style={[styles.textDemo, styles.textWithBg]}>Teks dengan Latar Belakang</Text>
           <Text style={[styles.textDemo, styles.textGradient]}>Teks Bergaya Gradient</Text>
         </View>

                 {/* Text Alignment */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Perataan Teks:</Text>
           <Text style={[styles.textDemo, styles.textLeft]}>Teks Rata Kiri</Text>
           <Text style={[styles.textDemo, styles.textCenter]}>Teks Rata Tengah</Text>
           <Text style={[styles.textDemo, styles.textRight]}>Teks Rata Kanan</Text>
           <Text style={[styles.textDemo, styles.textJustify]}>
             Teks Rata Penuh: Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
             Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
           </Text>
         </View>
      </View>

             {/* Layout Patterns Section */}
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>🏗️ Pola Tata Letak</Text>
         
         {/* Card Layouts */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Tata Letak Kartu:</Text>
          
                     {/* Horizontal Card */}
           <View style={styles.horizontalCard}>
             <View style={styles.cardIcon}>
               <Text style={styles.iconText}>📱</Text>
             </View>
             <View style={styles.cardContent}>
               <Text style={styles.cardTitle}>Pengembangan Mobile</Text>
               <Text style={styles.cardSubtitle}>React Native & Flutter</Text>
             </View>
             <View style={styles.cardAction}>
               <Text style={styles.actionText}>→</Text>
             </View>
           </View>

                     {/* Vertical Card */}
           <View style={styles.verticalCard}>
             <View style={styles.cardHeader}>
               <Text style={styles.cardHeaderTitle}>Artikel Unggulan</Text>
               <Text style={styles.cardHeaderDate}>15 Des 2024</Text>
             </View>
             <Text style={styles.cardBody}>
               Pelajari teknik React Native tingkat lanjut termasuk optimasi performa, 
               integrasi modul native, dan pola manajemen state yang canggih.
             </Text>
             <View style={styles.cardFooter}>
               <Text style={styles.cardFooterText}>Baca Selengkapnya</Text>
             </View>
           </View>

                     {/* Grid Card */}
           <View style={styles.gridCard}>
             <View style={styles.gridRow}>
               <View style={styles.gridItem}>
                 <Text style={styles.gridIcon}>⚡</Text>
                 <Text style={styles.gridLabel}>Cepat</Text>
               </View>
               <View style={styles.gridItem}>
                 <Text style={styles.gridIcon}>🔒</Text>
                 <Text style={styles.gridLabel}>Aman</Text>
               </View>
             </View>
             <View style={styles.gridRow}>
               <View style={styles.gridItem}>
                 <Text style={styles.gridIcon}>📱</Text>
                 <Text style={styles.gridLabel}>Mobile</Text>
               </View>
               <View style={styles.gridItem}>
                 <Text style={styles.gridIcon}>🌐</Text>
                 <Text style={styles.gridLabel}>Web</Text>
               </View>
             </View>
           </View>
        </View>

        {/* List Items with Icons */}
        <View style={styles.textGroup}>
          <Text style={styles.groupLabel}>Item Daftar dengan Ikon:</Text>
          
          <View style={styles.listItem}>
            <Text style={styles.listIcon}>🏠</Text>
            <Text style={styles.listText}>Beranda Dashboard</Text>
            <Text style={styles.listArrow}>›</Text>
          </View>
          
          <View style={styles.listItem}>
            <Text style={styles.listIcon}>👤</Text>
            <Text style={styles.listText}>Profil Pengguna</Text>
            <Text style={styles.listArrow}>›</Text>
          </View>
          
          <View style={styles.listItem}>
            <Text style={styles.listIcon}>⚙️</Text>
            <Text style={styles.listText}>Pengaturan</Text>
            <Text style={styles.listArrow}>›</Text>
          </View>
          
                      <View style={styles.listItem}>
              <Text style={styles.listIcon}>📊</Text>
              <Text style={styles.listText}>Analitik</Text>
              <Text style={styles.listArrow}>›</Text>
            </View>
        </View>

                 {/* Grid Patterns */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Pola Grid:</Text>
          
          <View style={styles.gridContainer}>
            <View style={styles.gridItem2}>
              <Text style={styles.gridNumber}>1</Text>
            </View>
            <View style={styles.gridItem2}>
              <Text style={styles.gridNumber}>2</Text>
            </View>
            <View style={styles.gridItem2}>
              <Text style={styles.gridNumber}>3</Text>
            </View>
            <View style={styles.gridItem2}>
              <Text style={styles.gridNumber}>4</Text>
            </View>
            <View style={styles.gridItem2}>
              <Text style={styles.gridNumber}>5</Text>
            </View>
            <View style={styles.gridItem2}>
              <Text style={styles.gridNumber}>6</Text>
            </View>
          </View>
        </View>
      </View>

             {/* ScrollView Demos Section */}
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>📜 Demo ScrollView</Text>
         
         {/* Horizontal Scroll with Cards */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Scroll Horizontal dengan Kartu:</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
            contentContainerStyle={styles.horizontalScrollContent}
          >
                         <View style={styles.scrollCard}>
               <Text style={styles.scrollCardTitle}>Kartu 1</Text>
               <Text style={styles.scrollCardContent}>Demo scroll horizontal</Text>
             </View>
             <View style={styles.scrollCard}>
               <Text style={styles.scrollCardTitle}>Kartu 2</Text>
               <Text style={styles.scrollCardContent}>Geser untuk lihat lebih</Text>
             </View>
             <View style={styles.scrollCard}>
               <Text style={styles.scrollCardTitle}>Kartu 3</Text>
               <Text style={styles.scrollCardContent}>Kartu yang indah</Text>
             </View>
             <View style={styles.scrollCard}>
               <Text style={styles.scrollCardTitle}>Kartu 4</Text>
               <Text style={styles.scrollCardContent}>Kartu terakhir</Text>
             </View>
          </ScrollView>
        </View>

                 {/* Vertical Scroll with Sections */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Scroll Vertikal dengan Bagian:</Text>
           
           <View style={styles.scrollSection}>
             <Text style={styles.scrollSectionTitle}>Bagian Alpha</Text>
             <Text style={styles.scrollSectionText}>
               Ini adalah bagian pertama yang mendemonstrasikan kemampuan scroll vertikal. 
               Setiap bagian dapat berisi konten dan gaya yang berbeda.
             </Text>
           </View>
           
           <View style={styles.scrollSection}>
             <Text style={styles.scrollSectionTitle}>Bagian Beta</Text>
             <Text style={styles.scrollSectionText}>
               Bagian kedua dengan latar belakang dan gaya yang berbeda. 
               Perhatikan bagaimana bagian-bagian tersusun vertikal dan dapat di-scroll.
             </Text>
           </View>
           
           <View style={styles.scrollSection}>
             <Text style={styles.scrollSectionTitle}>Bagian Gamma</Text>
             <Text style={styles.scrollSectionText}>
               Bagian ketiga yang menampilkan berbagai tata letak yang mungkin. 
               Setiap bagian dapat memiliki warna, jarak, dan konten yang unik.
             </Text>
           </View>
         </View>

                 {/* Nested Scroll Views */}
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>ScrollView Bersarang:</Text>
           
           <View style={styles.nestedContainer}>
             <Text style={styles.nestedTitle}>Kontainer Luar</Text>
             
             <ScrollView 
               horizontal 
               showsHorizontalScrollIndicator={false}
               style={styles.nestedHorizontal}
             >
               <View style={styles.nestedItem}>
                 <Text style={styles.nestedItemText}>Item A</Text>
               </View>
               <View style={styles.nestedItem}>
                 <Text style={styles.nestedItemText}>Item B</Text>
               </View>
               <View style={styles.nestedItem}>
                 <Text style={styles.nestedItemText}>Item C</Text>
               </View>
             </ScrollView>
             
             <Text style={styles.nestedSubtitle}>Scroll horizontal di dalam</Text>
           </View>
         </View>
      </View>

             {/* Interactive Elements */}
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>🎯 Elemen Interaktif</Text>
         
         <View style={styles.textGroup}>
           <Text style={styles.groupLabel}>Elemen yang Dapat Disentuh:</Text>
           
           <TouchableOpacity style={styles.interactiveButton}>
             <Text style={styles.buttonText}>Tombol Utama</Text>
           </TouchableOpacity>
           
           <TouchableOpacity style={styles.interactiveButtonSecondary}>
             <Text style={styles.buttonTextSecondary}>Tombol Sekunder</Text>
           </TouchableOpacity>
           
           <TouchableOpacity style={styles.interactiveCard}>
             <Text style={styles.interactiveCardText}>Sentuh kartu ini!</Text>
           </TouchableOpacity>
         </View>
       </View>

      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  
  // Header Styles
  header: {
    backgroundColor: '#6366f1',
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e0e7ff',
  },

  // Section Styles
  section: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },

  // Text Group Styles
  textGroup: {
    marginBottom: 25,
  },
  groupLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 15,
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 8,
  },

  // Text Demo Styles
  textDemo: {
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  // Font Weights
  textThin: { fontWeight: '100' },
  textLight: { fontWeight: '300' },
  textRegular: { fontWeight: '400' },
  textMedium: { fontWeight: '500' },
  textSemiBold: { fontWeight: '600' },
  textBold: { fontWeight: '700' },
  textExtraBold: { fontWeight: '800' },

  // Font Sizes
  textSmall: { fontSize: 12 },
  textMediumSize: { fontSize: 16 },
  textLarge: { fontSize: 20 },
  textExtraLarge: { fontSize: 28 },
  textHuge: { fontSize: 36 },

  // Text Colors & Backgrounds
  textPrimary: { color: '#3b82f6' },
  textSecondary: { color: '#6b7280' },
  textSuccess: { color: '#10b981' },
  textWarning: { color: '#f59e0b' },
  textError: { color: '#ef4444' },
  textWithBg: { 
    backgroundColor: '#fef3c7', 
    color: '#92400e',
    borderRadius: 6,
    textAlign: 'center',
  },
  textGradient: { 
    backgroundColor: '#c084fc', 
    color: 'white',
    borderRadius: 6,
    textAlign: 'center',
  },

  // Text Alignment
  textLeft: { textAlign: 'left' },
  textCenter: { textAlign: 'center' },
  textRight: { textAlign: 'right' },
  textJustify: { textAlign: 'justify' },

  // Card Layouts
  horizontalCard: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  cardIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  cardAction: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 18,
    color: '#6b7280',
  },

  verticalCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  cardHeaderDate: {
    fontSize: 12,
    color: '#6b7280',
  },
  cardBody: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 10,
  },
  cardFooter: {
    backgroundColor: '#d1fae5',
    padding: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  cardFooterText: {
    fontSize: 12,
    color: '#065f46',
    fontWeight: '500',
  },

  gridCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  gridItem: {
    alignItems: 'center',
    flex: 1,
  },
  gridIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  gridLabel: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },

  // List Items
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
  },
  listIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  listText: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  listArrow: {
    fontSize: 18,
    color: '#9ca3af',
  },

  // Grid Patterns
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem2: {
    width: (width - 80) / 3,
    height: 60,
    backgroundColor: '#e0e7ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 10,
  },
  gridNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3730a3',
  },

  // ScrollView Demos
  horizontalScroll: {
    marginVertical: 10,
  },
  horizontalScrollContent: {
    paddingRight: 20,
  },
  scrollCard: {
    width: 150,
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 15,
    marginRight: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  scrollCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400e',
    marginBottom: 5,
  },
  scrollCardContent: {
    fontSize: 14,
    color: '#a16207',
  },

  scrollSection: {
    backgroundColor: '#f0f9ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#0ea5e9',
  },
  scrollSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0c4a6e',
    marginBottom: 8,
  },
  scrollSectionText: {
    fontSize: 14,
    color: '#0369a1',
    lineHeight: 20,
  },

  nestedContainer: {
    backgroundColor: '#fdf2f8',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ec4899',
  },
  nestedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#831843',
    marginBottom: 10,
  },
  nestedHorizontal: {
    marginBottom: 10,
  },
  nestedItem: {
    backgroundColor: '#fce7f3',
    padding: 10,
    borderRadius: 6,
    marginRight: 10,
    minWidth: 80,
    alignItems: 'center',
  },
  nestedItemText: {
    fontSize: 14,
    color: '#be185d',
    fontWeight: '500',
  },
  nestedSubtitle: {
    fontSize: 12,
    color: '#9d174d',
    fontStyle: 'italic',
  },

  // Interactive Elements
  interactiveButton: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  interactiveButtonSecondary: {
    backgroundColor: '#6b7280',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonTextSecondary: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  interactiveCard: {
    backgroundColor: '#fef3c7',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f59e0b',
    borderStyle: 'dashed',
  },
  interactiveCardText: {
    fontSize: 16,
    color: '#92400e',
    fontWeight: '600',
  },

  
});
