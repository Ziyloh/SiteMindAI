/**
 * AI Image Generator — creates beautiful, industry-specific SVG hero graphics
 * for generated websites. These are embedded inline in the HTML output,
 * providing unique, branded visuals without external dependencies.
 */

export interface ImageResult {
  hero: string;     // Hero/header SVG
  icon?: string;    // Brand icon SVG
  pattern?: string; // Background pattern SVG
}

/**
 * Generate a suite of branded SVG images for a business based on industry.
 */
export function generateBrandImages(industry: string, primaryColor: string, secondaryColor: string): ImageResult {
  const hero = generateHeroSVG(industry, primaryColor, secondaryColor);
  const icon = generateBrandIcon(industry, primaryColor);
  const pattern = generateBgPattern(primaryColor, secondaryColor);
  return { hero, icon, pattern };
}

function generateHeroSVG(industry: string, primary: string, secondary: string): string {
  const scenes: Record<string, string> = {
    restaurant: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBg)" rx="20"/>
      <g transform="translate(180,100)">
        <ellipse cx="120" cy="60" rx="80" ry="50" fill="${primary}22" stroke="${primary}44" stroke-width="1.5"/>
        <ellipse cx="120" cy="65" rx="55" ry="38" fill="none" stroke="${primary}33" stroke-width="1"/>
        <circle cx="120" cy="55" r="15" fill="${primary}44"/>
        <line x1="120" y1="40" x2="120" y2="70" stroke="${primary}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="105" y1="55" x2="135" y2="55" stroke="${primary}" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="120" cy="88" r="8" fill="${primary}33"/>
      </g>
      <g transform="translate(100,200)">
        <path d="M0,0 Q20,-20 40,0 Q60,-18 80,0" fill="none" stroke="${primary}44" stroke-width="2"/>
        <path d="M0,12 Q20,-10 40,12 Q60,-8 80,12" fill="none" stroke="${primary}33" stroke-width="1.5"/>
      </g>
      <g transform="translate(350,160)">
        <rect x="0" y="0" width="50" height="60" rx="4" fill="${primary}22" stroke="${primary}44" stroke-width="1.5"/>
        <line x1="10" y1="18" x2="40" y2="18" stroke="${primary}55" stroke-width="2"/>
        <line x1="10" y1="28" x2="35" y2="28" stroke="${primary}33" stroke-width="1.5"/>
        <line x1="10" y1="38" x2="30" y2="38" stroke="${primary}22" stroke-width="1"/>
      </g>
      <g transform="translate(300,270)">
        <circle cx="0" cy="0" r="4" fill="${primary}44"/>
        <circle cx="20" cy="-8" r="3" fill="${secondary}44"/>
        <circle cx="-15" cy="-12" r="2.5" fill="${primary}33"/>
      </g>
    </svg>`,

    retail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBgR" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBgR)" rx="20"/>
      <g transform="translate(200,90)">
        <rect x="0" y="20" width="180" height="140" rx="8" fill="${primary}18" stroke="${primary}44" stroke-width="1.5"/>
        <rect x="10" y="30" width="50" height="60" rx="4" fill="${primary}22" stroke="${primary}33" stroke-width="1"/>
        <rect x="65" y="30" width="50" height="60" rx="4" fill="${secondary}18" stroke="${secondary}33" stroke-width="1"/>
        <rect x="120" y="30" width="50" height="60" rx="4" fill="${primary}22" stroke="${primary}33" stroke-width="1"/>
        <line x1="15" y1="110" x2="165" y2="110" stroke="${primary}33" stroke-width="1"/>
        <rect x="30" y="120" width="120" height="16" rx="3" fill="${primary}33"/>
      </g>
      <g transform="translate(140,280)">
        <circle cx="0" cy="0" r="6" fill="${primary}44"/>
        <circle cx="30" cy="-5" r="5" fill="${secondary}33"/>
        <circle cx="-10" cy="-18" r="4" fill="${primary}22"/>
        <circle cx="50" cy="-15" r="3.5" fill="${secondary}22"/>
      </g>
    </svg>`,

    health: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBgH" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBgH)" rx="20"/>
      <g transform="translate(220,100)">
        <rect x="25" y="0" width="100" height="140" rx="12" fill="${primary}18" stroke="${primary}44" stroke-width="1.5"/>
        <rect x="40" y="15" width="70" height="110" rx="8" fill="${primary}11"/>
        <line x1="75" y1="30" x2="75" y2="70" stroke="${primary}" stroke-width="3" stroke-linecap="round"/>
        <line x1="55" y1="50" x2="95" y2="50" stroke="${primary}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="75" cy="100" r="10" fill="${secondary}33" stroke="${secondary}55" stroke-width="1"/>
        <circle cx="75" cy="100" r="5" fill="${secondary}55"/>
      </g>
      <g transform="translate(160,280)">
        <path d="M0,5 Q30,-15 60,5 Q90,-12 120,5" fill="none" stroke="${primary}33" stroke-width="1.5"/>
      </g>
      <g transform="translate(280,280)">
        <path d="M0,5 Q30,-12 60,5" fill="none" stroke="${secondary}33" stroke-width="1.5"/>
      </g>
    </svg>`,

    "real-estate": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBgRE" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBgRE)" rx="20"/>
      <g transform="translate(190,80)">
        <polygon points="90,0 180,60 0,60" fill="${primary}18" stroke="${primary}44" stroke-width="1.5"/>
        <rect x="20" y="60" width="140" height="100" rx="4" fill="${primary}11" stroke="${primary}33" stroke-width="1"/>
        <rect x="35" y="75" width="40" height="40" rx="3" fill="${primary}22" stroke="${primary}44" stroke-width="1"/>
        <rect x="85" y="75" width="40" height="55" rx="3" fill="${secondary}18" stroke="${secondary}44" stroke-width="1"/>
        <rect x="38" y="118" width="34" height="38" rx="2" fill="${primary}33"/>
      </g>
      <g transform="translate(140,290)">
        <rect x="0" y="0" width="280" height="3" rx="1.5" fill="${primary}33"/>
        <rect x="20" y="3" width="10" height="15" fill="${primary}44"/>
        <rect x="70" y="3" width="8" height="12" fill="${secondary}44"/>
        <rect x="130" y="3" width="12" height="18" fill="${primary}33"/>
        <rect x="190" y="3" width="7" height="10" fill="${secondary}33"/>
        <rect x="240" y="3" width="10" height="14" fill="${primary}44"/>
      </g>
    </svg>`,

    tech: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBgT" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBgT)" rx="20"/>
      <g transform="translate(200,90)">
        <rect x="0" y="0" width="180" height="120" rx="6" fill="${primary}11" stroke="${primary}44" stroke-width="1.5"/>
        <rect x="5" y="5" width="170" height="15" rx="3" fill="${primary}22"/>
        <circle cx="15" cy="12" r="3" fill="${primary}55"/>
        <circle cx="26" cy="12" r="3" fill="${secondary}55"/>
        <circle cx="37" cy="12" r="3" fill="${primary}44"/>
        <rect x="10" y="28" width="50" height="30" rx="3" fill="${primary}22" stroke="${primary}33" stroke-width="1"/>
        <rect x="65" y="28" width="105" height="30" rx="3" fill="${secondary}11" stroke="${secondary}33" stroke-width="1"/>
        <rect x="10" y="63" width="160" height="8" rx="2" fill="${primary}33"/>
        <rect x="10" y="76" width="120" height="8" rx="2" fill="${primary}22"/>
        <rect x="10" y="89" width="140" height="8" rx="2" fill="${secondary}22"/>
      </g>
      <g transform="translate(150,270)">
        <path d="M0,0 L20,-15 L40,0 L60,-12 L80,0" fill="none" stroke="${primary}33" stroke-width="1.5"/>
        <circle cx="20" cy="-15" r="3" fill="${primary}44"/>
        <circle cx="60" cy="-12" r="3" fill="${secondary}44"/>
      </g>
      <g transform="translate(350,280)">
        <circle cx="0" cy="0" r="3" fill="${primary}33"/>
        <circle cx="15" cy="-8" r="2" fill="${secondary}44"/>
        <circle cx="-10" cy="5" r="2.5" fill="${primary}22"/>
      </g>
    </svg>`,

    professional: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBgP" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBgP)" rx="20"/>
      <g transform="translate(220,90)">
        <rect x="0" y="0" width="140" height="40" rx="4" fill="${primary}22" stroke="${primary}44" stroke-width="1.5"/>
        <circle cx="20" cy="20" r="10" fill="${primary}44"/>
        <rect x="40" y="14" width="30" height="4" rx="2" fill="${primary}55"/>
        <rect x="40" y="22" width="50" height="3" rx="1.5" fill="${primary}33"/>
        <rect x="0" y="50" width="140" height="60" rx="4" fill="${primary}11" stroke="${primary}33" stroke-width="1"/>
        <rect x="10" y="58" width="120" height="3" rx="1.5" fill="${primary}33"/>
        <rect x="10" y="66" width="100" height="3" rx="1.5" fill="${primary}22"/>
        <rect x="10" y="74" width="110" height="3" rx="1.5" fill="${secondary}22"/>
        <rect x="10" y="82" width="80" height="3" rx="1.5" fill="${primary}22"/>
        <rect x="0" y="120" width="140" height="40" rx="4" fill="${secondary}11" stroke="${secondary}33" stroke-width="1"/>
        <rect x="10" y="128" width="90" height="3" rx="1.5" fill="${secondary}33"/>
        <rect x="10" y="136" width="70" height="3" rx="1.5" fill="${secondary}22"/>
      </g>
      <g transform="translate(180,290)">
        <circle cx="0" cy="0" r="4" fill="${primary}44"/>
        <circle cx="25" cy="-8" r="3" fill="${secondary}33"/>
        <circle cx="50" cy="-3" r="3.5" fill="${primary}33"/>
      </g>
    </svg>`,

    creative: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%" style="max-width:600px;">
      <defs>
        <linearGradient id="heroBgC" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.08"/>
          <stop offset="100%" style="stop-color:${secondary};stop-opacity:0.15"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#heroBgC)" rx="20"/>
      <g transform="translate(210,80)">
        <circle cx="90" cy="60" r="70" fill="${primary}11" stroke="${primary}33" stroke-width="1.5"/>
        <circle cx="90" cy="60" r="45" fill="${secondary}11" stroke="${secondary}33" stroke-width="1"/>
        <circle cx="90" cy="60" r="22" fill="${primary}22"/>
        <circle cx="90" cy="60" r="8" fill="${secondary}55"/>
        <path d="M60,35 Q90,20 120,35" fill="none" stroke="${primary}44" stroke-width="1.5"/>
        <path d="M55,60 Q70,50 90,52 Q110,50 125,60" fill="none" stroke="${secondary}44" stroke-width="1.5"/>
      </g>
      <g transform="translate(280,260)">
        <circle cx="0" cy="0" r="3" fill="${primary}44"/>
        <circle cx="18" cy="-15" r="4" fill="${secondary}44"/>
        <circle cx="-20" cy="-8" r="2.5" fill="${primary}33"/>
        <circle cx="35" cy="-5" r="3" fill="${secondary}33"/>
      </g>
      <g transform="translate(140,270)">
        <circle cx="0" cy="0" r="2" fill="${primary}44"/>
        <circle cx="15" cy="-10" r="3" fill="${secondary}33"/>
      </g>
    </svg>`,
  };

  // Fallback to tech for unknown industries
  return scenes[industry] || scenes.tech;
}

function generateBrandIcon(industry: string, color: string): string {
  const icons: Record<string, string> = {
    restaurant: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><path d="M26,20 L26,44 M38,20 L38,44 M20,44 L44,44" stroke="${color}" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`,
    retail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><rect x="16" y="22" width="32" height="24" rx="3" fill="none" stroke="${color}" stroke-width="2"/><line x1="22" y1="28" x2="42" y2="28" stroke="${color}" stroke-width="2"/><line x1="22" y1="34" x2="36" y2="34" stroke="${color}" stroke-width="1.5"/></svg>`,
    health: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><path d="M32,18 L32,46 M18,32 L46,32" stroke="${color}" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
    "real-estate": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><polygon points="32,14 48,28 16,28" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/><rect x="24" y="28" width="16" height="18" fill="none" stroke="${color}" stroke-width="2"/></svg>`,
    tech: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><rect x="18" y="18" width="28" height="20" rx="3" fill="none" stroke="${color}" stroke-width="2"/><circle cx="32" cy="44" r="3" fill="${color}"/><line x1="32" y1="38" x2="32" y2="41" stroke="${color}" stroke-width="2"/></svg>`,
    professional: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><circle cx="32" cy="24" r="8" fill="none" stroke="${color}" stroke-width="2"/><path d="M18,48 C18,40 24,36 32,36 C40,36 46,40 46,48" fill="none" stroke="${color}" stroke-width="2"/></svg>`,
    creative: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="${color}22" stroke="${color}" stroke-width="2"/><circle cx="32" cy="32" r="12" fill="none" stroke="${color}" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="${color}"/></svg>`,
  };
  return icons[industry] || icons.tech;
}

function generateBgPattern(primary: string, secondary: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="1.5" fill="${primary}15"/>
    <circle cx="0" cy="0" r="1" fill="${secondary}10"/>
    <circle cx="60" cy="60" r="1" fill="${primary}10"/>
    <circle cx="60" cy="0" r="1" fill="${secondary}10"/>
    <circle cx="0" cy="60" r="1" fill="${primary}10"/>
  </svg>`;
}
