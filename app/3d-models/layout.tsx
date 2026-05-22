import type { ReactNode } from "react";
import { getAllCategories } from "@/app/lib/categories";
import type { Category } from "@/app/types";
import NavLink from "@/app/components/NavLink";
import CatergoryNavbar from "../components/CategoryNavbar";

export default function ModelsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex flex-col min-h-screen md:flex-row">
      <CatergoryNavbar />

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:ml-64">{children}</main>
    </div>
  );
}
