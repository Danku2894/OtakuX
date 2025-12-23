const tintColorLight = '#E50914'; // Netflix Red
const tintColorDark = '#E50914';

export const Colors = {
  light: {
    text: '#000000',
    background: '#FFFFFF',
    card: '#F5F5F5',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    border: '#E0E0E0',
  },
  dark: {
    text: '#FFFFFF',
    background: '#000000',
    card: '#121212',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
    border: '#333333',
  },
};

export type ThemeColors = typeof Colors.light;
