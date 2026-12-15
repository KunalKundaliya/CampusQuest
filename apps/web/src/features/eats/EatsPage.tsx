import maggi from '../../../../../assets/sprites/maggi-bowl.png';
import { useState } from 'react';
import CampusBanner from '../../components/CampusBanner';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';

export default function EatsPage() {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  return (
    <section>
      <CampusBanner icon={maggi} title="Campus & Jhalwa Eats">
        Grab a quick samosa between lectures or meet friends for chai after class.
      </CampusBanner>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-muted uppercase">
            Local directory
          </p>
          <h2 className="mt-2 text-base sm:text-lg">Around campus, around the corner</h2>
        </div>
        <p className="text-sm text-muted">{mockPlaces.length} places to explore</p>
      </div>

      <ul
        className="m-0 grid min-w-0 list-none gap-4 p-0 sm:grid-cols-2 sm:gap-5"
        aria-label="Nearby places"
      >
        {mockPlaces.map((place) => (
          <li key={place.id} className="min-w-0">
            <PlaceCard place={place} onSelect={setSelectedPlace} />
          </li>
        ))}
      </ul>

      {selectedPlace && (
        <PlaceDetailSheet place={selectedPlace} onClose={() => setSelectedPlace(null)} />
      )}
    </section>
  );
}
