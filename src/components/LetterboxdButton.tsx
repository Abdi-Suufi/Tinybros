interface LetterboxdButtonProps {
  /** TMDB movie id. Letterboxd redirects /tmdb/<id> to the matching film page. */
  tmdbId: number | string;
  /** Stands out once the movie has been finished. */
  highlighted?: boolean;
}

export default function LetterboxdButton({ tmdbId, highlighted = false }: LetterboxdButtonProps) {
  return (
    <a
      href={`https://letterboxd.com/tmdb/${tmdbId}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
        highlighted
          ? 'border-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:opacity-90'
          : 'border-gray-600 text-gray-200 hover:border-yellow-400 hover:text-yellow-300'
      }`}
    >
      <svg viewBox="0 0 32 14" className="h-3 w-7" aria-hidden="true">
        <circle cx="7" cy="7" r="6" fill="#ff8000" />
        <circle cx="16" cy="7" r="6" fill="#00e054" />
        <circle cx="25" cy="7" r="6" fill="#40bcf4" />
      </svg>
      Log on Letterboxd
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
