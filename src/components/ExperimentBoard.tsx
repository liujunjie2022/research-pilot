"use client";

import { useState } from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';

type Experiment = {
    id: string;
    title: string;
    status: 'planning' | 'running' | 'analyzing' | 'done';
    tags: string[];
};

export default function ExperimentBoard() {
    const [experiments, setExperiments] = useState<Experiment[]>([
        { id: '1', title: '基线模型训练 (Baseline)', status: 'done', tags: ['AI', 'v1'] },
        { id: '2', title: '超参数微调', status: 'running', tags: ['AI', '优化'] },
        { id: '3', title: '消融实验 (Ablation)', status: 'planning', tags: ['验证'] },
    ]);

    const columns = [
        { id: 'planning', label: '计划中 (Planning)', color: 'bg-yellow-500/10 border-yellow-500/20' },
        { id: 'running', label: '进行中 (Running)', color: 'bg-blue-500/10 border-blue-500/20' },
        { id: 'analyzing', label: '数据分析 (Analyzing)', color: 'bg-purple-500/10 border-purple-500/20' },
        { id: 'done', label: '已完成 (Done)', color: 'bg-green-500/10 border-green-500/20' },
    ];

    return (
        <div className="flex gap-6 overflow-x-auto pb-8">
            {columns.map(col => (
                <div key={col.id} className={`flex-shrink-0 w-80 rounded-xl border ${col.color} backdrop-blur-sm flex flex-col`}>
                    <div className="p-4 border-b border-white/5 flex justify-between items-center">
                        <h3 className="font-semibold">{col.label}</h3>
                        <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full">
                            {experiments.filter(e => e.status === col.id).length}
                        </span>
                    </div>

                    <div className="p-3 flex-1 space-y-3 min-h-[500px]">
                        {experiments.filter(e => e.status === col.id).map(exp => (
                            <div key={exp.id} className="glass bg-white/5 p-4 rounded-lg cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors group relative">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-medium text-sm">{exp.title}</h4>
                                    <button className="text-white/20 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex gap-2 flex-wrap">
                                    {exp.tags.map(tag => (
                                        <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/60">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <button className="w-full py-2 flex items-center justify-center gap-2 text-sm text-white/40 hover:bg-white/5 rounded-lg border border-dashed border-white/10 hover:border-white/20 transition-all">
                            <Plus className="w-4 h-4" /> 新建实验
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
