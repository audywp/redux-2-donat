export type TLanguage = 'ID' | 'US';
export type TTheme = 'dark' | 'light';

export interface IGlobalConfig {
  language: TLanguage;
  theme: TTheme;
}
