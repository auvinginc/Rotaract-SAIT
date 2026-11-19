import Image from "next/image";

export function ClubLogo() {
  return (
    <Image
      src="/logos/rotaract-sait.png"
      width={989}
      height={498}
      alt="Rotaract Club of SAIT"
      className="club-logo"
      unoptimized
    />
  );
}
