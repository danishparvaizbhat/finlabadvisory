import Image from "next/image";
import mark from "@/assets/logo-mark.png";
import logo from "@/public/logo.png";

/** Full logo. The source has a white background, so place it on `surface` only. */
export function Logo() {
  return <Image src={logo} alt="FinLab Advisory" loading="eager" className="h-14 w-auto" />;
}

/** Circle mark with the name as text, for dark backgrounds. */
export function LogoOnDark() {
  return (
    <span className="flex items-center gap-3 font-display text-xl font-semibold tracking-tight text-primary-foreground">
      <Image src={mark} alt="" className="size-11" />
      FinLab Advisory
    </span>
  );
}
