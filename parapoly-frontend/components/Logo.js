export default function Logo({ size = "md", showText = true }) {
  // تحديد الأحجام بالبكسل بدقة
  const sizes = { 
    sm: 32, 
    md: 40, 
    lg: 56, 
    xl: 72 
  };
  
  const s = sizes[size] || 40;

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      {/* أيقونة الشعار - حجم ثابت ودقيق */}
      <svg 
        width={s} 
        height={s} 
        viewBox="0 0 100 100" 
        className="block"
        style={{ maxWidth: s, maxHeight: s }}
      >
        <defs>
          <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="55%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        {/* خلفية دائرية */}
        <circle cx="50" cy="50" r="46" fill="url(#logoBg)" />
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
          className="font-extrabold tracking-tight whitespace-nowrap"
          style={{
            fontSize: size === "xl" ? "2rem" : size === "lg" ? "1.75rem" : size === "md" ? "1.5rem" : "1.1rem",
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