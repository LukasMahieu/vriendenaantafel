const sharp = require('gatsby-plugin-sharp/safe-sharp');

// Explicit types for the CMS content. Without these, Gatsby derives the fields from the
// content itself, and emptying the last filled-in optional field in the CMS breaks the build.
// Every frontmatter field that a page or component queries should be listed here.
exports.createSchemaCustomization = ({ actions }) => {
  // The CMS stores a list item that was added but left empty as null, which
  // fileByRelativePath cannot handle. This drops those items first.
  actions.createFieldExtension({
    name: 'withoutEmptyItems',
    extend: () => ({
      resolve: async (source, args, context, info) => {
        const items = await context.defaultFieldResolver(source, args, context, info);
        return Array.isArray(items) ? items.filter(Boolean) : null;
      },
    }),
  });

  actions.createTypes(`
    type MarkdownRemark implements Node {
      frontmatter: MarkdownRemarkFrontmatter
    }

    type MarkdownRemarkFrontmatter {
      title: String
      slug: String
      date: Date @dateformat
      summary: String
      image: File @fileByRelativePath
      logo_image: File @fileByRelativePath

      # Over ons
      intro_content: String
      intro_image: File @fileByRelativePath
      visie_title: String
      visie_content: String
      visie_image: File @fileByRelativePath
      keuken_title: String
      keuken_content: String
      keuken_image: File @fileByRelativePath

      # Activity pages
      activity_type: String
      subtitle: String
      intro: String
      fotos: [File] @withoutEmptyItems @fileByRelativePath
      gallery_images: ActivityGallery
      mijn_keuken: ActivitySection
      wat_verwachten: ActivitySection
      hoe_ziet_uit: ActivitySection
      prijzen: ActivityPrices
      praktisch: ActivitySection
      reserveren: ActivitySection
      voorwaarden: ActivitySection
      offerte_aanvragen: ActivitySection
    }

    type ActivitySection {
      title: String
      description: String
      items: [String]
      image: File @fileByRelativePath
    }

    type ActivityGallery {
      image_left: File @fileByRelativePath
      image_center: File @fileByRelativePath
      image_right: File @fileByRelativePath
    }

    type ActivityPrices {
      title: String
      # Vrienden aan Tafel and Workshops: price cards
      blokken: [ActivityPriceBlock]
      note: String
      # Aan Tafel in neon: text with an image
      menu_price: String
      drinks_description: String
      image: File @fileByRelativePath
    }

    type ActivityPriceBlock {
      title: String
      hours: String
      price: String
      list_title: String
      items: [String]
    }
  `);
};

// Phones store portrait photos as landscape files with a "rotate me" flag (EXIF orientation 5-8).
// gatsby-plugin-sharp rotates the pixels but calculates the frame from the unrotated size, which
// crops the photo to landscape. For those photos this passes the real proportions along.
exports.createResolvers = ({ createResolvers, getNode }) => {
  createResolvers({
    ImageSharp: {
      gatsbyImageData: {
        resolve: async (source, args, context, info) => {
          const resolveWith = (imageArgs) => info.originalResolver(source, imageArgs, context, info);
          if ((args.width && args.height) || args.aspectRatio) return resolveWith(args);

          const file = getNode(source.parent);
          const { width, height, orientation } = await sharp(file.absolutePath).metadata();
          if (!orientation || orientation < 5) return resolveWith(args);

          // Stored width and height are swapped compared to what people see
          const ratio = height / width;
          if (args.width) return resolveWith({ ...args, height: Math.round(args.width / ratio) });
          if (args.height) return resolveWith({ ...args, width: Math.round(args.height * ratio) });
          return resolveWith({ ...args, aspectRatio: ratio });
        },
      },
    },
  });
};
