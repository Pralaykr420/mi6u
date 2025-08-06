"use client"

import { motion } from "motion/react"
import { useEffect, useState } from "react"

export default function MessageScreen({ onNext, ...motionProps }) {
    const [displayText, setDisplayText] = useState("")
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isTyping, setIsTyping] = useState(true)

    const message =
        `প্রিয়তমা, এই অনন্ত আকাশের প্রতিটি তারা যেন তোমার নামই আমার কানে ফিসফিস করে। চাঁদও একা হয়ে পড়ে, যখন তোমার হাসির দীপ্তি তার আলোকে হার মানায়। দূরত্ব কেবলই সংখ্যা, কারণ তুমি আমার হৃদয়ের সবকিছু। অন্ধকার রাতের মাঝে তুমি আমার একমাত্র রোদ্দুর, ঝড়ের সমুদ্রে আমার নোঙর। আমি তোমায় ভালোবাসি, সমস্ত তারার চেয়েও বেশি।\n\n“যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে...” — রবীন্দ্রনাথ ঠাকুর\n\n“তুমি রবে নীরবে, হৃদয়ে মম, তুমি মমি হবে স্মৃতি-সুধা...” — রবীন্দ্রনাথ ঠাকুর\n\n“আমার এই পথ চাওয়াতেই আনন্দ, এই চোখে দেখা স্বপ্নে...” — রবীন্দ্রনাথ ঠাকুর\n\n“বলো কে তোমায় ভালোবাসিয়াছে, তারে আমি করি প্রণাম...” — রবীন্দ্রনাথ ঠাকুর`

    useEffect(() => {
        if (currentIndex < message.length) {
            const timer = setTimeout(() => {
                setDisplayText((prev) => prev + message[currentIndex])
                setCurrentIndex((prev) => prev + 1)
            }, 30)
            return () => clearTimeout(timer)
        } else {
            setIsTyping(false)
        }
    }, [currentIndex, message])

    return (
        <motion.div {...motionProps} className="min-h-screen flex items-center justify-center px-3 sm:px-4 md:px-6 py-4 sm:py-6 relative overflow-y-auto">
            <div className="max-w-full w-full text-center z-10 px-2 sm:px-4 md:px-6 space-y-4 sm:space-y-6">
                <motion.div
                    className="mb-6 sm:mb-8 flex justify-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div><img src="/gifs/writing.gif" alt="writing gif" className="w-24 sm:w-32 md:w-40 lg:w-48 max-w-full h-auto" /></div>
                </motion.div>

                <motion.div
                    className="bg-gray-950/50 backdrop-blur-md border border-pink-500/10 rounded-xl sm:rounded-2xl md:rounded-3xl p-3 sm:p-4 md:p-6 lg:p-8 shadow-2xl max-h-[70vh] overflow-y-auto"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white leading-relaxed font-light break-words">
                        {displayText}
                        {isTyping && (
                            <motion.span
                                className="inline-block w-0.5 h-5 sm:h-6 bg-pink-400 ml-1"
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                            />
                        )}
                    </p>
                </motion.div>

                {!isTyping && (
                    <motion.button
                        className="mt-4 sm:mt-6 bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full text-sm sm:text-base md:text-lg font-semibold shadow-2xl hover:shadow-orange-500/25 transition-all w-full max-w-xs sm:max-w-none sm:w-auto"
                        onClick={onNext}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        Our Memories📸
                    </motion.button>
                )}
            </div>
        </motion.div>
    )
}
