"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import reels from "@/data/instagram-reels.json";
import business from "@/data/business.json";
import { assetPath } from "@/lib/assets";
import type { InstagramReel } from "@/types";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

function ReelPlayer({
  reel,
  isActive,
  onActivate,
}: {
  reel: InstagramReel;
  isActive: boolean;
  onActivate: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [coverReady, setCoverReady] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);

  const showVideoCover = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0.05;
    setCoverReady(true);
    setIsBuffering(false);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      setIsBuffering(true);
      video.currentTime = 0;
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsBuffering(false);
        });
    } else {
      video.pause();
      setIsPlaying(false);
      video.currentTime = 0.05;
    }
  }, [isActive]);

  useEffect(() => {
    setIsMuted(true);
  }, [isActive]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !isActive) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !isActive) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <motion.div
      animate={{
        scale: isActive ? 1 : 0.88,
        opacity: isActive ? 1 : 0.55,
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onClick={!isActive ? onActivate : undefined}
      className={`relative w-full rounded-2xl overflow-hidden transition-shadow duration-300 bg-[#1a1a1a] ${
        isActive
          ? "ring-2 ring-primary shadow-2xl shadow-primary/25 cursor-default"
          : "ring-1 ring-border shadow-md cursor-pointer"
      }`}
      style={{ height: "520px" }}
    >
      {/* Loading shimmer until video cover frame is ready */}
      {!coverReady && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#FFD6E7]/30 via-[#F8C8DC]/20 to-[#FF5E9C]/20 z-[1]" />
      )}

      {isActive && isBuffering && coverReady && (
        <div className="absolute inset-0 z-[2] flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <div className="h-10 w-10 rounded-full border-2 border-white/30 border-t-white animate-spin" />
        </div>
      )}

      <video
        ref={videoRef}
        src={assetPath(reel.video)}
        playsInline
        loop
        muted={isMuted}
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        onLoadedData={showVideoCover}
        onLoadedMetadata={showVideoCover}
        onWaiting={() => isActive && setIsBuffering(true)}
        onPlaying={() => {
          setIsPlaying(true);
          setIsBuffering(false);
        }}
        onPause={() => setIsPlaying(false)}
        onClick={(e) => {
          e.preventDefault();
          if (isActive) togglePlay(e);
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Cover overlay — uses the video's own first frame underneath */}
      {!isActive && coverReady && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center shadow-xl mb-3 ring-4 ring-white/20">
              <Play size={24} className="text-primary fill-primary ml-0.5" />
            </div>
            <p className="text-sm font-medium text-white text-center line-clamp-2 drop-shadow-md px-2">
              {reel.title}
            </p>
          </div>
        </div>
      )}

      {/* Custom controls — play + mute only, no fullscreen */}
      {isActive && coverReady && (
        <div className="absolute bottom-0 left-0 right-0 z-10 p-4 bg-gradient-to-t from-black/70 to-transparent">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-primary shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              {isPlaying ? (
                <Pause size={20} fill="currentColor" />
              ) : (
                <Play size={20} fill="currentColor" className="ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute" : "Mute"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-text shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function InstagramSection() {
  const [activeReelId, setActiveReelId] = useState(
    (reels as InstagramReel[])[0]?.id ?? 1
  );
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);
  const reelList = reels as InstagramReel[];

  return (
    <section className="section-padding gradient-soft overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Instagram Reels"
        />

        <div className="relative px-2 sm:px-8">
          <Swiper
            modules={[EffectCoverflow, Pagination]}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop={reelList.length > 2}
            slidesPerView="auto"
            spaceBetween={16}
            initialSlide={0}
            onSwiper={setSwiperRef}
            onSlideChange={(swiper) => {
              setActiveReelId(reelList[swiper.realIndex]?.id ?? reelList[0].id);
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 140,
              modifier: 2.2,
              slideShadows: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: { spaceBetween: 24 },
            }}
            className="reels-swiper !pb-12"
          >
            {reelList.map((reel, index) => (
              <SwiperSlide
                key={reel.id}
                className="!w-[240px] sm:!w-[280px] md:!w-[300px]"
              >
                <ReelPlayer
                  reel={reel}
                  isActive={activeReelId === reel.id}
                  onActivate={() =>
                    swiperRef?.slideToLoop
                      ? swiperRef.slideToLoop(index)
                      : swiperRef?.slideTo(index)
                  }
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="text-center mt-8">
          <Button
            variant="outline"
            onClick={() => window.open(business.instagram, "_blank")}
          >
            <InstagramIcon size={18} />
            Follow on Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
