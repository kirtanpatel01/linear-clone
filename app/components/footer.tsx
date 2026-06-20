import React from 'react';
import Container from './container';

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Intake", href: "#" },
      { label: "Plan", href: "#" },
      { label: "Build", href: "#" },
      { label: "Diffs", href: "#" },
      { label: "Monitor", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Security", href: "#" },
    ]
  },
  {
    title: "Features",
    links: [
      { label: "Asks", href: "#" },
      { label: "Agents", href: "#" },
      { label: "Coding Sessions", href: "#" },
      { label: "Customer Requests", href: "#" },
      { label: "Insights", href: "#" },
      { label: "Mobile", href: "#" },
      { label: "Integrations", href: "#" },
      { label: "Changelog", href: "#" },
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Customers", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Method", href: "#" },
      { label: "Quality", href: "#" },
      { label: "Brand", href: "#" },
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Switch", href: "#" },
      { label: "Download", href: "#" },
      { label: "Documentation", href: "#" },
      { label: "Developers", href: "#" },
      { label: "Status", href: "#" },
      { label: "Enterprise", href: "#" },
      { label: "Startups", href: "#" },
    ]
  },
  {
    title: "Connect",
    links: [
      { label: "Contact us", href: "#" },
      { label: "Community", href: "#" },
      { label: "X (Twitter)", href: "#" },
      { label: "GitHub", href: "#" },
      { label: "YouTube", href: "#" },
    ]
  }
];

const bottomLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "DPA", href: "#" },
  { label: "AUP", href: "#" }
];

function Footer() {
  return (
    <footer className='border-t border-zinc-800 bg-black/40 backdrop-blur-md'>
      <Container className='py-12'>
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-4">
          {/* Logo column */}
          <div className="md:w-1/12">
            <svg 
              className="h-5 w-5 text-white" 
              viewBox="0 0 20 20" 
              fill="currentColor"
              aria-label="Linear Logo"
            >
              <path d="M10 20a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm-5.6-4.2a7.9 7.9 0 0 0 11.2-11.2L4.4 15.8Zm-1.4-2.8a7.9 7.9 0 0 0 2.8 2.8L15.8 5.8a7.9 7.9 0 0 0-2.8-2.8L3 13Z" />
            </svg>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:flex-1 md:grid-cols-5 md:gap-x-4">
            {footerSections.map((section) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h3 className="text-sm text-zinc-200 tracking-wider font-medium">{section.title}</h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a 
                        href={link.href} 
                        className="text-[13px] text-zinc-400 transition-colors duration-150 hover:text-zinc-100"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom links */}
        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-500">
          {bottomLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="transition-colors duration-150 hover:text-zinc-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
