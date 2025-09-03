// ===================
// WEEK 2: Fundamentals
// ===================
// Core Components & Styling Exploration
// Nama: Muchlis Wahyu Saputra
// NIM: 10231054

import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>MWS</Text>
          </View>
        </View>
        
        <View style={styles.profileInfo}>
          <Text style={styles.name}>Muchlis Wahyu Saputra</Text>
          <Text style={styles.nim}>10231054</Text>
          <Text style={styles.title}>Mahasiswa Sistem Informasi</Text>
          <Text style={styles.company}>Institut Teknologi Kalimantan</Text>
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Semester</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Mata Kuliah</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4.0</Text>
            <Text style={styles.statLabel}>Target IPK</Text>
          </View>
        </View>
        
        <View style={styles.bioContainer}>
          <Text style={styles.bioTitle}>About Me</Text>
          <Text style={styles.bioText}>
            Saya adalah mahasiswa Sistem Informasi semester 5 di Institut Teknologi Kalimantan. 
            Memiliki passion dalam pengembangan aplikasi mobile dan web. Saat ini sedang 
            mempelajari React Native untuk pengembangan aplikasi mobile cross-platform. 
            Berpengalaman dalam beberapa bahasa pemrograman dan framework modern.
          </Text>
        </View>
        
        <View style={styles.skillsContainer}>
          <Text style={styles.skillsTitle}>Technical Skills</Text>
          <View style={styles.skillsRow}>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>React Native</Text>
            </View>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>JavaScript</Text>
            </View>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>TypeScript</Text>
            </View>
          </View>
          <View style={styles.skillsRow}>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>HTML/CSS</Text>
            </View>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>Python</Text>
            </View>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>Svelte</Text>
            </View>
          </View>
          <View style={styles.skillsRow}>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>Git</Text>
            </View>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>VS Code</Text>
            </View>
            <View style={styles.skillTag}>
              <Text style={styles.skillText}>Figma</Text>
            </View>
          </View>
        </View>

        <View style={styles.educationContainer}>
          <Text style={styles.educationTitle}>Current Courses</Text>
          <View style={styles.courseItem}>
            <Text style={styles.courseName}>• Pemrograman Mobile</Text>
            <Text style={styles.courseCode}>SI2515045</Text>
          </View>
          <View style={styles.courseItem}>
            <Text style={styles.courseName}>• Penggalian Data</Text>
            <Text style={styles.courseCode}>SI2515046</Text>
          </View>
          <View style={styles.courseItem}>
            <Text style={styles.courseName}>• Keamanan Sistem Informasi</Text>
            <Text style={styles.courseCode}>SI2515047</Text>
          </View>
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
  profileCard: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3498db',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  name: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
    textAlign: 'center',
  },
  nim: {
    fontSize: 18,
    color: '#7f8c8d',
    marginBottom: 8,
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    color: '#3498db',
    marginBottom: 5,
    fontWeight: '600',
    textAlign: 'center',
  },
  company: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 25,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ecf0f1',
    marginBottom: 30,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#ecf0f1',
    height: '80%',
  },
  bioContainer: {
    marginBottom: 30,
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 15,
  },
  bioTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  bioText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#34495e',
    textAlign: 'justify',
  },
  skillsContainer: {
    marginBottom: 30,
  },
  skillsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  skillTag: {
    backgroundColor: '#e3f2fd',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 12,
    marginBottom: 8,
    shadowColor: '#1976d2',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  skillText: {
    fontSize: 14,
    color: '#1976d2',
    fontWeight: '600',
  },
  educationContainer: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 15,
  },
  educationTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  courseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  courseName: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
    flex: 1,
  },
  courseCode: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
    marginLeft: 10,
  },
});