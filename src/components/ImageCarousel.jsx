import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { motion as Motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ImageCarousel() {
  const slides = [
    {
      src: "/images/room1.webp",
      title: "Luxury Rooms",
      desc: "Wake up to golden sunrises, crisp mountain air, and the gentle sound of nature.",
    },
    {
      src: "/images/room2.webp",
      title: "Fine Dining",
      desc: "Savor local flavors with gourmet twists, surrounded by breathtaking views.",
    },
    {
      src: "/images/room3.webp",
      title: "Infinity Views",
      desc: "Watch the mist roll over endless hills — a view that stays with you forever.",
    },
    {
      src: "https://media-cdn.tripadvisor.com/media/photo-s/0f/38/9f/db/lamahatta-eco-park.jpg",
      title: "Eco Park Strolls",
      desc: "Breathe in fresh pine scents while wandering serene nature trails.",
    },
    {
      src: "https://www.nomadicweekends.com/wp-content/uploads/2019/02/Kalimpong-Village-Retreat-Garden-Area.jpg",
      title: "Secret Gardens",
      desc: "Lose yourself in peaceful gardens, vibrant with colors and life.",
    },
    {
      src: "https://live.staticflickr.com/8380/8479783942_c6f1061247_b.jpg",
      title: "Darjeeling Horizons",
      desc: "Sip tea while gazing at rolling hills fading into the horizon.",
    },
  ];

  const swiperRef = useRef(null);

  // GSAP animations on slide change
  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = swiperRef.current.swiper;

    swiper.on("slideChangeTransitionStart", () => {
      gsap.fromTo(
        ".slide-content",
        { opacity: 0, y: 50, rotateY: -15 },
        { opacity: 1, y: 0, rotateY: 0, duration: 1, ease: "power3.out", stagger: 0.2 }
      );
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Pagination]}
        spaceBetween={50}
        slidesPerView={1}
        loop
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="pb-16"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <Motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              {/* Background Image */}
              <img
                src={slide.src}
                alt={slide.title}
                className="w-full h-[600px] object-cover transform group-hover:scale-110 transition duration-1000"
              />

              {/* Text Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-10 text-white slide-content">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 font-serif tracking-wide">
                  {slide.title}
                </h2>
                <p className="max-w-2xl text-lg md:text-xl opacity-90 font-light leading-relaxed">
                  {slide.desc}
                </p>
              </div>
            </Motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
