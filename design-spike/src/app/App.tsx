import './app.css'

import {
  Activity,
  ArrowDown,
  ArrowUp,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  FileUp,
  HeartPulse,
  Images,
  ListChecks,
  Plus,
  RefreshCw,
  TrendingUp,
  User,
  Watch,
  X,
} from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'

import { activitySummary, books, days, german, running, stats, week } from '../data'
import type { Kit, NavItem } from './kit'
import { TrendChart } from './TrendChart'

const nav: NavItem[] = [
  { id: 'week', label: 'Week', icon: <CalendarDays size={22} /> },
  { id: 'photos', label: 'Photos', icon: <Images size={22} /> },
  { id: 'checkin', label: 'Check-in', icon: <Plus size={24} />, primary: true },
  { id: 'trends', label: 'Trends', icon: <TrendingUp size={22} /> },
  { id: 'more', label: 'More', icon: <Ellipsis size={22} /> },
]

function Photo({ empty, small }: { empty?: boolean; small?: boolean }) {
  return (
    <div className={'lb-photo' + (empty ? ' lb-photo-empty' : '')}>
      {empty ? <Plus size={small ? 16 : 24} /> : <User size={small ? 18 : 36} opacity={0.5} />}
    </div>
  )
}

function WeekScreen({ kit, start }: { kit: Kit; start?: string }) {
  const { Title, Heading, Text, Card, IconButton, Chip, Progress, Segmented } = kit
  const [section, setSection] = useState(start === 'life' ? 'Lifestyle' : 'Health')

  return (
    <>
      <header className="lb-top">
        <div className="lb-row">
          <IconButton label="Previous week">
            <ChevronLeft size={18} />
          </IconButton>
          <div>
            <Title>Week {week.number}</Title>
            <Text dim size="sm">
              {week.range}
            </Text>
          </div>
          <IconButton label="Next week">
            <ChevronRight size={18} />
          </IconButton>
        </div>
        <Chip tone="good">
          <span className="lb-row" style={{ gap: 4 }}>
            <RefreshCw size={12} />
            {week.synced}
          </span>
        </Chip>
      </header>

      <main className="lb-main">
        <Segmented label="Section" options={['Health', 'Lifestyle']} value={section} onChange={setSection} />

        {section === 'Health' ? (
          <>
            <div className="lb-grid2">
              {stats.map((s) => (
                <Card key={s.key} tight>
                  <Text dim size="xs">
                    {s.label}
                  </Text>
                  <div className="lb-row lb-baseline">
                    <Text strong size="xl">
                      {s.value}
                    </Text>
                    <Text dim size="sm">
                      {s.unit}
                    </Text>
                  </div>
                  <Text dim size="xs">
                    <span className="lb-row" style={{ gap: 2 }}>
                      {s.dir === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                      {s.delta} vs last week
                    </span>
                  </Text>
                  <Text dim size="xs">
                    {s.note}
                  </Text>
                </Card>
              ))}
            </div>

            <Card tight>
              <Text dim size="xs">
                Running
              </Text>
              <div className="lb-row lb-between" style={{ alignItems: 'flex-end' }}>
                <div style={{ whiteSpace: 'nowrap' }}>
                  <div className="lb-row lb-baseline">
                    <Text strong size="xl">
                      {running.distance}
                    </Text>
                    <Text dim size="sm">
                      km
                    </Text>
                  </div>
                  <Text dim size="xs">
                    <span className="lb-row" style={{ gap: 2 }}>
                      <ArrowUp size={12} />
                      {running.delta} vs last week
                    </span>
                  </Text>
                </div>
                <div className="lb-facts">
                  {running.facts.map(([value, label]) => (
                    <div key={label}>
                      <Text strong size="sm">
                        {value}
                      </Text>
                      <Text dim size="xs">
                        {label}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div className="lb-stack">
                <div className="lb-row lb-between">
                  <Heading>Activity</Heading>
                  <Text dim size="sm">
                    {activitySummary}
                  </Text>
                </div>
                <div className="lb-grid7">
                  {days.map((d) => (
                    <div key={d.day} className="lb-day">
                      <Text dim size="xs">
                        {d.day}
                      </Text>
                      {d.activities.length ? (
                        d.activities.map((a) => (
                          <Chip key={a} tone={a === 'Gym' ? 'accent' : a === 'VB' ? 'warm' : 'neutral'}>
                            {a}
                          </Chip>
                        ))
                      ) : (
                        <Text dim size="sm">
                          –
                        </Text>
                      )}
                    </div>
                  ))}
                </div>
                <Text dim size="xs">
                  Sets this week: Back 14 · Chest 12 · Legs 10 · Shoulders 8
                </Text>
              </div>
            </Card>
          </>
        ) : (
          <>
            <Card>
              <div className="lb-stack">
                <Heading>Books</Heading>
                {books.map((b) => (
                  <div key={b.title} className="lb-stack-sm">
                    <div className="lb-row lb-between">
                      <Text size="sm">{b.title}</Text>
                      <Text dim size="sm">
                        {b.from}% → {b.to}%
                      </Text>
                    </div>
                    <Progress value={b.to} label={b.title} />
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <div className="lb-row lb-between">
                <div>
                  <Heading>German study</Heading>
                  <Text dim size="sm">
                    {german.delta}
                  </Text>
                </div>
                <div className="lb-row lb-baseline">
                  <Text strong size="xl">
                    {german.hours}
                  </Text>
                  <Text dim size="sm">
                    h
                  </Text>
                </div>
              </div>
            </Card>
            <Card>
              <Heading>Note</Heading>
              <Text dim size="sm">
                Nothing written for this week yet.
              </Text>
            </Card>
          </>
        )}
      </main>
    </>
  )
}

function PhotosScreen({ kit }: { kit: Kit }) {
  const { Title, Text, Card, Button, Segmented } = kit
  const [angle, setAngle] = useState('Front')
  const weeks = ['4 Oct', '1 Nov', '15 Nov', '29 Nov', '6 Dec', '13 Dec']
  const [pair, setPair] = useState<[number, number]>([0, 5])

  return (
    <>
      <header className="lb-top">
        <Title>Photos</Title>
        <Button kind="quiet">Save as image</Button>
      </header>
      <main className="lb-main">
        <Segmented label="Angle" options={['Front', 'Back', 'Side']} value={angle} onChange={setAngle} />
        <Card>
          <div className="lb-grid2">
            {pair.map((i, side) => (
              <div key={side} className="lb-stack-sm lb-center">
                <Photo />
                <Text strong size="sm">
                  {weeks[i]}
                </Text>
                <Text dim size="xs">
                  {i === 0 ? 'First check-in' : 'Week ' + (40 + i * 2)}
                </Text>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="lb-stack">
            <Text dim size="sm">
              Tap a week to put it on the right.
            </Text>
            <div className="lb-strip">
              {weeks.map((w, i) => (
                <div
                  key={w}
                  className={'lb-thumb' + (pair.includes(i) ? ' lb-thumb-on' : '')}
                  onClick={() => i !== pair[0] && setPair([pair[0], i])}
                >
                  <Photo small />
                  <Text dim size="xs">
                    {w}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </main>
    </>
  )
}

function TrendsScreen({ kit }: { kit: Kit }) {
  const { Title, Heading, Text, Card, Segmented } = kit
  const [metric, setMetric] = useState('Weight')
  const [range, setRange] = useState('12w')

  return (
    <>
      <header className="lb-top">
        <Title>Trends</Title>
      </header>
      <main className="lb-main">
        <Segmented label="Metric" options={['Weight', 'Calories', 'Steps', 'Sleep']} value={metric} onChange={setMetric} />
        <Card>
          <div className="lb-stack">
            <div>
              <Heading>Weight, weekly average (kg)</Heading>
              <Text dim size="xs">
                Weeks 39 to 50 · invented data
              </Text>
            </div>
            <TrendChart />
          </div>
        </Card>
        <Segmented label="Range" options={['4w', '12w', '6m', '1y']} value={range} onChange={setRange} />
        <div className="lb-grid3">
          {[
            ['Start', '83.1'],
            ['Now', '81.4'],
            ['Change', '−1.7'],
          ].map(([label, value]) => (
            <Card key={label} tight>
              <Text dim size="xs">
                {label}
              </Text>
              <Text strong size="md">
                {value} kg
              </Text>
            </Card>
          ))}
        </div>
      </main>
    </>
  )
}

function MoreScreen({ kit }: { kit: Kit }) {
  const { Title, Text, Card } = kit
  const rows: [ReactNode, string, string][] = [
    [<ListChecks size={20} />, 'Trackers', 'Books, German study'],
    [<Activity size={20} />, 'Activity types', 'Gym, Volleyball, Running'],
    [<Watch size={20} />, 'WHOOP', 'Connected · synced 12 min ago'],
    [<HeartPulse size={20} />, 'Apple Health', 'Sent by your phone · 3h ago'],
    [<FileUp size={20} />, 'MacroFactor Workouts', 'Upload a file'],
    [<BookOpen size={20} />, 'Finished books', '4 in 2026'],
    [<Download size={20} />, 'Export', 'Pick a period'],
  ]

  return (
    <>
      <header className="lb-top">
        <Title>More</Title>
      </header>
      <main className="lb-main">
        <Card>
          <div className="lb-list">
            {rows.map(([icon, label, detail]) => (
              <div key={label} className="lb-item">
                <span className="lb-item-icon">{icon}</span>
                <div className="lb-grow">
                  <Text>{label}</Text>
                  <Text dim size="xs">
                    {detail}
                  </Text>
                </div>
                <span className="lb-chevron">
                  <ChevronRight size={18} />
                </span>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </>
  )
}

function CheckinFlow({ kit, onClose, start }: { kit: Kit; onClose: () => void; start?: string }) {
  const { Title, Text, Card, Button, IconButton, NumberField, NoteField } = kit
  const [step, setStep] = useState(Math.min(2, Math.max(0, Number(start ?? 1) - 1)))
  const titles = ['Photos', 'This week', 'Review']

  return (
    <>
      <header className="lb-top">
        <div>
          <Title>{titles[step]}</Title>
          <Text dim size="sm">
            Step {step + 1} of 3 · Week {week.number}
          </Text>
        </div>
        <IconButton label="Close check-in" onClick={onClose}>
          <X size={18} />
        </IconButton>
      </header>
      <div className="lb-steps" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className={i <= step ? 'lb-on' : ''} />
        ))}
      </div>

      <main className="lb-main">
        {step === 0 && (
          <>
            <Text dim size="sm">
              Front, back and side. Skip any you don't want this week.
            </Text>
            <Card>
              <div className="lb-grid3">
                {['Front', 'Back', 'Side'].map((a, i) => (
                  <div key={a} className="lb-stack-sm lb-center">
                    <Photo empty={i > 0} />
                    <Text strong size="sm">
                      {a}
                    </Text>
                    <Text dim size="xs">
                      {i === 0 ? 'Added' : 'Tap to add'}
                    </Text>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <Text size="sm">Last week's photos were taken on 6 Dec.</Text>
              <Text dim size="xs">
                You can compare them once this check-in is saved.
              </Text>
            </Card>
          </>
        )}

        {step === 1 && (
          <>
            <Text dim size="sm">
              Type where you are now. The change from last week is worked out for you.
            </Text>
            {books.map((b) => (
              <NumberField key={b.title} label={b.title} defaultValue={String(b.to)} suffix="%" hint={`Last week ${b.from}%`} />
            ))}
            <NumberField label="German study" defaultValue={german.hours} suffix="h" hint="Last week 2h 50m" />
          </>
        )}

        {step === 2 && (
          <>
            <Card>
              <div className="lb-list">
                {stats.map((s) => (
                  <div key={s.key} className="lb-item">
                    <div className="lb-grow">
                      <Text size="sm">{s.label}</Text>
                      <Text dim size="xs">
                        {s.note}
                      </Text>
                    </div>
                    <Text strong>
                      {s.value} {s.unit}
                    </Text>
                    <Button kind="quiet">Edit</Button>
                  </div>
                ))}
              </div>
            </Card>
            <NoteField label="Note for this week" placeholder="Sick Tuesday to Thursday, holiday…" />
          </>
        )}
      </main>

      <div className="lb-actions">
        {step > 0 && (
          <Button kind="secondary" big onClick={() => setStep(step - 1)}>
            Back
          </Button>
        )}
        <Button big full onClick={() => (step < 2 ? setStep(step + 1) : onClose())}>
          {step < 2 ? 'Next' : 'Save check-in'}
        </Button>
      </div>
    </>
  )
}

// The address after # picks the screen, so the comparison page can drive all four at once:
// #week, #week-life, #photos, #trends, #more, #checkin-1 … #checkin-3
function readHash() {
  const [screen, sub] = window.location.hash.slice(1).split('-')
  return { screen: screen || 'week', sub: sub as string | undefined, n: 0 }
}

export function App({ kit }: { kit: Kit }) {
  const [route, setRoute] = useState(readHash)
  const [back, setBack] = useState('week')

  useEffect(() => {
    const onHash = () => setRoute((r) => ({ ...readHash(), n: r.n + 1 }))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (id: string) => {
    if (id === 'checkin' && route.screen !== 'checkin') setBack(route.screen)
    setRoute((r) => ({ screen: id, sub: undefined, n: r.n + 1 }))
  }
  const tab = route.screen

  return (
    <div className="lb-app" style={kit.tokens}>
      {tab === 'checkin' ? (
        <CheckinFlow key={route.n} kit={kit} start={route.sub} onClose={() => go(back)} />
      ) : (
        <>
          {tab === 'week' && <WeekScreen key={route.n} kit={kit} start={route.sub} />}
          {tab === 'photos' && <PhotosScreen kit={kit} />}
          {tab === 'trends' && <TrendsScreen kit={kit} />}
          {tab === 'more' && <MoreScreen kit={kit} />}
          {kit.BottomNav ? (
            <kit.BottomNav items={nav} value={tab} onChange={go} />
          ) : (
            <nav className="lb-nav" aria-label="Main">
              {nav.map((n) => (
                <button key={n.id} type="button" aria-current={tab === n.id ? 'page' : undefined} onClick={() => go(n.id)}>
                  {n.primary ? <span className="lb-nav-primary">{n.icon}</span> : n.icon}
                  <span>{n.label}</span>
                </button>
              ))}
            </nav>
          )}
        </>
      )}
    </div>
  )
}
