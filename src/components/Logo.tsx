import React from 'react';

interface LogoProps {
  /**
   * 'standard' -> Red on white background
   * 'reversed' -> White on red background (used in footer)
   */
  variant?: 'standard' | 'reversed';
  /**
   * Responsive custom classes
   */
  className?: string;
  /**
   * If true, skips the outer container's safety padding of 2rem
   */
  ignoreSafetyPadding?: boolean;
}

export default function Logo({
  variant = 'standard',
  className = '',
  ignoreSafetyPadding = false,
}: LogoProps) {
  // Determine fill colors based on brand token variables
  const primaryColor = variant === 'standard' ? 'var(--sms-bright-red)' : '#FEFEFE';

  return (
    <div
      id={`sms-logo-${variant}`}
      className={`relative inline-flex items-center justify-center transition-all duration-300 ${
        ignoreSafetyPadding ? 'p-0' : 'p-8' // p-8 is exactly 2rem (32px), the strict safety clearance based on "S" height (Page 8 Guidelines)
      } ${className}`}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{
          boxShadow: 'none',
          filter: 'none',
        }}
      >
        {/* ==========================================
            1. THE AWNING ICON (LOGOGRAM UPPER PART)
           ========================================== */}
        <g id="awning-group">
          {/* Panel 1 (Leftmost, slanted) */}
          <path
            d="M 125 55 L 75 140 H 115 L 148 55 Z"
            fill={primaryColor}
          />
          {/* Scallop under Panel 1 */}
          <path
            d="M 75 140 C 75 160, 115 160, 115 140"
            fill={primaryColor}
          />

          {/* Panel 2 (Left-center, slightly tapered) */}
          <path
            d="M 172 55 L 143 140 H 183 L 197 55 Z"
            fill={primaryColor}
          />
          {/* Scallop under Panel 2 */}
          <path
            d="M 143 140 C 143 160, 183 160, 183 140"
            fill={primaryColor}
          />

          {/* Panel 3 (Center Panel, straight) */}
          <path
            d="M 218 55 L 208 140 H 248 L 238 55 Z"
            fill={primaryColor}
          />
          {/* Scallop under Panel 3 */}
          <path
            d="M 208 140 C 208 160, 248 160, 248 140"
            fill={primaryColor}
          />

          {/* Panel 4 (Right-center, slightly tapered) */}
          <path
            d="M 257 55 L 273 140 H 313 L 284 55 Z"
            fill={primaryColor}
          />
          {/* Scallop under Panel 4 */}
          <path
            d="M 273 140 C 273 160, 313 160, 313 140"
            fill={primaryColor}
          />

          {/* Panel 5 (Rightmost, slanted) */}
          <path
            d="M 298 55 L 333 140 H 373 L 323 55 Z"
            fill={primaryColor}
          />
          {/* Scallop under Panel 5 */}
          <path
            d="M 333 140 C 333 160, 373 160, 373 140"
            fill={primaryColor}
          />
        </g>

        {/* ==========================================
            2. THE "SMS" TYPOGRAPHIC MARK
           ========================================== */}
        <g id="sms-typographic-mark">
          {/* Let's draw the custom bold S-M-S glyph paths perfectly */}
          {/* First "S" Glyph */}
          <path
            d="M 145 200 H 80 C 70 200, 68 212, 68 220 C 68 232, 78 238, 90 238 H 125 C 137 238, 145 244, 145 258 C 145 272, 133 278, 120 278 H 68 V 292 H 120 C 145 292, 161 278, 161 258 C 161 238, 145 224, 125 224 H 90 C 78 224, 82 214, 82 214 H 145 V 200 Z"
            fill={primaryColor}
          />
          
          {/* Middle "M" Glyph and its connecting branches */}
          <path
            d="M 175 200 H 225 M 225 200 H 275 M 175 200 V 292 H 191 V 222 C 191 222, 203 260, 225 260 C 247 260, 259 222, 259 222 V 292 H 275 V 200 H 259 L 225 240 L 191 200 H 175 Z"
            fill={primaryColor}
          />

          {/* Second "S" Glyph (identical to first but offset right) */}
          <path
            d="M 365 200 H 300 C 290 200, 288 212, 288 220 C 288 232, 298 238, 310 238 H 345 C 357 238, 365 244, 365 258 C 365 272, 353 278, 340 278 H 288 V 292 H 340 C 365 292, 381 278, 381 258 C 381 238, 365 224, 345 224 H 310 C 298 224, 302 214, 302 214 H 365 V 200 Z"
            fill={primaryColor}
          />
        </g>

        {/* ==========================================
            3. "SUMBER MAKMUR SELARAS" SUBTITLE
           ========================================== */}
        <text
          x="225"
          y="316"
          textAnchor="middle"
          fill={primaryColor}
          fontWeight="bold"
          fontSize="14.5"
          letterSpacing="0.4"
          fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
        >
          SUMBER MAKMUR SELARAS
        </text>
      </svg>
    </div>
  );
}
