import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { getEvents, addEvent, updateEvent } from '../repository/EventRepository';

export default function EventFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = !!id;

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    if (isEdit) {
      (async () => {
        try {
          const events = await getEvents();
          const event = events.find(e => e.id === Number(id));
          if (event) {
            setTitle(event.title);
            setDate(event.date);
            setLocation(event.location);
          }
        } catch {
          Alert.alert('Error', 'Failed to load event');
        }
      })();
    }
  }, []);

  const handleSubmit = async () => {
    if (!title || !date || !location) {
      Alert.alert('Validation Error', 'All fields required');
      return;
    }

    try {
      if (isEdit) {
        await updateEvent({
          id: Number(id),
          title,
          date,
          location,
        });
      } else {
        await addEvent({ title, date, location });
      }
      router.back();
    } catch {
      Alert.alert('Error', 'Save failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{isEdit ? 'Edit Event' : 'Add Event'}</Text>

      <Text>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text>Date</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} />

      <Text>Location</Text>
      <TextInput style={styles.input} value={location} onChangeText={setLocation} />

      <Button title={isEdit ? 'Update' : 'Add'} onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 8,
  },
});
