import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import CakeBookingSection from "@/components/CakeBookingSection";
import ReservationSection from "@/components/ReservationSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <MenuSection />
      <CakeBookingSection />
      <ReservationSection />
      <AboutSection />
      <Footer />
      <CartDrawer />
    </div>
  );
};

export default Index;
