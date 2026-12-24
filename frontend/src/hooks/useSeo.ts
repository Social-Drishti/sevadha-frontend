import { useEffect } from 'react';

interface SeoInput {
  title?: string;
  description?: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
}

function setMeta(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setProperty(property: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useSeo({ title, description, fallbackTitle, fallbackDescription }: SeoInput) {
  useEffect(() => {
    const resolvedTitle = title || fallbackTitle || 'Sevadha Senior Care';
    const resolvedDescription =
      description || fallbackDescription || 'Private in-house senior care for Mumbai families.';

    document.title = resolvedTitle;
    setMeta('description', resolvedDescription);
    setProperty('og:title', resolvedTitle);
    setProperty('og:description', resolvedDescription);
    setProperty('og:type', 'website');
  }, [title, description, fallbackTitle, fallbackDescription]);
}
