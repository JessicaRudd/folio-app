import React from "react";
import Link from "next/link";

export interface PostcardItemProps {
  id: string;
  title: string;
  category: string;
  date: string;
  imageSrc: string;
  imageAlt: string;
  postmark?: string;
  excerpt?: string;
  aspectRatio: string;
  colSpan?: string;
  customClasses?: string;
  imageContainerClasses?: string;
}

export function PostcardItem({
  id,
  title,
  category,
  date,
  imageSrc,
  imageAlt,
  postmark,
  excerpt,
  aspectRatio,
  colSpan = "col-span-12 md:col-span-6 lg:col-span-4",
  customClasses = "",
  imageContainerClasses = "mb-6",
}: PostcardItemProps) {
  return (
    <Link href={`/postcard/${id}`} className={`${colSpan} group ${customClasses} block`}>
      <div
        className={`relative ${aspectRatio} bg-surface-container-low rounded-xl overflow-hidden ${imageContainerClasses} transition-all duration-500 group-hover:scale-[0.98] group-hover:shadow-sm`}
      >
        <img className="w-full h-full object-cover" alt={imageAlt} src={imageSrc} />
        {postmark && (
          <div className="absolute top-6 right-6 postmark bg-secondary-container text-on-secondary-container px-3 py-1 rounded-sm text-[10px] font-bold tracking-widest border border-on-secondary-container/20 tilt-mark rotate-[-3deg] opacity-60">
            {postmark}
          </div>
        )}
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl lg:text-3xl font-serif mb-2 group-hover:italic transition-all">
            {title}
          </h2>
          <span className="text-xs font-label text-outline uppercase tracking-widest">
            {category}
          </span>
          {excerpt && (
            <p className="mt-4 text-sm text-on-surface/80 leading-relaxed italic">
              &quot;{excerpt}&quot;
            </p>
          )}
        </div>
        {date && (
          <span className="text-sm font-label text-on-surface/60 whitespace-nowrap ml-4">
            {date}
          </span>
        )}
      </div>
    </Link>
  );
}
