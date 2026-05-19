import Image from "next/image";
import banner from "../../public/assets/SVGs/hero-banner.jpeg";
import games from "../../public/assets/SVGs/games.jpeg";
const SOCIALS = [
  {
    label: "Message us on Insta",
    href: "https://www.instagram.com/diamondhighrollers?igsh=dnZ3ZDZ1ZXp4OGpo",
    className: "bg-gradient-to-r from-pink-500 to-purple-500 text-white",
  },
  {
    label: "Chat on FB Messenger",
    href: "https://www.facebook.com/DiamondHighRoller",
    className: "bg-blue-600 text-white",
  },
  {
    label: "Lets Connect on WhatsApp",
    href: "https://wa.me/",
    className: "bg-green-500 text-white",
  },
  {
    label: "Join Our Facebook Group",
    href: "https://www.facebook.com/groups/diamondhighroller",
    className: "bg-purple-400 text-white",
  },
];

const GAMES = [
  { name: "Juwa 777", img: "/assets/SVGs/juwa.svg" },
  { name: "Vblink", img: "/assets/SVGs/vblink.svg" },
  { name: "Sweeps", img: "/assets/SVGs/sweeps.svg" },
  { name: "Game Vault", img: "/assets/SVGs/gamevault.svg" },
  { name: "Fire Kirin", img: "/assets/SVGs/fire_kirin.svg" },
  { name: "Milky Ways", img: "/assets/SVGs/milkyways.svg" },
  { name: "Orion Stars", img: "/assets/SVGs/orionstars.svg" },
];

export default function Home() {
  return (
    <div
      className="min-h-screen w-full text-white font-sans"
      style={{
        background: "linear-gradient(135deg, #0c0116 0%, #16033a 60%, #0a001a 100%)",
      }}
    >
      {/* Hero Section as full-width image, no overlay or duplicate text */}
      <div className="w-full flex items-center justify-center">
        <Image
          src={banner}
          alt="Diamond Highrollers Hero Banner"
          width={1500}
          height={340}
          className="w-full h-fit object-contain"
          priority
        />
      </div>

      {/* Social Buttons */}
      <div className="flex flex-col mt-12 items-center gap-4 w-full max-w-md mx-auto mt-2 mb-8">
        {SOCIALS.map((s, i) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3 rounded-xl text-lg font-bold shadow-lg text-center transition-transform hover:scale-105 ${s.className}`}
          >
            {s.label}
          </a>
        ))}
      </div>

          {/* Hero Section as full-width image, no overlay or duplicate text */}
      <div className="w-full flex items-center justify-center">
        <Image
          src={games}
          alt="Diamond Highrollers Hero Banner"
          width={1500}
          height={340}
          className="w-full h-fit object-contain"
          priority
        />
        </div>
      {/* Games Carousel/Section */}
      {/* <div className="w-full max-w-5xl mx-auto px-2">
        <h2 className="text-2xl font-bold text-center mb-4 tracking-wider">
          EXPLORE OUR GAMES
        </h2>
        <div className="flex flex-row flex-wrap justify-center gap-4 mb-8">
          {GAMES.map((g) => (
            <div
              key={g.name}
              className="flex flex-col items-center bg-[#1a0033]/80 rounded-lg p-3 shadow-md w-32"
            >
              <Image
                src={g.img}
                alt={g.name}
                width={64}
                height={64}
                className="mb-2 rounded"
              />
              <span className="text-sm font-semibold text-white text-center">
                {g.name}
              </span>
            </div>
          ))}
        </div>
      </div> */}

      {/* How it Works & Real People Sections */}
      {/* <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-8 px-2 mb-12">
        <div className="flex-1 bg-[#2d1457]/80 rounded-xl p-6 flex flex-col items-center text-center gap-3 shadow-lg">
          <h3 className="text-xl font-bold mb-2">HOW IT WORKS</h3>
          <div className="flex flex-row gap-6 justify-center items-center">
            <div className="flex flex-col items-center">
              <span className="text-3xl">💬</span>
              <span className="text-sm mt-1">MESSAGE US</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl">🔑</span>
              <span className="text-sm mt-1">WE SET IT UP</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl">🎮</span>
              <span className="text-sm mt-1">START PLAYING</span>
            </div>
          </div>
        </div>
        <div className="flex-1 bg-[#2d1457]/80 rounded-xl p-6 flex flex-col items-center text-center gap-3 shadow-lg">
          <h3 className="text-xl font-bold mb-2">
            REAL PEOPLE. REAL GAMES. REAL FUN.
          </h3>
          <p className="text-base text-white/90">
            No sign-ups. No hassle. Just message us and let the fun begin!
          </p>
        </div>
      </div> */}

      {/* Footer */}
      {/* <footer className="w-full bg-[#1a0033] py-6 mt-auto">
        <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto px-2 gap-4">
          <div className="flex flex-row gap-4">
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 px-4 py-2 rounded-lg font-bold text-white"
            >
              WHATSAPP
            </a>
            <a
              href="https://www.facebook.com/DiamondHighRoller"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 px-4 py-2 rounded-lg font-bold text-white"
            >
              MESSENGER
            </a>
            <a
              href="https://www.instagram.com/diamondhighrollers?igsh=dnZ3ZDZ1ZXp4OGpo"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-lg font-bold text-white"
            >
              INSTAGRAM
            </a>
            <a
              href="https://www.facebook.com/groups/diamondhighroller"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-purple-400 px-4 py-2 rounded-lg font-bold text-white"
            >
              JOIN OUR GROUP
            </a>
          </div>
          <span className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} Diamond Highrollers. All rights
            reserved.
          </span>
        </div>
      </footer> */}
    </div>
  );
}
