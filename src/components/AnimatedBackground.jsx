import { useEffect, useState } from 'react'

// Put your photos in public/bg/ as 1.jpg, 2.jpg, ... and list them here
const slides = ['/bg/1.jpg', '/bg/2.jpg', '/bg/3.jpg', '/bg/4.jpg']

export default function AnimatedBackground() {
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Moving photo slideshow */}
      {slides.map((src, i) =>
        failed[src] ? null : (
          <img
            key={src}
            src={src}
            alt=""
            onError={() => setFailed((f) => ({ ...f, [src]: true }))}
            className={`absolute inset-0 h-full w-full object-cover animate-kenburns transition-opacity duration-[2000ms] ${
              i === active ? 'opacity-40' : 'opacity-0'
            }`}
          />
        ),
      )}

      {/* Drifting violet / pink glows */}
      <div className="animate-drift1 absolute -top-32 -left-32 h-[32rem] w-[32rem] rounded-full bg-violet-600/40 blur-[120px]" />
      <div className="animate-drift2 absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-pink-600/30 blur-[140px]" />
      <div className="animate-drift3 absolute -bottom-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-fuchsia-700/30 blur-[120px]" />

      {/* Dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
    </div>
  )
}