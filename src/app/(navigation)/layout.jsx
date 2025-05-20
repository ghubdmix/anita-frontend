import { BackIcon } from "@/components/svg/BackIcon";
import Link from "next/link";

export default function NavigationLayout({ children }) {
  return (
    <div>
      <Link className="flex px-4 gap-6 mb-6 pt-20" href={"/"}>
        <BackIcon />
        Volver
      </Link>
      {children}
    </div>
  );
}
