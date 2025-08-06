"use client"

import { motion } from "motion/react"
import { useState, useEffect } from "react"
import Typewriter from "./Typewriter" // Adjust the import based on your file structure

export default function MissCounterScreen({ onNext, ...motionProps }) {
  const [counter, setCounter] = useState(0)
  const [showInfinity, setShowInfinity] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 9999) {
          setShowInfinity(true)
          return prev
        }
        return prev + Math.floor(Math.random() * 150) + 50
      })
    }, 80)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div {...motionProps} className="min-h-screen flex items-center justify-center text-center px-3 sm:px-4 md:px-6 py-4 sm:py-6 relative overflow-y-auto">

      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-pink-500/10 to-purple-500/10 blur-2xl"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-full w-full z-10 px-2 sm:px-4 md:px-6 space-y-4 sm:space-y-6">
        <motion.div
          className="mb-6 sm:mb-8 flex justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div><img src="/gifs/crying.gif" alt="cry gif" className="w-24 sm:w-32 md:w-40 lg:w-48 max-w-full h-auto" /></div>
        </motion.div>

        <motion.h2
          className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          তোমাকে ভীষণ মিস করি...
        </motion.h2>

        <motion.div
          className="relative mb-4 sm:mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        >
          <motion.div
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            transition={{ duration: 2 }}
          >
            {showInfinity ? "∞" : counter.toLocaleString()}
          </motion.div>
        </motion.div>

        <motion.p
          className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 font-light break-words leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>
            {showInfinity ? (
              <Typewriter
                text={`. প্রতি মুহূর্তে আমি তোমার অভাব অনুভব করি। তোমার হাসি, তোমার কথা, তোমার ছোঁয়া—সবকিছুই আমার জীবনের সুর। তুমি আমার শান্তি, আমার ভালোবাসা।\n\n“তুমি রবে নীরবে, হৃদয়ে মম...” — রবীন্দ্রনাথ ঠাকুর\n“আমার এই পথ চাওয়া তোমার জন্য...” — রবীন্দ্রনাথ ঠাকুর\n“তুমি আমার জীবনের গান...” — রবীন্দ্রনাথ ঠাকুর`}
                speed={40}
                onDone={() => {}}
              />
            ) : (
              ` বার প্রতি মুহূর্তে .......... `
            )}
          </span>
        </motion.p>

        <motion.button
          className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full text-sm sm:text-base md:text-lg font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all w-full max-w-xs sm:max-w-none sm:w-auto"
          onClick={onNext}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 7.4 }}
          disabled={!showInfinity}
        >
          Hear my heart💗
        </motion.button>
      </div>
    </motion.div>
  )
}
