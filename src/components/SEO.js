import React from 'react';
import { Helmet } from 'react-helmet';
import { useStaticQuery, graphql } from 'gatsby';

/**
 * Per-page meta tags.
 * - pathname: the page's own path (pass `location.pathname`), used for the canonical URL and og:url.
 * - noindex: keep the page out of search results (e.g. 404).
 * - structuredData: an object rendered as JSON-LD.
 * A title that already contains the site name is used as-is; otherwise " | Aan Tafel" is appended.
 */
const SEO = ({
  title,
  description,
  keywords,
  image,
  pathname = '/',
  article = false,
  noindex = false,
  structuredData,
}) => {
  const { site } = useStaticQuery(graphql`
    query SEOQuery {
      site {
        siteMetadata {
          defaultTitle: title
          defaultDescription: description
          siteUrl
          defaultImage: image
        }
      }
    }
  `);

  const { defaultTitle, defaultDescription, siteUrl, defaultImage } = site.siteMetadata;

  const seo = {
    title: title || defaultTitle,
    description: description || defaultDescription,
    image: `${siteUrl}${image || defaultImage}`,
    url: `${siteUrl}${pathname}`,
  };
  const useTemplate = !seo.title.includes(defaultTitle);

  return (
    <Helmet title={seo.title} titleTemplate={useTemplate ? `%s | ${defaultTitle}` : undefined}>
      <html lang="nl" />
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />
      <meta name="keywords" content={keywords || 'kok aan huis, kookworkshops, catering, Mechelen, Aan Tafel'} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />
      {!noindex && <link rel="canonical" href={seo.url} />}

      {/* Open Graph (link previews on WhatsApp, Facebook, ...) */}
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={seo.url} />
      <meta property="og:site_name" content={defaultTitle} />
      <meta property="og:locale" content="nl_BE" />
      <meta name="twitter:card" content="summary_large_image" />

      <link rel="icon" type="image/png" href="/favicon.png" />

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
