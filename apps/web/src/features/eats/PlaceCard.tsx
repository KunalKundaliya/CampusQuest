import { PLACE_CATEGORY_LABELS, type Place } from '../../lib/mockPlaces';
import { isPlaceOpenAt } from '../../lib/mockPlaces';

interface PlaceCardProps {
  place: Place;
  onSelect: (place: Place) => void;
}

function getPriceRange(place: Place): string {
  const prices = place.items.filter((item) => item.isAvailable).map((item) => item.priceInr);

  if (prices.length === 0) {
    return place.avgCostForTwo === 0 ? 'Free entry' : `Rs. ${place.avgCostForTwo} for two`;
  }

  const lowest = Math.min(...prices);
  const highest = Math.max(...prices);
  return lowest === highest ? `Rs. ${lowest}` : `Rs. ${lowest} – Rs. ${highest}`;
}

export default function PlaceCard({ place, onSelect }: PlaceCardProps) {
  const isOpen = isPlaceOpenAt(place, new Date());

  return (
    <button
      type="button"
      className="eats-place-card group"
      onClick={() => onSelect(place)}
      aria-label={`View ${place.name} details`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="mb-3 inline-flex rounded-sm bg-surface px-2 py-1 text-xs font-bold tracking-wide text-muted">
            {PLACE_CATEGORY_LABELS[place.category]}
          </span>
          <span className="block text-base font-bold leading-snug sm:text-lg">{place.name}</span>
        </span>
        <span
          className={`eats-status shrink-0 ${isOpen ? 'is-open' : 'is-closed'}`}
          aria-label={isOpen ? 'Open now' : 'Closed now'}
        >
          <span className="eats-status-dot" aria-hidden="true" />
          {isOpen ? 'Open' : 'Closed'}
        </span>
      </span>

      <span className="mt-4 flex min-w-0 items-center gap-2 text-sm text-muted">
        <span aria-hidden="true">⌖</span>
        <span className="truncate">{place.zone}</span>
      </span>

      <span className="mt-4 flex items-end justify-between gap-3 border-t border-dashed border-shadow pt-3">
        <span className="text-sm font-bold">{getPriceRange(place)}</span>
        <span className="text-xs font-bold text-muted transition-transform group-hover:translate-x-1">
          Details <span aria-hidden="true">→</span>
        </span>
      </span>
    </button>
  );
}
