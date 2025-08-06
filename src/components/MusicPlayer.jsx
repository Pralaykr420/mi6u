"use client"

import { useRef, useEffect } from "react"

export default function MusicPlayer({ isPlaying, onPlayPause }) {
    const audioRef = useRef(null)

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5; // Adjust the song volume here
            if (isPlaying) {
                audioRef.current.play().catch(() => {
                  // Some browsers block autoplay, so you may need user interaction
                })
            } else {
                audioRef.current.pause()
            }
        }
    }, [isPlaying])

    return (
        <div className="flex items-center gap-2">
            <button
                onClick={onPlayPause}
                className="bg-pink-500/20 backdrop-blur-md border border-pink-500/30 rounded-full p-2 text-pink-300 hover:text-pink-100 hover:bg-pink-500/30 transition-all"
            >
                {isPlaying ? "🔊" : "🔇"}
            </button>
            <audio ref={audioRef} loop>
                <source src="/audio/bg.mp3" type="audio/mpeg" />
            </audio>
        </div>
    )
}