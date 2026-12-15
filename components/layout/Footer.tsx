import Link from "next/link";
import { Brand } from "./Brand";
import { ShareButton } from "@/components/ui/ShareButton";
import { footerColumns } from "@/lib/site";

const linkClass =
  "inline-flex min-h-[36px] items-center text-sm text-white/65 transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

export function Footer({
  surface = "white",
}: {
  surface?: "white" | "page";
}) {
  return (
    <footer
      className={`w-full ${surface === "page" ? "bg-[#17151c]" : "bg-[#17151c]"}`}
    >
      <div className="container-page pb-6 pt-12 sm:pt-14">
        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <div className="mb-4 [&_img]:h-9 [&_img]:w-auto [&_img]:brightness-0 [&_img]:invert">
              <Brand />
            </div>
            <p className="text-sm leading-6 text-white/65">
              Get a clearer idea of what your project might cost.
            </p>
            <div className="mt-4 flex flex-col items-start">
              <ShareButton />
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-white">{column.title}</h2>
              <ul className="mt-3 space-y-1 break-words">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-1.5 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CostCalc. All rights reserved.</p>
          <p>Estimates are approximate and not a final quotation.</p>
        </div>
      </div>
    </footer>
  );
}
