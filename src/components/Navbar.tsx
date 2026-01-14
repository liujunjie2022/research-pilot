import Link from 'next/link';
import { Microscope, Search, Library, FlaskConical } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="glass sticky top-4 z-50 mx-4 mt-4 rounded-xl px-6 py-3 flex items-center justify-between shadow-lg mb-8">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                <div className="bg-primary p-1.5 rounded-lg">
                    <Microscope className="w-5 h-5 text-white" />
                </div>
                <span>Research<span className="text-primary">Pilot</span></span>
            </Link>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
                <Link href="/search" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Search className="w-4 h-4" />
                    文献搜索
                </Link>
                <Link href="/library" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Library className="w-4 h-4" />
                    我的文献库
                </Link>
                <Link href="/experiments" className="flex items-center gap-2 hover:text-white transition-colors">
                    <FlaskConical className="w-4 h-4" />
                    实验管理
                </Link>
            </div>

            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border border-white/20"></div>
            </div>
        </nav>
    );
}
