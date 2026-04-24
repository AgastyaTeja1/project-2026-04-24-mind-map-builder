import { THEMES, getTheme, getNodeColor } from '../../src/lib/themes';
import type { ThemeName } from '../../src/types';

describe('THEMES', () => {
  it('defines all 6 themes', () => {
    const themeNames: ThemeName[] = ['ocean', 'forest', 'sunset', 'monochrome', 'candy', 'neon'];
    themeNames.forEach((name) => {
      expect(THEMES[name]).toBeDefined();
      expect(THEMES[name].name).toBe(name);
    });
  });

  it('each theme has required properties', () => {
    Object.values(THEMES).forEach((theme) => {
      expect(theme.label).toBeTruthy();
      expect(theme.background).toBeTruthy();
      expect(theme.nodeColors.length).toBeGreaterThan(0);
      expect(theme.edgeColor).toBeTruthy();
      expect(theme.textColor).toBeTruthy();
      expect(theme.accent).toBeTruthy();
    });
  });
});

describe('getTheme', () => {
  it('returns the correct theme', () => {
    const theme = getTheme('ocean');
    expect(theme.name).toBe('ocean');
    expect(theme.label).toBe('Ocean');
  });

  it('returns forest theme', () => {
    const theme = getTheme('forest');
    expect(theme.name).toBe('forest');
  });
});

describe('getNodeColor', () => {
  it('returns color for depth 0', () => {
    const theme = getTheme('ocean');
    const color = getNodeColor(theme, 0);
    expect(color).toBe(theme.nodeColors[0]);
  });

  it('cycles colors when depth exceeds array length', () => {
    const theme = getTheme('ocean');
    const len = theme.nodeColors.length;
    const color1 = getNodeColor(theme, 0);
    const color2 = getNodeColor(theme, len);
    expect(color1).toBe(color2);
  });

  it('returns different colors for different depths', () => {
    const theme = getTheme('ocean');
    const colors = [0, 1, 2, 3].map((d) => getNodeColor(theme, d));
    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBeGreaterThan(1);
  });
});
