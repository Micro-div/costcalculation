import Link from "next/link";
import { Icon } from "@/components/common/Icon";

export interface RelatedLink {
  label: string;
  href: string;
  description?: string;
}

export function RelatedLinks({
  title = "Related pages",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  return (
    <nav aria-label={title} className="card p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b7682]">
        {title}
      </p>
      <ul className="mt-2 space-y-0.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex items-start gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-[#f6f4fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6754e7]"
            >
              <Icon
                name="arrow-right"
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9b95a8] transition-colors group-hover:text-[#6754e7]"
              />
              <span>
                <span className="block text-sm font-semibold text-[#2e2a36]">
                  {link.label}
                </span>
                {link.description ? (
                  <span className="mt-0.5 block text-xs leading-5 text-[#7b7682]">
                    {link.description}
                  </span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
