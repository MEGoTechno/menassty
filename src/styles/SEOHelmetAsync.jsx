
import { Helmet } from 'react-helmet-async';

const SITE_URL = "https://menassty.tech";
const DEFAULT_IMAGE = `${SITE_URL}/assets/logo.webp`;

function SEOHelmetAsync({
    title,
    desc,
    url,
    img,
    isIndexed = true,
    isSiteLink = false,
    type = "website",
}) {
    const pageTitle = title || `Menassty | Digital Solutions`;
    const description = desc || "Menassty provides professional digital solutions for educational centers, teachers, and students.";

    const canonicalUrl = url
        ? new URL(url, SITE_URL).href
        : SITE_URL;

    const imageUrl = img
        ? new URL(img, SITE_URL).href
        : DEFAULT_IMAGE;

    const siteName = `Menassty | Digital Solutions`

    // Structured Data
    const structuredData = isSiteLink
        ? {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": siteName,
            "url": SITE_URL,
            "description": description,
        }
        : {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": pageTitle,
            "url": canonicalUrl,
            "description": description,
            "isPartOf": {
                "@type": "WebSite",
                "name": siteName,
                "url": SITE_URL,
            },
        };

    return (
        <Helmet>
            {/* Basic SEO */}
            <title>{pageTitle}</title>

            <meta name="description" content={description} />

            <meta
                name="robots"
                content={isIndexed
                    ? "index, follow"
                    : "noindex, nofollow"}
            />

            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={pageTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:alt" content={pageTitle} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="en_US" />

            {/* Twitter Cards */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={pageTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />

            {/* Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
        </Helmet>
    );
}

export default SEOHelmetAsync;
