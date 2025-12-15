import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { getEvents, addEvent, updateEvent, Event } from '../repository/EventRepository';

export default function EventFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const isEdit = !!params.id;

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  // Load event once for edit
  useEffect(() => {
    if (isEdit) {
      const load = async () => {
        const events = await getEvents();
        const event = events.find(e => e.id === Number(params.id));
        if (event) {
          setTitle(event.title);
          setDate(event.date);
          setLocation(event.location);
        }
      };
      load();
    }
  }, []);

  const handleSubmit = async () => {
    // Validation: all fields required
    if (!title.trim() || !date.trim() || !location.trim()) {
      Alert.alert('Validation Error', 'All fields are required');
      return;
    }

    // Validation: date format YYYY-MM-DD
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      Alert.alert('Validation Error', 'Date must be in YYYY-MM-DD format');
      return;
    }

    // Submit
    if (isEdit) {
      await updateEvent({ id: Number(params.id), title, date, location });
    } else {
      await addEvent({ title, date, location });
    }

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{isEdit ? 'Edit Event' : 'Add Event'}</Text>

      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Date</Text>
      <TextInput style={styles.input} placeholder="YYYY-MM-DD" value={date} onChangeText={setDate} />

      <Text style={styles.label}>Location</Text>
      <TextInput style={styles.input} value={location} onChangeText={setLocation} />

      <Button title={isEdit ? 'Update' : 'Add'} color="#4CAF50" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f7' },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    marginTop: 5,
  },
});
