const path = require(`path`)

exports.createPages = async ({ graphql, actions }) => {
    const { createPage } = actions

    /* 
      This array is used to help auto-generate separate marketplace category pages.
      Instead of creating ~16 new files manually, looping through this area allows Gatsby to use a template to do it for us.
      Any new marketplace categories should be added to this array.
    */
    // const marketplace_cats = await graphql(`
    //     query AllMarketPlaceCategories {
    //         allWpPost {
    //             edges {
    //                 node {
    //                     marketplace {
    //                         category
    //                     }
    //                 }
    //             }
    //         }
    //     }
    // `);
    // let catLinksArray = marketplace_cats.data.AllMarketPlaceCategories.edges.node;
    // // console.log(catLinksArray)

    // let catLinksObj = []
    // let catLinks = [];
    // catLinksArray.forEach(element => {
    //     if (!catLinks.includes(element.marketplace.category)) {
    //         catLinks.push(element.marketplace.category)
    //     }
    // })

    // catLinks.forEach(element => {
    //     if (element !== null) {
    //         if (element !== "Identity & Access Management") {
    //             if (!catLinksObj.includes(element)) {
    //                 catLinksObj.push({ category: element, slug: element.replace(/[\s&]+/g, '-').toLowerCase() })
    //             }
    //         }
    //     }
    // })

    // const marketplace_product_listing = [
    //     {
    //         slug: "access-management",
    //         category: "Access Management",
    //     },
    //     {
    //         slug: "endpoint-security",
    //         category: "Endpoint Security",
    //     },
    //     {
    //         slug: "firewall",
    //         category: "Firewall",
    //     },
    //     {
    //         slug: "grc-tools",
    //         category: "GRC Tools",
    //     },
    //     {
    //         slug: "human-security-awareness",
    //         category: "Human Security Awareness",
    //     },
    //     {
    //         slug: "intrusion-detection",
    //         category: "Intrusion Detection",
    //     },
    //     {
    //         slug: "network-monitoring",
    //         category: "Network Monitoring",
    //     },
    //     {
    //         slug: "password",
    //         category: "Password",
    //     },
    //     {
    //         slug: "penetration-testing",
    //         category: "Penetration Testing",
    //     },
    //     {
    //         slug: "privacy",
    //         category: "Privacy-M",
    //     },
    //     {
    //         slug: "ransomware",
    //         category: "Ransomware",
    //     },
    //     {
    //         slug: "safe-browsing",
    //         category: "Safe Browsing",
    //     },
    //     {
    //         slug: "security-mis-configuration",
    //         category: "Security Mis-Configuration",
    //     },
    //     {
    //         slug: "siem",
    //         category: "SIEM",
    //     },
    //     {
    //         slug: "threat-modeling",
    //         category: "Threat Modeling",
    //     },
    //     {
    //         slug: "vulnerability-assessment",
    //         category: "Vulnerability Assessment",
    //     },
    //     {
    //         slug: "email-security",
    //         category: "Email Security",
    //     },
    //     {
    //         slug: 'application-security',
    //         category: 'Application Security',
    //     },
    //     {
    //         slug: 'threat-intelligence',
    //         category: 'Threat Intelligence',
    //     },
    // ]

    // Get all Wordpress posts of types "blog" and "cybersecurity"
    //     const result = await graphql(`
    //     query MyTemplateQueries {
    //       allBlogPosts: allWpPost(filter: { allBlog: { type: { eq: "blog" } } }) {
    //         edges {
    //           node {
    //             slug
    //           }
    //         }
    //       }
    //     }
    //   `)
    const result = await graphql(`
    query {
        MyTemplateQueries: allContentfulBlogPost(filter: { node_locale: { eq: "en-US" } }) {
            edges {
              node {
                slug
              }
            }
        }
        AllContentfulMarketplaceListing: allContentfulMarketplaceListing(filter: { node_locale: { eq: "en-US" } }) {
            edges {
                node {
                    categories
                }
            }
        }
      }
  `)

    if (result.errors) {
        throw result.errors
    }

    /**
     * Creating Blog Detail Pages
     */
    result.data.MyTemplateQueries.edges.forEach((post) => {
        createPage({
            path: `/blog/${post.node.slug}/`,
            component: path.resolve(`./src/templates/BlogDetail.js`),
            context: {
                slug: post.node.slug,
            },
        })
    })

    /**
     * Creating Marketplace Category Pages
     */
    const categories = result?.data?.AllContentfulMarketplaceListing.edges.reduce((prev, current) => {
        return [...new Set([...prev, ...(current.node?.categories ?? [])])];
    }, []);

    categories.forEach((category) => {
        const slug = category.replace(/[\s&]+/g, '-').toLowerCase();
        createPage({
            path: `/marketplace/${slug}/`,
            component: path.resolve(`./src/templates/MarketplaceListing.js`),
            context: {
                category: category,
            },
        })
    })
}
