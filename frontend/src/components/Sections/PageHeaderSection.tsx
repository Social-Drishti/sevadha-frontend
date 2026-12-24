import type { PageHeaderData } from '../../data/types';

export function PageHeaderSection({ data }: { data: PageHeaderData }) {
  return (
    <header className="relative overflow-hidden bg-[#173F74] py-16 text-white lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(247,197,197,0.18),transparent_45%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {data.eyebrow && (
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#F7C5C5]">{data.eyebrow}</p>
        )}
        <h1
          className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          {data.heading || 'Sevadha'}
        </h1>
        {data.description && (
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/90 sm:text-xl">{data.description}</p>
        )}
      </div>
    </header>
  );
}
