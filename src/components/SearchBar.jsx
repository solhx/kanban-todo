import React, { useState, useCallback } from 'react';
import {
  TextField,
  InputAdornment,
  IconButton,
  Paper,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import { debounce } from '../utils/debounce';
import useTaskStore from '../store/useTaskStore';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useTaskStore();
  const [localValue, setLocalValue] = useState(searchQuery);

  const debouncedSetSearch = useCallback(
    debounce((value) => {
      setSearchQuery(value);
    }, 300),
    [setSearchQuery]
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setLocalValue(value);
    debouncedSetSearch(value);
  };

  const handleClear = () => {
    setLocalValue('');
    setSearchQuery('');
  };

  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'center',
        bgcolor: 'rgba(255,255,255,0.9)',
        borderRadius: 2,
      }}
    >
      <TextField
        value={localValue}
        onChange={handleChange}
        placeholder="Search tasks..."
        size="small"
        sx={{
          minWidth: 250,
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              border: 'none',
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
          endAdornment: localValue && (
            <InputAdornment position="end">
              <IconButton
                size="small"
                onClick={handleClear}
                sx={{ p: 0.5 }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Paper>
  );
};

export default SearchBar;