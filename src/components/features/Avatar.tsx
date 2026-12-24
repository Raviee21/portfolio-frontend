interface AvatarProps {
  src?: string;
  alt: string;
  isLoading?: boolean;
}

export function Avatar({ src, alt, isLoading = false }: AvatarProps) {
  return (
    <div className="animate-avatar-pop relative flex h-28 w-28 shrink-0 items-end justify-center">
      {/* Sketched circle backdrop */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="circle-clip">
            <circle cx="60" cy="60" r="52" />
          </clipPath>
        </defs>
        <g clipPath="url(#circle-clip)">
          <rect
            x="0"
            y="64"
            width="120"
            height="56"
            fill="#2563EB"
            opacity="0.9"
          />
          <path
            d="M12 28 L98 14 M8 40 L108 24 M6 52 L112 36 M8 64 L114 48"
            stroke="#2563EB"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          className="stroke-neutral-300 dark:stroke-neutral-700"
          strokeWidth="1.5"
        />
      </svg>

      {/* Keep the old fallback hidden while the saved avatar is loading. */}
      {isLoading ? (
        <div
          className="relative z-10 h-[108px] w-[108px] animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800"
          role="status"
          aria-label="Loading avatar"
        />
      ) : (
        <img
          src={src || "/profile-picture.jpg"}
          alt={alt}
          className="relative z-10 h-[108px] w-[108px] rounded-full object-cover object-top transition-transform duration-300 hover:scale-105"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      )}

      {/* Online status dot */}
      <span className="absolute bottom-2 right-2 z-20 h-3.5 w-3.5 rounded-full border-2 border-[#FAFAFA] bg-emerald-500 dark:border-neutral-950" />

      {/* Animated waving hand (no background, replaces green dot) */}
      <span
        className="animate-wave absolute -bottom-2 -right-3 z-20 select-none text-5xl leading-none"
        role="img"
        aria-label="Waving hand"
      >
        👋
      </span>
    </div>
  );
}
