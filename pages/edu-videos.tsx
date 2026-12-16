import React, { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import SEO from "@/components/SEO"
import alphabetStories, { type AlphabetStory } from "@/data/alphabetStories"
import { SectionHeader, DecorativeBlobs, KidsCard, LearningIcon } from "@/components/ui"

/* ── helpers ───────────────────────────────── */

const SITE_URL = "https://alifujala.ai"

/** Gradient pairs for story cards so each card looks unique */
const cardGradients = [
  "from-pink-400 to-rose-500",
  "from-purple-400 to-indigo-500",
  "from-blue-400 to-cyan-500",
  "from-teal-400 to-emerald-500",
  "from-green-400 to-lime-500",
  "from-yellow-400 to-amber-500",
  "from-orange-400 to-red-500",
  "from-fuchsia-400 to-pink-500",
  "from-indigo-400 to-purple-500",
  "from-cyan-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-lime-400 to-green-500",
  "from-amber-400 to-yellow-500",
  "from-red-400 to-orange-500",
]

/** Convert a "m:ss" / "mm:ss" duration string to an ISO 8601 duration (PT#M#S). */
function toIsoDuration(duration: string): string {
  const parts = duration.split(":").map((n) => parseInt(n, 10))
  if (parts.some((n) => Number.isNaN(n))) return "PT0S"
  const [minutes, seconds] = parts.length === 2 ? parts : [0, parts[0]]
  return `PT${minutes}M${seconds}S`
}

/* ── latest YouTube videos ─────────────────── */

type YTVideo = { id: string; title: string }

/**
 * Latest 10 videos from https://www.youtube.com/@AlifUjala
 * Order: newest first. Update this list when new videos are published,
 * or wire it to the channel's RSS feed in getStaticProps.
 */
const latestYouTubeVideos: YTVideo[] = [
  { id: "Ozam5SPzOYM", title: "Sharing Is Caring | بانٹنے میں خوشی | Magical Forest Story for Kids" },
  { id: "0hauea78NF4", title: "Teamwork Wins! | اتحاد میں برکت | Two Friends Clean Up & Solve a Puzzle" },
  { id: "qacsa8cIHDI", title: "Little Lion's First Day of School | اسکول کا پہلا دن | Making New Friends" },
  { id: "NCOESEUXQCo", title: "Khalid the Little Lion | ننھا شیر خالد | A Magical Forest Story for Kids" },
  { id: "VBaG4c_hLFE", title: "Little Duckling | ننھا بطخ کا بچہ | Fun Kids Song & Story" },
  { id: "d7sqR9tudQY", title: "Quaid-e-Azam's Wise Advice | قائداعظم کی نصیحت | Castle Garden Story for Kids" },
  { id: "WL2XEaG89Gs", title: "The Little Duckling and the Squirrel | نئے دوست | Kindness & Friendship Story" },
  { id: "fAGJ7lGamhc", title: "The Tortoise and the Hare | کچھوا اور خرگوش | Moral Story for Kids" },
  { id: "n9aJ9SBSoOk", title: "Learning Car Story | Urdu Story" },
  { id: "QNd2jUwW7VY", title: "Playing Child Stories | Children Stories" },
]

function LatestVideoCard({ video, index }: { video: YTVideo; index: number }) {
  const gradient = cardGradients[index % cardGradients.length]
  const thumb = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
  const href = `https://www.youtube.com/watch?v=${video.id}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-3xl overflow-hidden border-4 border-white/60 dark:border-gray-700 shadow-candy hover:shadow-candy-lg transition-all duration-300 hover:scale-[1.03] hover:-rotate-1 focus:outline-none focus:ring-4 focus:ring-red-300"
      aria-label={`Watch on YouTube: ${video.title}`}
    >
      <div className={`bg-gradient-to-br ${gradient} p-2`}>
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
          <img
            src={thumb}
            alt={video.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors duration-300">
            <div className="bg-red-600 text-white rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 sm:w-8 sm:h-8 ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          {/* YouTube badge */}
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded-full shadow-md">
            YouTube
          </div>
        </div>
        <h3
          className="mt-2 px-2 pb-1 text-white text-xs sm:text-sm font-bold leading-snug line-clamp-2 text-center drop-shadow"
          style={{ fontFamily: "'Bubblegum Sans', cursive" }}
        >
          {video.title}
        </h3>
      </div>
    </a>
  )
}

/* ── components ────────────────────────────── */

function PageDecorations() {
  return <DecorativeBlobs variant="soft" motifs={["play","book"]} />
}

function StoryCard({
  story,
  index,
  onSelect,
  isActive,
}: {
  story: AlphabetStory
  index: number
  onSelect: () => void
  isActive: boolean
}) {
  const gradient = cardGradients[index % cardGradients.length]

  return (
    <button
      onClick={onSelect}
      className={`group relative w-full text-left rounded-3xl overflow-hidden border-4 transition-all duration-300 hover:scale-[1.03] hover:-rotate-1 focus:outline-none focus:ring-4 focus:ring-purple-300 ${
        isActive
          ? "border-yellow-400 shadow-candy-lg scale-[1.03] ring-4 ring-yellow-300"
          : "border-white/60 dark:border-gray-700 shadow-candy hover:shadow-candy-lg"
      }`}
    >
      {/* Gradient bg */}
      <div className={`bg-gradient-to-br ${gradient} p-4 sm:p-5`}>
        {/* Urdu letter badge */}
        <div className="absolute top-3 right-3 bg-white/90 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shadow-md">
          <span
            className="text-lg sm:text-xl font-bold text-gray-800"
            style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
          >
            {story.letters.split(" ")[0]}
          </span>
        </div>

        {/* Play icon */}
        <div className="flex items-center justify-center mb-3">
          <div className="bg-white/25 rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center group-hover:bg-white/40 transition-colors duration-300">
            <LearningIcon name="play" className="!w-10 !h-10" />
          </div>
        </div>

        {/* Title */}
        <h3
          className="text-white text-sm sm:text-base font-bold leading-snug line-clamp-2 text-center drop-shadow"
          style={{ fontFamily: "'Bubblegum Sans', cursive" }}
        >
          {story.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center justify-center gap-3 mt-2">
          <span className="bg-white/30 text-white text-xs font-bold px-3 py-1 rounded-full">
            ⏱ {story.duration}
          </span>
          <span
            className="bg-white/30 text-white text-xs font-bold px-3 py-1 rounded-full"
            dir="rtl"
          >
            {story.letters}
          </span>
        </div>
      </div>

      {/* Active indicator */}
      {isActive && (
        <div className="absolute inset-0 border-4 border-yellow-400 rounded-3xl pointer-events-none" />
      )}
    </button>
  )
}

function VideoPlayer({ story }: { story: AlphabetStory }) {
  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Decorative border glow */}
      <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-3xl opacity-60 blur-sm" />
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-candy-lg border-4 border-white dark:border-gray-700">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${story.videoId}?rel=0`}
          title={story.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {/* Title below video */}
      <div className="text-center mt-4">
        <h2
          className="text-xl sm:text-2xl font-bold text-purple-700 dark:text-purple-400"
          style={{ fontFamily: "'Bubblegum Sans', cursive" }}
        >
          <LearningIcon name="book" className="mr-2" />{story.title}
        </h2>
        <p
          className="text-gray-500 dark:text-gray-400 text-sm mt-1 font-bold"
          style={{ fontFamily: "'Comic Neue', cursive" }}
        >
          Letters: <span dir="rtl">{story.letters}</span> &bull; Duration: {story.duration}
        </p>
      </div>
    </div>
  )
}

/* ── main page ─────────────────────────────── */

export default function EduVideosPage() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0)
  const activeStory = alphabetStories[selectedIndex]

  // ItemList of VideoObject — helps these Urdu alphabet story videos surface in search.
  const videosStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Urdu Alphabet Stories — Educational Videos",
    itemListElement: alphabetStories.map((story, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VideoObject",
        name: story.title,
        description: `Urdu alphabet story video for the letter(s) ${story.letters} — learn the Urdu alphabet with fun animated stories from Alif Ujala.`,
        thumbnailUrl: [`https://i.ytimg.com/vi/${story.videoId}/hqdefault.jpg`],
        // Add the real publish date from YouTube Studio as `uploadDate` in data/alphabetStories.ts
        // to make these eligible for video rich results; we never publish a made-up date.
        ...(story.uploadDate ? { uploadDate: story.uploadDate } : {}),
        duration: toIsoDuration(story.duration),
        contentUrl: `https://www.youtube.com/watch?v=${story.videoId}`,
        embedUrl: `https://www.youtube.com/embed/${story.videoId}`,
        inLanguage: "ur",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  }

  return (
    <div className="kids-page-bg min-h-screen flex flex-col relative">
      <SEO
        title="Urdu Alphabet Videos for Kids — Alif to Bari Yay"
        description="Animated Urdu alphabet videos for kids, one story for every letter from alif to bari yay, plus Urdu moral story videos and tips for parents."
        ogUrl="https://alifujala.ai/edu-videos"
        keywords="Urdu educational videos, Urdu alphabet videos, Urdu stories for kids, learn Urdu online, Urdu alphabet stories, اردو حروف تہجی"
        structuredData={videosStructuredData}
      />
      <PageDecorations />
      <Navbar />

      <main className="container mx-auto flex-1 px-4 py-6 relative z-10">
        <SectionHeader as="h1"
          eyebrow="Edu Videos"
          icon="play"
          title="Urdu Alphabet Story Videos"
          subtitle="Animated stories that walk through the Urdu alphabet, from alif to bari yay. Click a card below to watch."
          tone="warm"
        />

        {/* Video Player */}
        <div className="mb-10">
          <VideoPlayer story={activeStory} />
        </div>

        {/* Story Cards Grid */}
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Library"
            icon="book"
            title="Choose a story"
            subtitle={`${alphabetStories.length} short videos that cover the alphabet letter family by letter family.`}
            tone="rainbow"
            className="!mb-6"
          />
          <div
            dir="rtl"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5"
          >
            {alphabetStories.map((story, i) => (
              <div key={story.videoId} dir="ltr">
                <StoryCard
                  story={story}
                  index={i}
                  isActive={i === selectedIndex}
                  onSelect={() => {
                    setSelectedIndex(i)
                    // Smooth scroll to video player
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Latest from YouTube */}
        <section className="max-w-6xl mx-auto mt-14">
          <SectionHeader
            eyebrow="New on YouTube"
            icon="play"
            title="Latest 10 videos from our channel"
            subtitle="Hot off the press! Tap any thumbnail to watch on YouTube."
            tone="warm"
            className="!mb-6"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {latestYouTubeVideos.map((v, i) => (
              <LatestVideoCard key={v.id} video={v} index={i} />
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="https://www.youtube.com/@AlifUjala/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-base sm:text-lg px-6 py-3 rounded-full shadow-candy hover:shadow-candy-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-red-300"
              aria-label="Explore the Alif Ujala YouTube channel"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.546 15.568V8.432L15.818 12l-6.272 3.568z" />
              </svg>
              Explore on YouTube
            </a>
          </div>
        </section>

        {/* Channel credit */}
        <div className="max-w-3xl mx-auto mt-10 mb-6">
          <KidsCard variant="gradient" tone="purple" padding="md" className="text-center">
            <p
              className="text-gray-700 dark:text-gray-200 text-base sm:text-lg font-bold"
              style={{ fontFamily: "'Comic Neue', cursive" }}
            >
              🎥 Videos by{" "}
              <a
                href="https://www.youtube.com/@alifujala"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 dark:text-purple-300 underline link-underline hover:text-purple-900 dark:hover:text-purple-200 transition-colors"
              >
                Alif Ujala
              </a>{" "}
              — Subscribe for more! 🌈
            </p>
          </KidsCard>
        </div>

        {/* Guide for parents — how to turn watching into learning */}
        <section aria-label="How to use Alif Ujala's Urdu alphabet videos" className="max-w-5xl mx-auto mt-14 mb-6">
          <SectionHeader
            eyebrow="For parents & teachers"
            icon="bulb"
            title="Making screen time count"
            subtitle="These videos work best as the start of a short learning moment, not the whole of it."
            tone="cool"
            className="!mb-6"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <KidsCard variant="gradient" tone="blue" padding="md" hoverable={false}>
              <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-2" style={{ fontFamily: "'Bubblegum Sans', cursive" }}>Before the video</h3>
              <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed" style={{ fontFamily: "'Comic Neue', cursive" }}>
                Show your child the letter on the card and say its sound together. Ask them to shout &quot;stop!&quot; whenever
                they spot that letter or hear a word that starts with it.
              </p>
            </KidsCard>
            <KidsCard variant="gradient" tone="green" padding="md" hoverable={false}>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-300 mb-2" style={{ fontFamily: "'Bubblegum Sans', cursive" }}>While watching</h3>
              <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed" style={{ fontFamily: "'Comic Neue', cursive" }}>
                Watch together the first time. Pause to repeat new words, point at the letter on screen and let your child
                copy its shape in the air with a finger. One video a day is plenty.
              </p>
            </KidsCard>
            <KidsCard variant="gradient" tone="amber" padding="md" hoverable={false}>
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-300 mb-2" style={{ fontFamily: "'Bubblegum Sans', cursive" }}>After the video</h3>
              <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed" style={{ fontFamily: "'Comic Neue', cursive" }}>
                Ask what happened in the story, then practise the same letters with a{' '}
                <Link href="/games/alphabetMatch" className="font-bold text-indigo-700 dark:text-indigo-300 underline">matching game</Link> or a{' '}
                <Link href="/activity" className="font-bold text-indigo-700 dark:text-indigo-300 underline">tracing worksheet</Link>.
                The <Link href="/urdu-alphabet" className="font-bold text-indigo-700 dark:text-indigo-300 underline">alphabet guide</Link> has an example word for every letter.
              </p>
            </KidsCard>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
