/* eslint-disable @next/next/no-img-element */
// components/BlogSection.tsx
import React from "react";

const blogData = [
  {
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty.jpg/1280px-24701-nature-natural-beauty.jpg",
    category: "Fashion",
    title: "Clothes Retail KPIs 2021 Guide for Clothes Executives.",
    date: "By Mr Admin / Apr 06, 2022",
  },
  {
    img: "https://i.pinimg.com/736x/84/ba/64/84ba64190cafb91bad0314858dadd44f.jpg",
    category: "Fashion",
    title: "Clothes Retail KPIs 2021 Guide for Clothes Executives.",
    date: "By Mr Admin / Apr 06, 2022",
  },
  {
    img: "https://img.freepik.com/free-vector/gradient-single-s-day-sale-background_23-2149110000.jpg",
    category: "Fashion",
    title: "Clothes Retail KPIs 2021 Guide for Clothes Executives.",
    date: "By Mr Admin / Apr 06, 2022",
  },
  {
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty.jpg/1280px-24701-nature-natural-beauty.jpg",
    category: "Fashion",
    title: "Clothes Retail KPIs 2021 Guide for Clothes Executives.",
    date: "By Mr Admin / Apr 06, 2022",
  },
];

const BlogSection: React.FC = () => {
  return (
    <section className="row cm_box mx-0">
      <div className="col-md-12">
        <div className="common_slider_heading">
          <h2 className="mb-0">Latest News & Blogs</h2>
          <a href="#">See more</a>
        </div>
      </div>

      {blogData.map((blog, index) => (
        <div className="col-md-3 px-0" key={index}>
          <div className="blog_card p-2">
            <div className="blog_image_wraper">
              <img src={blog.img} alt={blog.title} />
            </div>
            <p className="sub_title">{blog.category}</p>
            <h2 className="blog_title">{blog.title}</h2>
            <p className="blog_date">{blog.date}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default BlogSection;
