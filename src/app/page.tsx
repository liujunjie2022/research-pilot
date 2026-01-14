export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center text-center max-w-2xl">
        <div className="relative">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 opacity-30 blur-xl"></div>
          <h1 className="relative text-5xl font-bold tracking-tight sm:text-7xl">
            Research<span className="text-primary">Pilot</span>
          </h1>
        </div>

        <p className="text-lg text-white/70">
          您的 AI 智能科研助手。
          管理文献、追踪实验，加速您的科学发现之旅。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-8">
          <button className="glass-card p-6 flex flex-col items-center gap-4 hover:scale-105 active:scale-95 cursor-pointer text-left">
            <span className="text-xl font-semibold">📚 文献中心</span>
            <span className="text-sm text-white/50">实时检索 2亿+ 篇学术论文 (OpenAlex/ArXiv)，支持 AI 辅助阅读。</span>
          </button>

          <button className="glass-card p-6 flex flex-col items-center gap-4 hover:scale-105 active:scale-95 cursor-pointer text-left">
            <span className="text-xl font-semibold">🧪 实验看板</span>
            <span className="text-sm text-white/50">全流程管理实验假设、进度与结果数据的 Kanban 看板。</span>
          </button>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row mt-8">
          <a href="/search" className="btn-primary">
            开始探索
          </a>
          <a href="/experiments" className="btn-ghost">
            查看实验
          </a>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-white/30 text-sm">
        <p>© 2026 ResearchPilot. 为科学而生。</p>
      </footer>
    </div>
  );
}
