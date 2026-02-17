import {
  genPageTheme,
  shapes,
  createUnifiedTheme,
  createBaseThemeOptions,
  palettes,
} from '@backstage/theme';

export const cnoeLightTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      ...palettes.light,
      primary: {
        main: '#262AFF',       // Global Blue
        light: '#5B5EFF',
        dark: '#1B1EC6',       // Deep Blue
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#00C4B4',       // Teal accent
        light: '#33D0C3',
        dark: '#009688',
        contrastText: '#FFFFFF',
      },
      background: {
        default: '#F8F9FC',
        paper: '#FFFFFF',
      },
      navigation: {
        background: '#0F1029',       // Dark navy sidebar
        color: '#B0B3D6',            // Muted text
        indicator: '#262AFF',        // Active indicator
        selectedColor: '#FFFFFF',    // Active text
        navItem: {
          hoverBackground: 'rgba(38, 42, 255, 0.15 )',
        },
      },
      text: {
        primary: '#1A1A2E',
        secondary: '#6B7280',
      },
    },
  }),
  defaultPageTheme: 'home',
  fontFamily: '"DM Sans", "Helvetica Neue", Arial, sans-serif',
  pageTheme: {
    home: genPageTheme({ colors: ['#262AFF', '#1B1EC6'], shape: shapes.wave }),
    documentation: genPageTheme({ colors: ['#1B1EC6', '#0F1029'], shape: shapes.wave2 }),
    tool: genPageTheme({ colors: ['#262AFF', '#5B5EFF'], shape: shapes.round }),
    service: genPageTheme({ colors: ['#262AFF', '#1B1EC6'], shape: shapes.wave }),
    website: genPageTheme({ colors: ['#1B1EC6', '#262AFF'], shape: shapes.wave }),
    library: genPageTheme({ colors: ['#262AFF', '#0F1029'], shape: shapes.wave }),
    other: genPageTheme({ colors: ['#262AFF', '#1B1EC6'], shape: shapes.wave }),
    app: genPageTheme({ colors: ['#262AFF', '#1B1EC6'], shape: shapes.wave }),
    apis: genPageTheme({ colors: ['#1B1EC6', '#262AFF'], shape: shapes.wave }),
  },
});