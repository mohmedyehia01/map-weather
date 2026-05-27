import React from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LanguageIcon from '@mui/icons-material/Language';
import SearchIcon from '@mui/icons-material/Search';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AppBar from '@mui/material/AppBar';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import { alpha, styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { GeoResult } from '../types';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '12px',
  backgroundColor: alpha(theme.palette.common.white, 0.12),
  border: '1px solid rgba(255,255,255,0.18)',
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.18),
    borderColor: 'rgba(255,255,255,0.3)',
  },
  marginRight: theme.spacing(2),
  marginLeft: theme.spacing(1),
  width: '100%',
  transition: 'all 0.2s ease',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'rgba(255,255,255,0.6)',
}));

interface Language {
  code: string;
  label: string;
}

const languages: Language[] = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'tr', label: 'Türkçe' },
];

interface HeaderComponentsProps {
  onSearch: (cityInput: string | GeoResult) => void;
}

export default function HeaderComponents({ onSearch }: HeaderComponentsProps) {
  const { i18n, t } = useTranslation();
  const [options, setOptions] = React.useState<GeoResult[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleInputChange = async (_event: React.SyntheticEvent, newInputValue: string) => {
    if (newInputValue.length < 2) { setOptions([]); return; }
    setLoading(true);
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(newInputValue)}&count=10&language=en&format=json`
      );
      const data = await res.json();
      setOptions(data.results || []);
    } catch {
      setOptions([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        elevation={0}
        className="app-header"
        sx={{
          background: 'rgba(10,20,50,0.4)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Toolbar sx={{ gap: 1, minHeight: { xs: '56px', sm: '64px' } }}>
          <WbSunnyIcon sx={{ color: '#fbbf24', fontSize: '1.6rem', mr: 0.5 }} />
          <Typography
            variant="h6"
            sx={{
              display: { xs: 'none', sm: 'block' },
              color: 'white',
              fontWeight: 800,
              letterSpacing: '-0.5px',
              fontSize: '1.1rem',
              mr: 1,
            }}
          >
            {t('Weather ME')}
          </Typography>

          <Search sx={{ flex: { xs: 1, sm: 'none' } }}>
            <SearchIconWrapper>
              <SearchIcon fontSize="small" />
            </SearchIconWrapper>
            <Autocomplete
              freeSolo
              options={options}
              loading={loading}
              onInputChange={handleInputChange}
              getOptionLabel={(option) =>
                typeof option === 'string'
                  ? option
                  : `${option.name}, ${option.country || option.admin1 || ''}`
              }
              onChange={(_event, newValue) => {
                if (!newValue) return;
                onSearch(newValue as GeoResult);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder={t('Search any city...')}
                  variant="standard"
                  slotProps={{
                    input: {
                      ...params.InputProps,
                      type: 'search',
                      disableUnderline: true,
                      endAdornment: loading
                        ? <CircularProgress size={16} sx={{ color: 'rgba(255,255,255,0.6)' }} />
                        : null,
                      sx: {
                        color: 'white',
                        paddingLeft: '46px',
                        fontSize: '0.9rem',
                        width: { xs: '160px', sm: '280px', md: '340px' },
                        py: '8px',
                        '& input::placeholder': { color: 'rgba(255,255,255,0.45)', opacity: 1 },
                      },
                    },
                  }}
                />
              )}
            />
          </Search>

          <Box sx={{ flexGrow: 1 }} />

          <Stack direction="row" spacing={0.5} alignItems="center">
            <Tooltip title={t('Language')}>
              <IconButton
                size="small"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                sx={{
                  color: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '10px',
                  p: '6px',
                  '&:hover': { background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.3)' },
                }}
              >
                <LanguageIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              PaperProps={{
                sx: {
                  background: 'rgba(15,25,60,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '14px',
                  color: 'white',
                  mt: 1,
                },
              }}
            >
              {languages.map(({ code, label }) => (
                <MenuItem
                  key={code}
                  onClick={() => { i18n.changeLanguage(code); setAnchorEl(null); }}
                  selected={i18n.language === code}
                  sx={{
                    color: 'white',
                    fontSize: '0.9rem',
                    fontWeight: i18n.language === code ? 700 : 400,
                    '&:hover': { background: 'rgba(255,255,255,0.1)' },
                    '&.Mui-selected': { background: 'rgba(96,165,250,0.2) !important' },
                  }}
                >
                  {label}
                </MenuItem>
              ))}
            </Menu>
            <Tooltip title="Profile">
              <IconButton
                size="small"
                sx={{
                  color: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '10px',
                  p: '6px',
                  '&:hover': { background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.3)' },
                }}
              >
                <AccountCircleIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
