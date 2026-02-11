import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center", className)}>
    <Image
      src="https://www.gobiernosantiago.cl/wp-content/uploads/2023/11/LOGO-GOBIERNO-SANTIAGO-CLAIM_COLOR.png"
      alt="Logo Gobierno de Santiago"
      width={140}
      height={75}
      priority
    />
  </div>
);

export default Logo;
