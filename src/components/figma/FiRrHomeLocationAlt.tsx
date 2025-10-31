import React from 'react';
import { ImageWithFallback } from './ImageWithFallback';

const ICON_IMAGE_URL = "https://www.figma.com/api/mcp/asset/02732ac3-1dc6-4bfa-9cb4-c1d53b2b21b3";

interface FiRrHomeLocationAltProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width of the icon (default: 24px) */
  width?: number | string;
  /** Height of the icon (default: 24px) */
  height?: number | string;
  /** Custom className */
  className?: string;
}

export function FiRrHomeLocationAlt({ 
  width = 24, 
  height = 24, 
  className = "",
  style,
  ...props 
}: FiRrHomeLocationAltProps) {
  const sizeStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    ...style,
  };

  return (
    <div 
      className={`inline-block ${className}`}
      style={sizeStyle}
      data-name="fi-rr-home-location-alt"
      data-node-id="403:2973"
      {...props}
    >
      <ImageWithFallback
        src={ICON_IMAGE_URL}
        alt="Home Location Alt Icon"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

