import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import CssBaseline from '@mui/material/CssBaseline'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '../app/App'
import { brand } from '../app/brand'
import type { Kit, Tone } from '../app/kit'

const theme = createTheme({
  palette: {
    primary: { main: brand.pink, contrastText: brand.black },
    secondary: { main: brand.black, contrastText: brand.white },
    text: { primary: brand.black, secondary: brand.muted },
    background: { default: brand.white, paper: brand.white },
    divider: brand.line,
  },
})
const tones: Record<Tone, { color: 'primary' | 'secondary' | 'default'; variant: 'filled' | 'outlined' }> = {
  accent: { color: 'primary', variant: 'filled' },
  warm: { color: 'secondary', variant: 'filled' },
  good: { color: 'default', variant: 'outlined' },
  neutral: { color: 'default', variant: 'outlined' },
}
const whiteField = { '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }
const variants = { xs: 'caption', sm: 'body2', md: 'body1', xl: 'h5' } as const

const kit: Kit = {
  tokens: {
    '--lb-bg': theme.palette.background.default,
    '--lb-surface': theme.palette.background.paper,
    '--lb-border': theme.palette.divider,
    '--lb-fill': brand.pinkLight,
    '--lb-muted': theme.palette.text.secondary,
    '--lb-text': theme.palette.text.primary,
    '--lb-accent': theme.palette.primary.main,
    '--lb-accent-fg': theme.palette.primary.contrastText,
    '--lb-radius': theme.shape.borderRadius + 'px',
  } as React.CSSProperties,
  Title: ({ children }) => (
    <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
      {children}
    </Typography>
  ),
  Heading: ({ children }) => (
    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
      {children}
    </Typography>
  ),
  Text: ({ children, dim, strong, size = 'md' }) => (
    <Typography
      component="div"
      variant={variants[size]}
      color={dim ? 'text.secondary' : undefined}
      sx={{ fontWeight: strong ? 500 : undefined }}
    >
      {children}
    </Typography>
  ),
  Card: ({ children, tight, tint }) => (
    <Card elevation={tint ? 0 : 1} sx={tint ? { bgcolor: brand.pinkLight } : undefined}>
      <CardContent sx={tight ? { p: 1.5, '&:last-child': { pb: 1.5 } } : { '&:last-child': { pb: 2 } }}>{children}</CardContent>
    </Card>
  ),
  Button: ({ children, kind = 'primary', big, full, onClick }) => (
    <Button
      variant={kind === 'primary' ? 'contained' : kind === 'secondary' ? 'outlined' : 'text'}
      size={big ? 'large' : kind === 'quiet' ? 'small' : 'medium'}
      fullWidth={full}
      color={kind === 'primary' ? 'primary' : 'secondary'}
      onClick={onClick}
      sx={kind === 'primary' ? { border: '2px solid', borderColor: 'text.primary' } : undefined}
    >
      {children}
    </Button>
  ),
  IconButton: ({ label, children, onClick }) => (
    <IconButton aria-label={label} onClick={onClick}>
      {children}
    </IconButton>
  ),
  Chip: ({ children, tone = 'neutral' }) => (
    <Chip
      size="small"
      color={tones[tone].color}
      variant={tones[tone].variant}
      label={children}
      sx={{ maxWidth: '100%', bgcolor: tones[tone].variant === 'outlined' ? 'background.paper' : undefined, '& .MuiChip-label': { px: 0.75 } }}
    />
  ),
  Progress: ({ value, label }) => <LinearProgress variant="determinate" value={value} aria-label={label} />,
  Segmented: ({ options, value, onChange, label }) => (
    <ToggleButtonGroup
      exclusive
      fullWidth
      size="small"
      value={value}
      onChange={(_, v) => v && onChange(v)}
      aria-label={label}
      sx={{ bgcolor: 'background.paper' }}
    >
      {options.map((o) => (
        <ToggleButton
          key={o}
          value={o}
          sx={{ '&.Mui-selected, &.Mui-selected:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' } }}
        >
          {o}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  ),
  NumberField: ({ label, defaultValue, suffix, hint }) => (
    <TextField
      fullWidth
      color="secondary"
      sx={whiteField}
      label={label}
      defaultValue={defaultValue}
      helperText={hint}
      slotProps={{
        htmlInput: { inputMode: 'decimal' },
        input: { endAdornment: suffix ? <InputAdornment position="end">{suffix}</InputAdornment> : undefined },
      }}
    />
  ),
  NoteField: ({ label, placeholder }) => <TextField fullWidth multiline minRows={3} color="secondary" sx={whiteField} label={label} placeholder={placeholder} />,
  // Material ships its own bottom navigation, so use the real one.
  BottomNav: ({ items, value, onChange }) => (
    <Paper elevation={3} square sx={{ flex: 'none', pb: '14px' }}>
      <BottomNavigation
        showLabels
        value={value}
        onChange={(_, v) => onChange(v)}
        sx={{ '& .MuiBottomNavigationAction-root.Mui-selected, & .Mui-selected .MuiBottomNavigationAction-label': { color: 'text.primary', fontWeight: 500 } }}
      >
        {items.map((n) => (
          <BottomNavigationAction
            key={n.id}
            value={n.id}
            label={n.label}
            sx={{ minWidth: 0 }}
            icon={
              n.primary ? (
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    mt: -2.5,
                    border: '2px solid',
                    borderColor: 'text.primary',
                  }}
                >
                  {n.icon}
                </Box>
              ) : (
                n.icon
              )
            }
          />
        ))}
      </BottomNavigation>
    </Paper>
  ),
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App kit={kit} />
    </ThemeProvider>
  </StrictMode>,
)
