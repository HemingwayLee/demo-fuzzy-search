import { useState } from 'react'
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  InputAdornment,
  LinearProgress,
  List,
  ListItem,
  Paper,
  TextField,
  Typography,
  Alert,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ManageSearchIcon from '@mui/icons-material/ManageSearch'
import axios from 'axios'

function ScoreBar({ score }) {
  const color = score >= 80 ? 'success' : score >= 50 ? 'warning' : 'error'
  return (
    <Box display="flex" alignItems="center" gap={1.5} mt={0.5}>
      <LinearProgress
        variant="determinate"
        value={score}
        color={color}
        sx={{ flex: 1, height: 6, borderRadius: 3 }}
      />
      <Chip
        label={`${score}%`}
        size="small"
        color={color}
        variant="outlined"
        sx={{ minWidth: 64, fontWeight: 600, fontSize: '0.75rem' }}
      />
    </Box>
  )
}

export default function SearchDemo() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async () => {
    const q = query.trim()
    if (!q) return
    setLoading(true)
    setError(null)
    try {
      const { data } = await axios.get('/api/search', { params: { q, limit: 10 } })
      setResults(data.results)
      setSearched(true)
    } catch {
      setError('Could not reach the search service. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      {/* Header */}
      <Box textAlign="center" mb={5}>
        <ManageSearchIcon sx={{ fontSize: 52, color: 'primary.main', mb: 1 }} />
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Fuzzy Search Demo
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Search across 60+ languages, frameworks &amp; tools.
          <br />
          Typos and partial names work just fine.
        </Typography>
      </Box>

      {/* Search box */}
      <Paper elevation={3} sx={{ p: 2.5, borderRadius: 3 }}>
        <Box display="flex" gap={1.5}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder='Try "pytohn", "reakt", "kubrnetes"…'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              sx: { borderRadius: 2 },
            }}
          />
          <Button
            variant="contained"
            size="large"
            onClick={handleSearch}
            disabled={loading || !query.trim()}
            sx={{
              px: 3,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              minWidth: 100,
            }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : 'Search'}
          </Button>
        </Box>
      </Paper>

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Results */}
      {searched && !loading && (
        <Paper elevation={1} sx={{ mt: 3, borderRadius: 3, overflow: 'hidden' }}>
          <Box px={2.5} py={1.5} bgcolor="grey.50">
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              {results.length > 0
                ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
                : `No results found for "${query}"`}
            </Typography>
          </Box>
          <Divider />
          {results.length > 0 ? (
            <List disablePadding>
              {results.map((result, index) => (
                <Box key={result.name}>
                  <ListItem sx={{ px: 2.5, py: 1.75, flexDirection: 'column', alignItems: 'stretch' }}>
                    <Typography fontWeight={600} fontSize="0.95rem">
                      {result.name}
                    </Typography>
                    <ScoreBar score={result.score} />
                  </ListItem>
                  {index < results.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          ) : (
            <Box py={4} textAlign="center" color="text.disabled">
              <Typography variant="body2">Try a different query</Typography>
            </Box>
          )}
        </Paper>
      )}

      {/* Empty state */}
      {!searched && (
        <Box textAlign="center" mt={6} color="text.disabled">
          <SearchIcon sx={{ fontSize: 56, mb: 1 }} />
          <Typography variant="body2">Enter a query above and press Search</Typography>
        </Box>
      )}
    </Container>
  )
}
