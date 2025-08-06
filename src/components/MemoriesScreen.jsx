"use client"

import { motion } from "motion/react"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCoverflow, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/pagination"

export default function MemoriesScreen({ onNext, ...motionProps }) {
    const memories = [
        { id: 1, imgSrc: "/images/1.jpg", title: "Our First Date", emoji: "💕", color: "from-pink-400 to-purple-500" },
        { id: 2, imgSrc: "/images/2.jpg", title: "That Cute Selfie", emoji: "📸", color: "from-purple-400 to-pink-500" },
        { id: 3, imgSrc: "/images/3.jpg", title: "Dancing Together", emoji: "💃", color: "from-blue-400 to-purple-500" },
        { id: 4, imgSrc: "/images/4.jpg", title: "Sunset Walks", emoji: "🌅", color: "from-orange-400 to-pink-500" },
        { id: 1, imgSrc: "/images/5.jpg", title: "Our First Date", emoji: "💕", color: "from-pink-400 to-purple-500" },
        { id: 2, imgSrc: "/images/6.jpg", title: "That Cute Selfie", emoji: "📸", color: "from-purple-400 to-pink-500" },
        { id: 3, imgSrc: "/images/7.jpg", title: "Dancing Together", emoji: "💃", color: "from-blue-400 to-purple-500" },
        { id: 4, imgSrc: "/images/8.jpg", title: "Sunset Walks", emoji: "🌅", color: "from-orange-400 to-pink-500" },
        { id: 4, imgSrc: "/images/9.jpg", title: "Sunset Walks", emoji: "🌅", color: "from-orange-400 to-pink-500" },
    ]

    return (
        <motion.div {...motionProps} className="min-h-screen flex flex-col items-center justify-center px-3 sm:px-4 py-4 sm:py-6 relative overflow-y-auto">
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-4 sm:mb-6 flex justify-center"
            >
                <div><img src="/gifs/cute.gif" alt="cute gif" className="w-24 sm:w-32 md:w-40 lg:w-48 max-w-full h-auto" /></div>
            </motion.div>

            <motion.p
                className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-6 text-center font-light break-words leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                এই স্মৃতিগুলো... তোমাকে আরও গভীরভাবে মিস করায়।<br/>
                <span className="block mt-4 italic text-pink-200">“
তোমায় হৃদ মাঝারে রাখবো, ছেড়ে দেবো না ......... 
ওরে ছেড়ে দিলে সোনার গৌর আর পাবে না...” — দ্বিজ ভূষণ</span>
            </motion.p>

            <motion.div
                className="w-full max-w-full px-2 sm:px-4 md:px-6"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.9 }}
            >
                <Swiper
                    effect={"coverflow"}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={"auto"}
                    coverflowEffect={{
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{ clickable: true }}
                    modules={[EffectCoverflow, Pagination]}
                    className="memories-swiper"
                >
                    {memories.map((memory, index) => (
                        <SwiperSlide key={memory.id + '-' + index} className="!w-48 sm:!w-60 md:!w-72 lg:!w-80 !h-56 sm:!h-64 md:!h-72 lg:!h-80">
                            <div
                                className={`w-full h-full bg-gradient-to-br ${memory.color} rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center text-white shadow-2xl relative overflow-hidden`}
                            >
                                <img src={memory.imgSrc} alt="" className="w-full h-full object-cover" />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </motion.div>

            <motion.button
                className="mt-6 sm:mt-8 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full text-sm sm:text-base md:text-lg font-semibold shadow-2xl hover:shadow-teal-500/25 transition-all w-full max-w-xs sm:max-w-none sm:w-auto"
                onClick={onNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
            >
                One Last Thing💝
            </motion.button>
        </motion.div>
    )
}
