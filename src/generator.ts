/**
 * Enhanced AI Site Generator
 * Takes client brand inputs and generates a complete, professional,
 * multi-page HTML/CSS website with:
 * - Navigation bar with brand logo/name
 * - Hero section with AI-generated SVG art
 * - About / Story section
 * - Services / Products section (industry-tailored)
 * - Testimonials section
 * - Contact section with form
 * - Footer with social links
 * - Industry-specific layouts and content
 * - Full responsive CSS with animations
 */

import type { SiteRequest } from "~/storage";
import { generateBrandImages } from "~/image-generator";

export interface GeneratedSite {
  html: string;
  industry: string;
  pages: number;
}

/**
 * Main entry point: generate a complete branded website from a client request.
 */
export function generateSiteHtml(request: SiteRequest): string {
  const businessName = escHtml(request.businessName);
  const brandDesc = escHtml(request.brandDescription || "");
  const contactEmail = escHtml(request.email);
  const contactPhone = escHtml(request.phone || "");
  const industry = request.industry || "professional";
  const contactName = escHtml(request.contactName || "");
  const additionalNotes = escHtml(request.additionalNotes || "");
  const referenceUrls = request.referenceUrls || "";
  const logoUrl = request.logoUrl || "";

  // Parse pages count
  const pageCount = parseInt(request.pages) || 3;

  // Extract colors from brand input
  const colors = extractColors(request.brandColors);

  // Generate AI-branded SVG images
  const images = generateBrandImages(industry, colors.primary, colors.secondary);

  // Generate industry-specific content
  const content = generateIndustryContent(industry, businessName, brandDesc, colors);

  return buildFullSite(businessName, brandDesc, contactEmail, contactPhone, industry, colors, images, content, logoUrl, pageCount);
}

function buildFullSite(
  businessName: string,
  brandDesc: string,
  email: string,
  phone: string,
  industry: string,
  colors: ColorPair,
  images: { hero: string; icon?: string; pattern?: string },
  content: IndustryContent,
  logoUrl: string,
  pageCount: number,
): string {
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${businessName} | ${content.tagline}</title>
  <meta name="description" content="${content.metaDescription}" />
  <meta property="og:title" content="${businessName}" />
  <meta property="og:description" content="${content.metaDescription}" />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="${colors.primary}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    /* === Reset & Base === */
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #1f2937;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    img { max-width: 100%; height: auto; }
    a { color: ${colors.primary}; text-decoration: none; transition: opacity 0.2s; }
    a:hover { opacity: 0.8; }
    .container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

    /* === Navigation === */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.95); backdrop-filter: blur(12px);
      border-bottom: 1px solid #f3f4f6;
    }
    nav .container { display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; }
    .nav-brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.2rem; color: #111; }
    .nav-logo {
      width: 36px; height: 36px; border-radius: 8px;
      background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary});
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 0.9rem; color: white;
    }
    .nav-links { display: flex; gap: 24px; align-items: center; }
    .nav-links a { font-size: 0.875rem; font-weight: 500; color: #6b7280; transition: color 0.2s; }
    .nav-links a:hover { color: #111; }
    .nav-cta {
      background: ${colors.primary}; color: white !important; padding: 8px 20px;
      border-radius: 9999px; font-weight: 600;
    }
    .nav-cta:hover { opacity: 0.9 !important; color: white !important; }

    /* === Hero === */
    .hero {
      min-height: 100vh; display: flex; align-items: center;
      background: linear-gradient(135deg, ${colors.primary}08 0%, ${colors.secondary}15 100%);
      position: relative; overflow: hidden;
      padding-top: 80px;
    }
    .hero::before {
      content: ''; position: absolute; inset: 0;
      background-image: url('data:image/svg+xml,${encodeURIComponent(images.pattern || "")}');
      background-size: 60px 60px; opacity: 0.5; pointer-events: none;
    }
    .hero .container { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; padding: 80px 24px; }
    .hero-content h1 {
      font-size: clamp(2.2rem, 5vw, 3.5rem); font-weight: 800; line-height: 1.15;
      letter-spacing: -0.03em; color: #111;
    }
    .hero-content h1 span {
      background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary});
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .hero-content p { margin-top: 20px; font-size: 1.1rem; color: #6b7280; max-width: 500px; line-height: 1.7; }
    .hero-buttons { display: flex; gap: 16px; margin-top: 32px; flex-wrap: wrap; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: ${colors.primary}; color: white !important; padding: 14px 32px;
      border-radius: 9999px; font-weight: 600; font-size: 0.95rem;
      transition: all 0.2s; border: none; cursor: pointer;
    }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 25px ${colors.primary}44; }
    .btn-secondary {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: #374151 !important; padding: 14px 32px;
      border-radius: 9999px; font-weight: 600; font-size: 0.95rem;
      border: 2px solid #e5e7eb; transition: all 0.2s;
    }
    .btn-secondary:hover { border-color: ${colors.primary}88; }
    .hero-visual { display: flex; justify-content: center; align-items: center; }
    .hero-visual svg { width: 100%; height: auto; max-width: 500px; }

    /* === Sections === */
    section { padding: 100px 0; }
    section:nth-child(even) { background: #f9fafb; }
    .section-title { text-align: center; margin-bottom: 60px; }
    .section-title h2 {
      font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 700;
      color: #111; letter-spacing: -0.02em;
    }
    .section-title h2 span { color: ${colors.primary}; }
    .section-title p { margin-top: 12px; color: #6b7280; font-size: 1.05rem; max-width: 600px; margin-left: auto; margin-right: auto; }
    .section-divider { width: 60px; height: 4px; background: linear-gradient(90deg, ${colors.primary}, ${colors.secondary}); border-radius: 2px; margin: 16px auto 0; }

    /* === About === */
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .about-text p { color: #6b7280; font-size: 1.05rem; line-height: 1.8; margin-bottom: 16px; }
    .about-visual {
      background: linear-gradient(135deg, ${colors.primary}11, ${colors.secondary}11);
      border-radius: 20px; padding: 40px; display: flex; justify-content: center; align-items: center;
      min-height: 280px;
    }
    .about-visual svg { width: 200px; height: 200px; }

    /* === Services === */
    .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
    .service-card {
      background: white; border: 1px solid #f3f4f6; border-radius: 16px;
      padding: 32px; transition: all 0.3s;
    }
    .service-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); border-color: ${colors.primary}33; }
    .service-icon {
      width: 48px; height: 48px; border-radius: 12px;
      background: linear-gradient(135deg, ${colors.primary}22, ${colors.secondary}22);
      display: flex; align-items: center; justify-content: center; margin-bottom: 16px;
    }
    .service-icon svg { width: 24px; height: 24px; stroke: ${colors.primary}; fill: none; stroke-width: 1.5; }
    .service-card h3 { font-size: 1.1rem; font-weight: 600; color: #111; margin-bottom: 8px; }
    .service-card p { font-size: 0.9rem; color: #6b7280; line-height: 1.7; }

    /* === Testimonials === */
    .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
    .testimonial-card {
      background: white; border-radius: 16px; padding: 32px;
      border: 1px solid #f3f4f6; position: relative;
    }
    .testimonial-card::before {
      content: '"'; position: absolute; top: 16px; left: 20px;
      font-size: 4rem; line-height: 1; color: ${colors.primary}22; font-family: Georgia, serif;
    }
    .testimonial-card p { color: #6b7280; font-size: 0.95rem; line-height: 1.7; font-style: italic; padding-top: 16px; }
    .testimonial-author { display: flex; align-items: center; gap: 12px; margin-top: 20px; padding-top: 16px; border-top: 1px solid #f3f4f6; }
    .testimonial-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary});
      display: flex; align-items: center; justify-content: center;
      color: white; font-weight: 600; font-size: 0.85rem;
    }
    .testimonial-name { font-weight: 600; color: #111; font-size: 0.9rem; }
    .testimonial-role { font-size: 0.8rem; color: #9ca3af; }

    /* === Contact === */
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
    .contact-info h3 { font-size: 1.2rem; font-weight: 600; margin-bottom: 16px; }
    .contact-info p { color: #6b7280; margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
    .contact-form { display: flex; flex-direction: column; gap: 16px; }
    .contact-form input, .contact-form textarea {
      padding: 14px 16px; border: 1px solid #e5e7eb; border-radius: 12px;
      font-family: inherit; font-size: 0.95rem; transition: border-color 0.2s; width: 100%;
    }
    .contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: ${colors.primary}; box-shadow: 0 0 0 3px ${colors.primary}22; }
    .contact-form textarea { min-height: 120px; resize: vertical; }

    /* === Footer === */
    footer {
      background: #111827; color: #9ca3af; padding: 60px 0 30px;
    }
    .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; }
    .footer-brand .nav-logo { margin-bottom: 16px; }
    .footer-brand p { font-size: 0.85rem; line-height: 1.7; }
    .footer-col h4 { color: white; font-weight: 600; font-size: 0.9rem; margin-bottom: 16px; }
    .footer-col a { display: block; color: #9ca3af; font-size: 0.85rem; margin-bottom: 10px; transition: color 0.2s; }
    .footer-col a:hover { color: white; }
    .footer-bottom { border-top: 1px solid #1f2937; margin-top: 40px; padding-top: 24px; text-align: center; font-size: 0.8rem; }

    /* === Scroll Animation === */
    .fade-in { opacity: 0; transform: translateY(20px); transition: all 0.6s ease; }
    .fade-in.visible { opacity: 1; transform: translateY(0); }

    /* === Responsive === */
    @media (max-width: 768px) {
      .hero .container { grid-template-columns: 1fr; gap: 40px; padding: 60px 24px; text-align: center; }
      .hero-content p { margin-left: auto; margin-right: auto; }
      .hero-buttons { justify-content: center; }
      .hero-visual { display: none; }
      .about-grid { grid-template-columns: 1fr; }
      .about-visual { min-height: 200px; }
      .contact-grid { grid-template-columns: 1fr; }
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .nav-links a:not(.nav-cta) { display: none; }
      section { padding: 60px 0; }
    }
    @media (max-width: 480px) {
      .footer-grid { grid-template-columns: 1fr; }
      .services-grid { grid-template-columns: 1fr; }
      .testimonials-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <!-- Navigation -->
  <nav>
    <div class="container">
      <div class="nav-brand">
        <div class="nav-logo">${getInitial(businessName)}</div>
        <span>${businessName}</span>
      </div>
      <div class="nav-links">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
        <a href="#contact" class="nav-cta">Get in Touch</a>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="hero" id="home">
    <div class="container">
      <div class="hero-content">
        <h1>Welcome to<br/><span>${businessName}</span></h1>
        <p>${brandDesc || content.heroSubtitle}</p>
        <div class="hero-buttons">
          <a href="#services" class="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            Our Services
          </a>
          <a href="#contact" class="btn-secondary">Contact Us</a>
        </div>
      </div>
      <div class="hero-visual">
        ${images.hero}
      </div>
    </div>
  </section>

  <!-- About -->
  <section id="about">
    <div class="container">
      <div class="section-title">
        <h2>About <span>${businessName}</span></h2>
        <div class="section-divider"></div>
        <p>${content.aboutIntro}</p>
      </div>
      <div class="about-grid">
        <div class="about-text">
          ${content.aboutParagraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
        <div class="about-visual">
          ${images.icon || '<svg width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="none" stroke="' + colors.primary + '33" stroke-width="2"/><path d="M100 40 L100 160 M40 100 L160 100" stroke="' + colors.primary + '22" stroke-width="1.5"/></svg>'}
        </div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section id="services">
    <div class="container">
      <div class="section-title">
        <h2>Our <span>Services</span></h2>
        <div class="section-divider"></div>
        <p>${content.servicesSectionSubtitle}</p>
      </div>
      <div class="services-grid">
        ${content.services.map(s => `
        <div class="service-card">
          <div class="service-icon">
            <svg viewBox="0 0 24 24">${s.icon}</svg>
          </div>
          <h3>${s.title}</h3>
          <p>${s.description}</p>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="testimonials">
    <div class="container">
      <div class="section-title">
        <h2>What Our <span>Clients Say</span></h2>
        <div class="section-divider"></div>
        <p>${content.testimonialSubtitle}</p>
      </div>
      <div class="testimonials-grid">
        ${content.testimonials.map(t => `
        <div class="testimonial-card">
          <p>${t.text}</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">${getInitial(t.name)}</div>
            <div>
              <div class="testimonial-name">${t.name}</div>
              <div class="testimonial-role">${t.role}</div>
            </div>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact">
    <div class="container">
      <div class="section-title">
        <h2>Get in <span>Touch</span></h2>
        <div class="section-divider"></div>
        <p>${content.contactSubtitle}</p>
      </div>
      <div class="contact-grid">
        <div class="contact-info">
          <h3>Contact Information</h3>
          ${email ? `<p><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${colors.primary}" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg> ${email}</p>` : ''}
          ${phone ? `<p><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${colors.primary}" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg> ${phone}</p>` : ''}
          <p style="margin-top: 16px; color: #111;">${businessName}</p>
          <p>${content.address}</p>
        </div>
        <form class="contact-form" onsubmit="event.preventDefault();alert('Thank you for reaching out! We will get back to you soon.');">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message..." required></textarea>
          <button type="submit" class="btn-primary" style="justify-content:center;width:100%;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            Send Message
          </button>
        </form>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="nav-brand">
            <div class="nav-logo">${getInitial(businessName)}</div>
            <span style="color:white;">${businessName}</span>
          </div>
          <p style="margin-top: 12px;">${brandDesc || content.footerDescription}</p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          ${content.services.slice(0, 4).map(s => `<a href="#services">${s.title}</a>`).join('')}
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          ${email ? `<a href="mailto:${email}">${email}</a>` : ''}
          ${phone ? `<a href="tel:${phone}">${phone}</a>` : ''}
          <a href="#contact">Get Directions</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${year} ${businessName}. All rights reserved. Built with SiteMind AI.</p>
      </div>
    </div>
  </footer>

  <!-- Scroll Animation Script -->
  <script>
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.service-card, .testimonial-card, .about-grid, .contact-grid').forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  </script>
</body>
</html>`;
}

// === Industry-specific content generation ===

interface IndustryContent {
  tagline: string;
  metaDescription: string;
  heroSubtitle: string;
  aboutIntro: string;
  aboutParagraphs: string[];
  servicesSectionSubtitle: string;
  services: Service[];
  testimonialSubtitle: string;
  testimonials: Testimonial[];
  contactSubtitle: string;
  address: string;
  footerDescription: string;
}

interface Service {
  title: string;
  description: string;
  icon: string;
}

interface Testimonial {
  name: string;
  role: string;
  text: string;
}

function generateIndustryContent(
  industry: string,
  businessName: string,
  brandDesc: string,
  colors: ColorPair,
): IndustryContent {
  const templates: Record<string, () => IndustryContent> = {
    restaurant: () => ({
      tagline: "Delicious Food, Warm Atmosphere",
      metaDescription: `Experience the finest dining at ${businessName}. Fresh ingredients, expert chefs, and a welcoming atmosphere. Visit us today!`,
      heroSubtitle: brandDesc || "Where every meal tells a story of flavor, passion, and tradition.",
      aboutIntro: `Welcome to ${businessName} — where culinary excellence meets warm hospitality.`,
      aboutParagraphs: [
        `At ${businessName}, we believe that great food brings people together. Our chefs craft each dish with care, using the freshest locally-sourced ingredients and time-honored recipes passed down through generations.`,
        `From our kitchen to your table, every plate is a celebration of flavor. Whether you're joining us for a casual lunch, a romantic dinner, or a special celebration, we promise an unforgettable dining experience.`,
      ],
      servicesSectionSubtitle: "From appetizers to desserts — every bite crafted to perfection.",
      services: [
        { title: "Dine-In Experience", description: "Enjoy our carefully curated menu in a warm, inviting atmosphere with exceptional service.", icon: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>' },
        { title: "Takeout & Delivery", description: "Enjoy ${businessName} from the comfort of your home. Order online for quick pickup or delivery.", icon: '<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>' },
        { title: "Private Events", description: "Host your next celebration with us. We cater weddings, birthdays, corporate events, and more.", icon: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>' },
        { title: "Catering Services", description: "Let us bring the feast to your event. Full-service catering for any occasion.", icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>' },
      ],
      testimonialSubtitle: "Hear from our satisfied guests.",
      testimonials: [
        { name: "Sarah M.", role: "Regular Customer", text: "The best dining experience in town! Every dish is a masterpiece. The service is impeccable and the atmosphere is simply wonderful." },
        { name: "James L.", role: "Event Host", text: "We had our anniversary dinner here and it was perfect. The staff went above and beyond to make our evening special." },
        { name: "Maria G.", role: "Food Critic", text: "An absolute gem. The fusion of traditional flavors with modern techniques creates something truly unique." },
      ],
      contactSubtitle: "Reserve your table or ask us anything.",
      address: "123 Main Street, Downtown",
      footerDescription: "Serving the finest cuisine with passion and dedication. Join us for an unforgettable dining experience.",
    }),

    retail: () => ({
      tagline: "Shop the Best, Live Your Best",
      metaDescription: `Discover amazing products at ${businessName}. Quality items, great prices, and exceptional customer service. Shop now!`,
      heroSubtitle: brandDesc || "Discover curated collections that inspire. Quality products, exceptional value.",
      aboutIntro: `${businessName} is your destination for quality products and exceptional service.`,
      aboutParagraphs: [
        `We started ${businessName} with a simple mission: to bring you the best products at the best prices. Every item in our collection is carefully selected for quality, style, and value.`,
        `Our team is passionate about helping you find exactly what you need. Whether you're shopping for yourself or looking for the perfect gift, we're here to make your experience enjoyable and effortless.`,
      ],
      servicesSectionSubtitle: "Everything you need, all in one place.",
      services: [
        { title: "Curated Collections", description: "Hand-picked items across categories — from fashion to home goods, we've got you covered.", icon: '<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>' },
        { title: "Fast Shipping", description: "Free shipping on orders over $50. Most orders arrive within 3-5 business days.", icon: '<path d="M5 17h14"/><path d="M5 12h14"/><path d="M5 7h14"/>' },
        { title: "Easy Returns", description: "Not satisfied? Return any item within 30 days for a full refund — no questions asked.", icon: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>' },
        { title: "Personal Shopping", description: "Book a personal stylist who will help you find the perfect look for any occasion.", icon: '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
      ],
      testimonialSubtitle: "See why our customers love us.",
      testimonials: [
        { name: "Emily R.", role: "Loyal Customer", text: "I love shopping at ${businessName}! The quality is always top-notch and the customer service is incredible. Highly recommend!" },
        { name: "David K.", role: "Online Shopper", text: "Fast delivery and exactly as described. This is my go-to place for gifts and treats for myself." },
        { name: "Lisa T.", role: "Fashion Blogger", text: "Their curated collections are always on-trend. I find pieces here that I can't get anywhere else." },
      ],
      contactSubtitle: "We'd love to hear from you.",
      address: "456 Market Street, Shopping District",
      footerDescription: "Your destination for quality products and exceptional service. Shop with confidence.",
    }),

    "real-estate": () => ({
      tagline: "Find Your Dream Home",
      metaDescription: `Looking for the perfect property? ${businessName} helps you find, buy, and sell real estate. Expert guidance every step of the way.`,
      heroSubtitle: brandDesc || "Expert guidance in finding, buying, and selling your perfect property.",
      aboutIntro: `${businessName} is your trusted partner in real estate.`,
      aboutParagraphs: [
        `With years of experience in the local market, ${businessName} has helped hundreds of families find their dream homes and sellers get top value for their properties. Our team knows every neighborhood, market trend, and opportunity.`,
        `We believe that real estate is about more than just transactions — it's about helping you find a place where memories are made. Let us guide you home.`,
      ],
      servicesSectionSubtitle: "Comprehensive real estate services tailored to you.",
      services: [
        { title: "Home Buying", description: "From first-time buyers to seasoned investors, we help you find the perfect property at the right price.", icon: '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
        { title: "Home Selling", description: "Maximize your property's value with our proven marketing strategy and network of qualified buyers.", icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>' },
        { title: "Property Management", description: "Stress-free property management services for landlords. We handle tenants, maintenance, and more.", icon: '<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>' },
        { title: "Market Analysis", description: "Get detailed market insights and property valuations to make informed real estate decisions.", icon: '<path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>' },
      ],
      testimonialSubtitle: "Hear from our happy homeowners.",
      testimonials: [
        { name: "Michael & Jennifer", role: "First-Time Buyers", text: "${businessName} made buying our first home a breeze! They guided us through every step and found us the perfect home within our budget." },
        { name: "Patricia W.", role: "Home Seller", text: "We sold our home in just 2 weeks thanks to their expert marketing. Got well above asking price!" },
        { name: "Robert C.", role: "Investor", text: "I've worked with many agents over the years, and ${businessName} is by far the most knowledgeable and professional." },
      ],
      contactSubtitle: "Ready to make a move? Let's talk.",
      address: "789 Oak Avenue, Real Estate Row",
      footerDescription: "Your trusted partner in real estate. Helping you find, buy, and sell properties with confidence.",
    }),

    health: () => ({
      tagline: "Your Health, Our Priority",
      metaDescription: `${businessName} provides compassionate, expert healthcare. Your wellness journey starts here. Book an appointment today.`,
      heroSubtitle: brandDesc || "Compassionate care. Expert providers. A healthier you starts here.",
      aboutIntro: `Welcome to ${businessName}, where your health and wellbeing come first.`,
      aboutParagraphs: [
        `At ${businessName}, we're committed to providing the highest quality healthcare in a warm, welcoming environment. Our team of experienced professionals combines medical expertise with genuine compassion.`,
        `We believe in treating the whole person, not just the symptoms. From preventive care to specialized treatments, we partner with you on your journey to optimal health and wellness.`,
      ],
      servicesSectionSubtitle: "Comprehensive care for every stage of life.",
      services: [
        { title: "Primary Care", description: "Routine checkups, preventive care, and management of chronic conditions — all in one place.", icon: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>' },
        { title: "Wellness Programs", description: "Personalized wellness plans including nutrition counseling, fitness guidance, and stress management.", icon: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>' },
        { title: "Specialist Referrals", description: "Coordinated care with trusted specialists. We manage your referrals and follow-up care.", icon: '<path d="M4.5 5.5L3 7l3.5 3.5"/><path d="M19.5 5.5L21 7l-3.5 3.5"/><path d="M9 17l2 2 4-4"/>' },
        { title: "Telehealth", description: "Virtual consultations from the comfort of your home. Safe, convenient, and effective.", icon: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>' },
      ],
      testimonialSubtitle: "Trusted by our community.",
      testimonials: [
        { name: "Susan D.", role: "Patient", text: "The team at ${businessName} truly cares about their patients. I've never felt more listened to and well-cared for." },
        { name: "Thomas B.", role: "Long-Term Patient", text: "After years of searching, I finally found a healthcare provider that takes my concerns seriously. Highly recommend." },
        { name: "Amanda F.", role: "New Patient", text: "From the moment I walked in, I felt welcomed. The telehealth option has been a lifesaver for my busy schedule." },
      ],
      contactSubtitle: "Book your appointment or ask us a question.",
      address: "234 Wellness Way, Medical District",
      footerDescription: "Compassionate, expert healthcare for you and your family. Your wellness journey starts here.",
    }),

    tech: () => ({
      tagline: "Innovating Tomorrow, Today",
      metaDescription: `${businessName} delivers cutting-edge technology solutions. From software development to IT consulting, we power your digital future.`,
      heroSubtitle: brandDesc || "Building the future with innovative technology solutions. From concept to deployment, we deliver.",
      aboutIntro: `${businessName} is where technology meets vision.`,
      aboutParagraphs: [
        `Founded by a team of passionate technologists, ${businessName} has been at the forefront of digital innovation. We help businesses leverage cutting-edge technology to solve complex problems and create exceptional user experiences.`,
        `Our team combines deep technical expertise with creative thinking. We don't just build software — we build solutions that transform how businesses operate and how people interact with technology.`,
      ],
      servicesSectionSubtitle: "End-to-end technology solutions for modern businesses.",
      services: [
        { title: "Software Development", description: "Custom web and mobile applications built with modern frameworks and best practices.", icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
        { title: "Cloud Solutions", description: "Scalable cloud infrastructure design, migration, and management on AWS, GCP, and Azure.", icon: '<path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>' },
        { title: "UI/UX Design", description: "User-centered design that creates intuitive, beautiful, and accessible digital experiences.", icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>' },
        { title: "IT Consulting", description: "Strategic technology advisory to help you make informed decisions and optimize your tech stack.", icon: '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/>' },
      ],
      testimonialSubtitle: "Trusted by industry leaders.",
      testimonials: [
        { name: "Alex N.", role: "CTO, FinTech Co.", text: "${businessName} transformed our digital infrastructure. Their team delivered ahead of schedule and exceeded our quality expectations." },
        { name: "Rachel K.", role: "Startup Founder", text: "Working with ${businessName} was the best decision we made. They built our entire platform from the ground up." },
        { name: "David P.", role: "Product Manager", text: "Their UI/UX work is outstanding. User engagement increased by 60% after the redesign." },
      ],
      contactSubtitle: "Let's build something great together.",
      address: "567 Innovation Drive, Tech Park",
      footerDescription: "Innovating at the intersection of technology and creativity. Let's build the future together.",
    }),

    professional: () => ({
      tagline: "Expertise You Can Trust",
      metaDescription: `${businessName} offers professional services tailored to your needs. Experienced, reliable, and dedicated to your success.`,
      heroSubtitle: brandDesc || "Professional expertise delivered with integrity. We're here to help you succeed.",
      aboutIntro: `${businessName} is built on a foundation of trust, expertise, and dedication.`,
      aboutParagraphs: [
        `With years of industry experience, ${businessName} has earned a reputation for excellence. Our team of seasoned professionals brings deep knowledge, strategic thinking, and a commitment to delivering results that matter.`,
        `We take the time to understand your unique needs and goals. Every engagement is tailored to deliver maximum value, whether you need ongoing support or project-based expertise.`,
      ],
      servicesSectionSubtitle: "Professional services designed to help you thrive.",
      services: [
        { title: "Consulting", description: "Strategic guidance from industry experts who understand your challenges and opportunities.", icon: '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/>' },
        { title: "Project Management", description: "End-to-end project management ensuring your initiatives are delivered on time and on budget.", icon: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>' },
        { title: "Training & Workshops", description: "Customized training programs to upskill your team and drive organizational growth.", icon: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>' },
        { title: "Strategic Planning", description: "Develop clear, actionable strategies that align with your vision and drive sustainable growth.", icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>' },
      ],
      testimonialSubtitle: "What our clients say about working with us.",
      testimonials: [
        { name: "Jennifer H.", role: "Business Owner", text: "The team at ${businessName} brought clarity to our strategy and helped us achieve results we didn't think were possible." },
        { name: "Mark T.", role: "CEO", text: "Their consulting transformed our operations. We saw a 40% improvement in efficiency within the first quarter." },
        { name: "Linda S.", role: "Nonprofit Director", text: "Working with ${businessName} was a fantastic experience. They truly understood our mission and delivered beyond expectations." },
      ],
      contactSubtitle: "Let's discuss how we can help.",
      address: "890 Business Blvd, Professional Center",
      footerDescription: "Professional expertise you can count on. Let's achieve great things together.",
    }),

    creative: () => ({
      tagline: "Where Creativity Comes to Life",
      metaDescription: `${businessName} brings your creative vision to life. Design, art, and innovation — all under one roof.`,
      heroSubtitle: brandDesc || "Transforming ideas into visual masterpieces. Creative solutions that captivate and inspire.",
      aboutIntro: `${businessName} is where imagination meets craftsmanship.`,
      aboutParagraphs: [
        `Creativity is at the heart of everything we do at ${businessName}. Our team of artists, designers, and creative thinkers bring fresh perspectives and bold ideas to every project.`,
        `Whether you need branding, illustration, web design, or full creative direction, we approach every project with passion and precision. Your vision, brought to life through our artistry.`,
      ],
      servicesSectionSubtitle: "Creative services that make an impact.",
      services: [
        { title: "Brand Identity", description: "Complete brand design including logos, color systems, typography, and brand guidelines.", icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>' },
        { title: "Graphic Design", description: "Stunning visuals for print and digital — from brochures to social media graphics.", icon: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/>' },
        { title: "Web Design", description: "Beautiful, responsive websites that tell your story and engage your audience.", icon: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>' },
        { title: "Photography & Video", description: "Professional photography and videography for your brand, products, and events.", icon: '<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>' },
      ],
      testimonialSubtitle: "Creativity that speaks for itself.",
      testimonials: [
        { name: "Olivia P.", role: "Marketing Director", text: "${businessName} completely reinvented our brand identity. The results have been phenomenal — our customers love the new look!" },
        { name: "Chris M.", role: "Startup Cofounder", text: "Their web design team created a site that perfectly captures our brand essence. It's beautiful, functional, and fast." },
        { name: "Nina V.", role: "Art Director", text: "I've collaborated with many creative agencies, and ${businessName} stands out for their originality and attention to detail." },
      ],
      contactSubtitle: "Let's create something beautiful together.",
      address: "123 Artisan Lane, Creative Quarter",
      footerDescription: "Transforming ideas into visual masterpieces. Let's create something extraordinary together.",
    }),
  };

  const generator = templates[industry] || templates.professional;
  return generator();
}

// === Utility functions ===

interface ColorPair {
  primary: string;
  secondary: string;
}

function extractColors(colors?: string): ColorPair {
  if (!colors) return { primary: "#6366f1", secondary: "#8b5cf6" };

  const hexMatch = colors.match(/#[0-9a-fA-F]{6}/g);
  if (hexMatch) {
    return {
      primary: hexMatch[0] || "#6366f1",
      secondary: hexMatch[1] || adjustColor(hexMatch[0]),
    };
  }

  const namedColors: Record<string, string> = {
    blue: "#3b82f6", red: "#ef4444", green: "#22c55e",
    amber: "#f59e0b", purple: "#a855f7", pink: "#ec4899",
    indigo: "#6366f1", teal: "#14b8a6", cyan: "#06b6d4",
    orange: "#f97316", yellow: "#eab308", lime: "#84cc16",
    emerald: "#10b981", violet: "#8b5cf6", fuchsia: "#d946ef",
    rose: "#f43f5e", slate: "#64748b", gray: "#6b7280",
    black: "#111827", white: "#f8fafc",
  };

  for (const [name, hex] of Object.entries(namedColors)) {
    if (colors.toLowerCase().includes(name)) {
      return { primary: hex, secondary: adjustColor(hex) };
    }
  }

  return { primary: "#6366f1", secondary: "#8b5cf6" };
}

function adjustColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const nr = Math.min(255, Math.round(r * 0.8 + 80));
  const ng = Math.min(255, Math.round(g * 0.8 + 80));
  const nb = Math.min(255, Math.round(b * 0.8 + 80));
  return `#${nr.toString(16).padStart(2, "0")}${ng.toString(16).padStart(2, "0")}${nb.toString(16).padStart(2, "0")}`;
}

function escHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getInitial(name: string): string {
  return name.charAt(0).toUpperCase();
}
