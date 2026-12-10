const tokens = require('../docs/disseny/tokens.json');

const color = tokens.color;

function luminance(hex) {
  const rgb = [0, 2, 4].map(
    (index) => parseInt(hex.slice(index + 1, index + 3), 16) / 255
  );

  const linear = rgb.map((value) =>
    value <= 0.04045
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4
  );

  return (
    0.2126 * linear[0] +
    0.7152 * linear[1] +
    0.0722 * linear[2]
  );
}

function contrastRatio(color1, color2) {
  const l1 = luminance(color1);
  const l2 = luminance(color2);

  return (Math.max(l1, l2) + 0.05) /
         (Math.min(l1, l2) + 0.05);
}

describe('Tests de contrast de GymFlow', () => {
  test('Conté els nou colors necessaris', () => {
    expect(Object.keys(color).sort()).toEqual([
      'primary',
      'onPrimary',
      'secondary',
      'onSecondary',
      'surface',
      'onSurface',
      'outline',
      'error',
      'onError',
    ].sort());
  });

  test('Tots els colors tenen format hexadecimal correcte', () => {
    Object.values(color).forEach((value) => {
      expect(value).toMatch(/^#[0-9A-Fa-f]{6}$/);
    });
  });

  test('Primary i onPrimary compleixen WCAG AA', () => {
    expect(contrastRatio(color.primary, color.onPrimary))
      .toBeGreaterThanOrEqual(4.5);
  });

  test('Secondary i onSecondary compleixen WCAG AA', () => {
    expect(contrastRatio(color.secondary, color.onSecondary))
      .toBeGreaterThanOrEqual(4.5);
  });

  test('Surface i onSurface compleixen WCAG AA', () => {
    expect(contrastRatio(color.surface, color.onSurface))
      .toBeGreaterThanOrEqual(4.5);
  });

  test('Error i onError compleixen WCAG AA', () => {
    expect(contrastRatio(color.error, color.onError))
      .toBeGreaterThanOrEqual(4.5);
  });
});
