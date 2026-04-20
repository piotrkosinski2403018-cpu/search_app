import { Box, Button, Paper, TextField } from '@mui/material';
import { countryMockData } from './mockData';

/**
 * TASK:
 * Build a Country Explorer.
 *
 * Requirements:
 * 1. Wire up the search input (className="country-input") and the Search button (className="search-btn").
 * 2. On search, look up the country in `countryMockData` (case-sensitive) and render its
 *    capital, population and currency INSIDE the element with id="countryData".
 * 3. If the country is not in the mock data, show the text: "Country not found."
 * 4. Keep a history of searched countries rendered as buttons (className="history-btn")
 *    below the search bar. Clicking one re-displays that country's info.
 * 5. Keep the provided IDs and classes as they are. You may add classes/styles on top.
 *
 * Mock data is imported from ./mockData.ts
 */
export default function CountryExplorer() {
  void countryMockData;

  return (
    <Paper elevation={1} sx={{ p: 3 }}>
      <Box
        className="search-bar"
        sx={{ display: 'flex', gap: 1, alignItems: 'center' }}
      >
        <TextField
          className="country-input"
          size="small"
          placeholder="Enter country name"
          fullWidth
        />
        <Button className="search-btn" variant="contained">
          Search
        </Button>
      </Box>

      {/* TODO: history buttons go here, each with className="history-btn" */}

      <Box id="countryData" sx={{ mt: 2, minHeight: 60 }}>
        {/* TODO: render capital, population, currency or "Country not found." */}
      </Box>
    </Paper>
  );
}
