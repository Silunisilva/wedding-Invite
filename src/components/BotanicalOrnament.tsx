import React from 'react';

interface BotanicalOrnamentProps {
  className?: string;
  variant?: 'corner' | 'divider' | 'sprig' | 'crest' | 'crown';
}

export const BotanicalOrnament: React.FC<BotanicalOrnamentProps> = ({
  className = '',
  variant = 'sprig',
}) => {
  if (variant === 'crown') {
    return (
      <svg
        viewBox="0 0 120 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M24 42L16 18L40 28L60 8L80 28L104 18L96 42H24Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M24 48H96"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="14" r="2.2" fill="currentColor" />
        <circle cx="60" cy="5" r="2.6" fill="currentColor" />
        <circle cx="104" cy="14" r="2.2" fill="currentColor" />
        <circle cx="40" cy="34" r="1.5" fill="currentColor" fillOpacity="0.7" />
        <circle cx="60" cy="34" r="1.8" fill="currentColor" fillOpacity="0.85" />
        <circle cx="80" cy="34" r="1.5" fill="currentColor" fillOpacity="0.7" />
      </svg>
    );
  }

  if (variant === 'crest') {
    return (
      <svg
        viewBox="0 0 120 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M12 28C28 28 40 20 60 8C80 20 92 28 108 28"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.75"
        />
        <path
          d="M42 20C48 12 55 8 60 4C65 8 72 12 78 20"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="60" cy="4" r="2" fill="currentColor" />
        <circle cx="38" cy="24" r="1.5" fill="currentColor" fillOpacity="0.75" />
        <circle cx="82" cy="24" r="1.5" fill="currentColor" fillOpacity="0.75" />
        <path
          d="M20 34H100"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.45"
        />
      </svg>
    );
  }

  if (variant === 'divider') {
    return (
      <svg
        viewBox="0 0 240 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M8 14H92M148 14H232"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.65"
        />
        <path
          d="M120 4C123.5 9 123.5 19 120 24C116.5 19 116.5 9 120 4Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M104 14C109 11 114 11 118 14C114 17 109 17 104 14Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M136 14C131 11 126 11 122 14C126 17 131 17 136 14Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="98" cy="14" r="1.3" fill="currentColor" />
        <circle cx="142" cy="14" r="1.3" fill="currentColor" />
      </svg>
    );
  }

  if (variant === 'corner') {
    return (
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M18 18H116M18 18V116"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <path
          d="M32 32H88M32 32V88"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.38"
        />
        <circle cx="18" cy="18" r="2.2" fill="currentColor" fillOpacity="0.6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 12H36M52 12H80"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M44 5L49 12L44 19L39 12L44 5Z"
        stroke="currentColor"
        strokeWidth="0.95"
      />
    </svg>
  );
};
