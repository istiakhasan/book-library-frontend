/* eslint-disable @next/next/no-img-element */
"use client";
import { useGetCategoriesQuery } from "@/redux/api/categoryApi";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { Slider } from "antd";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ShopSidebar = ({
  categoryId,
  setsalesPriceMin,
  setsalesPriceMax,
  salesPriceMax,
  salesPriceMin
}: any) => {
  const router = useRouter();
  const { data, isLoading } = useGetCategoriesQuery({
    page: 1,
    limit: 6,
  });
  const { data: productData, isLoading: productLoading } = useGetProductsQuery({
    page: 1,
    limit: 5,
    badge: "New Arrival",
  });
  if (isLoading || productLoading) {
    return;
  }

  console.log(categoryId, "compair");

  return (
    <div className="col-lg-3">
      <aside className="shop-sidebar shop-right-sidebar">
        {/* Product Categories */}
        <div className="widget shop-widget mb-4">
          <div className="shop-widget-title">
            <h6 className="title">Product Categories</h6>
          </div>
          <div className="shop-cat-list">
            <ul className="ms-0 ps-0">
              {data?.data?.map(
                (
                  item: { label: string; products: any[]; id: any },
                  index: number
                ) => (
                  <li
                    className={`${
                      Number(categoryId) === item?.id ? "link_active" : ""
                    }`}
                    onClick={() => router.push(`/shop?category=${item?.id}`)}
                    key={index}
                  >
                    <Link href="#">{item?.label}</Link>
                    <span>{item?.products?.length || 0}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Filter By Price */}
        <div className="widget shop-widget mb-4">
          <div className="shop-widget-title">
            <h6 className="title">Filter By Price</h6>
          </div>
          <Slider
            className="custom-slider"
            range
            defaultValue={[salesPriceMin, salesPriceMax]}
            min={0}
            max={5000}
            onChange={(value) => {
              setsalesPriceMax(value[1]);
              setsalesPriceMin(value[0]);
              console.log(value, "value");
            }}
          />
        </div>

        {/* New Product */}
        <div className="widget shop-widget mb-4">
          <div className="shop-widget-title">
            <h6 className="title">NEW PRODUCT</h6>
          </div>

          {productData?.data?.map((product: any, i: any) => (
            <div className="new_product_card" key={i}>
              <li className="d-flex">
                <div className="sidebar-product-thumb">
                  <Link href={`/${product?.id}`} >
                    <img
                      src={product?.images[0]?.url}
                      alt="Slim Fit Cotton"
                      height={84}
                      width={95}
                    />
                  </Link>
                </div>
                <div className="sidebar-product-content">
                  <div className="rating">
                    {[...Array(5)].map((_, i) => (
                      <i className="fas fa-star" key={i}></i>
                    ))}
                  </div>
                  <h5>
                    <Link href="#">{product?.name}</Link>
                  </h5>
                  <span>$ {product?.salePrice}</span>
                </div>
              </li>
            </div>
          ))}
        </div>

        {/* Product Brand */}
        <div className="widget shop-widget mb-4">
          <div className="shop-widget-title">
            <h6 className="title">Product Brand</h6>
          </div>
          <div className="sidebar-brand-list">
            <ul>
              <li>
                <Link href="#">New Arrivals</Link>
              </li>
              <li>
                <Link href="#">Clothing & Accessories</Link>
              </li>
              <li className="active">
                <Link href="#">Vanam Jacket</Link>
              </li>
              <li>
                <Link href="#">Home Electronics</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar Banner Image */}
        <div className="widget">
          <div className="shop-widget-banner special-offer-banner">
            <Link href="#">
              <img
                src="https://ichef.bbci.co.uk/images/ic/1200x675/p0gl91h1.jpg"
                alt="Sidebar Banner"
                width={270}
                height={350}
              />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default ShopSidebar;
