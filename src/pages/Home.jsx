
import { Link } from 'react-router-dom'

// ================= CATEGORY DATA =================

const categoryItems = [
  {
    name: 'Skincare',
    image: '/categories/Skincare/Skincare.jpg',
    description: 'Discover your daily glow',
  },
  {
    name: 'Makeup',
    image: '/categories/Makeup/makeup.jpg',
    description: 'Express your beauty',
  },
  {
    name: 'K-Beauty',
    image: '/categories/Skincare/kbeauty.jpg',
    description: 'Explore Korean beauty',
  },
  {
    name: 'Hair Care',
    image: '/categories/Haircare/Haircare.jpg',
    description: 'Love your hair',
  },
]

// ================= CUSTOMER REVIEWS =================

const customerReviews = [
  {
    id: 1,
    name: 'Shudeshna Nandy',
    rating: 5,
    text: 'Maybe it is my 5th time purchase.Products quality is topnotch.Want more beautiful and authentic products. ❤️🌻',
    date: '18th May 2026',
  },
  {
    id: 2,
    name: 'Nowshin',
    rating: 5,
    text: 'Absolutely loving this Benetint! 🎀 The colour is so pretty and natural, and it lasts for a really long time. Definitely worth it! Also, highly recommend Yuthikaa page for their lovely service. 💗✨',
    date: '17 November 2025',
  },
  {
    id: 3,
    name: 'Fabiha',
    rating: 5,
    text: 'Soft glam in one swipe ✨🤎Bought the Beauty Glazed mini lipstick from Yuthikaa  🌷',
    date: '18th May 2026',
  },
  {
    id: 4,
    name: 'Samira Bint Taher',
    rating: 5,
    text: 'Got Beautiful Stainless still pendents which are really fashionable at such a reasonable price. Thank you so much. You were really very sweet 🥰',
    date: '4th april 2026',
  },
  
]

// Replace with your actual Facebook page URL.
const FACEBOOK_PAGE_URL = 'https://www.facebook.com/yuthikaaaa/'


export default function Home() {
  return (
    <div>

      {/* ================= HERO SECTION ================= */}

      <section className="mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center px-5 text-center">

        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-pink-300">
          Cosmetics & Skincare
        </p>

        <h1 className="gradient-text font-[Georgia] text-6xl font-bold md:text-8xl">
          Yuthikaa
        </h1>

        <p className="mt-4 text-xl italic text-white/80 md:text-2xl">
          a glimpse of elegance
        </p>

        <p className="mt-5 max-w-xl text-sm text-white/70 md:text-base">
          Discover beauty, confidence and elegance with
          carefully selected beauty essentials.
        </p>

        <Link
          to="/shop"
          className="btn-glow mt-10 rounded-full px-10 py-4 text-lg font-semibold"
        >
          Explore Collection
        </Link>

      </section>


      {/* ================= SHOP BY CATEGORY ================= */}

      <section className="mx-auto max-w-6xl px-5 py-16">

        <div className="mb-10 text-center">

          <p className="text-sm uppercase tracking-[0.3em] text-pink-300">
            Find Your Favorites
          </p>

          <h2 className="gradient-text mt-3 font-[Georgia] text-3xl font-bold md:text-5xl">
            Shop by Category
          </h2>

          <p className="mt-3 text-sm text-white/60">
            Everything you need for your beauty routine.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

          {categoryItems.map((category) => (

            <Link
              key={category.name}
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="group relative h-72 overflow-hidden rounded-3xl border border-purple-400/30 bg-gradient-to-br from-violet-900 to-pink-950 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-pink-400 md:h-80"
            >

              <img
                src={category.image}
                alt={category.name}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-purple-950/30" />

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">

                <h3 className="font-[Georgia] text-3xl font-bold uppercase tracking-wider text-white drop-shadow-lg md:text-4xl">
                  {category.name}
                </h3>

                <p className="mt-3 text-sm text-pink-200">
                  {category.description}
                </p>

                <span className="mt-6 rounded-full border border-white/50 px-6 py-2 text-sm transition group-hover:border-pink-600 group-hover:bg-pink-600">
                  Explore Now →
                </span>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* ================= CUSTOMER REVIEWS ================= */}

      <section className="mx-auto max-w-6xl px-5 py-20">

        <div className="mb-12 text-center">

          <p className="text-sm uppercase tracking-[0.3em] text-pink-300">
            Love From Our Customers
          </p>

          <h2 className="gradient-text mt-3 font-[Georgia] text-3xl font-bold md:text-5xl">
            Customer Reviews
          </h2>

          <p className="mt-4 text-sm text-white/60 md:text-base">
            Your love and trust mean everything to us.
          </p>

        </div>


        {/* Review Cards */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {customerReviews.map((review) => (

            <div
              key={review.id}
              className="glass rounded-2xl border border-purple-400/20 p-7 transition duration-300 hover:-translate-y-2 hover:border-pink-400/60"
            >

              <div className="mb-4 flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-pink-600 font-bold text-white">
                  {review.name.charAt(0).toUpperCase()}
                </div>

                <span className="text-xs text-white/50">
                  {review.date}
                </span>

              </div>

              <h3 className="text-lg font-semibold text-white">
                {review.name}
              </h3>

              <div className="my-3 text-lg tracking-widest text-yellow-400">
                {'★'.repeat(review.rating)}
                <span className="text-white/20">
                  {'★'.repeat(5 - review.rating)}
                </span>
              </div>

              <p className="text-sm leading-7 text-white/75">
                "{review.text}"
              </p>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/50">
                <span className="font-bold text-blue-400">f</span>
                {' '}Facebook Customer Review
              </div>

            </div>

          ))}

        </div>


        {/* Facebook Page Button */}

        <div className="mt-10 text-center">

          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-pink-400/50 px-8 py-3 font-semibold text-pink-200 transition hover:bg-pink-600 hover:text-white"
          >
            <span className="font-bold">f</span>
            See More Of Our Facebook Reviews →
          </a>

        </div>

      </section>


      {/* ================= WHY YUTHIKAA ================= */}

      <section className="mx-auto mt-10 grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-3">

        {[
          [
            '💜',
            'Carefully Selected',
            'Beauty essentials chosen with care.',
          ],
          [
            '🚚',
            'Delivery Across Bangladesh',
            'Get your favorite products delivered to your door.',
          ],
          [
            '💬',
            'Easy Ordering',
            'Questions? Chat with us on WhatsApp anytime.',
          ],
        ].map(([icon, title, description]) => (

          <div
            key={title}
            className="glass rounded-2xl p-7 text-center"
          >

            <div className="text-4xl">
              {icon}
            </div>

            <h3 className="mt-4 text-lg font-semibold">
              {title}
            </h3>

            <p className="mt-2 text-sm text-white/70">
              {description}
            </p>

          </div>

        ))}

      </section>

    </div>
  )
}
