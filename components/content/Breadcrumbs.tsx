import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#7b7682]">
        <li>
          <Link
            href="/"
            className="rounded transition-colors hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={`${item.label}-${item.href ?? "current"}`} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#b6b1bd]">
              /
            </span>
            {item.href ? (
              <Link
                href={item.href}
                className="rounded transition-colors hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-[#4c4854]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
