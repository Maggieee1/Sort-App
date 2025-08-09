import { View, Text, Button } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Sort App</Text>

      <Link href="/bubbleSort" style={styles.link}>
        Go to Bubble Sort
      </Link>
      <Link href="/quickSort" style={styles.link}>
        Go to Quick Sort
      </Link>
      <Link href="/mergeSort" style={styles.link}>
        Go to Merge Sort
      </Link>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 40,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  link: {
    fontSize: 18,
    color: "#3498db",
    marginBottom: 10,
  },
});
