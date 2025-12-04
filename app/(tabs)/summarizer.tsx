
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Button, View, StyleSheet } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useState } from 'react';

interface Exercise {
    question: string;
    answer: string;
}

export default function SummarizerScreen() {
  const [summary, setSummary] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>([]);

  const handlePress = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
      });
      if (result.canceled || !result.assets) {
        return;
      }
      const file = result.assets[0];
      if (!file) {
        return;
      }

      const formData = new FormData();
      formData.append('file', {
        uri: file.uri,
        name: file.name,
        type: file.mimeType,
      } as any);

      const response = await fetch('/api/summarize', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = await response.json();
      setSummary(data.summary);
      setExercises(data.exercises);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">PDF Summarizer</ThemedText>
      <Button title="Upload PDF" onPress={handlePress} />
      {summary && (
        <View style={styles.results}>
          <ThemedText type="subtitle">Summary</ThemedText>
          <ThemedText>{summary}</ThemedText>
        </View>
      )}
      {exercises.length > 0 && (
        <View style={styles.results}>
          <ThemedText type="subtitle">Exercises</ThemedText>
          {exercises.map((exercise, index) => (
            <View key={index} style={styles.exercise}>
              <ThemedText>{index + 1}. {exercise.question}</ThemedText>
            </View>
          ))}
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  results: {
    marginTop: 16,
  },
  exercise: {
    marginTop: 8,
  }
});
