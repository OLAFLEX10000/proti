"use client"

import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import Lightbox from "yet-another-react-lightbox"
import Video from "yet-another-react-lightbox/plugins/video"
import { motion, Variants } from "framer-motion"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "yet-another-react-lightbox/styles.css"

export type MediaItem = {
  type: "image" | "video"
  src: string
  title?: string
  category?: string
  poster?: string
}

interface GalleryProps {
  media: MediaItem[]
}

export function Gallery({ media }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const categories = ["All", ...Array.from(new Set(media.map((item) => item.category || "Others")))]
  const filteredMedia =
    activeCategory === "All"
      ? media
      : media.filter((item) => item.category === activeCategory)

  const buttonVariants: Variants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  }

  const slideVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  }

  return (
    <section className="py-10 bg-background">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Gallery
      </motion.h2>

      {/* Category Filter */}
      <div className="flex justify-center mb-6 space-x-4">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            className={`px-4 py-2 rounded-full font-semibold ${
              activeCategory === cat
                ? "bg-red-600 text-white"
                : "bg-red-100 text-red-700 hover:bg-red-200"
            } transition`}
            onClick={() => setActiveCategory(cat)}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: true }}
        loop
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {filteredMedia.map((item, index) => (
          <SwiperSlide key={index}>
            <motion.div
              className="relative rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => {
                setCurrentIndex(index)
                setLightboxOpen(true)
              }}
              initial="hidden"
              animate="visible"
              variants={slideVariants}
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
              ) : (
                <video
                  src={item.src}
                  poster={item.poster}
                  className="w-full h-64 object-cover"
                  muted
                  playsInline
                  controls
                />
              )}
              {item.title && (
                <div className="absolute bottom-0 left-0 w-full bg-red-600/70 text-white text-sm py-1 px-2">
                  {item.title}
                </div>
              )}
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        index={currentIndex}
        close={() => setLightboxOpen(false)}
        slides={filteredMedia.map((item) =>
          item.type === "video"
            ? { type: "video" as const, sources: [{ src: item.src, type: "video/mp4" }] }
            : { src: item.src }
        )}
        plugins={[Video]}
      />
    </section>
  )
}
