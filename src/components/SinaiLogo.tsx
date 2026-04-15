import { ImgHTMLAttributes } from "react";

interface SinaiLogoProps extends ImgHTMLAttributes<HTMLImageElement> {
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
};

export const SinaiLogo = ({ 
  variant = "icon", 
  size = "md", 
  className = "",
  ...props 
}: SinaiLogoProps) => {
  return (
    <img
      src="/sinai-logo.svg"
      alt="Sinai Hospital Logo"
      className={`${sizeMap[size]} ${className}`}
      {...props}
    />
  );
};

export const SinaiFullBranding = ({ 
  size = "md",
  tagline = "Quality Healthcare 24/7",
}: {
  size?: "sm" | "md" | "lg";
  tagline?: string;
}) => {
  const logoSize = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  const textSize = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-xl",
  };

  const taglineSize = {
    sm: "text-[10px]",
    md: "text-xs",
    lg: "text-sm",
  };

  return (
    <div className="flex items-center gap-3">
      <img
        src="/sinai-logo.svg"
        alt="Sinai Hospital"
        className={logoSize[size]}
      />
      <div>
        <p className={`font-display font-bold ${textSize[size]} text-foreground leading-tight`}>
          Sinai <span className="text-primary">Hospital</span>
        </p>
        <p className={`${taglineSize[size]} text-muted-foreground leading-none`}>
          {tagline}
        </p>
      </div>
    </div>
  );
};

export default SinaiLogo;
