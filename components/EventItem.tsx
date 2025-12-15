import { View, Text, Button, StyleSheet } from 'react-native';
import { Event } from '../repository/EventRepository';

type Props = {
  event: Event;
  onEdit: () => void;
  onDelete: () => void;
};

export default function EventItem({ event, onEdit, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{event.title}</Text>
      <Text>{event.date}</Text>
      <Text>{event.location}</Text>
      <View style={styles.buttonRow}>
        <Button title="Edit" color="#2196F3" onPress={onEdit} />
        <Button title="Delete" color="#F44336" onPress={onDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
});
