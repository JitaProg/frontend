// El tractor y el camino comparten coordenadas; el origen del tractor está entre las ruedas, a ras de suelo.
const surco = 'M64 258 C120 258 156 247 226 247 S323 261 386 261 S479 246 550 246 S650 259 734 259';

function Rueda({ x, radio, animada = false }) {
  return (
    <g transform={`translate(${x} ${-radio})`}>
      <circle r={radio} fill="#303a26" />
      <g data-rueda={animada ? '' : undefined}>
        <circle r={radio * .65} fill="#e9ca74" />
        <path d={`M${-radio * .5} 0H${radio * .5}M0 ${-radio * .5}V${radio * .5}`} stroke="#795941" strokeWidth="2" />
        <circle r="2.5" fill="#303a26" />
      </g>
    </g>
  );
}

function Caja({ x, y, frutos = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {frutos && <g fill="#b8553e"><circle cx="8" r="6" /><circle cx="20" cy="-3" r="7" /><circle cx="32" r="6" /></g>}
      <path d="M0 0H40L36 20H4Z" fill="#b57b54" stroke="#654932" strokeWidth="2" />
      <path d="M5 7H35M7 13H33" stroke="#f2cd8d" strokeWidth="2" />
    </g>
  );
}

function Brote({ x, y, escala }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <g data-brote>
        <path d="M0 0Q0 -22 10 -39" fill="none" stroke="#384529" strokeWidth="3" />
        <path d="M2 -15Q-17 -14 -18 -31Q-2 -32 2 -15ZM5 -24Q8 -42 24 -40Q22 -26 5 -24Z" fill="#60723f" />
      </g>
    </g>
  );
}

export function IlustracionRecorrido() {
  return (
    <svg viewBox="0 0 800 332" width="800" height="332" aria-hidden="true" focusable="false">
      {/* Tintas fijas: el cambio de hora no modifica colores ni geometría. */}
      <rect width="800" height="332" fill="#eadab5" />
      <rect data-cielo-tarde width="800" height="332" fill="#d8a18a" />
      <circle data-sol cx="128" cy="87" r="40" fill="#f4c66f" />
      <g data-nubes fill="#fcf0d2" opacity=".83">
        <path d="M198 60h110c-3-12-12-16-23-14-9-24-36-24-43-4-18-7-37 1-44 18Z" />
        <path d="M483 79h90c-5-13-16-17-29-14-8-19-29-20-38-2-8-2-17 4-23 16Z" />
        <path d="M661 49h72c-4-10-13-13-23-10-7-16-24-16-30-2-8-2-16 2-19 12Z" />
      </g>
      <path d="M0 162q104-102 220-35t195 8q99-62 197-23t188 26v194H0Z" fill="#b0ae78" />
      <path d="M0 178q94-53 198-20t212 8q124-76 243-15t147 19v162H0Z" fill="#89945d" />
      <path d="M0 211q90-27 225-12t221 5q124-26 354 15v113H0Z" fill="#697e4d" />
      <path d="M0 229q94-32 255-12t251 2q159-27 294 18v95H0Z" fill="#c49468" />
      <path d="M0 287q128-8 283 8t303-5q101-12 214 5v37H0Z" fill="#8c6848" />
      <path d="M-12 312q115-10 233 4m-226 12q124-9 213 4m378-17q134-16 233 1m-159 11q84-4 145 1" fill="none" stroke="#d0a070" strokeWidth="3" />
      <path d={surco} data-camino fill="none" stroke="#edc694" strokeWidth="31" strokeLinecap="round" />
      <path d={surco} fill="none" stroke="#a87958" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />

      <g transform="translate(76 214)">
        <path d="M-43 6Q-6 -8 67 -4M-38 12Q9 -2 73 2" fill="none" stroke="#4b5b38" strokeWidth="3" />
        <Brote x={-13} y={1} escala={.82} /><Brote x={15} y={-4} escala={1.03} /><Brote x={45} y={-3} escala={.78} />
      </g>
      <g transform="translate(229 204)">
        <path d="M-42 8q7-47-3-63M-42 -22l16-22m-18 6-16-13" fill="none" stroke="#604a36" strokeWidth="5" />
        <path d="M-74-49q-2-18 14-22 8-16 23-6 19-4 24 14 12 16-6 24-14 13-28 1-20 7-27-11Z" fill="#526840" />
        <g fill="#efb466"><circle cx="-62" cy="-53" r="4" /><circle cx="-47" cy="-66" r="5" /><circle cx="-29" cy="-51" r="5" /></g>
        <g data-cosecha><Caja x={-10} y={-9} /><Caja x={22} y={-2} /></g>
      </g>
      <g transform="translate(376 212)">
        <path d="M-51 -3v-53h107v53Z" fill="#e7ca9b" stroke="#765743" strokeWidth="2" />
        <path d="M-57 -56l20-20h81l18 20Z" fill="#9e5d46" stroke="#765743" strokeWidth="2" />
        <path d="M-35 -4v-35h40v35M17-36h26v16H17Z" fill="#526343" />
        <path d="M26 -36v16m9-16v16" stroke="#eee0b4" strokeWidth="2" />
        <g data-cajas><Caja x={-36} y={-24} frutos={false} /><Caja x={5} y={-16} /><Caja x={-30} y={-4} /></g>
      </g>
      <path d="M453 224Q521 213 595 218" stroke="#e7ba8a" strokeWidth="18" strokeLinecap="round" fill="none" />
      <g data-camion transform="translate(513 219)">
        <rect x="-32" y="-37" width="43" height="27" rx="2" fill="#e9ca74" stroke="#654932" strokeWidth="2" />
        <path d="M11-30h13l11 10v10H11Z" fill="#f1e2b9" stroke="#654932" strokeWidth="2" />
        <path d="M16-26h7l7 7H16Z" fill="#798d69" />
        <path d="M-22-24h22m-22 5h15" stroke="#795941" strokeWidth="2" />
        <Rueda x={-20} radio={7} /><Rueda x={24} radio={7} />
      </g>
      <g transform="translate(686 220)">
        <path d="M-47-1v-52L0-87l47 34v52Z" fill="#f1dfb4" stroke="#765743" strokeWidth="2" />
        <path d="M22-70v-22h12v31M-55-47 0-92l55 45" fill="#a96850" stroke="#794a3a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-9 0v-33h20V0M23-44h15v17H23Z" fill="#526343" />
        <rect x="-38" y="-46" width="20" height="19" fill="#c79865" stroke="#765743" strokeWidth="2" />
        <rect data-luz x="-36" y="-44" width="16" height="15" fill="#ffdb85" opacity="0" />
        <path d="M-28-46v19m-10-9h20" stroke="#765743" strokeWidth="2" />
        <path d="M63 2v-27m-12 19q3-18 14-22 13 9 13 22Z" fill="#546a45" stroke="#546a45" strokeWidth="3" />
      </g>

      <g data-tractor transform="translate(64 258)">
        <g data-humo fill="#efe4ca"><circle cx="24" cy="-48" r="4" /><circle cx="19" cy="-54" r="5" /><circle cx="10" cy="-59" r="6" /></g>
        <path d="M-19-19v-24h-10m17 20v-15h13m22 15v-14" fill="none" stroke="#303a26" strokeWidth="3" strokeLinecap="round" />
        <path d="M-32-22h25l8-9h28q6 0 6 7v12h-65Z" fill="#a64f3a" stroke="#654932" strokeWidth="2" strokeLinejoin="round" />
        <path d="M7-25h20" stroke="#edbd79" strokeWidth="2" />
        <Rueda x={-19} radio={13} animada /><Rueda x={24} radio={9} animada />
      </g>
    </svg>
  );
}
