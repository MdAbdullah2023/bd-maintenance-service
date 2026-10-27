import React from "react";
import {
  Wind,
  Flame,
  Zap,
  Wrench,
  SunMedium,
  Droplets,
  BatteryCharging,
  Disc,
  Refrigerator,
  Hammer,
  HelpCircle,
  LucideProps,
} from "lucide-react";

interface ServiceIconProps extends LucideProps {
  name: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, ...props }) => {
  switch (name) {
    case "Wind":
      return <Wind {...props} />;
    case "Flame":
      return <Flame {...props} />;
    case "Zap":
      return <Zap {...props} />;
    case "Wrench":
      return <Wrench {...props} />;
    case "SunMedium":
      return <SunMedium {...props} />;
    case "Droplets":
      return <Droplets {...props} />;
    case "BatteryCharging":
      return <BatteryCharging {...props} />;
    case "Disc":
      return <Disc {...props} />;
    case "Refrigerator":
      return <Refrigerator {...props} />;
    case "Hammer":
      return <Hammer {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
};
