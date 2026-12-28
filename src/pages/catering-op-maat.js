import React from 'react';
import Layout from '../components/layout/Layout';
import SEO from '../components/SEO';
import { graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import StyledMarkdown from '../components/StyledMarkdown';

export default function CateringOpMaat({ location }) {
  // Query for structured CMS content
  const data = useStaticQuery(graphql`
    query {
      markdownRemark(frontmatter: {activity_type: {eq: "catering-op-maat"}}) {
        frontmatter {
          title
          subtitle
          intro
          image {
            childImageSharp {
              gatsbyImageData(
                placeholder: BLURRED
                formats: [AUTO, WEBP, AVIF]
                quality: 90
              )
            }
          }
          mijn_keuken {
            title
            description
            image {
              childImageSharp {
                gatsbyImageData(
                  height: 400
                  placeholder: BLURRED
                  formats: [AUTO, WEBP, AVIF]
                  quality: 90
                )
              }
            }
          }
          voorwaarden {
            title
            description
            image {
              childImageSharp {
                gatsbyImageData(
                  height: 400
                  placeholder: BLURRED
                  formats: [AUTO, WEBP, AVIF]
                  quality: 90
                )
              }
            }
          }
          offerte_aanvragen {
            title
            description
          }
        }
      }
      vegetableIcon: file(relativePath: {eq: "act4.png"}) {
        childImageSharp {
          gatsbyImageData(
            height: 120
            placeholder: BLURRED
            formats: [AUTO, WEBP, AVIF]
            quality: 90
            backgroundColor: "transparent"
          )
        }
      }
    }
  `);

  const vegetableIcon = getImage(data.vegetableIcon);
  const markdownData = data.markdownRemark;
  const frontmatter = markdownData?.frontmatter;
  const featuredImage = frontmatter?.image ? getImage(frontmatter.image) : null;

  // Get images for sections
  const mijnKeukenImage = frontmatter?.mijn_keuken?.image ? getImage(frontmatter.mijn_keuken.image) : null;
  const voorwaardenImage = frontmatter?.voorwaarden?.image ? getImage(frontmatter.voorwaarden.image) : null;

  return (
    <Layout>
      <SEO
        pathname={location.pathname}
        title="Catering op maat - Catering voor kleine groepen"
        description="Professionele catering service op maat voor al uw evenementen met lokale, verse ingrediënten"
        keywords="catering, evenementen, op maat, lokale ingrediënten, Mechelen"
      />

      {/* Hero Section with Image */}
      <div className="relative bg-white pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              {/* Vegetable Icon */}
              <div className="flex items-center mb-6">
                {vegetableIcon && (
                  <div className="w-20 h-20 mr-4">
                    <GatsbyImage
                      image={vegetableIcon}
                      alt="Paprika - Catering op maat"
                      className=""
                    />
                  </div>
                )}
                <div>
                  <h1 className="text-4xl md:text-5xl font-vat text-vat-bigtext mb-2">
                    {frontmatter?.title || "Catering op maat"}
                  </h1>
                  <h2 className="text-xl md:text-2xl font-vat_smalltext text-vat-mediumtext">
                    {frontmatter?.subtitle || "Catering voor kleine groepen"}
                  </h2>
                </div>
              </div>

              {/* Intro */}
              {frontmatter?.intro && (
                <div className="text-lg font-vat_smalltext text-vat-smalltext leading-relaxed mb-8">
                  <StyledMarkdown>{frontmatter.intro}</StyledMarkdown>
                </div>
              )}
            </div>

            {/* Image */}
            <div className="order-first lg:order-last flex justify-center">
              {featuredImage && (
                <div className="w-80 h-80">
                  <GatsbyImage
                    image={featuredImage}
                    alt={`${frontmatter?.title || "Catering op maat"} - Catering service`}
                    className=""
                    objectFit="contain"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-6xl space-y-24">

          {/* Mijn Keuken Section */}
          {frontmatter?.mijn_keuken && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content - Left */}
              <div>
                <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-6">
                  {frontmatter.mijn_keuken.title}
                </h2>
                <div className="font-vat_smalltext text-vat-smalltext text-lg leading-relaxed">
                  <StyledMarkdown>{frontmatter.mijn_keuken.description}</StyledMarkdown>
                </div>
              </div>

              {/* Image - Right */}
              <div>
                {mijnKeukenImage && (
                  <div className="overflow-hidden flex justify-center">
                    <GatsbyImage
                      image={mijnKeukenImage}
                      alt={frontmatter.mijn_keuken.title}
                      className=""
                      objectFit="contain"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Voorwaarden Section - Text with Image */}
          {frontmatter?.voorwaarden && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image - Left */}
              <div>
                {voorwaardenImage && (
                  <div className="overflow-hidden flex justify-center">
                    <GatsbyImage
                      image={voorwaardenImage}
                      alt="Voorwaarden - Catering op maat"
                      className=""
                      objectFit="contain"
                    />
                  </div>
                )}
              </div>

              {/* Text Content - Right */}
              <div>
                <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-6">
                  {frontmatter.voorwaarden.title}
                </h2>
                <div className="font-vat_smalltext text-vat-smalltext text-lg leading-relaxed">
                  {frontmatter.voorwaarden.description.split('\n').map((line, index) => {
                    if (line.trim().startsWith('* ')) {
                      return (
                        <div key={index} className="flex items-start mb-2">
                          <span className="text-vat-green mr-3 mt-1">•</span>
                          <span>{line.replace(/^\* /, '')}</span>
                        </div>
                      );
                    }
                    return line.trim() ? <p key={index} className="mb-2">{line}</p> : <br key={index} />;
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Offerte aanvragen Section - Centered Text with Button */}
          {frontmatter?.offerte_aanvragen && (
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-6">
                {frontmatter.offerte_aanvragen.title}
              </h2>
              <div className="font-vat_smalltext text-vat-smalltext text-lg leading-relaxed mb-8">
                <StyledMarkdown>{frontmatter.offerte_aanvragen.description}</StyledMarkdown>
              </div>

              {/* Contact Button */}
              <a
                href="/#contact"
                className="inline-block bg-vat-button hover:bg-vat-button_hover text-vat-button_text px-8 py-4 rounded-lg font-vat text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Offerte aanvragen
              </a>
            </div>
          )}

        </div>
      </div>
    </Layout>
  );
};