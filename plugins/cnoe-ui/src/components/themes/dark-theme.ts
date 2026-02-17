import {
  genPageTheme,
  shapes,
  createUnifiedTheme,
  createBaseThemeOptions,
  palettes,
} from '@backstage/theme';

export const cnoeDarkTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      ...palettes.dark,
      primary: {
        main: '#5B5EFF',
        light: '#8B8DFF',
        dark: '#262AFF',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#00C4B4',
        light: '#33D0C3',
        dark: '#009688',
        contrastText: '#FFFFFF',
      },
      background: {
        default: '#0F1029',
        paper: '#1A1B3D',
      },
      navigation: {
        background: '#080915',
        color: '#8B8DFF',
        indicator: '#5B5EFF',
        selectedColor: '#FFFFFF',
        navItem: {
          hoverBackground: 'rgba(91, 94, 255, 0.15)',
        },
      },
      text: {
        primary: '#E8E9F3',
        secondary: '#9CA3AF',
      },
    },
  }),
  defaultPageTheme: 'home',
  fontFamily: '"DM Sans", "Helvetica Neue", Arial, sans-serif',
  pageTheme: {
    home: genPageTheme({ colors: ['#262AFF', '#5B5EFF'], shape: shapes.wave }),
    documentation: genPageTheme({ colors: ['#1B1EC6', '#262AFF'], shape: shapes.wave2 }),
    tool: genPageTheme({ colors: ['#5B5EFF', '#262AFF'], shape: shapes.round }),
    service: genPageTheme({ colors: ['#262AFF', '#5B5EFF'], shape: shapes.wave }),
    website: genPageTheme({ colors: ['#1B1EC6', '#5B5EFF'], shape: shapes.wave }),
    library: genPageTheme({ colors: ['#262AFF', '#1B1EC6'], shape: shapes.wave }),
    other: genPageTheme({ colors: ['#262AFF', '#5B5EFF'], shape: shapes.wave }),
    app: genPageTheme({ colors: ['#262AFF', '#5B5EFF'], shape: shapes.wave }),
    apis: genPageTheme({ colors: ['#1B1EC6', '#5B5EFF'], shape: shapes.wave }),
  },
});