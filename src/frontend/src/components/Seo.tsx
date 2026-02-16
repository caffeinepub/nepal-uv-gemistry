import { useEffect } from 'react';
import { BUSINESS } from '../content/business';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export default function Seo({ title, description, path, image }: SeoProps) {
  const fullTitle = `${title} | ${BUSINESS.name}`;
  const url = `${window.location.origin}${path}`;
  const defaultImage = `${window.location.origin}/assets/generated/resin-hero-banner.dim_1600x900.png`;
  const ogImage = image || defaultImage;

  useEffect(() => {
    // Set title
    document.title = fullTitle;

    // Set or update meta tags
    const setMetaTag = (property: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard meta tags
    setMetaTag('description', description);

    // Open Graph tags
    setMetaTag('og:title', fullTitle, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:url', url, true);
    setMetaTag('og:image', ogImage, true);
    setMetaTag('og:type', 'website', true);

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', fullTitle);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImage);

    // JSON-LD structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: BUSINESS.name,
      description: BUSINESS.description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pokhara',
        addressRegion: 'Gandaki',
        addressCountry: 'NP',
      },
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      url: window.location.origin,
      image: ogImage,
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }, [fullTitle, description, url, ogImage]);

  return null;
}
