import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import EatsPage from './EatsPage';
import { isPlaceOpenAt, mockPlaces } from '../../lib/mockPlaces';

describe('EatsPage', () => {
  it('renders every seeded place as a selectable directory card', () => {
    const html = renderToStaticMarkup(<EatsPage />);

    expect(mockPlaces).toHaveLength(7);
    for (const place of mockPlaces) {
      const escapedName = place.name.replaceAll('&', '&amp;');
      expect(html).toContain(escapedName);
      expect(html).toContain(`View ${escapedName} details`);
    }
  });
});

describe('isPlaceOpenAt', () => {
  const nightCanteen = mockPlaces.find((place) => place.slug === 'bh1-nescafe-night-canteen');

  it('accounts for late-night hours that continue into the following day', () => {
    expect(nightCanteen).toBeDefined();
    if (!nightCanteen) return;

    expect(isPlaceOpenAt(nightCanteen, new Date(2026, 0, 4, 23, 0))).toBe(true);
    expect(isPlaceOpenAt(nightCanteen, new Date(2026, 0, 5, 2, 0))).toBe(true);
    expect(isPlaceOpenAt(nightCanteen, new Date(2026, 0, 5, 4, 0))).toBe(false);
  });
});
