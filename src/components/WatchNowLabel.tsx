/** Contents of a `.watch-btn` button or link: the label plus its round play badge. */
export default function WatchNowLabel() {
  return (
    <>
      Watch Now
      <span className="watch-btn-icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M7 5v14l12-7z" />
        </svg>
      </span>
    </>
  );
}
