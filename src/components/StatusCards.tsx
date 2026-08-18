"use client"

import React, { useEffect, useState } from "react"
import { Github, Music, History } from "lucide-react"
import { createClient } from "@supabase/supabase-js"
import { useLanguage } from "./LanguageContext"

// Supabase Configuration
const SUPABASE_URL = 'https://fanuydbddgfejaxmdubw.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZhbnV5ZGJkZGdmZWpheG1kdWJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzOTIzODUsImV4cCI6MjA4Njk2ODM4NX0.uvzWXvcMHZKdgL1fUMCOM10zmVG0cf6smdVJ2g8IWD4'
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export const StatusCards = () => {
  const { t } = useLanguage()
  const [spotifyData, setSpotifyData] = useState<any>(null)
  const [isLive, setIsLive] = useState(false)

  const DISCORD_ID = "1367092216001986605"

  useEffect(() => {
    const syncMusic = async () => {
      try {
        // 1. Fetch live data from Lanyard
        const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`)
        const json = await res.json()

        if (json.success && json.data.spotify) {
          const live = json.data.spotify
          setSpotifyData(live)
          setIsLive(true)

          // 2. Save current song to Supabase
          await supabase.from('recently_played').upsert({
            id: 'last_song', 
            song_name: live.song,
            artist_name: live.artist,
            album_art: live.album_art_url,
            track_id: live.track_id
          })
        } else {
          // 3. If Discord is closed fetch the last saved song from Supabase
          setIsLive(false)
          const { data } = await supabase
            .from('recently_played')
            .select('*')
            .eq('id', 'last_song')
            .single()

          if (data) {
            setSpotifyData({
              song: data.song_name,
              artist: data.artist_name,
              album_art_url: data.album_art,
              track_id: data.track_id
            })
          }
        }
      } catch (e) {
        console.error("Music sync error:", e)
      }
    }

    syncMusic()
    const interval = setInterval(syncMusic, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-row flex-nowrap justify-center gap-2 sm:gap-4 mt-8 px-2 w-full">
      {/* GitHub Card */}
      <div className="group flex items-center gap-2 sm:gap-4 px-2.5 py-2 sm:px-5 sm:py-3 rounded-xl border border-white/10 
                      bg-text-primary/[0.05] backdrop-blur-xl transition-all duration-300 w-1/2 sm:w-fit sm:min-w-[220px] cursor-pointer
                      hover:-translate-y-1 hover:bg-text-primary/10 hover:border-white/20">
        <div className="p-1.5 sm:p-2 bg-text-primary/5 rounded-lg group-hover:bg-text-primary/10 transition-colors shrink-0">
          <Github className="w-4 h-4 sm:w-5 sm:h-5 opacity-80" />
        </div>
        <div className="flex flex-col min-w-0 overflow-hidden">
          <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.1em] opacity-40 whitespace-nowrap">
            {t("building")}
          </span>
          <div className="relative flex overflow-hidden whitespace-nowrap">
            <a target="_blank" href="hhttps://github.com/ggoswami777/AkaiBlogs" className="animate-marquee sm:animate-none flex">
              <span className="text-xs sm:text-sm font-semibold tracking-tight pr-4">AkaiBlogs</span>
            </a>
          </div>
        </div>
      </div>

      {/* Spotify/Supabase Card */}
      <a 
        href={spotifyData?.track_id ? `https://open.spotify.com/track/${spotifyData.track_id}` : "#"} 
        target="_blank" 
        rel="noopener noreferrer"
        className="group flex items-center gap-2 sm:gap-4 px-2.5 py-2 sm:px-5 sm:py-3 rounded-xl border border-white/10 
                      bg-text-primary/[0.05] backdrop-blur-xl transition-all duration-300 w-1/2 sm:w-fit sm:min-w-[220px] cursor-pointer
                      hover:-translate-y-1 hover:bg-text-primary/10 hover:border-white/20"
      >
        <div className="relative shrink-0">
          <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg overflow-hidden bg-text-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform">
            {spotifyData?.album_art_url ? (
              <img 
                className={`w-full h-full object-cover transition-opacity ${isLive ? 'opacity-90' : 'opacity-40 grayscale'}`} 
                src={spotifyData.album_art_url} 
                alt="Album Art" 
              />
            ) : (
              <Music className="w-5 h-5 opacity-40" />
            )}
          </div>
          {isLive && (
            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full border-2 border-bg-primary animate-pulse" />
          )}
        </div>

        <div className="flex flex-col min-w-0 overflow-hidden text-left">
          <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.1em] opacity-40 flex items-center gap-1">
            {isLive ? (
              <><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" /> {t("spotify")}</>
            ) : (
              <><History size={10} /> Last Played</>
            )}
          </span>
          <div className="relative flex overflow-hidden whitespace-nowrap">
            <div className={`flex ${spotifyData ? 'animate-marquee sm:animate-none' : ''}`}>
              <span className="text-xs sm:text-sm font-bold tracking-tight group-hover:text-green-500 transition-colors pr-4">
                {spotifyData?.song || "Offline"}
              </span>
            </div>
          </div>
          <span className="text-[8px] sm:text-[10px] opacity-40 font-medium uppercase tracking-wider truncate">
            {spotifyData?.artist || "Spotify"}
          </span>
        </div>
      </a>
    </div>
  )
}