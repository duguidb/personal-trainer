import './index.css'

import { Button, Card, Chip, Description, Input, Label, ProgressBar, Tabs, TextArea, TextField } from '@heroui/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '../app/App'
import type { Kit, Tone } from '../app/kit'

const tones: Record<Tone, { color: 'accent' | 'default'; className: string }> = {
  accent: { color: 'accent', className: '' },
  warm: { color: 'default', className: 'bg-foreground text-white' },
  good: { color: 'default', className: 'border border-foreground/50 bg-white' },
  neutral: { color: 'default', className: 'border border-foreground/50 bg-white' },
}
const sizes = { xs: 'text-xs', sm: 'text-sm', md: 'text-base', xl: 'text-2xl leading-tight tabular-nums' }

const kit: Kit = {
  tokens: {
    '--lb-bg': 'var(--background)',
    '--lb-surface': 'var(--surface)',
    '--lb-border': 'var(--border)',
    '--lb-fill': '#ffe3ee',
    '--lb-muted': 'var(--muted)',
    '--lb-text': 'var(--foreground)',
    '--lb-accent': 'var(--accent)',
    '--lb-accent-fg': 'var(--accent-foreground)',
    '--lb-radius': '16px',
  } as React.CSSProperties,
  Title: ({ children }) => <h1 className="text-lg leading-tight font-semibold">{children}</h1>,
  Heading: ({ children }) => <h2 className="text-base font-medium">{children}</h2>,
  Text: ({ children, dim, strong, size = 'md' }) => (
    <div className={[sizes[size], dim ? 'text-muted' : '', strong ? 'font-semibold' : ''].join(' ')}>{children}</div>
  ),
  Card: ({ children, tight, tint }) => (
    <Card className={[tight ? 'p-3' : '', tint ? 'bg-[#ffe3ee] shadow-none' : 'border border-foreground/15 shadow-none'].join(' ')}>
      <Card.Content>{children}</Card.Content>
    </Card>
  ),
  Button: ({ children, kind = 'primary', big, full, onClick }) => (
    <Button
      variant={kind === 'primary' ? 'primary' : kind === 'secondary' ? 'secondary' : 'ghost'}
      size={big ? 'lg' : kind === 'quiet' ? 'sm' : 'md'}
      fullWidth={full}
      onPress={onClick}
      className={kind === 'primary' ? 'border-2 border-foreground' : kind === 'secondary' ? 'border border-foreground/30 text-foreground' : 'text-foreground'}
    >
      {children}
    </Button>
  ),
  IconButton: ({ label, children, onClick }) => (
    <Button isIconOnly variant="tertiary" className="border border-foreground/15" aria-label={label} onPress={onClick}>
      {children}
    </Button>
  ),
  Chip: ({ children, tone = 'neutral' }) => (
    <Chip size="sm" variant="primary" color={tones[tone].color} className={'max-w-full ' + tones[tone].className}>
      {children}
    </Chip>
  ),
  Progress: ({ value, label }) => (
    <ProgressBar aria-label={label} value={value} size="sm">
      <ProgressBar.Track className="bg-[#ffe3ee]">
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  ),
  Segmented: ({ options, value, onChange, label }) => (
    <Tabs selectedKey={value} onSelectionChange={(k) => onChange(String(k))} className="w-full">
      <Tabs.ListContainer>
        <Tabs.List aria-label={label} className="w-full rounded-full border border-foreground/15 bg-white *:flex-1">
          {options.map((o) => (
            <Tabs.Tab key={o} id={o}>
              {o}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  ),
  NumberField: ({ label, defaultValue, suffix, hint }) => (
    <TextField defaultValue={defaultValue} fullWidth>
      <Label>{label}</Label>
      <div className="relative">
        <Input inputMode="decimal" className="w-full pr-9" />
        {suffix && <span className="absolute inset-y-0 right-3 flex items-center text-sm text-muted">{suffix}</span>}
      </div>
      {hint && <Description>{hint}</Description>}
    </TextField>
  ),
  NoteField: ({ label, placeholder }) => (
    <TextField fullWidth>
      <Label>{label}</Label>
      <TextArea placeholder={placeholder} rows={3} />
    </TextField>
  ),
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App kit={kit} />
  </StrictMode>,
)
