import "./globals.css";
import "./ditto.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Aahav Labs | Scalable Digital Solutions for Modern Businesses",
  "description": "Aahav Labs helps businesses scale with web & app development, SaaS orchestration, AI automation, digital marketing, and cybersecurity. We deliver high-performance, SEO-ready, and future-proof digital solutions for every business size.",
  "keywords": [
    "Aahav Labs",
    "aahavlabs.in",
    "webflow development",
    "webflow developer",
    "custom webflow development",
    "webflow agency",
    "responsive web design",
    "landing page development",
    "scalable website development",
    "webflow optimization"
  ],
  "robots": "index, follow, max-image-preview:large",
  "alternates": {
    "canonical": "https://aahavlabs.in/",
    "languages": {
      "en": "https://aahavlabs.in/"
    }
  },
  "openGraph": {
    "title": "Aahav Labs | Scalable Digital Solutions for Modern Businesses",
    "description": "Transform your business with Aahav Labs — experts in web development, SaaS orchestration, AI automation, digital marketing, and cybersecurity. Experience innovation, speed, and reliability.",
    "type": "website",
    "siteName": "Aahav Labs",
    "url": "https://aahavlabs.in/",
    "images": [
      "https://res.cloudinary.com/dz5shdupy/image/upload/c_crop,w_1000,h_1000/v1761512002/Aahav_Labs_logo.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image"
  },
  "icons": {
    "apple": [
      {
        "url": "/assets/cloned/images/14cdde5f5577.png",
        "sizes": "180x180"
      }
    ],
    "icon": [
      {
        "url": "/assets/cloned/images/14cdde5f5577.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "url": "/assets/cloned/images/14cdde5f5577.png",
        "type": "image/png",
        "sizes": "16x16"
      }
    ],
    "shortcut": [
      {
        "url": "/assets/cloned/images/14cdde5f5577.png",
        "type": "image/png"
      }
    ]
  }
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <head>
        <script
          key="ditto-json-ld-0"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "{\n        \"@context\": \"https://schema.org\",\n        \"@type\": \"Organization\",\n        \"name\": \"Aahav Labs\",\n        \"alternateName\": [\"AahavLabs\", \"Aahav Labs\", \"aahav labs\", \"aahavlabs\"],\n        \"url\": \"https://aahavlabs.in/\",\n        \"logo\": \"https://res.cloudinary.com/dz5shdupy/image/upload/v1761512180/aahav_labs_logo_full.png\",\n        \"sameAs\": []\n      }" }}
        />
        <script
          key="ditto-json-ld-1"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "{\n        \"@context\": \"https://schema.org\",\n        \"@type\": \"WebSite\",\n        \"name\": \"Aahav Labs\",\n        \"url\": \"https://aahavlabs.in/\"\n      }" }}
        />
        <script
          key="ditto-json-ld-2"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "{\n        \"@context\": \"https://schema.org\",\n        \"@graph\": [\n          {\n            \"@type\": \"Organization\",\n            \"@id\": \"https://aahavlabs.in/#organization\",\n            \"name\": \"Aahav Labs\",\n            \"url\": \"https://aahavlabs.in\",\n            \"description\": \"We develop effective websites on Webflow\",\n            \"slogan\": \"High loading speed, SEO-ready, and flawless performance across all devices. No-code solutions for businesses with a focus on quality, style, and scalability. Start your project today!\",\n            \"knowsAbout\": [\n              \"Webflow Development\",\n              \"No-Code Development\",\n              \"Web Design\",\n              \"Landing Pages\",\n              \"Multi-page Websites\",\n              \"Catalogs and Databases\",\n              \"SEO Optimization\",\n              \"Responsive Design\",\n              \"ClientFirst Framework\",\n              \"Lumos Framework\"\n            ],\n            \"logo\": {\n              \"@type\": \"ImageObject\",\n              \"url\": \"https://cdn.prod.website-files.com/68470dfe175b177d2462cec5/6873d56e29b377332214b5ac_schema.png\",\n              \"width\": \"768\",\n              \"height\": \"768\"\n            },\n            \"areaServed\": \"Worldwide\",\n            \"foundingDate\": \"2023\",\n            \"contactPoint\": {\n              \"@id\": \"https://aahavlabs.in/#contactpoint\"\n            }\n          },\n          {\n            \"@type\": \"WebSite\",\n            \"@id\": \"https://aahavlabs.in/#website\",\n            \"url\": \"https://aahavlabs.in\",\n            \"name\": \"Aahav Labs\",\n            \"description\": \"We develop effective websites on Webflow\",\n            \"publisher\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"inLanguage\": \"en-US\",\n            \"about\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            }\n          },\n          {\n            \"@type\": \"Service\",\n            \"@id\": \"https://aahavlabs.in/#service-landing\",\n            \"name\": \"Landing Page Development\",\n            \"description\": \"Professional landing page development for business with focus on conversion and user experience\",\n            \"provider\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"serviceType\": \"Landing Page Development\",\n            \"areaServed\": \"Worldwide\",\n            \"category\": \"Web Development\"\n          },\n          {\n            \"@type\": \"Service\",\n            \"@id\": \"https://aahavlabs.in/#service-multipage\",\n            \"name\": \"Multi-page Website Development\",\n            \"description\": \"Development of corporate websites and multi-page projects on Webflow platform\",\n            \"provider\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"serviceType\": \"Multi-page Website Development\",\n            \"areaServed\": \"Worldwide\",\n            \"category\": \"Web Development\"\n          },\n          {\n            \"@type\": \"Service\",\n            \"@id\": \"https://aahavlabs.in/#service-databases\",\n            \"name\": \"Catalogs and Databases\",\n            \"description\": \"Creation of websites with product catalogs and dynamic databases on Webflow CMS\",\n            \"provider\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"serviceType\": \"Database Development\",\n            \"areaServed\": \"Worldwide\",\n            \"category\": \"Web Development\"\n          },\n          {\n            \"@type\": \"ContactPoint\",\n            \"@id\": \"https://aahavlabs.in/#contactpoint\",\n            \"contactType\": \"customer service\",\n            \"availableLanguage\": [\"English\", \"Russian\"],\n            \"areaServed\": \"Worldwide\",\n            \"hoursAvailable\": {\n              \"@type\": \"OpeningHoursSpecification\",\n              \"dayOfWeek\": [\n                \"Monday\",\n                \"Tuesday\",\n                \"Wednesday\",\n                \"Thursday\",\n                \"Friday\",\n                \"Saturday\",\n                \"Sunday\"\n              ],\n              \"opens\": \"10:00\",\n              \"closes\": \"22:00\"\n            }\n          },\n          {\n            \"@type\": \"FAQPage\",\n            \"@id\": \"https://aahavlabs.in/#faq\",\n            \"mainEntity\": [\n              {\n                \"@type\": \"Question\",\n                \"name\": \"How much does a preliminary consultation cost?\",\n                \"acceptedAnswer\": {\n                  \"@type\": \"Answer\",\n                  \"text\": \"Initial consultation is provided free of charge. During the consultation we discuss your goals and objectives, suggest suitable solutions, and answer all your questions about the development process.\"\n                }\n              },\n              {\n                \"@type\": \"Question\",\n                \"name\": \"How does work on a project begin?\",\n                \"acceptedAnswer\": {\n                  \"@type\": \"Answer\",\n                  \"text\": \"Project work begins after agreeing on technical specifications and estimates. We sign a contract, receive advance payment, introduce you to the project team, create a work plan with specific stages and deadlines, and begin developing prototypes.\"\n                }\n              },\n              {\n                \"@type\": \"Question\",\n                \"name\": \"Why do you use Webflow and what are its advantages?\",\n                \"acceptedAnswer\": {\n                  \"@type\": \"Answer\",\n                  \"text\": \"We chose Webflow as the optimal balance between code quality, development speed and project cost for the client. This no-code platform allows creating websites that are not inferior in quality to manual development, but with significant time and budget savings.\"\n                }\n              },\n              {\n                \"@type\": \"Question\",\n                \"name\": \"How long does Webflow website development take?\",\n                \"acceptedAnswer\": {\n                  \"@type\": \"Answer\",\n                  \"text\": \"Website development timeframes vary from several days to several months and depend on project complexity, speed of client approvals, timely content provision, and number of unique pages and interactive elements.\"\n                }\n              },\n              {\n                \"@type\": \"Question\",\n                \"name\": \"What is the project payment scheme?\",\n                \"acceptedAnswer\": {\n                  \"@type\": \"Answer\",\n                  \"text\": \"Project payment is carried out according to a simple and transparent scheme: 50% of the total cost as advance payment to start work, and 50% after successful project completion.\"\n                }\n              },\n              {\n                \"@type\": \"Question\",\n                \"name\": \"Can I make changes during development?\",\n                \"acceptedAnswer\": {\n                  \"@type\": \"Answer\",\n                  \"text\": \"Yes, making changes is a natural part of the development process. We use sprints as a flexible project management tool, where each stage ends with your approval.\"\n                }\n              }\n            ]\n          },\n          {\n            \"@type\": \"CreativeWork\",\n            \"@id\": \"https://aahavlabs.in/#portfolio\",\n            \"name\": \"Aahav Labs Portfolio\",\n            \"description\": \"Examples of our work: professional Webflow websites for various industries\",\n            \"creator\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            }\n          },\n          {\n            \"@type\": \"HowTo\",\n            \"@id\": \"https://aahavlabs.in/#process\",\n            \"name\": \"Webflow Website Development Process\",\n            \"description\": \"Engineering precision in the creative process makes our solutions reliable and effective. Each stage of work serves the common goal — transforming your idea into a working business tool.\",\n            \"totalTime\": \"P30D\",\n            \"step\": [\n              {\n                \"@type\": \"HowToStep\",\n                \"position\": 1,\n                \"name\": \"Preparation and planning\",\n                \"description\": \"Requirements analysis, technical specifications creation, and project planning. We discuss your goals, analyze competitors, and create a detailed roadmap.\"\n              },\n              {\n                \"@type\": \"HowToStep\",\n                \"position\": 2,\n                \"name\": \"Design and prototyping\",\n                \"description\": \"Creating mockups and interactive prototypes in Figma. We design unique solutions that precisely match your objectives and business specifics.\"\n              },\n              {\n                \"@type\": \"HowToStep\",\n                \"position\": 3,\n                \"name\": \"Development\",\n                \"description\": \"Website development on Webflow platform using ClientFirst or Lumos frameworks. Clean code structure and scalable architecture for future growth.\"\n              },\n              {\n                \"@type\": \"HowToStep\",\n                \"position\": 4,\n                \"name\": \"Testing and optimization\",\n                \"description\": \"Comprehensive testing for functionality, cross-browser compatibility, speed optimization, and SEO readiness across all devices.\"\n              },\n              {\n                \"@type\": \"HowToStep\",\n                \"position\": 5,\n                \"name\": \"Launch and support\",\n                \"description\": \"Website deployment, analytics setup, and ongoing technical support. We provide qualified support at all stages of the project lifecycle.\"\n              }\n            ]\n          },\n          {\n            \"@type\": \"Offer\",\n            \"@id\": \"https://aahavlabs.in/#offer-landing\",\n            \"name\": \"Landing Page Development\",\n            \"description\": \"Professional landing page development with focus on conversion optimization\",\n            \"offeredBy\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"category\": \"Web Development\",\n            \"itemOffered\": {\n              \"@id\": \"https://aahavlabs.in/#service-landing\"\n            },\n            \"areaServed\": \"Worldwide\",\n            \"availability\": \"InStock\",\n            \"priceSpecification\": {\n              \"@type\": \"PriceSpecification\",\n              \"priceCurrency\": \"USD\",\n              \"minPrice\": \"2500\",\n              \"valueAddedTaxIncluded\": false\n            }\n          },\n          {\n            \"@type\": \"Offer\",\n            \"@id\": \"https://aahavlabs.in/#offer-multipage\",\n            \"name\": \"Multi-page Website Development\",\n            \"description\": \"Corporate and multi-page website development on Webflow\",\n            \"offeredBy\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"category\": \"Web Development\",\n            \"itemOffered\": {\n              \"@id\": \"https://aahavlabs.in/#service-multipage\"\n            },\n            \"areaServed\": \"Worldwide\",\n            \"availability\": \"InStock\",\n            \"priceSpecification\": {\n              \"@type\": \"PriceSpecification\",\n              \"priceCurrency\": \"USD\",\n              \"minPrice\": \"4400\",\n              \"valueAddedTaxIncluded\": false\n            }\n          },\n          {\n            \"@type\": \"Offer\",\n            \"@id\": \"https://aahavlabs.in/#offer-enterprise\",\n            \"name\": \"Enterprise Website Development\",\n            \"description\": \"Large-scale enterprise websites with complex functionality\",\n            \"offeredBy\": {\n              \"@id\": \"https://aahavlabs.in/#organization\"\n            },\n            \"category\": \"Web Development\",\n            \"itemOffered\": {\n              \"@id\": \"https://aahavlabs.in/#service-databases\"\n            },\n            \"areaServed\": \"Worldwide\",\n            \"availability\": \"InStock\",\n            \"priceSpecification\": {\n              \"@type\": \"PriceSpecification\",\n              \"priceCurrency\": \"USD\",\n              \"minPrice\": \"6300\",\n              \"valueAddedTaxIncluded\": false\n            }\n          },\n          {\n            \"@type\": \"SiteNavigationElement\",\n            \"@id\": \"https://aahavlabs.in/#navigation\",\n            \"name\": \"Site Navigation\",\n            \"url\": \"https://aahavlabs.in\",\n            \"hasPart\": [\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Scenarios\",\n                \"description\": \"Work scenarios and project approaches\",\n                \"url\": \"https://aahavlabs.in#scenarios\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Standards\",\n                \"description\": \"Quality standards and compliance requirements\",\n                \"url\": \"https://aahavlabs.in#standards\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Services\",\n                \"description\": \"Web development services and offerings\",\n                \"url\": \"https://aahavlabs.in#services\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Process\",\n                \"description\": \"Development process and methodology\",\n                \"url\": \"https://aahavlabs.in#process\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Pricing\",\n                \"description\": \"Development pricing and packages\",\n                \"url\": \"https://aahavlabs.in#pricing\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Portfolio\",\n                \"description\": \"Case studies and project examples\",\n                \"url\": \"https://aahavlabs.in#portfolio\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"FAQ\",\n                \"description\": \"Frequently asked questions\",\n                \"url\": \"https://aahavlabs.in#faq\"\n              },\n              {\n                \"@type\": \"SiteNavigationElement\",\n                \"name\": \"Contacts\",\n                \"description\": \"Contact form and information\",\n                \"url\": \"https://aahavlabs.in#contacts\"\n              }\n            ]\n          }\n        ]\n      }" }}
        />
      </head>
      <body className="min-h-full block text-foreground [font-family:Onest,_Verdana,_sans-serif] text-[0.9375rem] font-normal not-italic leading-[1.125rem] tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:normal] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background max-lg:text-xs max-md:leading-[0.875rem] md:max-lg:leading-[0.9375rem] 2xl:text-lg 2xl:leading-[1.375rem]" data-cid="n0">
        {children}
      </body>
    </html>
  );
}
