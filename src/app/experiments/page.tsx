import ExperimentBoard from '@/components/ExperimentBoard';

export default function ExperimentsPage() {
    return (
        <main className="max-w-7xl mx-auto px-4">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">实验进度看板</h1>
                <p className="text-white/60">全流程管理您的科研假设与实验进度。</p>
            </header>

            <ExperimentBoard />
        </main>
    );
}
