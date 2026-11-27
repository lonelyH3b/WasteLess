import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wasteless</Text>
      <Text style={styles.subtitle}>Measure once. Cut right.</Text>
      <Pressable style={styles.button} onPress={() => router.push('/optimizer')}>
        <Text style={styles.buttonText}>Cut Optimizer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { marginTop: 8, fontSize: 16, color: '#555' },
  button: {
    marginTop: 24,
    backgroundColor: '#F4C430',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: { fontSize: 16, fontWeight: '600' },
});
