/**
 * Ilustrasi kurir: pengendara motor dengan jaket navy dan box oranye.
 * Digambar sebagai SVG agar tajam di semua ukuran, ringan, dan tanpa aset eksternal.
 * Komposisi: box di belakang (kiri), kurir di tengah, bagian depan motor di kanan.
 */
export function CourierIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 400"
      role="img"
      aria-label="Ilustrasi kurir memakai jaket navy dan helm, membawa box pengiriman oranye di atas motor"
      className={className}
    >
      <defs>
        <linearGradient id="kazSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECF2FA" />
          <stop offset="100%" stopColor="#F8FAFD" />
        </linearGradient>
        <linearGradient id="kazBox" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9150" />
          <stop offset="100%" stopColor="#F47B20" />
        </linearGradient>
        <linearGradient id="kazJacket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B4386" />
          <stop offset="100%" stopColor="#10295D" />
        </linearGradient>
      </defs>

      {/* Latar */}
      <circle cx="262" cy="196" r="176" fill="url(#kazSky)" />
      <circle cx="262" cy="196" r="176" fill="none" stroke="#DCE6F5" strokeWidth="1.5" />

      {/* Rute perjalanan */}
      <path
        d="M46 314 C 150 314, 190 268, 262 268 S 392 296, 486 258"
        fill="none"
        stroke="#F47B20"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="8 9"
        className="route-dash"
        opacity="0.5"
      />
      <circle cx="46" cy="314" r="5" fill="#F47B20" />
      <circle cx="486" cy="258" r="7" fill="#10295D" />
      <circle cx="486" cy="258" r="3" fill="#fff" />

      {/* Bayangan */}
      <ellipse cx="266" cy="344" rx="152" ry="15" fill="#10295D" opacity="0.09" />

      {/* ── Sepeda motor ─────────────────────────────── */}
      <g>
        {/* Roda belakang */}
        <circle cx="152" cy="300" r="40" fill="#10295D" />
        <circle cx="152" cy="300" r="19" fill="#EFF4FA" />
        <circle cx="152" cy="300" r="7" fill="#10295D" opacity="0.5" />
        {/* Roda depan */}
        <circle cx="390" cy="300" r="40" fill="#10295D" />
        <circle cx="390" cy="300" r="19" fill="#EFF4FA" />
        <circle cx="390" cy="300" r="7" fill="#10295D" opacity="0.5" />

        {/* Rangka utama */}
        <path
          d="M152 300 L236 268 H322 L390 300"
          fill="none"
          stroke="#173B78"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tangki / bodi tengah */}
        <path
          d="M236 268 h70 l10 -16 h-64 z"
          fill="#10295D"
          strokeLinejoin="round"
        />
        {/* Jok */}
        <rect x="205" y="258" width="58" height="13" rx="6" fill="#14233F" />
        {/* Fork depan + stang */}
        <path
          d="M330 254 L358 232 H386"
          fill="none"
          stroke="#10295D"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M322 258 L344 276" fill="none" stroke="#173B78" strokeWidth="7" strokeLinecap="round" />
        {/* Knalpot */}
        <path d="M196 318 h52" stroke="#9FB0C6" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* ── Box pengiriman (di belakang) ─────────────── */}
      <g>
        <rect x="96" y="206" width="104" height="80" rx="11" fill="url(#kazBox)" />
        <rect x="96" y="206" width="104" height="17" rx="9" fill="#fff" opacity="0.26" />
        {/* Pita isolasi */}
        <rect x="142" y="206" width="14" height="80" fill="#fff" opacity="0.2" />
        {/* Label paket */}
        <rect x="110" y="238" width="34" height="20" rx="4" fill="#fff" opacity="0.42" />
        <rect x="116" y="245" width="22" height="3" rx="1.5" fill="#10295D" opacity="0.55" />
        <rect x="116" y="251" width="14" height="3" rx="1.5" fill="#10295D" opacity="0.35" />
        {/* Penyangga box */}
        <rect x="112" y="286" width="72" height="7" rx="3.5" fill="#10295D" opacity="0.75" />
      </g>

      {/* ── Kurir ────────────────────────────────────── */}
      <g>
        {/* Torso membungkuk ke depan */}
        <path
          d="M232 256 c8 -22, 26 -34, 48 -36 l16 30 h-58 z"
          fill="url(#kazJacket)"
          strokeLinejoin="round"
        />
        {/* Lengan menjangkau stang */}
        <path
          d="M286 226 c24 2, 40 10, 56 20"
          fill="none"
          stroke="#173B78"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <circle cx="346" cy="248" r="8" fill="#F2C9A0" stroke="#10295D" strokeWidth="2" />

        {/* Kaki ke footpeg */}
        <path
          d="M252 258 l22 22 l14 14"
          fill="none"
          stroke="#0F254F"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M286 296 h20" stroke="#14233F" strokeWidth="10" strokeLinecap="round" />

        {/* Leher */}
        <rect x="272" y="208" width="15" height="13" rx="6" fill="#F2C9A0" />

        {/* Helm */}
        <circle cx="280" cy="188" r="27" fill="#F47B20" />
        <path d="M280 161 a27 27 0 0 0 26 8 v5 h-45z" fill="#10295D" opacity="0.9" />
        {/* Kaca helm */}
        <path d="M288 176 a16 13 0 0 1 16 6" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
        {/* Strip helm */}
        <path d="M258 176 a27 20 0 0 1 44 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
      </g>

      {/* Aksen kecepatan */}
      <g stroke="#F47B20" strokeWidth="4" strokeLinecap="round" opacity="0.45">
        <path d="M420 218 h26" />
        <path d="M414 236 h34" />
        <path d="M424 254 h20" />
      </g>

      {/* Pin lokasi */}
      <g className="motion-safe-float">
        <path d="M430 96 c0 15 -17 32 -17 32 s-17 -17 -17 -32 a17 17 0 1 1 34 0z" fill="#10295D" />
        <circle cx="413" cy="94" r="6.5" fill="#fff" />
      </g>
    </svg>
  );
}
