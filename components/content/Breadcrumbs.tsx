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
            className="rounded transition-colors hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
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
                className="rounded transition-colors hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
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
