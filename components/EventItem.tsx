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

      <View style={styles.buttons}>
        <Button title="Edit" onPress={onEdit} />
        <Button title="Delete" color="red" onPress={onDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 6,
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
});
