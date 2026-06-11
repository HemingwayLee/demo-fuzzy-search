import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import SearchDemo from './components/SearchDemo'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#6366f1' },
    background: { default: '#f1f5f9' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SearchDemo />
    </ThemeProvider>
  )
}
