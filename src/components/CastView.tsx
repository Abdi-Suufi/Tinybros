'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl, TMDBCast, TMDBCrew } from '@/lib/tmdb';

interface CastViewProps {
  cast: TMDBCast[];
  crew?: TMDBCrew[];
  /** Render inside a fixed-height panel with its own scrollbar (used beside the episode list). */
  scrollable?: boolean;
}

export default function CastView({ cast, crew = [], scrollable = false }: CastViewProps) {
  const creatorIds = new Set(crew.filter(({ job }) => job === 'Creator').map(({ id }) => id));
  const directorIds = new Set(crew.filter(({ job }) => job === 'Director').map(({ id }) => id));
  // One card per person, even when they both created and directed the show
  const makers = Array.from(
    new Map(
      crew
        .filter(({ id }) => creatorIds.has(id) || directorIds.has(id))
        .map((member) => [member.id, member])
    ).values()
  );
  const makersHeading = [
    creatorIds.size > 0 && `Creator${creatorIds.size > 1 ? 's' : ''}`,
    directorIds.size > 0 && `Director${directorIds.size > 1 ? 's' : ''}`,
  ].filter(Boolean).join(' & ');

  if ((!cast || cast.length === 0) && makers.length === 0) {
    return null;
  }

  // Take the first 12 cast members
  const mainCast = cast.slice(0, 12);
  const gridClass = scrollable
    ? 'grid grid-cols-2 sm:grid-cols-3 gap-4'
    : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4';

  return (
    <div className={scrollable ? 'flex h-full flex-col' : 'mt-16'}>
      {mainCast.length > 0 && (
        <h2 className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 ${scrollable ? 'mb-4' : 'mb-8'}`}>
          Main Cast
        </h2>
      )}
      <div className={scrollable ? 'panel-scroll min-h-0 flex-1 overflow-y-auto p-2' : ''}>
      {mainCast.length > 0 && (
        <>
          <div className={gridClass}>
            {mainCast.map((actor) => (
              <Link
                key={actor.id}
                href={`/search?person=${actor.id}&name=${encodeURIComponent(actor.name)}`}
                className="group block bg-black border border-yellow-500/20 rounded-xl overflow-hidden hover:border-yellow-400/70 hover:shadow-[0_0_16px_color-mix(in_oklab,var(--color-yellow-500)_35%,transparent)] transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                aria-label={`View movies and series with ${actor.name}`}
              >
                <div className="relative w-full aspect-[2/3] bg-neutral-900 flex items-center justify-center overflow-hidden">
                  <Image
                    src={getImageUrl(actor.profile_path || '', 'w500')}
                    alt={actor.name}
                    fill
                    className="object-contain"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm truncate text-white group-hover:text-yellow-300 transition-colors">
                    {actor.name}
                  </h3>
                  <p className="text-xs text-yellow-400/80 truncate">
                    {actor.character}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {makers.length > 0 && (
        <div className={mainCast.length > 0 ? 'mt-12' : ''}>
          <h2 className={`font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 ${scrollable ? 'text-xl mb-4' : 'text-2xl mb-8'}`}>
            {makersHeading}
          </h2>
          <div className={gridClass}>
            {makers.map((maker) => {
              const isCreator = creatorIds.has(maker.id);
              const role = [isCreator && 'Creator', directorIds.has(maker.id) && 'Director'].filter(Boolean).join(' & ');
              return (
              <Link
                key={maker.id}
                href={`/search?person=${maker.id}&name=${encodeURIComponent(maker.name)}&department=${isCreator ? 'creating' : 'directing'}`}
                className="group block bg-black border border-yellow-500/20 rounded-xl overflow-hidden hover:border-yellow-400/70 hover:shadow-[0_0_16px_color-mix(in_oklab,var(--color-yellow-500)_35%,transparent)] transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                aria-label={`View movies and series ${isCreator ? 'created' : 'directed'} by ${maker.name}`}
              >
                <div className="relative w-full aspect-[2/3] bg-neutral-900 flex items-center justify-center overflow-hidden">
                  <Image
                    src={getImageUrl(maker.profile_path || '', 'w500')}
                    alt={maker.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm truncate text-white group-hover:text-yellow-300 transition-colors">
                    {maker.name}
                  </h3>
                  <p className="text-xs text-yellow-400/80 truncate">{role}</p>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
