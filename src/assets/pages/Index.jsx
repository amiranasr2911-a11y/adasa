import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeaturedSection from "../components/FeaturedSection";
import CategoriesSection from "../components/CategoriesSection";
import LatestSection from "../components/LatestSection";
import NewsletterSection from "../components/NewsletterSection";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedSection />
      <CategoriesSection />
      <LatestSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
