"use client"

import { motion } from "motion/react"
import { useState, useEffect } from "react"

export default function FinalScreen({ ...motionProps }) {
    const [displayText, setDisplayText] = useState("")
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isTyping, setIsTyping] = useState(true)

    const finalMessage =
        "মাইলের পর মাইল দূরে থেকেও, তোমার কথাই শুধু মনে পড়ে। প্রতিটি মুহূর্ত তোমাকে ছাড়া অসম্পূর্ণ। তোমার হাসি, তোমার কণ্ঠ, তোমার উপস্থিতি—সবকিছুই আমার শান্তি। দূরত্ব যতই হোক, তুমি আমার হৃদয়ে চিরকাল থাকো। তোমাকে আবার জড়িয়ে ধরার অপেক্ষায় আছি। যতদিন না দেখা হয়, জানো... তোমাকে আমি ভাষায় প্রকাশের বাইরে মিস করি।\n\n\"তুমি রবে নীরবে, হৃদয়ে মম...\" — রবীন্দ্রনাথ ঠাকুর\n\"যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে...\" — রবীন্দ্রনাথ ঠাকুর\n\"আমার হৃদয় যাহা চায়, তুমি তাই...\" — রবীন্দ্রনাথ ঠাকুর"

    useEffect(() => {
        const timer = setTimeout(() => {
            if (currentIndex < finalMessage.length) {
                setDisplayText((prev) => prev + finalMessage[currentIndex])
                setCurrentIndex((prev) => prev + 1)
            } else {
                setIsTyping(false)
            }
        }, 30)
        return () => clearTimeout(timer)
    }, [currentIndex, finalMessage])

    return (
        <motion.div {...motionProps} className="min-h-screen flex items-center justify-center text-center px-3 sm:px-4 md:px-6 py-4 sm:py-6 relative overflow-y-auto">

            <div className="max-w-full w-full z-10 px-2 sm:px-4 md:px-6 space-y-4 sm:space-y-6">
                <motion.div
                    className="mb-6 sm:mb-8 flex justify-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div>
                        <img src="/gifs/us.gif" alt="us gif" className="w-24 sm:w-32 md:w-40 lg:w-48 max-w-full h-auto" />
                    </div>
                </motion.div>

                <motion.h2
                    className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    Forever Yours
                </motion.h2>

                <motion.div
                    className="bg-gray-950/50 backdrop-blur-md border border-pink-500/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-2xl max-h-[60vh] overflow-y-auto"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <p className="text-xs sm:text-sm md:text-base text-white leading-relaxed font-light break-words">
                        {displayText}
                        {isTyping && (
                            <motion.span
                                className="inline-block w-0.5 h-6 bg-pink-400 ml-1"
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                            />
                        )}
                    </p>
                </motion.div>
            </div>
        </motion.div>
    )
}
