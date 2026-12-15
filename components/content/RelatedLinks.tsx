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
    <nav
      aria-label={title}
      className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
        {title}
      </p>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex items-start gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-[#f6f4fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6b56d8]"
            >
              <Icon
                name="arrow-right"
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9b93ad] transition-colors group-hover:text-[#6651d3]"
              />
              <span>
                <span className="block text-sm font-semibold text-[#3a3542]">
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
