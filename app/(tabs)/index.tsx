import { View, FlatList, Button, Alert, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { getEvents, deleteEvent, Event } from '../../repository/EventRepository';
import EventItem from '../../components/EventItem';

export default function EventListScreen() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);

  const loadEvents = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  useFocusEffect(() => {
    loadEvents();
  });

  const handleDelete = (id: number) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteEvent(id);
            loadEvents();
          },
        },
      ]
    );
  };

  const handleEdit = (event: Event) => {
    router.push({
      pathname: '/form',
      params: { id: event.id.toString() },
    });
  };

  const handleAdd = () => router.push('/form');

  return (
    <View style={styles.container}>
      <Button title="Add Event" color="#4CAF50" onPress={handleAdd} />
      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <EventItem event={item} onEdit={() => handleEdit(item)} onDelete={() => handleDelete(item.id)} />
        )}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f7' },
});
