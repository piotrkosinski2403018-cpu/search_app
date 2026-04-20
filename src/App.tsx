import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from '@mui/material';
import CountryExplorer from './CountryExplorer';

const tasks = [
  'Wire up the input (.country-input) and Search button (.search-btn)',
  'On click, look up the typed country in countryMockData (case-sensitive)',
  'Render capital, population, currency inside #countryData',
  'If not found → show "Country not found."',
  'Keep a history of searched countries as buttons (.history-btn) below the search bar',
];

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
    background: { default: '#f4f6fa' },
  },
  shape: { borderRadius: 10 },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" color="primary" elevation={1}>
        <Toolbar variant="dense">
          <Typography variant="subtitle1" sx={{ flexGrow: 1 }}>
            Country Explorer - Live Coding Task
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ py: 3 }}>
        <Box
          component="ol"
          sx={{
            pl: 3,
            mb: 2,
            '& li': { mb: 0.5, fontSize: 14, color: 'text.secondary' },
          }}
        >
          {tasks.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </Box>

        <CountryExplorer />
      </Container>
    </ThemeProvider>
  );
}
