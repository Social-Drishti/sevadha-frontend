import type { NewsData } from '../../data/types';
import { BlogCard } from '../UI/BlogCard';
import { SectionHeading } from '../UI/SectionHeading';

export function LatestNewsSection({ data }: { data: NewsData }) {
  const articles = data.articles || [];
  if (!articles.length) return null;

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={data.eyebrow || 'Latest News'}
          heading={data.heading || 'Recent Articles & Updates'}
          description={data.description}
          align="center"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <BlogCard
              key={`${article.title}-${index}`}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date}
              image={article.image}
              imageAlt={article.imageAlt}
              href={article.href || '/blogs'}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href="/blogs" className="font-semibold text-[#B93A3C] hover:underline">
            View All Blogs →
          </a>
        </div>
      </div>
    </section>
  );
}
