import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Download, 
  Sparkles, 
  Code, 
  Terminal, 
  Check, 
  Copy, 
  Cpu, 
  Layers, 
  FolderGit, 
  Heart 
} from "lucide-react";

export default function App() {
  const [copied, setCopied] = useState(false);

  const terminalCommand = "npm install\nnpm run dev";

  const handleCopy = () => {
    navigator.clipboard.writeText(terminalCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex flex-col justify-between">
      {/* Top Banner */}
      <header className="border-b border-slate-100 bg-white/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Code className="w-5 h-5" id="header-logo-icon" />
            </div>
            <div>
              <h1 className="font-semibold text-slate-900 tracking-tight" id="app-title">
                Template Vazio React
              </h1>
              <p className="text-xs text-slate-500 font-mono" id="app-version">
                vite@6.2.3 • tailwindcss@4.0
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Pronto para Download
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16 flex-1 w-full flex flex-col justify-center">
        <div className="space-y-12">
          {/* Welcome Text */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 mb-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Seu workspace está limpo</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-none"
              id="main-heading"
            >
              Template de App <span className="text-indigo-600">Inicializado</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-slate-600 max-w-lg mx-auto"
              id="sub-heading"
            >
              Criei uma estrutura totalmente limpa, moderna e leve para você começar com o pé direito. Sem poluição visual, pronta para baixar.
            </motion.p>
          </div>

          {/* Cards Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Guide to download */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4" id="guide-card">
              <div className="space-y-3">
                <div className="p-2 w-fit bg-rose-50 text-rose-600 rounded-xl">
                  <Download className="w-6 h-6" id="download-icon" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Como Fazer o Download?</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Para baixar este projeto completo como um arquivo <span className="font-semibold text-indigo-600">ZIP</span> ou exportá-lo diretamente para o seu <span className="font-semibold text-indigo-600">GitHub</span>:
                </p>
                <ol className="text-xs text-slate-500 space-y-2 list-decimal list-inside pl-1">
                  <li>Abra o menu de configurações/ações rápidas no canto superior direito do <span className="font-medium text-slate-700">Google AI Studio</span>.</li>
                  <li>Selecione a opção de <span className="font-medium text-indigo-600">Exportar para ZIP</span> ou <span className="font-medium text-indigo-600">Exportar para GitHub</span>.</li>
                  <li>Extraia o arquivo localmente, instale as dependências e comece a editar!</li>
                </ol>
              </div>
              <div className="pt-2 text-xs text-slate-400 italic">
                * Todas as configurações, dependências e estilos do Tailwind estão empacotados.
              </div>
            </div>

            {/* Quick Terminal & Tech Stack */}
            <div className="space-y-6">
              {/* Tech stack breakdown */}
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4" id="tech-card">
                <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-slate-500" />
                  Arquitetura Integrada
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <p className="font-medium text-slate-700">React 19</p>
                      <p className="text-[10px] text-slate-400">Bibliotecas reativas</p>
                    </div>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                    <FolderGit className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <p className="font-medium text-slate-700">Vite 6</p>
                      <p className="text-[10px] text-slate-400">Build ultra-rápido</p>
                    </div>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2" style={{ gridColumn: "span 2" }}>
                    <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0"></div>
                    <div className="flex justify-between items-center w-full">
                      <p className="font-medium text-slate-700">Tailwind CSS 4.0</p>
                      <p className="text-[10px] text-slate-400 font-mono">@tailwindcss/vite</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terminal code snippet */}
              <div className="bg-slate-900 text-slate-300 p-5 rounded-2xl shadow-inner font-mono text-xs relative overflow-hidden group" id="terminal-card">
                <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={handleCopy}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Copiar comandos"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.div
                          key="copied"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Check className="w-4 h-4 text-emerald-400" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Copy className="w-4 h-4" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
                
                {/* Simulated Linux Dots */}
                <div className="flex gap-1.5 mb-3.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                </div>

                <div className="space-y-1">
                  <p className="text-slate-500"># Instale as dependências e inicie o dev server</p>
                  <p className="text-indigo-400">$ npm install</p>
                  <p className="text-indigo-400">$ npm run dev</p>
                  <p className="text-slate-500 mt-2"># Servidor iniciado com sucesso localmente em:</p>
                  <p className="text-emerald-400">➜  Local:   http://localhost:3000/</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Minimal Code View Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4"
            id="workspace-preview"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                Estrutura de Arquivos do Projeto
              </span>
              <span className="text-xs font-mono text-slate-400">clean-template/</span>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 font-mono text-xs text-slate-500 space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="text-indigo-500">📁</span>
                <span className="text-slate-800">src/</span>
              </div>
              <div className="pl-6 flex items-center gap-1.5 border-l border-slate-200 ml-2">
                <span className="text-slate-400">📄</span>
                <span className="text-slate-700">App.tsx</span>
                <span className="text-slate-400 text-[10px]">(componente principal limpo)</span>
              </div>
              <div className="pl-6 flex items-center gap-1.5 border-l border-slate-200 ml-2">
                <span className="text-slate-400">📄</span>
                <span className="text-slate-700">index.css</span>
                <span className="text-slate-400 text-[10px]">(estilos globais do Tailwind 4)</span>
              </div>
              <div className="pl-6 flex items-center gap-1.5 border-l border-slate-200 ml-2">
                <span className="text-slate-400">📄</span>
                <span className="text-slate-700">main.tsx</span>
                <span className="text-slate-400 text-[10px]">(entry-point)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">📄</span>
                <span>package.json</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">📄</span>
                <span>vite.config.ts</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">📄</span>
                <span>tsconfig.json</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white/50 py-6 text-center text-xs text-slate-400 mt-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p id="footer-text">
            © {currentYear} Template de App Vazio. Use para criar qualquer aplicação incrível.
          </p>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Criado com</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>para desenvolvedores modernos</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
