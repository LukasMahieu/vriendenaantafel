import React, { useEffect } from 'react';
import Layout from '../components/layout/Layout';
import SEO from '../components/SEO';
import { graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import StyledMarkdown from '../components/StyledMarkdown';
import PhotoCarousel from '../components/PhotoCarousel';
import GiftCard from '../components/GiftCard';

export default function AanTafelInNeon({ location }) {
  // Query for structured CMS content
  const data = useStaticQuery(graphql`
    query {
      markdownRemark(fileAbsolutePath: {regex: "/aan-tafel-in-neon/aan-tafel-in-neon.md$/"}) {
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
          fotos {
            childImageSharp {
              gatsbyImageData(
                height: 400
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
          wat_verwachten {
            title
            items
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
          prijzen {
            title
            menu_price
            drinks_description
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
          reserveren {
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
        }
      }
      vegetableIcon: file(relativePath: {eq: "act2.png"}) {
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

  // Get images for each section
  const mijnKeukenImage = frontmatter?.mijn_keuken?.image ? getImage(frontmatter.mijn_keuken.image) : null;
  const watVerwachtenImage = frontmatter?.wat_verwachten?.image ? getImage(frontmatter.wat_verwachten.image) : null;
  const prijzenImage = frontmatter?.prijzen?.image ? getImage(frontmatter.prijzen.image) : null;
  const reserverenImage = frontmatter?.reserveren?.image ? getImage(frontmatter.reserveren.image) : null;

  // Load calendar script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://embed.ycb.me';
    script.async = true;
    script.setAttribute('data-domain', 'aantafel');
    script.setAttribute('data-displaymode', 'auto');

    const calendarContainer = document.getElementById('calendar-container');
    if (calendarContainer) {
      calendarContainer.appendChild(script);
    }

    return () => {
      // Cleanup script if component unmounts
      if (calendarContainer && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <Layout>
      <SEO
        pathname={location.pathname}
        title={frontmatter?.title && frontmatter?.subtitle ? `${frontmatter.title} - ${frontmatter.subtitle}` : "Aan Tafel in neon - Dineren in het kookatelier"}
        description="Dineer in ons sfeervolle kookatelier en ervaar een unieke culinaire avond"
        keywords="kookatelier, dineren, culinaire ervaring, Mechelen"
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
                      alt="Pompoen - Aan Tafel in neon"
                      className=""
                    />
                  </div>
                )}
                <div>
                  <h1 className="text-4xl md:text-5xl font-vat text-vat-bigtext mb-2">
                    {frontmatter?.title || "Aan Tafel in neon"}
                  </h1>
                  <h2 className="text-xl md:text-2xl font-vat_smalltext text-vat-mediumtext">
                    {frontmatter?.subtitle || "Dineren in het kookatelier"}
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
                    alt={`${frontmatter?.title || "Aan Tafel in neon"} - Sfeervolle kookatelier`}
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
                <div className="space-y-6 font-vat_smalltext text-vat-smalltext text-lg leading-relaxed">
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

          {/* Wat mag je verwachten Section */}
          {frontmatter?.wat_verwachten && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content - Right */}
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-6">
                  {frontmatter.wat_verwachten.title}
                </h2>
                <div className="space-y-4 font-vat_smalltext text-vat-smalltext text-lg leading-relaxed">
                  {(frontmatter.wat_verwachten.items || []).filter(Boolean).map((item, index) => (
                    <div key={index} className="flex items-start">
                      <span className="text-vat-green mr-3 mt-1">•</span>
                      <span><StyledMarkdown>{item}</StyledMarkdown></span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image - Left */}
              <div className="order-2 lg:order-1">
                {watVerwachtenImage && (
                  <div className="overflow-hidden flex justify-center">
                    <GatsbyImage
                      image={watVerwachtenImage}
                      alt={frontmatter.wat_verwachten.title}
                      className=""
                      objectFit="contain"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Fotocarrousel */}
          <PhotoCarousel photos={frontmatter?.fotos} title={frontmatter?.title || "Aan Tafel in neon"} />

          {/* Prijzen Section */}
          {frontmatter?.prijzen && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content - Left */}
              <div>
                <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-6">
                  {frontmatter.prijzen.title}
                </h2>
                <div className="space-y-4 font-vat_smalltext text-vat-smalltext text-lg leading-relaxed">
                  <StyledMarkdown>{frontmatter.prijzen.menu_price}</StyledMarkdown>
                  <StyledMarkdown>{frontmatter.prijzen.drinks_description}</StyledMarkdown>
                </div>
              </div>

              {/* Image - Right */}
              <div>
                {prijzenImage && (
                  <div className="overflow-hidden flex justify-center">
                    <GatsbyImage
                      image={prijzenImage}
                      alt={frontmatter.prijzen.title}
                      className=""
                      objectFit="contain"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Reserveren Section */}
          {frontmatter?.reserveren && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content - Right */}
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-6">
                  {frontmatter.reserveren.title}
                </h2>
                <div className="space-y-6 font-vat_smalltext text-vat-smalltext text-lg leading-relaxed">
                  <StyledMarkdown>{frontmatter.reserveren.description}</StyledMarkdown>
                </div>
              </div>

              {/* Image - Left */}
              <div className="order-2 lg:order-1">
                {reserverenImage && (
                  <div className="overflow-hidden flex justify-center">
                    <GatsbyImage
                      image={reserverenImage}
                      alt={frontmatter.reserveren.title}
                      className=""
                      objectFit="contain"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Cadeaubon */}
          <GiftCard />

        </div>
      </div>

      {/* Calendar Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="p-8">
            <h3 className="text-xl font-vat text-vat-bigtext mb-6 text-center">Boek een Aan Tafel in neon</h3>
            <div id="calendar-container" className="min-h-96"></div>
          </div>
        </div>
      </div>
    </Layout>
  );
};