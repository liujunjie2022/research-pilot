"use client";

import { useState } from 'react';
import { Search as SearchIcon, Filter, BookOpen, Plus, Sparkles } from 'lucide-react';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any[]>([]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
            const data = await res.json();
            setResults(data.results);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="max-w-5xl mx-auto px-4">
            <header className="mb-8 text-center space-y-4">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                    全球文献检索
                </h1>
                <p className="text-white/60">连接 ArXiv, OpenAlex 等 2亿+ 篇学术论文库。</p>

                <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mt-6">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <SearchIcon className={`h-5 w-5 ${loading ? 'animate-spin text-primary' : 'text-white/40'}`} />
                    </div>
                    <input
                        type="text"
                        placeholder="输入关键词、DOI 或作者..."
                        className="w-full pl-12 pr-4 py-4 rounded-xl glass bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-white/30"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <div className="absolute inset-y-0 right-4 flex items-center">
                        <button type="submit" className="btn-primary py-1.5 px-4 text-xs font-bold">
                            搜索
                        </button>
                    </div>
                </form>
            </header>

            <div className="space-y-4">
                {results.length === 0 && !loading && (
                    <div className="text-center py-20 opacity-30">
                        <BookOpen className="w-12 h-12 mx-auto mb-4" />
                        <p>今天想探索什么新知识？</p>
                    </div>
                )}

                {results.map((paper) => (
                    <div key={paper.id} className="glass-card p-6 flex flex-col gap-4 group animate-slide-up">
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <div className="flex gap-2 items-center mb-2">
                                    {paper.tags.map((tag: any) => (
                                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-indigo-300 border border-indigo-500/30">
                                            {tag}
                                        </span>
                                    ))}
                                    <span className="text-xs text-white/40">{paper.year}</span>
                                    <span className="text-xs text-white/40">· {paper.citations} 引用</span>
                                </div>
                                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors cursor-pointer">
                                    {paper.title}
                                </h3>
                                <p className="text-sm text-white/50">{paper.authors.join(", ")}</p>
                            </div>
                        </div>

                        <p className="text-white/70 text-sm leading-relaxed line-clamp-3">
                            {paper.abstract}
                        </p>

                        <div className="pt-4 border-t border-white/5 flex gap-3 mt-2">
                            <button className="flex items-center gap-2 btn-primary py-1.5 text-sm">
                                <Plus className="w-4 h-4" /> 收藏文献
                            </button>
                            <button className="flex items-center gap-2 btn-ghost py-1.5 text-sm">
                                <Sparkles className="w-4 h-4 text-purple-400" /> AI 解读
                            </button>
                            <a href={paper.doi || '#'} target="_blank" className="ml-auto flex items-center gap-2 text-white/40 hover:text-white text-sm">
                                <BookOpen className="w-4 h-4" /> 原文链接
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
