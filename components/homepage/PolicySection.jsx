export function PolicySection() {
  const handleViewOnZora = () => {
    window.open("https://zora.co/troupecrypto", "_blank");
  };

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg border border-purple-500/50 rounded-3xl p-8 max-w-4xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-red-400 bg-clip-text text-transparent text-center font-[Space_Grotesk] tracking-wide">
          COMPANY POLICY STATEMENTS (ZORA)
        </h2>

        <div className="bg-purple-900/40 rounded-2xl p-4 border border-purple-400/30">
          <div className="flex justify-between text-purple-300 text-sm">
            <span>00:00</span>
            <span>04:00</span>
            <span>08:00</span>
            <span>12:00</span>
            <span>20:00</span>
          </div>
          <div className="h-20 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-xl flex items-center justify-center">
            <div className="text-purple-300 text-sm">Policy Timeline</div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-green-400 via-cyan-400 to-blue-500 rounded-3xl p-8 min-h-[400px] flex flex-col items-center justify-center glow-box">
            <img
              src="https://ucarecdn.com/da50b363-13f3-43a1-a022-dc32f988ae41/-/format/auto/"
              alt="Cryptospace Policy"
              className="w-24 h-24 rounded-full shadow-2xl"
            />
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white font-[Space_Grotesk]">
                Official Policy Documents
              </h3>
              <p className="text-white/80 text-lg leading-relaxed max-w-md">
                Access our comprehensive policy statements, terms of service,
                and official documentation through our Zora marketplace.
              </p>
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent font-[Space_Grotesk]">
              Cryptospace Policies
            </h3>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleViewOnZora}
            className="bg-gradient-to-r from-green-400 to-cyan-500 text-black font-bold py-4 px-8 rounded-2xl hover:from-green-500 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 glow-button text-lg"
          >
            📄 View on Zora
          </button>
        </div>
      </div>
    </section>
  );
}
