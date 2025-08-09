import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

const algorithm = ["Bubble Sort"];
const router = useRouter();

function generateRandomArray(size = 10, maxVal = 100) {
  const arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * maxVal) + 5);
  }
  return arr;
}

export default function BubbleSort() {
  const [array, setArray] = useState(generateRandomArray(arraySize));
  const [steps, setSteps] = useState([]);
  const [stepCount, setStepCount] = useState(0);
  const [arraySize, setArraySize] = useState(10);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  function bubbleSortSteps(arr) {
    const steps = [];
    const a = arr.slice();
    const start = performance.now();
    let n = a.length;
    let swapped;
    let stepCount = 0
    do {
      swapped = false;
      for (let i = 1; i < n; i++) {
        if (a[i - 1] > a[i]) {
          const temp = a[i - 1];
          a[i - 1] = a[i];
          a[i] = temp;
          swapped = true;
          steps.push(a.slice());
          stepCount++;
        }
      }
      n--;
    } while (swapped);
    const end = performance.now();
    const duration = end - start;
    console.log(duration)
    return { steps, stepCount, duration};
  }

  useEffect(() => {
  setArray(generateRandomArray(arraySize));
}, [arraySize]);

  useEffect(() => {
  const newArray = generateRandomArray(arraySize);
  setArray(newArray);

  const { steps, stepCount, duration } = bubbleSortSteps(newArray);
  setSteps(steps);
  setStepIndex(0);
  setStepCount(stepCount);
  setIsPlaying(false);
  setTimer(duration);
}, [arraySize]);


  useEffect(() => {
    if (isPlaying && stepIndex < steps.length - 1) {
      timerRef.current = setTimeout(() => {
        setStepIndex((i) => i + 1);
      }, 100);
    } else {
      setIsPlaying(false);
    }
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, stepIndex]);

const currentArray = steps.length > 0 ? steps[stepIndex] : array;
const displayArray =
  currentArray.length > 10
    ? [...currentArray.slice(0, 10), '...']
    : currentArray;


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bubble Sort</Text>

      <View style={styles.barContainer}>
        {displayArray.map((val, idx) => (
          <View
            key={idx}
            style={[styles.bar, { height: val * 2 }]}
          >
            <Text style={styles.barLabel}>{val}</Text>
          </View>
        ))}
      </View>

      <View style={styles.controls}>
        <Button title="Back" onPress={() => router.back()} />
        <Button title={isPlaying ? "Pause" : "Play"} onPress={() => setIsPlaying(!isPlaying)} />
        <Button
          title="Step Back"
          onPress={() => setStepIndex((i) => Math.max(0, i - 1))}
          disabled={stepIndex === 0}
        />
        <Button
          title="Step Forward"
          onPress={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
          disabled={stepIndex === steps.length - 1}
        />
      </View>
      <View style={styles.buttonRow}>
        <Text style={styles.label}>Size:</Text>
        <Button title="10" onPress={() => {setArraySize(10); setTimer(0)}} />
        <Button title="100" onPress={() => {setArraySize(100); setTimer(0)}} />
        <Button title="1000" onPress={() => {setArraySize(1000); setTimer(0)}} />
      </View>
        <Text style={styles.timerText}>{(timer).toFixed(5)}ms</Text>
        <Text>Steps: {stepCount}</Text>      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 20,
    marginRight: 20,
    marginTop: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  barContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 200,
    flexWrap: "wrap",
  },
  bar: {
    width: 15,
    backgroundColor: "#3498db",
    marginHorizontal: 2,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  barLabel: {
    color: "white",
    fontSize: 10,
    padding: 2,
  },
  controls: {
    marginTop: 20,
    gap: 10,
    width: "100%",
  },
  timerText: {
  fontSize: 16,
  marginBottom: 10,
  marginBottom: 10,
},
});
