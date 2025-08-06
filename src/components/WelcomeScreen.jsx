"use client"

import { motion } from "motion/react"

export default function WelcomeScreen({ onNext, ...motionProps }) {
    return (
        <motion.div {...motionProps} className="min-h-screen flex items-center justify-center text-center px-3 sm:px-4 md:px-6 py-4 sm:py-6 relative overflow-y-auto">
            <div className="max-w-xs sm:max-w-md md:max-w-2xl w-full z-10 space-y-4 sm:space-y-6">
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3}}
                    className="mb-6 sm:mb-8 flex justify-center"
                >
                    <div><img src="/gifs/hey.gif" alt="hey gif" className="w-24 sm:w-32 md:w-40 lg:w-48 max-w-full h-auto" /></div>
                </motion.div>

                <motion.h1
                    className="text-lg sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl py-1 font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    প্রিয়তমা, তুমি যে কতটা সুন্দর, তা ভাষায় প্রকাশ করা যায় না।
                </motion.h1>

                <motion.p
                    className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 font-light leading-relaxed"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    জানো, তোমাকে কতটা মিস করি? প্রতিটি নিঃশ্বাসে, প্রতিটি মুহূর্তে শুধু তোমার কথা মনে পড়ে।<br/>
                    <span className="block mt-4 italic text-pink-200">“তুমি রবে নীরবে, হৃদয়ে মম...” — রবীন্দ্রনাথ ঠাকুর</span>
                </motion.p>

                <motion.div
                    className="space-y-4"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    <motion.button
                        className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full text-sm sm:text-base md:text-lg font-semibold shadow-2xl hover:shadow-pink-500/25 transition-all relative overflow-hidden w-full max-w-xs sm:max-w-none sm:w-auto"
                        onClick={onNext}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className="relative z-10">Open My Heart 💕</span>
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    )
}
