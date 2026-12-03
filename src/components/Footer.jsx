export default function Footer() {
  return (
    <footer className="mt-20 glass">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-white/70 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-lg font-semibold gradient-text">Yuthikaa</p>
          <p className="italic">a glimpse of elegance</p>
        </div>

        <div className="flex gap-6">
          <a
            href="https://wa.me/8801640514554"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-300"
          >
            WhatsApp
          </a>
          <a
            href="https://www.instagram.com/yuthikaa_a_glimpse_of_elegance"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-300"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/yuthikaaaa"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-300"
          >
            Facebook
          </a>
        </div>

        <p>© {new Date().getFullYear()} Yuthikaa</p>
      </div>
    </footer>
  )
}