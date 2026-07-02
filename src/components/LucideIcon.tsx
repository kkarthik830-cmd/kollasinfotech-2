/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import * as Icons from "lucide-react";

interface LucideIconProps extends Omit<React.SVGProps<SVGSVGElement>, "name"> {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = "", size = 20, ...props }: LucideIconProps) {
  // Safe lookup for icon name
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Return a default fallback icon if the specified name is missing
    const Fallback = Icons.HelpCircle;
    return <Fallback className={className} size={size} {...props} />;
  }

  return <IconComponent className={className} size={size} {...props} />;
}
