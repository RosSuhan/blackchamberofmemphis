import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { manrope, roboto } from "@/lib/fonts";
import PopupManager from "@/components/Popup/PopupManager";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  metadataBase: new URL ('https://blackchamberofmemphis.org/'),
  title: {
    template: "%s | Black Chamber of Memphis",
    default: "Black Chamber of Memphis | Empowering Black-Owned Businesses"
  },
  description: "Connecting and empowering Black entrepreneurs across Greater Memphis through advocacy, networking, and business growth initiatives.",
  openGraph: {
    type: 'website',
    siteName: 'Black Chamber of Memphis',
    url: 'https://blackchamberofmemphis.org',
    images: '/images/og-default.jpg',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@blackchambermemphis',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${roboto.variable}`}>
      <SpeedInsights/>
      <head>
        {/* ⭐ Google Tag Manager – HEAD Script */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-NMSBD5BR');
            `,
          }}
        />

        {/* --- JSON-LD Organization Schema --- */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://blackchamberofmemphis.org/#organization',
              name: 'Black Chamber of Memphis',
              alternateName: ['BCOM', 'Black Chamber Memphis'],
              url: 'https://blackchamberofmemphis.org',
              logo: 'https://blackchamberofmemphis.org/assets/BCM-Logo_Full-Color-Black-Text.webp',
              description:
                'The Black Chamber of Memphis empowers Black-owned businesses and entrepreneurs through advocacy, education, and strategic networking across Greater Memphis.',
              foundingDate: '1970',
              telephone: '+1-901-800-8041',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+1-901-800-8041', 
                contactType: 'Customer Service',
                areaServed: 'US',
                availableLanguage: 'English',
              },
              address: {
                '@type': 'PostalAddress',
                streetAddress: '480 Doctor M.L.K. Jr Ave #101', 
                addressLocality: 'Memphis',
                addressRegion: 'TN',
                postalCode: '38126',
                addressCountry: 'US',
              },
              location: {
                '@type': 'Place',
                // '@id': 'https://blackchamberofmemphis.org/#physical-location',
                name: 'Black Chamber of Memphis',
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude : 35.1371971,
                  longitude: -90.0457495,
                },
                hasMap: 'https://www.google.com/maps/place/?q=place_id:ChIJM3w4WY9-1YcRL1iOJkBDdb4'
              }, 

              areaServed: {
                '@type': 'AdministrativeArea',
                name: 'Greater Memphis, Tennessee',
              },

              sameAs: [
                'https://www.facebook.com/BCOMemphis',
                'https://www.linkedin.com/company/bcomemphis/',
                'https://www.instagram.com/bcomemphis/',
                'https://www.youtube.com/@BlackChamberofMemphis',
                'https://twitter.com/BBAMemphis',
              ],
              
              knowsAbout: [
                'Black-owned businesses',
                'Minority entrepreneurship',
                'Economic development',
                'Business networking',
                'Small business advocacy',
                'Workforce development',
              ],

              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Business Support Programs',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Entrepreneur Education Programs',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Advocacy and Policy Representation',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Back Office Support Services',
                    }
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Procurement Support',
                    }
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Acquisition Program',
                    }
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Membership Support'
                    }
                  }
                ],
              },
              // founder: {
                // '@type': 'Person',
                // name: 'Black Business Association Leadership', // or Chamber founder’s name if preferred
              // },
              
              numberOfEmployees: {
                '@type': 'QuantitativeValue',
                value: 5,
              },
              department: [
                {
                  '@type': 'Organization',
                  name: 'MemphisTen Initiative',
                  url: 'https://blackchamberofmemphis.org/memphisten',
                },
                {
                  '@type': 'Organization',
                  name: 'Black Chamber Business Directory',
                  url: 'https://blackchamberofmemphis.org/directory',
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        {/* ⭐ Google Tag Manager – BODY noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NMSBD5BR"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* <Header/> */}
        {/* <PopupManager/> */}
        {children}
        {/* <Footer/> */}
      </body>
    </html>
  );
}
