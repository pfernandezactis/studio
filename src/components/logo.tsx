import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center", className)}>
    <Image
      src="https://distrito-co.cl/wp-content/uploads/2024/12/LOGO-GOBIERNO-SANTIAGO-FULL-BW2-HORIZONTAL.png"
      alt="Logo Gobierno de Santiago"
      width={180}
      height={40}
      priority
      className="invert"
    />
  </div>
);

export default Logo;
