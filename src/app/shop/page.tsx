/* eslint-disable @next/next/no-img-element */
"use client";
import Footer from "@/components/Footer";
import MobileMenuHeader from "@/components/MobileMenuHeader";
import React, { useState } from "react";
import SFHeader from "@/components/Header";
import ProductCard from "./_component/ProductCard";
import ShopSidebar from "./_component/ShopSidebar";
import ShopOffer from "./_component/ShopOffer";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { useSearchParams } from "next/navigation";
const Page = () => {
  const searchQuery = useSearchParams();
  const categoryId = searchQuery.get("category");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [salesPriceMax, setsalesPriceMax] = useState(3000);
  const [salesPriceMin, setsalesPriceMin] = useState(0);
  const [sortOption, setSortOption] = useState("Default Sorting");
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useGetProductsQuery({
    page: currentPage,
    limit: 12,
    categoryId: categoryId,
    salesPriceMax,
    salesPriceMin
  });

  if (isLoading) return null;

  const totalPages = Math.ceil(data?.meta?.total / 12 || 1);

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages;
  };
  return (
    <div>
      <MobileMenuHeader />
      <SFHeader />
      {/* breadcrum start */}
      {/* <section className="common_page_header d-flex align-items-center justify-content-center flex-column">
        <h2>SMART SHOP</h2>
        <p>
          Home <span className="dot mx-2"></span>
          <span className="cm_color_login fw-bold">Shop Right Sidebar</span>
        </p>
      </section> */}
      {/* breadcrum start */}

      <section className="row container px-0 pt-5 mx-auto pb-5">
        <div style={{height:"fit-content"}} className="col-lg-9 position-sticky top-0">
          <div className="row">
            <div className="col-md-12">
              <div className="d-md-flex align-items-center justify-content-between shop-top-meta mb-3">
                <p className="show-result">
                  Showing Products 1-12 Of 10 Result
                </p>
                <div className="shop-meta-right justify-content-start justify-content-md-end">
                  <ul>
                    <li
                      className={viewMode === "grid" ? "active" : ""}
                      onClick={() => setViewMode("grid")}
                      style={{ cursor: "pointer" }}
                    >
                      <i
                        className="ri-layout-grid-line"
                        style={{ fontSize: 32 }}
                      ></i>
                    </li>
                    <li
                      className={viewMode === "list" ? "active" : ""}
                      onClick={() => setViewMode("list")}
                      style={{ cursor: "pointer" }}
                    >
                      <i
                        className="ri-list-check-2"
                        style={{ fontSize: 32 }}
                      ></i>
                    </li>
                  </ul>
                  <form action="#">
                    <select
                      className="custom-select px-4"
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                    >
                      <option>Default Sorting</option>
                      <option>Free Shipping</option>
                      <option>Best Match</option>
                      <option>Newest Item</option>
                      <option>Size A - Z</option>
                    </select>
                  </form>
                </div>
              </div>
            </div>

            {data?.data?.map((item: any) => (
              <div key={item} className="col-lg-3 col-md-6 col-12  pb-4 mb-3">
                <ProductCard key={item} item={item} />
              </div>
            ))}

            {/* pagination coponent */}
            <div className="col-12  pb-4 mb-3">
              <div className="pagination-wrap">
                <ul>
                  <li className={`prev ${currentPage === 1 ? "disabled" : ""}`}>
                    <a
                      href="#"
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                    >
                      <i className="fas fa-long-arrow-alt-left"></i> Prev
                    </a>
                  </li>

                  {getPageNumbers().map((page, index) => (
                    <li
                      key={index}
                      className={
                        page === currentPage
                          ? "active"
                          : page === "..."
                          ? "dots"
                          : ""
                      }
                    >
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (page !== "...") setCurrentPage(page as number);
                        }}
                      >
                        {page}
                      </a>
                    </li>
                  ))}

                  <li
                    className={`next ${
                      currentPage === totalPages ? "disabled" : ""
                    }`}
                  >
                    <a
                      href="#"
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                    >
                      Next <i className="fas fa-long-arrow-alt-right"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <ShopSidebar
          categoryId={categoryId}
          setsalesPriceMin={setsalesPriceMin}
          setsalesPriceMax={setsalesPriceMax}
          salesPriceMax={salesPriceMax}
          salesPriceMin={salesPriceMin}
        />
      </section>

      <ShopOffer />
      <Footer />
    </div>
  );
};

export default Page;
