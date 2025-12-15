import AsyncStorage from '@react-native-async-storage/async-storage';

export type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
};

const STORAGE_KEY = 'EVENTS';

export const getEvents = async (): Promise<Event[]> => {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
};

export const saveEvents = async (events: Event[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

export const addEvent = async (event: Omit<Event, 'id'>) => {
  const events = await getEvents();
  const nextId = events.length ? Math.max(...events.map(e => e.id)) + 1 : 1;
  events.push({ ...event, id: nextId });
  await saveEvents(events);
};

export const updateEvent = async (updated: Event) => {
  const events = await getEvents();
  const newEvents = events.map(e => (e.id === updated.id ? updated : e));
  await saveEvents(newEvents);
};

export const deleteEvent = async (id: number) => {
  const events = await getEvents();
  const newEvents = events.filter(e => e.id !== id);
  await saveEvents(newEvents);
};
