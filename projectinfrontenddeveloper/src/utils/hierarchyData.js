export const initialHomeSections = [
  {
    id: 'hero',
    title: 'Hero Section',
    description: 'Main banner with headline and call-to-action'
  },
  {
    id: 'features',
    title: 'Features',
    description: 'Showcase key features and benefits'
  },
  {
    id: 'testimonials',
    title: 'Testimonials',
    description: 'Customer reviews and success stories'
  },
  {
    id: 'cta',
    title: 'Call to Action',
    description: 'Final conversion section'
  },
  {
    id: 'footer',
    title: 'Footer',
    description: 'Navigation links and contact info'
  }
]

export const initialHierarchy = {
  nodes: [
    // Level 1 - Root
    {
      id: 'home',
      type: 'custom',
      data: { label: 'Home', level: 1 },
      position: { x: 0, y: 0 }
    },
    
    // Level 2 - Main Pages
    {
      id: 'about',
      type: 'custom',
      data: { label: 'About', level: 2 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'services',
      type: 'custom',
      data: { label: 'Services', level: 2 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'blog',
      type: 'custom',
      data: { label: 'Blog', level: 2 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'contact',
      type: 'custom',
      data: { label: 'Contact', level: 2 },
      position: { x: 0, y: 0 }
    },
    
    // Level 3 - Services Subpages
    {
      id: 'service-detail-1',
      type: 'custom',
      data: { label: 'Service Detail 1', level: 3 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'service-detail-2',
      type: 'custom',
      data: { label: 'Service Detail 2', level: 3 },
      position: { x: 0, y: 0 }
    },
    
    // Level 3 - Blog Subpages
    {
      id: 'blog-post-1',
      type: 'custom',
      data: { label: 'Blog Post 1', level: 3 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'blog-post-2',
      type: 'custom',
      data: { label: 'Blog Post 2', level: 3 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'author-page',
      type: 'custom',
      data: { label: 'Author Page', level: 3 },
      position: { x: 0, y: 0 }
    },
    
    // Level 3 - Contact Subpages
    {
      id: 'location-info',
      type: 'custom',
      data: { label: 'Location Info', level: 3 },
      position: { x: 0, y: 0 }
    },
    {
      id: 'support-page',
      type: 'custom',
      data: { label: 'Support Page', level: 3 },
      position: { x: 0, y: 0 }
    }
  ],
  edges: [
    // Home to Level 2 connections
    { id: 'home-about', source: 'home', target: 'about' },
    { id: 'home-services', source: 'home', target: 'services' },
    { id: 'home-blog', source: 'home', target: 'blog' },
    { id: 'home-contact', source: 'home', target: 'contact' },
    
    // Services to Level 3 connections
    { id: 'services-detail1', source: 'services', target: 'service-detail-1' },
    { id: 'services-detail2', source: 'services', target: 'service-detail-2' },
    
    // Blog to Level 3 connections
    { id: 'blog-post1', source: 'blog', target: 'blog-post-1' },
    { id: 'blog-post2', source: 'blog', target: 'blog-post-2' },
    { id: 'blog-author', source: 'blog', target: 'author-page' },
    
    // Contact to Level 3 connections
    { id: 'contact-location', source: 'contact', target: 'location-info' },
    { id: 'contact-support', source: 'contact', target: 'support-page' }
  ]
}