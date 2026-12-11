import '@mantine/core/styles.css'

import {
  ActionIcon,
  Badge,
  Button,
  Card,
  createTheme,
  MantineProvider,
  NumberInput,
  Progress,
  SegmentedControl,
  Text,
  Textarea,
  Title,
} from '@mantine/core'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '../app/App'
import { brand } from '../app/brand'
import type { Kit, Tone } from '../app/kit'

const theme = createTheme({
  colors: {
    // Ten steps around the pure pink (index 6).
    brand: ['#fff0f6', '#ffe3ee', '#ffc9dd', '#ffadcb', '#ff94bb', '#ff85b2', '#ff7aac', '#e46996', '#cb5c85', '#b24d73'],
  },
  primaryColor: 'brand',
  primaryShade: 6,
  autoContrast: true, // black text on pink
  black: brand.black,
  white: brand.white,
})

const chip: Record<Tone, { variant: string; color: string; bg?: string }> = {
  accent: { variant: 'filled', color: 'brand' },
  warm: { variant: 'filled', color: 'dark' },
  good: { variant: 'outline', color: 'dark', bg: brand.white },
  neutral: { variant: 'outline', color: 'dark', bg: brand.white },
}
const sizes = { xs: 'xs', sm: 'sm', md: 'md', xl: 24 } as const

const kit: Kit = {
  tokens: {
    '--lb-bg': brand.white,
    '--lb-surface': brand.white,
    '--lb-border': brand.line,
    '--lb-fill': brand.pinkLight,
    '--lb-muted': brand.muted,
    '--lb-text': brand.black,
    '--lb-accent': brand.pink,
    '--lb-accent-fg': brand.black,
    '--lb-radius': 'var(--mantine-radius-md)',
  } as React.CSSProperties,
  Title: ({ children }) => (
    <Title order={3} lh={1.2}>
      {children}
    </Title>
  ),
  Heading: ({ children }) => <Text fw={600}>{children}</Text>,
  Text: ({ children, dim, strong, size = 'md' }) => (
    <Text component="div" fz={sizes[size]} c={dim ? brand.muted : undefined} fw={strong ? 700 : undefined} lh={size === 'xl' ? 1.2 : undefined}>
      {children}
    </Text>
  ),
  Card: ({ children, tight, tint }) => (
    <Card withBorder={!tint} bg={tint ? brand.pinkLight : undefined} radius="md" padding={tight ? 'sm' : 'md'}>
      {children}
    </Card>
  ),
  Button: ({ children, kind = 'primary', big, full, onClick }) => (
    <Button
      variant={kind === 'primary' ? 'filled' : kind === 'secondary' ? 'default' : 'subtle'}
      color={kind === 'quiet' ? 'dark' : undefined}
      size={big ? 'lg' : kind === 'quiet' ? 'compact-sm' : 'sm'}
      fullWidth={full}
      onClick={onClick}
      style={kind === 'primary' ? { border: `2px solid ${brand.black}` } : undefined}
    >
      {children}
    </Button>
  ),
  IconButton: ({ label, children, onClick }) => (
    <ActionIcon variant="default" size="lg" aria-label={label} onClick={onClick}>
      {children}
    </ActionIcon>
  ),
  Chip: ({ children, tone = 'neutral' }) => (
    <Badge variant={chip[tone].variant} color={chip[tone].color} bg={chip[tone].bg} radius="sm" px={4}>
      {children}
    </Badge>
  ),
  Progress: ({ value, label }) => <Progress value={value} radius="xl" bg={brand.pinkLight} aria-label={label} />,
  Segmented: ({ options, value, onChange, label }) => (
    <SegmentedControl
      fullWidth
      color="brand"
      data={options}
      value={value}
      onChange={onChange}
      aria-label={label}
      styles={{ root: { background: brand.white, border: `1px solid ${brand.line}` } }}
    />
  ),
  NumberField: ({ label, defaultValue, suffix, hint }) => (
    <NumberInput
      size="md"
      label={label}
      description={hint}
      defaultValue={Number(defaultValue)}
      suffix={suffix ? ' ' + suffix : undefined}
      step={suffix === 'h' ? 0.5 : 1}
      decimalScale={1}
      styles={{ description: { color: brand.muted } }}
    />
  ),
  NoteField: ({ label, placeholder }) => <Textarea size="md" label={label} placeholder={placeholder} autosize minRows={3} />,
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <App kit={kit} />
    </MantineProvider>
  </StrictMode>,
)
