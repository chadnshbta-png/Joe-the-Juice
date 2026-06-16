import SmoothScroll from "@/components/SmoothScroll";
import FramesProvider from "@/components/FramesProvider";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import RevealManager from "@/components/RevealManager";
import Hero from "@/components/Hero";
import BrandStatement from "@/components/BrandStatement";
import PopularProducts from "@/components/PopularProducts";
import AppPromo from "@/components/AppPromo";
import MenuShowcase from "@/components/MenuShowcase";
import StoreLocator from "@/components/StoreLocator";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Joe & The Juice",
  description:
    "Fresh juices, shakes, coffee and sandwiches. A vibrant experience that blends taste and energy.",
  servesCuisine: ["Juice", "Coffee", "Sandwiches", "Healthy"],
  url: "https://www.joejuice.com/",
  image: "https://www.joejuice.com/logo/Logo.svg",
  priceRange: "$$",
  acceptsReservations: false,
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SmoothScroll />
      <FramesProvider>
        <Preloader />
        <Navbar />
        <RevealManager />
        <main id="top">
          <Hero />
          <BrandStatement />
          <PopularProducts />
          <AppPromo />
          <MenuShowcase />
          <StoreLocator />
        </main>
        <Footer />
      </FramesProvider>
    </>
  );
}
