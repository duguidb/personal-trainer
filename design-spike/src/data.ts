// Invented sample data shared by every version of the page. Not real measurements.

export const week = { number: 50, range: '7 – 13 Dec', synced: '12 min ago' }

export type Stat = {
  key: string
  label: string
  value: string
  unit: string
  delta: string
  dir: 'up' | 'down'
  note: string
}

export const stats: Stat[] = [
  { key: 'weight', label: 'Weight', value: '81.4', unit: 'kg', delta: '0.3', dir: 'down', note: '6 of 7 days' },
  { key: 'calories', label: 'Calories', value: '2,450', unit: 'kcal', delta: '120', dir: 'up', note: 'P 180 · C 260 · F 75' },
  { key: 'steps', label: 'Steps', value: '9,200', unit: '', delta: '600', dir: 'up', note: 'daily average' },
  { key: 'sleep', label: 'Sleep', value: '7h 10m', unit: '', delta: '15m', dir: 'down', note: 'per night' },
]

// A day can hold more than one activity (Thursday: gym, then volleyball).
export const days: { day: string; activities: ('Gym' | 'VB' | 'Run')[] }[] = [
  { day: 'Mo', activities: ['Gym'] },
  { day: 'Tu', activities: ['Run'] },
  { day: 'We', activities: ['VB'] },
  { day: 'Th', activities: ['Gym', 'VB'] },
  { day: 'Fr', activities: ['Run'] },
  { day: 'Sa', activities: ['VB'] },
  { day: 'Su', activities: [] },
]

export const activitySummary = 'Gym 2 · Volleyball 3 · Run 2'

// Running for the week.
export const running = {
  distance: '12.6',
  delta: '2.1 km',
  dir: 'up' as const,
  facts: [
    ['2', 'runs'],
    ['1h 10m', 'time'],
    ['7.4 km', 'longest'],
  ],
}

export const books = [
  { title: 'Der Vorleser', from: 34, to: 51 },
  { title: 'Atomic Habits', from: 10, to: 10 },
]

export const german = { hours: '3.5', delta: '40m more than last week' }

export const photos: { angle: string; date: string | null }[] = [
  { angle: 'Front', date: '13 Dec' },
  { angle: 'Back', date: null },
  { angle: 'Side', date: '13 Dec' },
]

export const views = ['Check-in', 'Trends', 'Photos']
