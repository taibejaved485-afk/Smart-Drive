import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');
const seoOutDir = path.join(distDir, '_seo');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

const escapeHtmlAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeHtmlText = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const NAV_LINKS_HTML =
  '<nav><a href="/">Home</a> | <a href="/services">Services</a> | <a href="/pricing">Pricing</a> | <a href="/rentals">Rent a Car</a> | <a href="/car-sale">Cars for Sale</a> | <a href="/quiz">Students Quiz</a> | <a href="/biometric-transfer">Biometric Transfer</a> | <a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/blog">Blog</a> | <a href="/faq">FAQ</a></nav>';

const HOME_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://godriveify.com/#website',
      name: 'GoDriveify',
      url: 'https://godriveify.com/',
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://godriveify.com/#localbusiness',
      name: 'GoDriveify Driving School',
      image: 'https://godriveify.com/static/godriveify-logo.jpg',
      telephone: '03097666928',
      email: 'info@godriveify.com',
      url: 'https://godriveify.com/',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Millat Road, Millat Town',
        addressLocality: 'Faisalabad',
        addressRegion: 'Punjab',
        postalCode: '38000',
        addressCountry: 'PK',
      },
      priceRange: '$$',
    },
  ],
};

const ROUTES = [
  {
    slug: 'services',
    title: 'Premium Vehicle Services & Driving School | GoDriveify Faisalabad',
    description:
      "Comprehensive services covering Faisalabad's top driving school academy, dual-clutch car rental pipeline, and zero-commission verified direct car selling.",
    keywords:
      'driving school services Faisalabad, female driving instructor services, car rental fleet Faisalabad, direct car sale Pakistan',
    canonical: 'https://godriveify.com/services',
    h1: 'GoDriveify Vehicle Services & Certified Driving Academy',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'GoDriveify Driving Lessons, Car Rentals & Vehicle Services',
      areaServed: 'Faisalabad, Punjab, Pakistan',
      url: 'https://godriveify.com/services',
    },
  },
  {
    slug: 'programs',
    title: 'Premium Vehicle Services & Driving School | GoDriveify Faisalabad',
    description:
      "Comprehensive services covering Faisalabad's top driving school academy, dual-clutch car rental pipeline, and zero-commission verified direct car selling.",
    keywords:
      'driving school programs Faisalabad, manual and automatic driving classes, female driving instructors',
    canonical: 'https://godriveify.com/services',
    h1: 'GoDriveify Driving Programs & Vehicle Services',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'GoDriveify Driving Lessons & Programs',
      url: 'https://godriveify.com/services',
    },
  },
  {
    slug: 'pricing',
    title: 'Driving School Fees & Lesson Packages | GoDriveify',
    description:
      'Check out our low-cost manual & automatic driving school pricing plans in Faisalabad. Learn in a high-end Honda Civic starting from 15,000 PKR only.',
    keywords:
      'driving school fee Faisalabad, car driving class packages, heavy bike license course rates, automatic car lesson prices Punjab',
    canonical: 'https://godriveify.com/pricing',
    h1: 'Driving Course Pricing & Packages in Faisalabad',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'GoDriveify Driving Course Packages',
      url: 'https://godriveify.com/pricing',
    },
  },
  {
    slug: 'contact',
    title: 'Contact Us & Driving Course Registration | GoDriveify',
    description:
      "Connect with Faisalabad's top driving school. Book lessons, find our location on Millat Road, call 03097666928, or submit our online registration form.",
    keywords:
      'contact driving school Faisalabad, register driving classes, female driving instructor booking, GoDriveify Millat Road',
    canonical: 'https://godriveify.com/contact',
    h1: 'Contact GoDriveify Driving School Faisalabad',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact GoDriveify Driving School',
      url: 'https://godriveify.com/contact',
    },
  },
  {
    slug: 'blog',
    title: 'Driving Tips, Guides & Road Safety Blog | GoDriveify',
    description:
      'Learn safe driving with expert tips and tutorials. We post practical guides on road tests, parallel parking, and traffic rules in Faisalabad, Pakistan.',
    keywords:
      'learn car guide, defensive driver tips Pakistan, parallel parking how-to, driving test tips Faisalabad',
    canonical: 'https://godriveify.com/blog',
    h1: 'GoDriveify Driving Tips, Guides & Road Safety Blog',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'GoDriveify Driving Academy Advice Blog',
      url: 'https://godriveify.com/blog',
    },
  },
  {
    slug: 'faq',
    title: 'Driving School FAQ - Questions & Answers | GoDriveify',
    description:
      "Got driving questions? Find answers on learner permits, course duration, refunds, and driver test preparation at Faisalabad's GoDriveify driving academy.",
    keywords:
      'driving school FAQ Faisalabad, learner permit age limit Pakistan, driving license test preparation',
    canonical: 'https://godriveify.com/faq',
    h1: 'Driving School & License FAQs',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: 'GoDriveify Frequently Asked Questions',
      url: 'https://godriveify.com/faq',
    },
  },
  {
    slug: 'about',
    title: 'About Our Driving School in Faisalabad | GoDriveify',
    description:
      "Learn more about GoDriveify Driving School. We are Faisalabad's highly-rated educational institution with dedicated courses for manual & automatic vehicles.",
    keywords:
      'about GoDriveify driving school, certified car instructors Faisalabad, female driving school Faisalabad',
    canonical: 'https://godriveify.com/about',
    h1: 'About GoDriveify Driving School',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About GoDriveify Driving School',
      url: 'https://godriveify.com/about',
    },
  },
  {
    slug: 'rentals',
    title: 'Rent a Car for Driving Practice & Travel | GoDriveify',
    description:
      'Browse our luxury and economy manual/automatic car rental fleet in Faisalabad, Lahore, Islamabad, and Karachi. High-end rentals starting from 5,500 PKR with smooth booking.',
    keywords:
      'car rental for driving test, rent a car Faisalabad, automatic car rental Pakistan, manual transmission car rent',
    canonical: 'https://godriveify.com/rentals',
    h1: 'Rent a Car for Practice or Travel',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'GoDriveify Car Rental Fleet Pakistan',
      url: 'https://godriveify.com/rentals',
    },
  },
  {
    slug: 'car-sale',
    title: 'Verified Cars For Sale Directly From Owners | GoDriveify',
    description:
      'Buy or sell verified used cars in Faisalabad and Pakistan directly from owners with zero commission on GoDriveify.',
    keywords:
      'cars for sale Faisalabad, buy used car direct owner Pakistan, zero commission car sale',
    canonical: 'https://godriveify.com/car-sale',
    h1: 'Premium Verified Cars For Sale Directly From Owners',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'GoDriveify Verified Cars For Sale',
      url: 'https://godriveify.com/car-sale',
    },
  },
  {
    slug: 'quiz',
    title: 'Students Driving Theory Quiz | GoDriveify',
    description:
      'Verify your theoretical highway rules, road safety regulations, and defensive driving preparedness with GoDriveify Faisalabad interactive testing suite.',
    keywords:
      'driving test Pakistan, traffic sign quiz Faisalabad, driving license prep, defensive driving quiz',
    canonical: 'https://godriveify.com/quiz',
    h1: 'Students Driving Theory & Traffic Sign Quiz',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      name: 'GoDriveify Driving Theory Quiz',
      url: 'https://godriveify.com/quiz',
    },
  },
  {
    slug: 'biometric-transfer',
    title: 'Biometric Vehicle Transfer & Fee Estimator - Punjab Excise 2026 | GoDriveify',
    description:
      'Calculate dynamic Punjab Excise biometric vehicle & bike transfer fees instantly. Includes live Filer/Non-Filer toggles, interactive step-by-step PAK-ID NADRA simulation, and post-dispatch tracking.',
    keywords:
      'biometric vehicle transfer Punjab, Punjab excise transfer fee calculator, e-pay Punjab vehicle transfer, PAK-ID NADRA biometric verification',
    canonical: 'https://godriveify.com/biometric-transfer',
    h1: 'Punjab Biometric Vehicle Transfer & Excise Fee Calculator',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'GoDriveify Punjab Biometric Vehicle Transfer Fee Calculator',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: 'https://godriveify.com/biometric-transfer',
    },
  },
  {
    slug: 'admin',
    title: 'Admin Portal | GoDriveify',
    description: 'GoDriveify administration portal.',
    keywords: '',
    canonical: 'https://godriveify.com/admin',
    robots: 'noindex, nofollow',
    h1: 'GoDriveify Admin Portal',
    schema: null,
  },
];

function applySeoToHtml(template, route) {
  let html = template;
  const robotsValue = route.robots || 'index, follow';

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(route.description)}" />`
  );
  if (route.keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtmlAttr(route.keywords)}" />`
    );
  }
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeHtmlAttr(robotsValue)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(route.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(route.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(route.description)}" />`
  );

  // Remove any previously injected static schema script
  html = html.replace(/<script id="seo-schema-jsonld"[\s\S]*?<\/script>\s*/i, '');
  if (route.schema) {
    const schemaScript = `    <script id="seo-schema-jsonld" type="application/ld+json">${JSON.stringify(route.schema)}</script>\n  </head>`;
    html = html.replace(/<\/head>/i, schemaScript);
  }

  const noscriptBlock = `<noscript>
      <main style="font-family:system-ui,sans-serif;max-width:860px;margin:40px auto;padding:20px;line-height:1.6;">
        <h1>${escapeHtmlText(route.h1)}</h1>
        <p>${escapeHtmlText(route.description)}</p>
        ${NAV_LINKS_HTML}
      </main>
    </noscript>`;

  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, noscriptBlock);
  return html;
}

// 1. Enrich root dist/index.html with home JSON-LD schema
if (!/id="seo-schema-jsonld"/i.test(baseHtml)) {
  const homeHtml = baseHtml.replace(
    /<\/head>/i,
    `    <script id="seo-schema-jsonld" type="application/ld+json">${JSON.stringify(HOME_SCHEMA)}</script>\n  </head>`
  );
  fs.writeFileSync(indexPath, homeHtml, 'utf8');
}

// 2. Generate per-route SEO HTML snapshots in dist/_seo/
fs.mkdirSync(seoOutDir, { recursive: true });
for (const route of ROUTES) {
  const routeHtml = applySeoToHtml(baseHtml, route);
  fs.writeFileSync(path.join(seoOutDir, `${route.slug}.html`), routeHtml, 'utf8');
}

// 3. Generate article shell snapshot for /blog/:slug without a conflicting /blog canonical
//    so React sets the exact https://godriveify.com/blog/<slug> canonical on render.
const blogRoute = ROUTES.find((r) => r.slug === 'blog');
if (blogRoute) {
  let blogPostHtml = applySeoToHtml(baseHtml, blogRoute);
  blogPostHtml = blogPostHtml.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  blogPostHtml = blogPostHtml.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/i, '');
  blogPostHtml = blogPostHtml.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:type" content="article" />'
  );
  fs.writeFileSync(path.join(seoOutDir, 'blog-post.html'), blogPostHtml, 'utf8');
}

console.log(`Generated ${ROUTES.length + 1} SEO HTML snapshots in dist/_seo/`);
