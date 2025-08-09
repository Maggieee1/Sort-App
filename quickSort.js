import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from "expo-router";
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';

const router = useRouter();

function generateRandomArray(size = 10, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max) + 5);
}

function quickSortSteps(arr) {
  const steps = [];
  const a = arr.slice();
  let stepCount = 0;
  const startTime = performance.now()

  function quickSortHelper(start, end) {
    if (start >= end) return;

    let index = partition(start, end);
    quickSortHelper(start, index - 1);
    quickSortHelper(index + 1, end);
  }

  function partition(start, end) {
    const pivot = a[end];
    let i = start;

    for (let j = start; j < end; j++) {
      if (a[j] < pivot) {
        [a[i], a[j]] = [a[j], a[i]];
        steps.push(a.slice());
        stepCount++;
        i++;
      }
    }
    [a[i], a[end]] = [a[end], a[i]];
    steps.push(a.slice());
    stepCount++;
    return i;
  }

  quickSortHelper(0, a.length - 1);
  const endTime = performance.now()
  const duration = endTime - startTime
  return { steps, stepCount, duration };
}

export default function QuickSortVisualizer() {
  const [array, setArray] = useState(generateRandomArray(arraySize));
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [arraySize, setArraySize] = useState(10);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setArray(generateRandomArray(arraySize));
  }, [arraySize]);

  useEffect(() => {
    const { steps, stepCount, duration } = quickSortSteps(array);
    setSteps(steps);
    setStepCount(stepCount);
    setStepIndex(0);
    setIsPlaying(false);
    setTimer(duration);
  }, [array]);

  useEffect(() => {
    let intervalId = null;
    if (isPlaying && stepIndex < steps.length - 1) {
      intervalId = setInterval(() => {
        setStepIndex((i) => i + 1);
      }, 100);
    } else {
      clearInterval(intervalId);
    }
    return () => clearInterval(intervalId);
  }, [isPlaying, stepIndex, steps]);

const currentArray = steps.length > 0 ? steps[stepIndex] : array;
const displayArray =
  currentArray.length > 10
    ? [...currentArray.slice(0, 10), '...']
    : currentArray;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Quick Sort</Text>

      <View style={styles.barContainer}>
        {displayArray.map((val, idx) => (
          <View key={idx} style={[styles.bar, { height: val * 2 }]}>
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
      <Text style={styles.info}>Runtime: {(timer).toFixed(5)}ms</Text>
      <Text style={styles.info}>Steps: {stepCount}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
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
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 200,
    width: '100%',
    justifyContent: 'center',
  },
  bar: {
    width: 15,
    marginHorizontal: 2,
    backgroundColor: 'skyblue',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barLabel: {
    fontSize: 10,
    color: '#333',
    paddingBottom: 2,
  },
  controls: {
    marginTop: 20,
    width: '100%',
    gap: 10,
  },
  info: {
    marginTop: 10,
    fontSize: 16,
  },
});
