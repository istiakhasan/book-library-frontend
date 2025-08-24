/* eslint-disable @next/next/no-img-element */
// components/Footer.tsx
import React from "react";

const footerData = [
  {
    title: "POPULAR CATEGORIES",
    links: ["Fashion", "Electronic", "Cosmetic", "Health", "Watches"],
  },
  {
    title: "PRODUCTS",
    links: ["Prices Drop", "New Products", "Best Sales", "Contact Us", "Sitemap"],
  },
  {
    title: "OUR COMPANY",
    links: [
      { label: "Delivery", href: "#" },
      { label: "Privecy Policy", href: "privecypolicy.html" },
      { label: "Terms And Conditions", href: "#" },
      { label: "About Us", href: "#" },
      { label: "Secure Payment", href: "#" },
    ],
  },
  {
    title: "SERVICES",
    links: ["Prices Drop", "New Products", "Best Sales", "Contact Us", "Sitemap"],
  },
  {
    title: "CONTACT",
    contacts: [
      {
        iconClass: "fa-solid fa-location-dot me-1 fs-5",
        text: "419 State 414 Rte Beaver Dams, New York(NY), 14812, USA",
      },
      {
        iconClass: "fa-solid fa-phone me-1 fs-5",
        text: "(607) 936-8058",
      },
      {
        iconClass: "fa-regular fa-envelope fs-5 me-1",
        text: "Example@Gmail.Com",
      },
    ],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="mb-md-0 pb-md-0">
      <section className="footer_category_section container-fluid">
        {footerData.map((section:any, idx:any) => (
          <div key={idx}>
            <div className="footer_category_card">
              <h2 className="footer_category_title">{section.title}</h2>

              {"links" in section &&
                section.links.map((link: any, i:any) =>
                  typeof link === "string" ? (
                    <a href="#" key={i}>
                      {link}
                    </a>
                  ) : (
                    <a href={link.href} key={i}>
                      {link.label}
                    </a>
                  )
                )}

              {"contacts" in section &&
                section?.contacts.map((contact:any, i:any) => (
                  <a href="#" className="mb-2 d-flex align-items-start" key={i}>
                    <i className={contact.iconClass}></i>
                    {contact.text}
                  </a>
                ))}
            </div>
          </div>
        ))}
      </section>

      <div className="footer_bottom pb-5 pb-lg-3 container-fluid mt-5 d-flex flex-wrap gap-3 align-items-center justify-content-between flex-row-reverse">
        <img
          src="http://ecommerce.akwebsolutions.net/front/assets/images/payment.png"
          alt="Payment Methods"
        />
        <p className="copyrith_content mx-auto mx-lg-0 mt-1 mb-0">
          Copyright © SindhuPlaza All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
