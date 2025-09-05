import { Helmet } from "react-helmet-async";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: "https://media-cdn.tripadvisor.com/media/photo-s/0f/38/9f/db/lamahatta-eco-park.jpg",
    title: "Lamahatta Eco Park",
    desc: "Serenity among pine forests and prayer flags.",
  },
  {
    src: "https://www.nomadicweekends.com/wp-content/uploads/2019/02/Kalimpong-Village-Retreat-Garden-Area.jpg",
    title: "Kalimpong Village Retreat",
    desc: "A peaceful garden surrounded by hills.",
  },
  {
    src: "https://live.staticflickr.com/8380/8479783942_c6f1061247_b.jpg",
    title: "Darjeeling Hills",
    desc: "Rolling tea gardens and misty horizons.",
  },
  {
    src: "https://www.alltrails.com/_next/image?url=https%3A%2F%2Fimages.alltrails.com%2FeyJidWNrZXQiOiJhc3NldHMuYWxsdHJhaWxzLmNvbSIsImtleSI6InVwbG9hZHMvcGhvdG8vaW1hZ2UvNjgyMzcyNjkvZjRjN2E4YTdhNTgzN2U0MjU0NDZlNTU0ZjRhNTI0MDguanBnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJqcGVnIiwicmVzaXplIjp7IndpZHRoIjoxMDgwLCJoZWlnaHQiOjcwMCwiZml0IjoiY292ZXIifSwicm90YXRlIjpudWxsLCJqcGVnIjp7InRyZWxsaXNRdWFudGlzYXRpb24iOnRydWUsIm92ZXJzaG9vdERlcmluZyI6dHJ1ZSwib3B0aW1pc2VTY2FucyI6dHJ1ZSwicXVhbnRpc2F0aW9uVGFibGUiOjN9fX0%3D&w=3840&q=75",
    title: "Mountain Trails",
    desc: "Scenic treks across untouched landscapes.",
  },
  {
    src: "https://preview.redd.it/on-our-little-hike-in-the-jungles-of-kalimpong-v0-k52c1fd4m0ye1.jpg?width=640&crop=smart&auto=webp&s=41a35113d2b9cf5ec7f4f2da51f3238526e356a0",
    title: "Kalimpong Jungle",
    desc: "Wild greenery and hidden hiking paths.",
  },
  {
    src: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/206692554.webp?k=c69982510477aedb84b31d61e7f25d94dabad01b56e57f5851d13053508ca4e9&o=",
    title: "Luxury Stay",
    desc: "Experience boutique comfort in the hills.",
  },
];

export default function Gallery() {
  const cardsRef = useRef([]);
  const [lightbox, setLightbox] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // GSAP 3D scroll animations
  useEffect(() => {
    if (!cardsRef.current.length) return;

    cardsRef.current.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 120, rotateY: -15, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 30%",
            scrub: true, // smooth 3D parallax feel
          },
        }
      );
    });
  }, []);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightbox(images[index]);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(newIndex);
    setLightbox(images[newIndex]);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(newIndex);
    setLightbox(images[newIndex]);
  };

  return (
    <>
      <Helmet>
        <title>Gallery | Hill Resort</title>
        <meta
          name="description"
          content="Discover Hill Resort through breathtaking photography: gardens, mountains, and serene experiences."
        />
      </Helmet>

      {/* Hero with cinematic overlay */}
      <div
        className="relative h-[70vh] flex items-center justify-center bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${images[2].src})` }}
      >
        <div className="bg-gradient-to-b from-black/80 via-black/40 to-black/80 absolute inset-0"></div>
        <h1 className="text-6xl md:text-7xl font-extrabold text-white z-10 drop-shadow-2xl tracking-wide uppercase">
          Our Gallery
        </h1>
      </div>

      {/* Equal height grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((item, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            onClick={() => openLightbox(i)}
            className="relative group rounded-xl overflow-hidden shadow-xl cursor-pointer bg-black/20 backdrop-blur-md"
          >
            {/* Fixed height card */}
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
              />
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm opacity-80">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 animate-fadeIn"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={prevImage}
            className="absolute left-8 text-white text-5xl hover:scale-125 transition"
          >
            ‹
          </button>
          <div className="flex flex-col items-center">
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <h3 className="text-2xl font-semibold">{lightbox.title}</h3>
              <p className="text-sm opacity-80">{lightbox.desc}</p>
            </div>
          </div>
          <button
            onClick={nextImage}
            className="absolute right-8 text-white text-5xl hover:scale-125 transition"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
