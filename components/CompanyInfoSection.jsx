"use client";

export function CompanyInfoSection({ isExpanded, onToggle }) {
  return (
    <div className="bg-gradient-to-r from-emerald-900/60 to-teal-900/60 rounded-2xl border border-emerald-400/30 overflow-hidden">
      <div className="p-6">
        <div className="bg-black/40 rounded-2xl p-6 border border-emerald-400/20">
          <div className="flex justify-center mb-6">
            <img
              src="https://ucarecdn.com/eb8e2736-1772-4b9a-a3e6-65c3c40d00ee/-/format/auto/"
              alt="Troupe Inc. Logo"
              className="w-64 h-64 rounded-2xl border-4 border-emerald-400/50 shadow-2xl"
            />
          </div>
          <div className="text-emerald-400 font-semibold font-[Space_Grotesk] mb-6 text-2xl text-center">
            **About Troupe Inc.**
          </div>
          <div className="text-center mb-4">
            <button
              onClick={onToggle}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
            >
              {isExpanded ? "Hide Company Info" : "Read Company Bio"}
            </button>
          </div>
          {isExpanded && (
            <div className="text-emerald-300/90 text-lg leading-relaxed space-y-4 mb-6">
              <p>
                Troupe Inc. is not just a company — it's a creative ecosystem built to connect music, art, collectibles, and crypto under one roof. Founded by ZIG ZAG, Troupe Inc. is the umbrella brand for six sub-companies, each one carrying a piece of the larger vision:
              </p>
              <div className="bg-gradient-to-r from-emerald-800/40 to-teal-800/40 rounded-xl p-4 border border-emerald-400/20">
                <div className="grid md:grid-cols-2 gap-4 text-emerald-300/80 text-base">
                  <div>
                    <p><strong>• Troupe Inc. Music:</strong> independent releases, fully written, produced, and recorded by ZIG ZAG.</p>
                    <p><strong>• Troupe Inc. Collectibles:</strong> a trading card store and community that makes collecting personal again.</p>
                    <p><strong>• Troupe Inc. Art:</strong> supporting independent artists and building an art fund to push new voices into the spotlight.</p>
                  </div>
                  <div>
                    <p><strong>• Troupe Inc. Cryptospace:</strong> experimenting with blockchain, NFTs, and validation tokens to bring transparency and fan participation into every project.</p>
                    <p><strong>• The Gunga Report:</strong> cannabis culture, commentary, and creative reporting.</p>
                    <p><strong>• ZIG ZAG:</strong> the artist and founder, the spark behind the entire Troupe Inc. vision.</p>
                  </div>
                </div>
              </div>
              <p>
                What makes Troupe Inc. unique is its openness. Every project is designed to overlap: collectibles fuel the art fund, music connects to crypto experiments, and daily updates keep fans inside the process. Transparency isn't a marketing trick — it's the foundation.
              </p>
              <p>
                Troupe Inc. is where independent creativity meets accountability. It's a living experiment, always evolving, always expanding, and always tied back to the belief that community matters more than industry.
              </p>
            </div>
          )}
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-emerald-800/40 to-teal-800/40 rounded-xl p-4 border border-emerald-400/20">
              <div className="text-emerald-300 font-semibold mb-2">Company Structure</div>
              <div className="text-emerald-300/80 text-sm">
                <strong>Parent Company:</strong> Troupe Inc.<br />
                <strong>Sub-Companies:</strong> 6 Creative Divisions<br />
                <strong>Founded by:</strong> ZIG ZAG
              </div>
            </div>
            <div className="bg-gradient-to-r from-emerald-800/40 to-teal-800/40 rounded-xl p-4 border border-emerald-400/20">
              <div className="text-emerald-300 font-semibold mb-2">Core Values</div>
              <div className="text-emerald-300/80 text-sm">
                Transparency • Community • Independence • Creativity • Innovation • Accountability
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
