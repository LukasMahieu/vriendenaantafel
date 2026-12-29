import React, { useEffect, useState } from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

// Number of items shown before "Meer evenementen"; 6 fills whole rows of both 2 and 3 columns
const MOBILE_LIMIT = 4;
const DESKTOP_LIMIT = 6;

const NewsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const itemsPerPage = 4;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('evenementen');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  // Query news items from CMS
  const data = useStaticQuery(graphql`
    query NewsQuery {
      allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/news/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            id
            frontmatter {
              title
              date(formatString: "DD MMMM YYYY", locale: "nl")
              summary
              image {
                childImageSharp {
                  gatsbyImageData(
                    height: 300
                    placeholder: BLURRED
                    formats: [AUTO, WEBP, AVIF]
                    quality: 90
                  )
                }
                large: childImageSharp {
                  gatsbyImageData(
                    width: 900
                    placeholder: BLURRED
                    formats: [AUTO, WEBP, AVIF]
                    quality: 90
                  )
                }
              }
            }
            excerpt(pruneLength: 150)
            html
          }
        }
      }
    }
  `);

  const newsItems = data.allMarkdownRemark.edges.map(({ node }) => ({
    id: node.id,
    title: node.frontmatter.title,
    date: node.frontmatter.date,
    summary: node.frontmatter.summary || node.excerpt,
    image: node.frontmatter.image ? getImage(node.frontmatter.image) : null,
    largeImage: node.frontmatter.image?.large?.gatsbyImageData || null,
    content: node.html
  }));

  // Pagination logic
  const totalPages = Math.ceil(newsItems.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const currentItems = newsItems.slice(startIndex, startIndex + itemsPerPage);

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };

  const openModal = (article) => {
    setSelectedArticle(article);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedArticle(null);
    document.body.style.overflow = 'unset';
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedArticle) {
        closeModal();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedArticle]);

  // Popup layout: tall and square images sit next to the text, wide ones above it
  const popupImage = selectedArticle?.largeImage;
  const imageRatio = popupImage ? popupImage.width / popupImage.height : 1;
  const sideBySide = Boolean(popupImage) && imageRatio <= 1.2;

  return (
    <section id="evenementen" className="relative pt-48 pb-32 bg-white scroll-mt-24">
      {/* Old address of this section, so links to /#nieuws that were shared before keep working */}
      <span id="nieuws" className="absolute top-0 scroll-mt-24" aria-hidden="true" />

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-vat text-vat-yellow mb-6">
              Evenementen
            </h2>
          </div>

          {/* News items */}
          <div className={`transition-all duration-1000 delay-300 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>

            {/* Mobile: Staggered + Varied Layout */}
            <div className="md:hidden">
              {(showAll ? newsItems : newsItems.slice(0, MOBILE_LIMIT)).map((item, index) => {
                const getMobileLayout = (index) => {
                  if (index % 3 === 1) return { size: 'compact', offset: 'ml-8', width: 'w-4/5' };
                  if (index % 3 === 2) return { size: 'medium', offset: 'mr-8', width: 'w-4/5' };
                  return { size: 'normal', offset: '', width: 'w-full' };
                };

                const layout = getMobileLayout(index);

                return (
                  <article
                    key={item.id}
                    className={`${layout.width} ${layout.offset} mb-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer`}
                    onClick={() => openModal(item)}
                  >
                    {item.image && (
                      <div className="overflow-hidden flex justify-center">
                        <GatsbyImage
                          image={item.image}
                          alt={item.title}
                          className="hover:scale-105 transition-transform duration-500"
                          objectFit="contain"
                        />
                      </div>
                    )}

                    <div className="p-4">
                      {/* Date */}
                      <div className="text-sm font-vat_smalltext text-vat-green mb-3">
                        {item.date}
                      </div>

                      {/* Title */}
                      <h3 className={`font-vat text-vat-purple mb-3 leading-tight ${
                        layout.size === 'compact' ? 'text-base' : 'text-lg'
                      }`}>
                        {item.title}
                      </h3>

                      {/* Summary */}
                      <p className="font-vat_smalltext text-vat-smalltext leading-relaxed mb-4 text-sm">
                        {layout.size === 'compact' ? (item.summary.length > 80 ? item.summary.substring(0, 80) + '...' : item.summary) :
                         (item.summary.length > 120 ? item.summary.substring(0, 120) + '...' : item.summary)}
                      </p>

                      {/* Read More */}
                      <div className="text-vat-purple font-vat_smalltext text-sm hover:text-vat-green transition-colors duration-300">
                        Lees meer →
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Desktop: rows from left to right, newest first */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
              {(showAll ? newsItems : newsItems.slice(0, DESKTOP_LIMIT)).map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer"
                  onClick={() => openModal(item)}
                >
                  {item.image && (
                    <div className="overflow-hidden flex justify-center">
                      <GatsbyImage
                        image={item.image}
                        alt={item.title}
                        className="hover:scale-105 transition-transform duration-500"
                        objectFit="contain"
                      />
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-grow">
                    {/* Date */}
                    <div className="text-sm font-vat_smalltext text-vat-green mb-3">
                      {item.date}
                    </div>

                    {/* Title */}
                    <h3 className="font-vat text-vat-purple mb-4 leading-tight text-lg">
                      {item.title}
                    </h3>

                    {/* Summary */}
                    <p className="font-vat_smalltext text-vat-smalltext leading-relaxed mb-4 text-sm">
                      {item.summary.length > 100 ? item.summary.substring(0, 100) + '...' : item.summary}
                    </p>

                    {/* Read More */}
                    <div className="mt-auto text-vat-purple font-vat_smalltext text-sm hover:text-vat-green transition-colors duration-300">
                      Lees meer →
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Expand/Collapse Button */}
            {newsItems.length > MOBILE_LIMIT && (
              <div className={`text-center mt-12 ${newsItems.length > DESKTOP_LIMIT ? '' : 'md:hidden'}`}>
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="bg-white hover:bg-gray-50 text-vat-mediumtext border-2 border-vat-mediumtext hover:border-vat-subtext px-8 py-3 rounded-lg font-vat transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
                >
                  {showAll ? (
                    <>
                      Toon minder
                      <svg className="w-5 h-5 transform rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  ) : (
                    <>
                      Meer evenementen
                      <svg className="w-5 h-5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Newsletter Signup */}

        </div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop: clicking next to the popup closes it */}
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeModal} aria-hidden="true"></div>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-title"
            className={`relative bg-white rounded-xl shadow-lg w-full max-h-[90vh] overflow-hidden flex ${
              sideBySide ? 'max-w-5xl' : 'max-w-2xl'
            }`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Sluiten"
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300 z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Mobile and wide images: image above the text, scrolling together.
                Desktop with a tall image: the popup is exactly as high as the image and only the text scrolls. */}
            <div className={`w-full overflow-y-auto ${sideBySide ? 'md:flex md:overflow-hidden' : ''}`}>
              {selectedArticle.largeImage && (
                <div
                  className={sideBySide ? 'md:flex-none md:w-[var(--image-width)]' : ''}
                  style={{ '--image-width': `min(50%, calc(90vh * ${imageRatio}))` }}
                >
                  <GatsbyImage
                    image={selectedArticle.largeImage}
                    alt={selectedArticle.title}
                    className="block w-full"
                    objectFit="contain"
                  />
                </div>
              )}

              <div className={sideBySide ? 'md:relative md:flex-1' : ''}>
                <div className={`p-6 md:p-10 md:pt-16 ${sideBySide ? 'md:absolute md:inset-0 md:overflow-y-auto' : ''}`}>
                  <h1 id="article-title" className="text-3xl lg:text-4xl font-vat text-vat-purple mb-3">
                    {selectedArticle.title}
                  </h1>
                  <p className="text-sm font-vat_smalltext text-vat-green mb-8">
                    Geplaatst op {selectedArticle.date}
                  </p>

                  {/* Article Body */}
                  <div
                    className="font-vat_smalltext text-vat-smalltext text-lg leading-relaxed break-words
                      [&_p]:mb-4
                      [&_:is(h1,h2,h3)]:font-vat [&_:is(h1,h2,h3)]:text-2xl [&_:is(h1,h2,h3)]:text-vat-red [&_:is(h1,h2,h3)]:mt-10 [&_:is(h1,h2,h3)]:mb-3
                      [&>:first-child]:mt-0
                      [&_a]:text-vat-linktext [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4
                      [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4
                      [&_li]:mb-1 [&_li::marker]:text-vat-green"
                    dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default NewsSection;