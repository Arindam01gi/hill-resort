import { motion as Motion} from "framer-motion";

export default function HeroParallax() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <Motion.img
        // src="/images/hero.webp"
        src="https://media-cdn.tripadvisor.com/media/photo-m/1280/15/7e/81/88/wbfdc-lava-nature-resort.jpg"
        alt="Resort"
        className="absolute w-full h-full object-cover"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
      />
      <div className="relative z-10 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg">Escape to the Hills</h1>
        <p className="mt-4 text-lg">Luxury Resort Experience</p>
        <button className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl text-lg font-medium">
          Book Now
        </button>
      </div>
    </div>
  );
}
