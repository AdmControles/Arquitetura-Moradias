import { useState } from 'react';
import { Download } from 'lucide-react';
import { CostScope } from './components/CostScope';
import { HomologationMatrix } from './components/HomologationMatrix';
import { PracticalArchitecture } from './components/PracticalArchitecture';
import { ArchTabId } from './data/admCoArchitectureData';
import { downloadArchitectureHtml } from './utils/exportArchitectureHtml';

export default function App() {
  const [activeTab, setActiveTab] = useState<ArchTabId>('practical');

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Top Bar */}
      <header className="shrink-0 bg-white border-b border-slate-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 min-h-12 py-1.5 sm:py-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 sm:gap-6">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Arquitetura do Moradias
          </span>

          <nav
            aria-label="Visualizações da arquitetura"
            className="flex items-center gap-5 sm:gap-7 text-xs sm:text-sm font-medium overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => setActiveTab('practical')}
              aria-current={activeTab === 'practical' ? 'page' : undefined}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'practical'
                  ? 'border-amber-500 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Arquitetura na Prática
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('costs')}
              aria-current={activeTab === 'costs' ? 'page' : undefined}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'costs'
                  ? 'border-emerald-600 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Custos Estimados
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('matrix')}
              aria-current={activeTab === 'matrix' ? 'page' : undefined}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'matrix'
                  ? 'border-amber-600 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Matriz de Ferramentas e Segurança
            </button>
          </nav>

          <button
            type="button"
            onClick={downloadArchitectureHtml}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Baixar HTML</span>
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 min-h-0 w-full px-2.5 sm:px-3.5 py-1.5">
        <div className="h-full min-h-0 w-full">
          {activeTab === 'practical' && <PracticalArchitecture />}
          {activeTab === 'costs' && <CostScope />}
          {activeTab === 'matrix' && <HomologationMatrix />}
        </div>
      </main>
    </div>
  );
}
