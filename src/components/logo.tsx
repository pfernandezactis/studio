import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2 text-xl font-semibold", className)}>
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2 6C2 3.79086 3.79086 2 6 2H18C20.2091 2 22 3.79086 22 6V18C22 20.2091 20.2091 22 18 22H6C3.79086 22 2 20.2091 2 18V6ZM6 4C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6Z"
        fill="currentColor"
      />
      <path d="M7 7H17V9H7V7Z" fill="currentColor" />
      <path d="M7 11H17V13H7V11Z" fill="currentColor" />
      <path d="M7 15H13V17H7V15Z" fill="currentColor" />
    </svg>
    <span className="text-foreground">GORE Forms</span>
  </div>
);

export default Logo;
