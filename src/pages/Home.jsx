import HeroParallax from "../components/HeroParallax";
import ImageCarousel from "../components/ImageCarousel";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Hill Resort | Luxury Stay</title>
        <meta name="description" content="Escape to the Hills – Enjoy luxury, peace, and adventure at Hill Resort." />
      </Helmet>
      <HeroParallax />
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Welcome to Hill Resort</h2>
        <p className="text-lg text-gray-600">A peaceful luxury escape surrounded by mountains and nature.</p>
      </section>
      <section className="py-20 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Guest Experiences</h2>
        <ImageCarousel />
      </section>
    </>
  );
}
