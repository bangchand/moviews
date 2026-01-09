import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

type BreadcrumbItem = {
  label: string;
  href: string;
};

type Props = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: Props) {
  return (
    <nav className="flex items-center text-sm text-gray-400 mb-6">
      <Link href="/" className="hover:text-primary transition flex items-center gap-1">
        <Home className="w-4 h-4" />
        Home
      </Link>
      {items.map((item, index) => (
        <div key={item.href} className="flex items-center">
          <ChevronRight className="w-4 h-4 mx-2 text-gray-600" />
          {index === items.length - 1 ? (
            <span className="text-white font-medium truncate max-w-[200px] md:max-w-none">
              {item.label}
            </span>
          ) : (
            <Link href={item.href} className="hover:text-primary transition">
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
