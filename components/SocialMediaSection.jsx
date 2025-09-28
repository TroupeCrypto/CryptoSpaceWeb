"use client";

export function SocialMediaSection() {
  const socialLinks = [
    {
      name: "Reddit",
      url: "https://www.reddit.com/r/TroupeCrypto",
      icon: "🟠",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/troupecrypto",
      icon: "𝕏",
      color: "from-gray-600 to-black",
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@troupecrypto",
      icon: "🎵",
      color: "from-pink-500 to-black",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/troupecrypto",
      icon: "📷",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/16YizEjtpo/?mibextid=wwXIfr",
      icon: "📘",
      color: "from-blue-600 to-blue-800",
    },
    {
      name: "Zora",
      url: "https://zora.co/@troupecrypto",
      icon: "🎨",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg border border-cyan-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent mb-8 text-center font-[Space_Grotesk] tracking-wide">
          🌐 FOLLOW US ON SOCIAL MEDIA
        </h2>

        <div className="bg-gradient-to-r from-cyan-900/60 to-indigo-900/60 rounded-2xl border border-cyan-400/30 overflow-hidden">
          <div className="p-8">
            <p className="text-center text-cyan-100 text-lg mb-8 font-[Space_Grotesk]">
              Stay updated with the latest news, updates, and community
              discussions across all our social platforms!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-black/40 rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-400/60 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 font-[Space_Grotesk]">
                      {social.name}
                    </h3>
                    <div
                      className={`bg-gradient-to-r ${social.color} text-white px-4 py-2 rounded-xl font-semibold text-sm opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
                    >
                      Follow Us
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-cyan-300/70 text-sm">
                Join thousands of crypto enthusiasts in our growing community!
                🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
