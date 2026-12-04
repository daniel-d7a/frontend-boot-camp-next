import Link from "next/link";
import { ReactNode } from "react";

export default function ProductsLayout({ children }: { children: ReactNode }) {
  
  return (
    <>
      <div className="flex w-full gap-4">
        <aside className="h-screen w-40 border-2 border-red-700">
          <ul>
            <li>
              <Link href="/products/create">create page</Link>
            </li>
            <li>
              <Link href="/products">index</Link>
            </li>
            <li>
              <Link href="/products/10">product 10</Link>
            </li>
          </ul>
        </aside>
        <div>{children}</div>
      </div>
    </>
  );
}
