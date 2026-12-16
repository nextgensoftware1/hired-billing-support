import Image from "next/image";

type MedicalSoftwareItem = {
  slug: string;
  name: string;
  logo?: { src: string; width: number; height: number };
};

export default function MedicalSoftwareStrip({ items, heading }: { items: readonly MedicalSoftwareItem[]; heading: string }) {
  return <section className="software medical-software" aria-label={heading}>
    <div className="wrap">
      <h2 className="software__heading">{heading}</h2>
      <ul className="medical-software__list">
        {items.map((item) => (
          <li key={item.slug}>
            {item.logo ? (
              <Image
                className="medical-software__logo"
                src={item.logo.src}
                alt={item.name}
                width={item.logo.width}
                height={item.logo.height}
              />
            ) : (
              <span className="medical-software__name">{item.name}</span>
            )}
          </li>
        ))}
      </ul>
<p className="software__note" style={{ textAlign: "center", marginInline: "auto" }}>
  And most other major EHR and practice-management systems.
</p>


    </div>
  </section>;
}
