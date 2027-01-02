const PATHS = {
  arrowUp: "M12 19V5M5 12l7-7 7 7",
  arrowDown: "M12 5v14M5 12l7 7 7-7",
  arrowLeft: "M19 12H5M12 19l-7-7 7-7",
  arrowRight: "M5 12h14M12 5l7 7-7 7",
  arrowUpRight: "M7 17L17 7M8 7h9v9",
  diploma: "M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5",
  accessibility:
    "M14 4.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM5 8h14M12 8v6M9 21l3-7 3 7",
  lightning: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  search: "M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM21 21l-4.3-4.3",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  share:
    "M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  star: "M12 2v20M2 12h20M5 5l14 14M19 5L5 19",
};

export const Icon = ({ name, size = 18, className }) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
};
