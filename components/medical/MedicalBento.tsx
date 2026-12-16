import Link from "next/link";
import { medicalRoles } from "@/lib/medical/navigation";

export default function MedicalBento() {
  return <div className="medical-bento">
    {medicalRoles.map((role, index) => <Link key={role.href} href={role.href} className={`medical-bento__card medical-bento__card--${index % 4}`}>
      <span className="medical-bento__number">{String(index + 1).padStart(2, "0")}</span>
      <h3>{role.service}</h3>
      <p>{role.blurb}</p>
      <span className="medical-bento__link">Explore service →</span>
    </Link>)}
  </div>;
}
