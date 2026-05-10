import AnnouncementTicker from "@/components/AnnouncementTicker";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import FeaturedCollections from "@/components/FeaturedCollections";
import LatestProducts from "@/components/LatestProducts";

export default function HomePage() {
  return (
    <>
      {/* Push below fixed navbar then show ticker */}
      <div className="pt-16">
        <AnnouncementTicker />
      </div>
      <Hero />
      <HowToOrder />
      <FeaturedCollections />
      <LatestProducts />
    </>
  );
}
