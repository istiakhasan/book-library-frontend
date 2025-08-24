"use client";
import Footer from "@/components/Footer";
import SFHeader from "@/components/Header";
import ProductSection from "@/components/ProductSectionCarousel";
import NewArrivalSlider from "@/components/NewArraivalSlider";
import TrendingSlider from "@/components/TrendingSlider";
import TopRatedSlider from "@/components/TopRatedSlider";
import LiveWatch from "@/components/LiveWatch";
import BlogSection from "@/components/BlogSection";
import MobileMenuHeader from "@/components/MobileMenuHeader";
export default function Home() {
  return (
    <div>
      <MobileMenuHeader />
      <SFHeader />
      <div className="bg-[#fefcfc]">
      <ProductSection />
      <NewArrivalSlider />
      <TrendingSlider />
      <TopRatedSlider />
      <LiveWatch />
      <BlogSection />
      </div>
      <Footer />
    </div>
  );
}
