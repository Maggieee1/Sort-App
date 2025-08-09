import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from "expo-router";

const router = useRouter();

function generateRandomArray(size = 10, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max) + 5);
}

function mergeSortSteps(arr) {
  const steps = [];
  const array = arr.slice();
  const startTime = performance.now()

  function mergeSort(a, left, right) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);
    mergeSort(a, left, mid);
    mergeSort(a, mid + 1, right);
    merge(a, left, mid, right);
  }

  function merge(a, left, mid, right) {
    const leftPart = a.slice(left, mid + 1);
    const rightPart = a.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftPart.length && j < rightPart.length) {
      if (leftPart[i] <= rightPart[j]) {
        a[k++] = leftPart[i++];
      } else {
        a[k++] = rightPart[j++];
      }
      steps.push(a.slice());
    }

    while (i < leftPart.length) {
      a[k++] = leftPart[i++];
      steps.push(a.slice());
    }

    while (j < rightPart.length) {
      a[k++] = rightPart[j++];
      steps.push(a.slice());
    }
  }

  mergeSort(array, 0, array.length - 1);
  const endTime = performance.now()
  const duration = endTime - startTime
  return { steps, stepCount: steps.length, duration };
}

export default function MergeSortVisualizer() {
  const [array, setArray] = useState(generateRandomArray(arraySize));
  const [steps, setSteps] = useState([]);
  const [stepCount, setStepCount] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [arraySize, setArraySize] = useState(10);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setArray(generateRandomArray(arraySize));
  }, [arraySize]);

  useEffect(() => {
    const { steps, stepCount, duration } = mergeSortSteps(array);
    setSteps(steps);
    setStepCount(stepCount);
    setStepIndex(0);
    setTimer(duration);
    setIsPlaying(false);
  }, [array]);

  useEffect(() => {
    let intervalId = null;
    if (isPlaying) {
      intervalId = setInterval(() => {
        setStepIndex((prev) => {
          if (prev < steps.length - 1) {
            return prev + 1;
          } else {
            clearInterval(intervalId);
            setIsPlaying(false);
            return prev;
          }
        });
      }, 100);
    }
    return () => clearInterval(intervalId);
  }, [isPlaying, steps]);

const currentArray = steps.length > 0 ? steps[stepIndex] : array;
const displayArray =
  currentArray.length > 10
    ? [...currentArray.slice(0, 10), '...']
    : currentArray;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Merge Sort</Text>

      <View style={styles.barContainer}>
        {displayArray.map((val, idx) => (
          <View key={idx} style={[styles.bar, { height: val * 2 }]}>
            <Text style={styles.barLabel}>{val}</Text>
          </View>
        ))}
      </View>

      <View style={styles.controls}>
        <Button title="Back" onPress={() => router.back()} />
        <Button title={isPlaying ? 'Pause' : 'Play'} onPress={() => setIsPlaying(!isPlaying)} />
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
      <Text style={styles.stats}>Time: {(timer).toFixed(5)}ms</Text>
      <Text style={styles.stats}>Steps: {stepCount}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 200,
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
  bar: {
    width: 15,
    marginHorizontal: 2,
    backgroundColor: 'teal',
    justifyContent: 'flex-end',
  },
  barLabel: {
    fontSize: 10,
    color: 'white',
    textAlign: 'center',
  },
  controls: {
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  stats: {
    fontSize: 16,
    marginTop: 5,
  },
});
