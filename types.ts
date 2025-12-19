
export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}
