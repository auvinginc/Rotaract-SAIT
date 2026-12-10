import Image from "next/image";
import type { ImpactOrganization } from "../../../data/impact";
import styles from "./impact.module.css";

export function OrganizationLogo({ organization, decorative = false }: { organization: ImpactOrganization; decorative?: boolean }) {
  const { logo, logoApproval } = organization;
  if (!logo || logoApproval !== "approved") return null;

  return (
    <Image
      className={styles.organizationLogo}
      src={`/images/${logo.name}`}
      width={logo.width}
      height={logo.height}
      alt={decorative ? "" : logo.alt}
      unoptimized
    />
  );
}
