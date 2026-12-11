import '../index.css'
import './brand.css'

import { StrictMode, useId } from 'react'
import { createRoot } from 'react-dom/client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'

import { App } from '../app/App'
import type { Kit, Tone } from '../app/kit'

const tones: Record<Tone, 'default' | 'secondary' | 'outline'> = {
  accent: 'default',
  warm: 'secondary',
  good: 'outline',
  neutral: 'outline',
}
const sizes = { xs: 'text-xs', sm: 'text-sm', md: 'text-base', xl: 'text-2xl leading-tight tabular-nums' }

const kit: Kit = {
  tokens: {
    '--lb-bg': 'var(--background)',
    '--lb-surface': 'var(--card)',
    '--lb-border': 'var(--border)',
    '--lb-fill': 'var(--accent)',
    '--lb-muted': 'var(--muted-foreground)',
    '--lb-text': 'var(--foreground)',
    '--lb-accent': 'var(--primary)',
    '--lb-accent-fg': 'var(--primary-foreground)',
    '--lb-radius': 'var(--radius-lg)',
  } as React.CSSProperties,
  Title: ({ children }) => <h1 className="text-lg leading-tight font-semibold">{children}</h1>,
  Heading: ({ children }) => <h2 className="text-base font-medium">{children}</h2>,
  Text: ({ children, dim, strong, size = 'md' }) => (
    <div className={[sizes[size], dim ? 'text-muted-foreground' : '', strong ? 'font-semibold' : ''].join(' ')}>{children}</div>
  ),
  Card: ({ children, tight, tint }) => (
    <Card size={tight ? 'sm' : 'default'} className={tint ? 'bg-accent ring-0' : undefined}>
      <CardContent>{children}</CardContent>
    </Card>
  ),
  // shadcn's default buttons are 32px tall; the big size is raised to 44px for thumbs.
  Button: ({ children, kind = 'primary', big, full, onClick }) => (
    <Button
      variant={kind === 'primary' ? 'default' : kind === 'secondary' ? 'outline' : 'ghost'}
      size={big ? 'lg' : kind === 'quiet' ? 'sm' : 'default'}
      className={[big ? 'h-11 px-5 text-base' : '', full ? 'w-full' : '', kind === 'primary' ? 'border-2 border-foreground' : '', kind === 'secondary' ? 'bg-card' : ''].join(' ')}
      onClick={onClick}
    >
      {children}
    </Button>
  ),
  IconButton: ({ label, children, onClick }) => (
    <Button variant="outline" size="icon-lg" className="bg-card" aria-label={label} onClick={onClick}>
      {children}
    </Button>
  ),
  Chip: ({ children, tone = 'neutral' }) => (
    <Badge variant={tones[tone]} className={'max-w-full px-1.5' + (tones[tone] === 'outline' ? ' bg-card' : '')}>
      {children}
    </Badge>
  ),
  Progress: ({ value, label }) => <Progress value={value} className="bg-accent" aria-label={label} />,
  Segmented: ({ options, value, onChange, label }) => (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList className="w-full border" aria-label={label}>
        {options.map((o) => (
          <TabsTrigger key={o} value={o} className="data-active:bg-primary! data-active:text-primary-foreground!">
            {o}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  ),
  NumberField: function NumberField({ label, defaultValue, suffix, hint }) {
    const id = useId()
    return (
      <div className="grid gap-1.5">
        <Label htmlFor={id}>{label}</Label>
        <div className="relative">
          <Input id={id} defaultValue={defaultValue} inputMode="decimal" className="h-11 bg-card pr-9 text-base" />
          {suffix && <span className="absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">{suffix}</span>}
        </div>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
    )
  },
  NoteField: function NoteField({ label, placeholder }) {
    const id = useId()
    return (
      <div className="grid gap-1.5">
        <Label htmlFor={id}>{label}</Label>
        <Textarea id={id} placeholder={placeholder} rows={3} className="bg-card text-base" />
      </div>
    )
  },
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App kit={kit} />
  </StrictMode>,
)
