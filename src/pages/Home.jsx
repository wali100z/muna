import HeroSection from "../components/HeroSection";
import WhoAreWe from "../components/WhoAreWe";
import AnimatedFoodSlider from "../components/AnimatedFoodSlider"; // ✅ default import
import MapSection from "../components/MapSection";
import Footer from "../components/Footer"; // ✅ default import

function Home() {
  return (
    <>
      <HeroSection />
      <WhoAreWe />
      <AnimatedFoodSlider />
      <MapSection />
      <Footer />
    </>
  );
}

export default Home;
