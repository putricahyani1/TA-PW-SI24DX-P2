// ilustrasi kamar kost untuk kartu, ada 4 varian warna
const palet = [
  { dinding: "#dbeafe", lantai: "#93c5fd", selimut: "#22c3f5", tirai: "#7dd3fc" },
  { dinding: "#ede9fe", lantai: "#c4b5fd", selimut: "#7b5cf5", tirai: "#a78bfa" },
  { dinding: "#dcfce7", lantai: "#86efac", selimut: "#0d9488", tirai: "#5eead4" },
  { dinding: "#fef3c7", lantai: "#fcd34d", selimut: "#f97316", tirai: "#fdba74" },
];

export default function IlustrasiKamar({ varian = 0 }: { varian?: number }) {
  const w = palet[Math.abs(varian) % palet.length];

  return (
    <svg
      viewBox="0 0 300 160"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Ilustrasi kamar kost"
    >
      {/* dinding dan lantai */}
      <rect width="300" height="160" fill={w.dinding} />
      <rect y="118" width="300" height="42" fill={w.lantai} />
      <rect y="116" width="300" height="4" fill="#fff" opacity="0.5" />

      {/* poster di dinding */}
      <rect x="92" y="22" width="62" height="40" rx="4" fill="#fff" opacity="0.9" />
      <path d="M98 56 l16 -20 l12 14 l8 -8 l14 14 z" fill={w.selimut} opacity="0.7" />
      <circle cx="140" cy="33" r="4" fill="#fde68a" />

      {/* jendela dan tirai */}
      <rect x="196" y="20" width="72" height="62" rx="5" fill="#e0f2fe" stroke="#fff" strokeWidth="5" />
      <line x1="232" y1="20" x2="232" y2="82" stroke="#fff" strokeWidth="3" />
      <line x1="196" y1="51" x2="268" y2="51" stroke="#fff" strokeWidth="3" />
      <circle cx="249" cy="35" r="6" fill="#fde68a" />
      <rect x="186" y="16" width="14" height="72" rx="6" fill={w.tirai} opacity="0.9" />
      <rect x="264" y="16" width="14" height="72" rx="6" fill={w.tirai} opacity="0.9" />

      {/* tempat tidur */}
      <rect x="26" y="62" width="14" height="62" rx="5" fill="#475569" />
      <rect x="36" y="92" width="136" height="30" rx="7" fill="#fff" />
      <rect x="66" y="86" width="106" height="36" rx="9" fill={w.selimut} />
      <rect x="44" y="80" width="36" height="16" rx="8" fill="#f1f5f9" />
      <rect x="40" y="120" width="8" height="10" fill="#475569" />
      <rect x="160" y="120" width="8" height="10" fill="#475569" />

      {/* meja kecil dan lampu */}
      <rect x="176" y="100" width="28" height="22" rx="3" fill="#b45309" />
      <rect x="188" y="88" width="4" height="12" fill="#92400e" />
      <path d="M178 88 L202 88 L196 70 L184 70 Z" fill="#fde68a" />

      {/* tanaman */}
      <rect x="244" y="100" width="26" height="22" rx="4" fill="#b45309" />
      <ellipse cx="250" cy="92" rx="7" ry="14" fill="#16a34a" transform="rotate(-20 250 92)" />
      <ellipse cx="264" cy="90" rx="7" ry="15" fill="#22c55e" transform="rotate(20 264 90)" />
      <ellipse cx="257" cy="86" rx="6" ry="15" fill="#15803d" />
    </svg>
  );
}