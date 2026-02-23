// ============================================================
// KIM ENGINEERING - CMS CONFIGURATION FILE
// ============================================================
// Your client can edit this file to change all website content
// No React knowledge needed - just edit the text between quotes!
// ============================================================

export const siteConfig = {
  // Company Info
  company: {
    name: "Kim Engineering",
    tagline: "Designing Dreams, Building Reality",
    description: "Premium house design and structural engineering services for modern living.",
    email: "hello@kimengineering.com",
    phone: "+1 (555) 123-4567",
    address: "123 Design Street, Architecture City, AC 12345",
    founded: "2015",
    projectsCompleted: "250+",
    happyClients: "180+",
    awards: "15",
  },

  // Navigation
  navigation: {
    logo: "Kim Engineering",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // Hero Section
  hero: {
    headline: "Transforming Visions Into",
    headlineHighlight: "Architectural Masterpieces",
    subheadline: "From concept to blueprint, we craft exceptional house designs that blend innovation with timeless elegance. Your dream home starts here.",
    ctaPrimary: "View Our Projects",
    ctaSecondary: "Get a Free Consultation",
    stats: [
      { value: "250+", label: "Projects Completed" },
      { value: "9+", label: "Years Experience" },
      { value: "180+", label: "Happy Clients" },
      { value: "15", label: "Design Awards" },
    ],
  },

  // Services Section
  services: {
    title: "Our Services",
    subtitle: "Comprehensive engineering solutions for your dream home",
    description: "We offer end-to-end services from initial concept to final construction documents, ensuring every detail of your vision comes to life.",
    items: [
      {
        icon: "Home",
        title: "Custom House Design",
        description: "Bespoke residential designs tailored to your lifestyle, preferences, and budget. From modern minimalism to classic elegance.",
        features: ["3D Visualization", "Floor Plans", "Elevations", "Interior Layouts"],
      },
      {
        icon: "Building2",
        title: "Structural Engineering",
        description: "Expert structural analysis and engineering to ensure your home is safe, durable, and built to last for generations.",
        features: ["Load Analysis", "Foundation Design", "Beam & Column Plans", "Seismic Design"],
      },
      {
        icon: "Ruler",
        title: "Renovation & Extensions",
        description: "Transform your existing space with thoughtful renovations and seamless additions that enhance functionality and value.",
        features: ["Space Planning", "Structural Updates", "Modern Upgrades", "Permit Handling"],
      },
      {
        icon: "FileCheck",
        title: "Permit & Documentation",
        description: "Complete permit acquisition and documentation services to navigate regulations and get your project approved faster.",
        features: ["Building Permits", "Zoning Analysis", "Code Compliance", "Technical Drawings"],
      },
      {
        icon: "Palette",
        title: "Interior Design",
        description: "Stunning interior spaces that reflect your personality while maximizing comfort, flow, and aesthetic appeal.",
        features: ["Material Selection", "Lighting Design", "Furniture Layout", "Color Schemes"],
      },
      {
        icon: "Trees",
        title: "Landscape Integration",
        description: "Harmonious outdoor spaces that complement your home's architecture and create inviting environments.",
        features: ["Garden Design", "Hardscaping", "Outdoor Living", "Sustainable Solutions"],
      },
    ],
  },

  // Projects Section
  projects: {
    title: "Featured Projects",
    subtitle: "Explore our portfolio of exceptional residential designs",
    description: "Each project represents a unique collaboration with our clients, resulting in homes that are as functional as they are beautiful.",
    items: [
      {
        title: "The Horizon Residence",
        category: "Modern Villa",
        location: "Beverly Hills, CA",
        description: "A stunning 5-bedroom modern villa featuring floor-to-ceiling glass walls, infinity pool, and sustainable design elements.",
        stats: { sqft: "6,500", beds: "5", baths: "6", year: "2023" },
        image: "horizon-residence",
      },
      {
        title: "Oakwood Manor",
        category: "Classic Estate",
        location: "Greenwich, CT",
        description: "Timeless colonial estate with contemporary amenities, featuring a grand entrance, formal gardens, and carriage house.",
        stats: { sqft: "8,200", beds: "6", baths: "7", year: "2022" },
        image: "oakwood-manor",
      },
      {
        title: "Seaside Retreat",
        category: "Coastal Home",
        location: "Malibu, CA",
        description: "Beachfront sanctuary with panoramic ocean views, open-concept living, and seamless indoor-outdoor transitions.",
        stats: { sqft: "4,800", beds: "4", baths: "5", year: "2023" },
        image: "seaside-retreat",
      },
      {
        title: "Urban Loft House",
        category: "Contemporary",
        location: "Austin, TX",
        description: "Industrial-chic residence in the heart of the city, featuring exposed beams, steel accents, and rooftop terrace.",
        stats: { sqft: "3,200", beds: "3", baths: "3", year: "2024" },
        image: "urban-loft",
      },
      {
        title: "Mountain View Estate",
        category: "Rustic Modern",
        location: "Aspen, CO",
        description: "Alpine-inspired home blending natural materials with modern luxury, featuring dramatic mountain views and ski access.",
        stats: { sqft: "7,000", beds: "5", baths: "6", year: "2022" },
        image: "mountain-view",
      },
      {
        title: "Garden Pavilion",
        category: "Eco-Friendly",
        location: "Portland, OR",
        description: "Sustainable living at its finest with solar integration, green roof, and organic gardens throughout the property.",
        stats: { sqft: "3,800", beds: "3", baths: "4", year: "2023" },
        image: "garden-pavilion",
      },
    ],
  },

  // About Section
  about: {
    title: "About Kim Engineering",
    subtitle: "Passionate about creating spaces that inspire",
    description: "Founded in 2015, Kim Engineering has grown from a small design studio to a full-service engineering firm dedicated to transforming how people live. We believe every home should be a reflection of its inhabitants - functional, beautiful, and uniquely personal.",
    mission: "To design and engineer exceptional residential spaces that enhance quality of life while respecting the environment and community.",
    vision: "To be the most trusted name in residential engineering, known for innovation, integrity, and impeccable craftsmanship.",
    values: [
      { title: "Innovation", description: "Pushing boundaries while respecting timeless principles" },
      { title: "Integrity", description: "Transparent processes and honest communication always" },
      { title: "Craftsmanship", description: "Obsessive attention to every detail, every time" },
      { title: "Sustainability", description: "Designing for the future, not just the present" },
    ],
    team: [
      {
        name: "Kim Anderson",
        role: "Founder & Lead Engineer",
        bio: "15+ years of experience in structural engineering and residential design. MIT graduate and licensed PE.",
      },
      {
        name: "Sarah Chen",
        role: "Design Director",
        bio: "Award-winning architect specializing in modern residential design. Harvard GSD alumna.",
      },
      {
        name: "Marcus Williams",
        role: "Project Manager",
        bio: "Expert in bringing complex projects to life on time and within budget.",
      },
    ],
  },

  // Contact Section
  contact: {
    title: "Let's Build Your Dream",
    subtitle: "Ready to start your project? We'd love to hear from you.",
    description: "Whether you have a clear vision or just the seed of an idea, our team is here to guide you through every step of the journey.",
    form: {
      nameLabel: "Your Name",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      projectTypeLabel: "Project Type",
      projectTypeOptions: [
        "New Home Design",
        "Renovation",
        "Extension",
        "Structural Engineering",
        "Interior Design",
        "Other",
      ],
      messageLabel: "Tell Us About Your Project",
      submitButton: "Send Message",
      successMessage: "Thank you! We'll be in touch within 24 hours.",
    },
    info: {
      title: "Get in Touch",
      items: [
        { icon: "Mail", label: "Email", value: "hello@kimengineering.com" },
        { icon: "Phone", label: "Phone", value: "+1 (555) 123-4567" },
        { icon: "MapPin", label: "Office", value: "123 Design Street, Architecture City, AC 12345" },
        { icon: "Clock", label: "Hours", value: "Mon - Fri: 9AM - 6PM" },
      ],
    },
  },

  // Footer
  footer: {
    tagline: "Designing dreams, building reality since 2015.",
    quickLinks: ["Home", "Services", "Projects", "About", "Contact"],
    services: ["House Design", "Structural Engineering", "Renovations", "Permits", "Interior Design"],
    social: {
      instagram: "#",
      linkedin: "#",
      facebook: "#",
      twitter: "#",
    },
    copyright: "© 2024 Kim Engineering. All rights reserved.",
  },
};

export type SiteConfig = typeof siteConfig;
