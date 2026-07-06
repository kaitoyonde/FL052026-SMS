import React from 'react';
// @ts-ignore
import logoImg from '../../assets/Logo-SMS.png';

interface LogoProps {
  /**
   * 'standard' -> Standard styling
   * 'reversed' -> Inverted styling
   */
  variant?: 'standard' | 'reversed';
  /**
   * Responsive custom classes
   */
  className?: string;
  /**
   * If true, skips the outer container's safety padding
   */
  ignoreSafetyPadding?: boolean;
}

export default function Logo({
  variant = 'standard',
  className = '',
  ignoreSafetyPadding = false,
}: LogoProps) {
  return (
    <div
      id={`sms-logo-${variant}`}
      className={`relative inline-flex items-center justify-center transition-all duration-300 ${
        ignoreSafetyPadding ? 'p-0' : 'p-4'
      } ${className}`}
    >
      <img
        src={logoImg}
        alt="Sumber Makmur Selaras"
        className={`max-h-14 w-auto object-contain transition-all ${
          variant === 'reversed' ? 'brightness-0 invert' : ''
        }`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

