import { ImageIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

type PhotoSlotProps = {
  label: string;
  variant?: string;
  image?: { name: string; alt: string; sizes: string };
  children?: ReactNode;
};

export function PhotoSlot({ label, variant = "", image, children }: PhotoSlotProps) {
  return (
    <div className={`photo-slot ${variant}`}>
      {image ? (
        <Image src={`/images/${image.name}`} alt={image.alt} sizes={image.sizes} fill />
      ) : (
        <>
          <div className="photo-art" aria-hidden="true"><ImageIcon size={30} strokeWidth={1.35} /></div>
          <div className="photo-label">
            <span>{label}</span>
            <span className="photo-status">Photo placeholder</span>
          </div>
        </>
      )}
      {children}
    </div>
  );
}
