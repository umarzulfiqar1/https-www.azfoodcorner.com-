import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { image as cdnImage } from "@/lib/catalog";
import type { Category, MenuItem } from "@/lib/types";

type Props = {
  category: Category;
  items: MenuItem[];
};

export function MenuSection({ category, items }: Props) {
  return (
    <section
      id={`cat-${category.slug}`}
      aria-labelledby={`cat-${category.slug}-title`}
      className="scroll-mt-[112px] pt-4 lg:pt-6"
    >
      <Link
        href={`/category/${category.slug}`}
        className="group block overflow-hidden rounded-2xl lg:rounded-3xl"
      >
        <div className="relative aspect-[3/1] w-full bg-highlight">
          <Image
            src={cdnImage(category.image, 1200, 400)}
            alt={`${category.name} menu`}
            fill
            sizes="(min-width: 1220px) 1220px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </div>
      </Link>
      <h2 id={`cat-${category.slug}-title`} className="sr-only">
        {category.name}
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} categorySlug={category.slug} />
        ))}
      </div>
    </section>
  );
}
