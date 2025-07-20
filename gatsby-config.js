/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */

require('dotenv').config();

module.exports = {
  // flags: {
  //   DEV_SSR: true
  // },
  siteMetadata: {
    siteUrl: 'https://irmcon.com/'
  },
  plugins: [
    /**
     * Gatsby Image Plugins
     */
    `gatsby-plugin-image`,
    `gatsby-transformer-sharp`, // Needed for dynamic images
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        failOn: 'warning',
      }
    },
    /**
     * Gatsby Netlify Plugin
     */
    `gatsby-plugin-netlify`,
    `gatsby-plugin-react-helmet`,
    /**
     * Gatsby File System Plugin
     */
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `pages`,
        path: `${__dirname}/src/pages/`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/assets/images/`,
        // ignore: [`**/\.*`], // ignore files starting with a dot
      },
    },
    /**
     * Integrating Gatsby Source Contentful Plugin
     */
    
    {
      resolve: `gatsby-source-contentful`,
      options: {
        environment: process.env.CONTENTFUL_ENV,
        spaceId: process.env.CONTENTFUL_SPACE_ID,
        accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
        host: process.env.CONTENTFUL_HOST,
        downloadLocal: true,
      },
     },
    
    /**
    
     * Gatsby Robots.txt File Generator
     */
    // `gatsby-plugin-robots-txt`,
    {
      resolve: 'gatsby-plugin-robots-txt',
      options: {
        sitemap: `https://irmcon.com/sitemap-0.xml`,
        policy: [{ userAgent: '*', allow: '/' }]
      }
    },
    /**
     * Adding Google analytics tracking to the website.
     * Read the plugin docs for more information: https://www.gatsbyjs.com/plugins/gatsby-plugin-google-analytics/
     */

    /**
     * Adding Google analytics tracking to the website.
     * Read the plugin docs for more information: https://www.gatsbyjs.com/plugins/gatsby-plugin-google-gtag/
     */
    {
      resolve: `gatsby-plugin-google-gtag`,
      options: {
        trackingIds: [
          "G-L8D6167KQ7", // Google Analytics / GA
          "AW-CONVERSION_ID", // Google Ads / Adwords / AW
          "DC-FLOODIGHT_ID", // Marketing Platform advertising products (Display & Video 360, Search Ads 360, and Campaign Manager)
        ],
        gtagConfig: {
          optimize_id: "OPT_CONTAINER_ID",
          anonymize_ip: true,
          cookie_expires: 0,
        },
        pluginConfig: {
          head: false,
          respectDNT: true,
          exclude: ["/preview/**", "/do-not-track/me/too/"],
        },
      },
    },
    /*
      Modifying the sitemap of the site to exclude specific routes.
      Read the plugin docs for more information: https://www.gatsbyjs.com/plugins/gatsby-plugin-sitemap/
    */
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        output: "/",
        entryLimit: 9000
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: "IRM Consulting & Advisory",
        short_name: "IRM Consulting & Advisory",
        start_url: "/",
        background_color: "#FFFFFF",
        theme_color: "#17B9E6",
        display: "standalone",
        icon: 'src/assets/images/favicon/favicon.png',
      },
    },
  ],
  // trailingSlash: `never`
}
