import type { ArticleSummary } from "@sudburyrc/api";
import Link from "next/link";
import { DateFormatter } from "@/components/utils/date-formatter";
import { cn } from "@/lib/utils";
import { CoverImage } from "./cover-image";

export const HeroPost = ({ post }: { post: ArticleSummary }) => (
  <Link
    className="group mb-4 grid overflow-hidden rounded-sm border transition duration-200 hover:border-blue-400 md:grid-cols-3 md:gap-x-2"
    href={`/news/${post.slug}`}
  >
    <div className="relative h-60 border-b sm:h-96 md:col-span-2 md:border-r md:border-b-0">
      {post.featuredImage ? (
        <CoverImage
          alt={post.featuredImage.alt || post.title}
          blurDataURL={post.featuredImage.lqip}
          id={post.featuredImage._id}
          title={post.title}
        />
      ) : (
        <div className="relative h-full overflow-hidden bg-white px-2.5 pt-1 text-8xl font-bold text-gray-100 transition select-none group-hover:text-blue-50">
          {post.title}
        </div>
      )}
    </div>
    <div className="m-3 flex flex-col place-content-between md:my-6 md:mr-8">
      <p
        className={cn(
          "order-last mt-2 text-gray-500 transition duration-200 group-hover:text-blue-300 md:order-none md:mt-0",
          !post.excerpt && "hidden md:block",
          post.isSyntheticExcerpt && "line-clamp-4",
        )}
      >
        {post.excerpt}
      </p>
      <div>
        <div className="mb-1 font-mono uppercase text-xs font-semibold text-gray-600">
          <DateFormatter dateString={post.date} />
        </div>
        <h3 className="leading-tighter text-2xl font-semibold tracking-tight text-balance text-gray-900 transition duration-200 group-hover:text-blue-500">
          {post.title}
        </h3>
      </div>
    </div>
  </Link>
);
