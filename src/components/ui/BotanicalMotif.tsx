import { cn } from '../../lib/utils';

export interface BotanicalMotifProps {
  className?: string;
}

/**
 * Clean 2D flat SVG botanical line drawing of Vigna radiata (summer green gram)
 * trifoliate leaves and slender hanging pods.
 */
export function BotanicalMotif({ className }: BotanicalMotifProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('select-none', className)}
    >
      {/* Main arching stem */}
      <path
        d="M96 244C102 198 118 152 146 112C168 80 198 58 232 40"
        stroke="#214938"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Secondary lower petiole */}
      <path
        d="M112 184C90 166 68 152 48 144"
        stroke="#738d7a"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Left lower leaflet */}
      <path
        d="M48 144C30 132 22 114 32 100C44 86 68 96 74 116C78 128 66 142 48 144Z"
        fill="#738d7a"
        fillOpacity="0.08"
        stroke="#214938"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M48 142C44 126 40 112 35 104"
        stroke="#738d7a"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Central upper trifoliate leaf group */}
      <path
        d="M146 112C136 90 124 72 110 56"
        stroke="#738d7a"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Terminal ovate-rhomboid leaflet */}
      <path
        d="M110 56C96 36 102 16 120 14C138 12 152 32 146 52C142 64 124 66 110 56Z"
        fill="#214938"
        fillOpacity="0.06"
        stroke="#214938"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M112 54C116 40 120 26 121 18"
        stroke="#738d7a"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M117 41C124 38 131 35 137 33"
        stroke="#738d7a"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M119 32C114 29 110 27 107 24"
        stroke="#738d7a"
        strokeWidth="0.95"
        strokeLinecap="round"
      />

      {/* Lateral left upper leaflet */}
      <path
        d="M126 78C104 78 86 70 80 54C74 40 90 30 106 40C118 48 124 64 126 78Z"
        fill="#738d7a"
        fillOpacity="0.07"
        stroke="#214938"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M122 75C108 66 96 58 86 48"
        stroke="#738d7a"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Lateral right upper leaflet */}
      <path
        d="M142 94C162 88 182 90 192 104C202 118 186 132 168 124C154 118 144 106 142 94Z"
        fill="#738d7a"
        fillOpacity="0.08"
        stroke="#214938"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M146 97C160 101 174 105 186 108"
        stroke="#738d7a"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Peduncle & slender Vigna radiata pods */}
      <path
        d="M192 64C204 72 214 82 222 94"
        stroke="#738d7a"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Pod 1 (longest slender pod) */}
      <path
        d="M222 94C236 122 246 154 248 188C248 196 244 202 241 206C238 200 236 193 234 185C229 154 222 124 214 98C216 95 219 94 222 94Z"
        fill="#214938"
        fillOpacity="0.07"
        stroke="#214938"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Subtle seed contour marks along pod 1 */}
      <path
        d="M226 116C228 117 229 119 229 121M232 135C234 136 235 138 235 140M237 154C239 155 240 157 240 159M240 173C242 174 243 176 243 178"
        stroke="#738d7a"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Pod 2 (paired slender pod) */}
      <path
        d="M222 94C244 114 264 140 278 168C281 174 282 180 280 185C275 181 271 176 267 169C252 144 236 120 218 99"
        fill="#738d7a"
        fillOpacity="0.07"
        stroke="#214938"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Pod 3 (shorter upper pod) */}
      <path
        d="M204 72C226 76 250 86 270 100C275 104 278 108 279 112C274 111 268 109 262 106C242 94 222 84 202 78"
        fill="#738d7a"
        fillOpacity="0.06"
        stroke="#738d7a"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Calyx detail at pod base */}
      <path
        d="M213 94L219 98L225 91"
        stroke="#214938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Delicate shoot tip */}
      <path
        d="M232 40C244 34 256 32 268 34"
        stroke="#738d7a"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M244 35C248 24 258 18 268 22C264 30 254 36 244 35Z"
        fill="#738d7a"
        fillOpacity="0.1"
        stroke="#738d7a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
