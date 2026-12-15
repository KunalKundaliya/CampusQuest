import { useEffect, useRef, type MouseEvent } from 'react';
import { PLACE_CATEGORY_LABELS, type Place } from '../../lib/mockPlaces';
import RetroButton from '../../components/RetroButton';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface PlaceDetailSheetProps {
  place: Place;
  onClose: () => void;
}

function formatTime(time: string): string {
  const hours = Number(time.slice(0, 2));
  const minutes = Number(time.slice(3, 5));
  const period = hours >= 12 ? 'PM' : 'AM';
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, '0')} ${period}`;
}

export default function PlaceDetailSheet({ place, onClose }: PlaceDetailSheetProps) {
  const sheetRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = sheetRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), [href], input:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  const hoursByDay = new Map(place.hours.map((hours) => [hours.dayOfWeek, hours]));

  function closeFromBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div className="eats-sheet-backdrop" onMouseDown={closeFromBackdrop} role="presentation">
      <section
        ref={sheetRef}
        className="eats-detail-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="place-detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-pixel bg-card px-5 py-4 sm:px-8">
          <span className="text-xs font-bold tracking-[0.16em] text-muted uppercase">
            Place details
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="eats-close-button"
            onClick={onClose}
            aria-label="Close place details"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="px-5 pb-8 pt-6 sm:px-8 sm:pt-8">
          <span className="inline-flex rounded-sm bg-surface px-2.5 py-1 text-xs font-bold tracking-wide text-muted">
            {PLACE_CATEGORY_LABELS[place.category]}
          </span>
          <h2 id="place-detail-title" className="mt-4 text-lg leading-relaxed sm:text-xl">
            {place.name}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{place.description}</p>

          <section className="mt-7" aria-labelledby="location-heading">
            <h3 id="location-heading" className="eats-detail-heading">
              Find it
            </h3>
            <p className="mt-3 font-semibold">{place.address}</p>
            <p className="mt-1 text-sm text-muted">{place.zone}</p>
            <p className="mt-2 text-xs tracking-wide text-muted">
              {place.latitude.toFixed(4)}° N, {place.longitude.toFixed(4)}° E
            </p>
          </section>

          <section className="mt-7" aria-labelledby="hours-heading">
            <h3 id="hours-heading" className="eats-detail-heading">
              Hours
            </h3>
            <dl className="mt-3 divide-y divide-dashed divide-shadow">
              {DAYS.map((day, dayOfWeek) => {
                const hours = hoursByDay.get(dayOfWeek);
                let schedule = 'Hours not listed';
                if (hours?.isClosed) {
                  schedule = 'Closed';
                } else if (hours) {
                  const closeTime = formatTime(hours.closeTime);
                  schedule = `${formatTime(hours.openTime)} – ${closeTime}${
                    hours.crossesMidnight ? ' next day' : ''
                  }`;
                }

                return (
                  <div
                    key={day}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                  >
                    <dt className="font-semibold">{day}</dt>
                    <dd className="text-right text-muted">{schedule}</dd>
                  </div>
                );
              })}
            </dl>
          </section>

          <section className="mt-7" aria-labelledby="menu-heading">
            <div className="flex items-baseline justify-between gap-3">
              <h3 id="menu-heading" className="eats-detail-heading">
                {place.category === 'food' ? 'Menu & prices' : 'Items & prices'}
              </h3>
              {place.avgCostForTwo > 0 && (
                <span className="text-xs text-muted">~ Rs. {place.avgCostForTwo} for two</span>
              )}
            </div>
            {place.items.length > 0 ? (
              <ul className="mt-3 divide-y divide-dashed divide-shadow">
                {place.items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-4 py-3">
                    <span className="min-w-0">
                      <span className="block font-semibold">{item.name}</span>
                      <span className="mt-1 block text-xs text-muted">
                        {item.category}
                        {item.isPopular ? ' · Popular' : ''}
                      </span>
                    </span>
                    <span className="shrink-0 font-bold">Rs. {item.priceInr}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">No items or prices listed yet.</p>
            )}
          </section>

          <section
            className="mt-7 border-t-2 border-dashed border-shadow pt-5"
            aria-labelledby="lore-heading"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id="lore-heading" className="eats-detail-heading">
                Campus Lore
              </h3>
              <span className="text-xs text-muted">Stories from around campus</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Got a memory or a photo from this spot? Add it to the campus storybook.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <RetroButton disabled title="Lore submissions are coming soon">
                Add Lore
              </RetroButton>
              <RetroButton disabled title="Photo submissions are coming soon">
                Add Photo
              </RetroButton>
            </div>
          </section>

          <div className="mt-7 flex flex-wrap gap-2 border-t-2 border-dashed border-shadow pt-5">
            <RetroButton disabled title="Map directions are coming soon">
              Show on Map
            </RetroButton>
            <RetroButton disabled title="The in-game visit feature is coming soon">
              Visit in Game
            </RetroButton>
          </div>
        </div>
      </section>
    </div>
  );
}
