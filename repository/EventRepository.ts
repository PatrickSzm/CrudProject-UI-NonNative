import AsyncStorage from '@react-native-async-storage/async-storage';

export type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
};

const STORAGE_KEY = 'EVENTS';

// ✅ always an array (no null)
let cachedEvents: Event[] = [];
let isLoaded = false;

export const getEvents = async (): Promise<Event[]> => {
  try {
    if (isLoaded) {
      return cachedEvents;
    }

    const json = await AsyncStorage.getItem(STORAGE_KEY);
    cachedEvents = json ? JSON.parse(json) : [];
    isLoaded = true;

    return cachedEvents;
  } catch (e) {
    console.error('Failed to load events', e);
    throw e;
  }
};

const saveEvents = async (events: Event[]) => {
  cachedEvents = events;
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

export const addEvent = async (event: Omit<Event, 'id'>) => {
  const events = await getEvents();
  const nextId = events.length
    ? Math.max(...events.map(e => e.id)) + 1
    : 1;

  const newEvent: Event = { ...event, id: nextId };
  await saveEvents([...events, newEvent]);
  return newEvent;
};

export const updateEvent = async (updated: Event) => {
  const events = await getEvents();
  await saveEvents(events.map(e => (e.id === updated.id ? updated : e)));
};

export const deleteEvent = async (id: number) => {
  const events = await getEvents();
  await saveEvents(events.filter(e => e.id !== id));
};
