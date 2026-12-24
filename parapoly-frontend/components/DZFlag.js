export default function DZFlag({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size * 0.66}
      viewBox="0 0 900 600"
      className="inline-block rounded-sm shadow-sm"
      style={{ verticalAlign: "middle" }}
    >
      {/* النصف الأخضر */}
      <rect x="0" y="0" width="450" height="600" fill="#006233" />
      {/* النصف الأبيض */}
      <rect x="450" y="0" width="450" height="600" fill="#ffffff" />
      {/* الهلال */}
      <circle cx="450" cy="300" r="150" fill="#d21034" />
      <circle cx="490" cy="300" r="120" fill="#ffffff" />
      {/* النجمة */}
      <polygon
        points="520,300 545,283 538,310 560,295 552,322 575,315 555,332 578,342 550,342 560,368 538,350 530,377 525,350 500,362 515,340 490,330 518,322 505,298 528,312"
        fill="#d21034"
      />
    </svg>
  );
}