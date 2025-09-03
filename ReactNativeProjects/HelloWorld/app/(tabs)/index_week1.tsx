import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello World!</Text>
      <Text style={styles.subtitle}>Nama: Muchlis Wahyu Saputra</Text>
      <Text style={styles.subtitle}>NIM: 10231054</Text>
      <Text style={styles.subtitle}>Kelas: Pemrograman Mobile</Text>
      <Text style={styles.subtitle}>Hobi: Bermain Basket</Text>
      <Text style={styles.motto}>Motto: &ldquo;Berusaha, Berdoa, dan Bertawakal&rdquo;</Text>
      <Text style={styles.info}>Aplikasi Mobile Pertama Saya 🚀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C3E50', // Dark blue-gray background
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    borderRadius: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#F39C12', // Orange color
    marginBottom: 35,
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  subtitle: {
    fontSize: 22,
    color: '#ECF0F1', // Light gray
    marginBottom: 18,
    textAlign: 'center',
    fontWeight: '600',
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  motto: {
    fontSize: 18,
    color: '#E74C3C', // Red color
    marginTop: 20,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    fontStyle: 'italic',
    paddingHorizontal: 25,
    paddingVertical: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  info: {
    fontSize: 16,
    color: '#1ABC9C', // Turquoise color
    marginTop: 25,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingHorizontal: 20,
    fontWeight: '500',
    borderRadius: 50,
    backgroundColor: 'rgb(255, 255, 255)',
    paddingVertical: 10,
  },
});