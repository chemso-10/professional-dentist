interface ToothIconProps {
  className?: string;
  strokeWidth?: number;
}

/** Icône de dent personnalisée, style linéaire */
export default function ToothIcon({
  className = "",
  strokeWidth = 1.8,
}: ToothIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4.2C10.9 3.1 9.7 2.6 8.3 2.6 5.2 2.6 3 5 3 7.8c0 1.8.8 3.1 1.6 4.4.9 1.4 1.2 3 1.5 5.1.2 1.7.7 3.1 1.9 3.1 1.6 0 1.7-1.8 1.9-3.5.2-1.6.5-3 2.1-3s1.9 1.4 2.1 3c.2 1.7.3 3.5 1.9 3.5 1.2 0 1.7-1.4 1.9-3.1.3-2.1.6-3.7 1.5-5.1.8-1.3 1.6-2.6 1.6-4.4 0-2.8-2.2-5.2-5.3-5.2-1.4 0-2.6.5-3.7 1.6Z" />
    </svg>
  );
}
