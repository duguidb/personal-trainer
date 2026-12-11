import type { CSSProperties, FC, ReactNode } from 'react'

// The screens are written once against this small set of pieces.
// Each library supplies its own real components for them.

export type Tone = 'accent' | 'warm' | 'good' | 'neutral'

export type NavItem = { id: string; label: string; icon: ReactNode; primary?: boolean }

export interface Kit {
  /** Library theme values the shared layout needs (set as CSS variables). */
  tokens: CSSProperties
  Title: FC<{ children: ReactNode }>
  Heading: FC<{ children: ReactNode }>
  Text: FC<{ children: ReactNode; dim?: boolean; strong?: boolean; size?: 'xs' | 'sm' | 'md' | 'xl' }>
  Card: FC<{ children: ReactNode; tight?: boolean; tint?: boolean }>
  Button: FC<{
    children: ReactNode
    kind?: 'primary' | 'secondary' | 'quiet'
    big?: boolean
    full?: boolean
    onClick?: () => void
  }>
  IconButton: FC<{ label: string; children: ReactNode; onClick?: () => void }>
  Chip: FC<{ children: ReactNode; tone?: Tone }>
  Progress: FC<{ value: number; label: string }>
  Segmented: FC<{ label: string; options: string[]; value: string; onChange: (v: string) => void }>
  NumberField: FC<{ label: string; defaultValue: string; suffix?: string; hint?: string }>
  NoteField: FC<{ label: string; placeholder: string }>
  /** Optional: a library's own bottom navigation, if it ships one. */
  BottomNav?: FC<{ items: NavItem[]; value: string; onChange: (id: string) => void }>
}
