const path = require('path');

module.exports = {
  // `gatsby develop` does not serve .html files from static/, so serve the CMS page explicitly.
  // (In production Netlify serves static/admin/index.html at /admin/ directly.)
  developMiddleware: (app) => {
    // Express matches /admin and /admin/ alike, so check the raw path for the trailing slash.
    app.get('/admin', (req, res) => {
      if (!req.path.endsWith('/')) return res.redirect(302, '/admin/');
      return res.sendFile(path.join(__dirname, 'static/admin/index.html'));
    });
  },
  siteMetadata: {
    title: "Aan Tafel",
    description: "Lokaal koken met veel groenten. Ontdek onze culinaire diensten: kok aan huis, dineren in ons keukenatelier, workshops en catering op maat in Mechelen.",
    siteUrl: "https://www.komaantafel.be",
    image: "/images/og-image.jpg",
    instagramUsername: "@vriendenaantafel"
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        excludes: [`/404/`, `/404.html`, `/dev-404-page/`],
      },
    },
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-transformer-remark`,
    'gatsby-plugin-postcss',
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data/`,
      }
    },
  ]
};
