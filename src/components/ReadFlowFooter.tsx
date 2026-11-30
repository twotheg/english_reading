export default function ReadFlowFooter() {
  return (
    <section className="mt-12 border-t border-slate-800 pt-8 pb-12 text-slate-300 space-y-8">
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-white">
          How to Study Effectively with ReadFlow
        </h2>
        <p className="text-sm leading-relaxed text-slate-400">
          Consistent daily reading is the fastest way to expand your English vocabulary and improve
          natural comprehension. Start by choosing a level that matches your comfort zone. Read one
          passage a day, tap sentences to listen to native-like pronunciation, and long-press
          unfamiliar words to check their meanings in context.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 text-sm">
        <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
          <h3 className="font-semibold text-emerald-400 mb-1">Beginner Level</h3>
          <p className="text-slate-400 leading-relaxed">
            Focuses on essential everyday vocabulary and clear sentence structures to build reading
            confidence from day one.
          </p>
        </div>
        <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
          <h3 className="font-semibold text-blue-400 mb-1">Intermediate Level</h3>
          <p className="text-slate-400 leading-relaxed">
            Covers science, habits, nature, and modern society with richer expressions and longer
            paragraphs for deeper comprehension.
          </p>
        </div>
        <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
          <h3 className="font-semibold text-purple-400 mb-1">Advanced Level</h3>
          <p className="text-slate-400 leading-relaxed">
            Features daily news and analytical articles designed to sharpen academic and
            professional English reading skills.
          </p>
        </div>
      </div>

      <footer className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 ReadFlow: English Reading. All rights reserved.</p>
        <nav className="flex gap-4">
          <a href="/about.html" className="hover:text-slate-300 transition-colors">
            About &amp; Contact
          </a>
          <a href="/privacy.html" className="hover:text-slate-300 transition-colors">
            Privacy Policy
          </a>
        </nav>
      </footer>
    </section>
  );
}
