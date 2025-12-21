import { View, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { getEvents, deleteEvent, Event } from '../../repository/EventRepository';
import EventItem from '../../components/EventItem';

export default function EventListScreen() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);

  // Load ONCE
  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await getEvents();
      setEvents(data);
    } catch {
      Alert.alert('Error', 'Could not load events');
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert('Confirm Delete', 'Delete this event?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteEvent(id);
            setEvents(prev => prev.filter(e => e.id !== id)); // 🔹 no reload
          } catch {
            Alert.alert('Error', 'Delete failed');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Button title="Add Event" onPress={() => router.push('/form')} />

      <FlatList
        data={events}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <EventItem
            event={item}
            onEdit={() =>
              router.push({ pathname: '/form', params: { id: item.id.toString() } })
            }
            onDelete={() => handleDelete(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f7' },
});
