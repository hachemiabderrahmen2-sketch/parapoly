export default function Logo({ size = "md", showText = true }) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-20 h-20",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
    xl: "text-4xl",
  };

  return (
    <div className="flex items-center gap-2.5">
      {/* أيقونة الشعار */}
      <svg width="100%" height="100%" viewBox="0 0 100 100" className={`${sizes[size]} shrink-0`}>
        <defs>
          <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="55%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        {/* خلفية دائرية */}
        <circle cx="50" cy="50" r="46" fill="url(#lg1)" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
        {/* حرف P أبيض واضح */}
        <path
          d="M32 22 L32 78 L44 78 L44 58 L57 58 C69 58 75 50 75 40 C75 30 69 22 57 22 Z M44 34 L55 34 C61 34 64 37 64 40 C64 43 61 46 55 46 L44 46 Z"
          fill="white"
        />
        {/* نقطة خضراء جزائرية */}
        <circle cx="74" cy="74" r="9" fill="#10b981" stroke="white" strokeWidth="3" />
      </svg>

      {/* النص مع تدرج لوني */}
      {showText && (
        <span
          className={`${textSizes[size]} font-extrabold tracking-tight`}
          style={{
            backgroundImage: "linear-gradient(90deg, #1e40af, #0891b2, #059669)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Parapoly
        </span>
      )}
    </div>
  );
}