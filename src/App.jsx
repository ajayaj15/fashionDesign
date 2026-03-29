import Header from "./components/Header";
import Hero from "./components/Hero";
import CategoryGrid from "./components/CategoryGrid";
import CollectionShowcase from "./components/CollectionShowcase";
import ProductGrid from "./components/ProductGrid";
import StorySection from "./components/StorySection";
import TestimonialStrip from "./components/TestimonialStrip";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import {
  categories,
  featuredProducts,
  spotlightCollections,
  testimonials
} from "./data/storeData";

export default function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <CategoryGrid items={categories} />
        <CollectionShowcase items={spotlightCollections} />
        <ProductGrid items={featuredProducts} />
        <StorySection />
        <TestimonialStrip items={testimonials} />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
