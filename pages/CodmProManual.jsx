import React, { useState, useEffect } from 'react';
import { 
  Crosshair, 
  Zap, 
  Target, 
  CheckCircle2, 
  Circle, 
  Shield, 
  Sliders, 
  Footprints, 
  RotateCcw, 
  Award,
  Flame,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';

const MANUAL_DATA = {
  configuracoes: [
    {
      id: 'cfg-1',
      title: 'Velocidade Fixa (Fixed Speed)',
      category: 'Sensibilidade',
      detail: 'Desativa a aceleração variável. Mover o dedo por uma distância X sempre gira a câmera no mesmo ângulo, criando memória muscular pura no córtex motor.',
      proTip: 'Mantenha o multiplicador de aceleração entre 120 e 140 para conseguir girar 180° com um único deslize confortável.'
    },
    {
      id: 'cfg-2',
      title: 'Vincular Sensibilidade com Resolução: OFF',
      category: 'Tela',
      detail: 'Impede que o jogo altere a escala da sua mira com base na densidade de pixels. Mantém a proporção física exata do toque.',
      proTip: 'Só ative se você alternar frequentemente entre dispositivos de tamanhos muito diferentes (ex: Celular e iPad).'
    },
    {
      id: 'cfg-3',
      title: 'HUD 3 ou 4 Dedos + Botões Separados',
      category: 'Controles',
      detail: 'Separe o botão de Mirar (ADS) do botão de Atirar (Hip-fire). Nunca use o botão automático de "Mirar e Atirar" para QuickScope.',
      proTip: 'Use "Segurar para Mirar" (Tap and Hold) e desligue "Botão de mira para rotação" para evitar tremores no tiro.'
    },
    {
      id: 'cfg-4',
      title: 'Campo de Visão (FOV) em 75',
      category: 'Câmera',
      detail: 'Equilíbrio ideal entre visão periférica e tamanho dos alvos à distância.',
      proTip: 'FOV em 90 deixa os inimigos pequenos demais para microajustes precisos de Sniper.'
    }
  ],
  quickscope: [
    {
      id: 'qs-1',
      step: '01',
      title: 'Crosshair Placement (Pré-Mira)',
      desc: 'Mantenha o ponto branco central sempre na altura do peito/cabeça e colado nas quinas. O ajuste acontece ANTES de apertar o botão de mira.',
      drill: 'Ande pelo mapa no modo treino mantendo o ponto branco travado em um alvo fixo enquanto faz strafe lateral.'
    },
    {
      id: 'qs-2',
      step: '02',
      title: 'Abertura + Microajuste',
      desc: 'Segure o botão de mira com o indicador esquerdo. Durante a subida da arma, faça apenas um ajuste fino com o polegar direito se o alvo se mover.',
      drill: 'Treine puxadas curtas (flicks) de 2cm na tela em bots estáticos até acertar 10 seguidas sem errar.'
    },
    {
      id: 'qs-3',
      step: '03',
      title: 'Disparo no Sweet Spot (Blankscope)',
      desc: 'Aperte o tiro com o indicador direito no exato milissegundo em que a cruz da luneta aparecer. Solte o botão de mira imediatamente.',
      drill: 'Atire na parede do campo de treino tentando disparar o mais rápido possível até achar o limite onde a bala ainda vai reta no centro.'
    },
    {
      id: 'qs-4',
      step: '04',
      title: 'Cancelamento de Animação (QQ / Switch)',
      desc: 'Assim que disparar, troque para a faca/pistola e volte para a sniper. Isso cancela o ferrolho lento e devolve a velocidade máxima de corrida.',
      drill: 'Repita o ciclo: Mirar -> Atirar -> Trocar para Faca -> Deslizar (Slide) -> Voltar para Sniper.'
    }
  ],
  movimentacao: [
    {
      id: 'mov-1',
      name: 'Slide Cancel (Cancelamento de Deslize)',
      difficulty: 'Essencial',
      howTo: 'Corra -> Aperte Agachar para iniciar o deslize -> Antes do deslize terminar, aperte Pular ou Mirar (ADS) para levantar instantaneamente com a arma pronta.',
      whyProsUse: 'Quebra a previsão de mira do inimigo, evita a animação lenta no final do slide e permite abrir pixels já mirando.',
      practice: 'Percorra todo o mapa de treino usando Slide Cancel a cada 2 segundos sem deixar o personagem agachar por completo (o famoso "dead slide").'
    },
    {
      id: 'mov-2',
      name: 'Jump Shot & Corner Jump',
      difficulty: 'Intermediário',
      howTo: 'Corra em direção a uma quina -> Pule lateralmente para fora da cobertura -> Abra a mira no ar já alinhado com a posição do inimigo.',
      whyProsUse: 'Tira a sua cabeça da linha de pré-mira padrão do adversário e garante vantagem de câmera (peeker’s advantage).',
      practice: 'Use uma parede no modo treino como quina, pule para fora e acerte o bot antes de tocar o chão.'
    },
    {
      id: 'mov-3',
      name: 'Strafe (Movimento Lateral Errático)',
      difficulty: 'Essencial',
      howTo: 'Durante uma troca de tiros, mova o analógico esquerdo rapidamente de um lado para o outro (A-D / Esquerda-Direita) sem parar em linha reta.',
      whyProsUse: 'Dificulta o rastreamento (tracking) do inimigo enquanto você mantém o seu ponto branco centralizado nele.',
      practice: 'Fique de frente para um bot e atire enquanto se move em zigue-zague, compensando o seu próprio movimento com o polegar direito.'
    },
    {
      id: 'mov-4',
      name: 'B-Hop (Bunny Hop)',
      difficulty: 'Avançado',
      howTo: 'Faça um Slide -> Pule no final do deslize -> Assim que os pés tocarem o chão, pule imediatamente de novo mantendo o direcional inclinado.',
      whyProsUse: 'Mantém o impulso de velocidade no ar em sequências de pulos, tornando você um alvo extremamente difícil para snipers.',
      practice: 'Tente encadear 3 pulos seguidos mantendo a velocidade inicial do slide em linha reta no campo de treino.'
    },
    {
      id: 'mov-5',
      name: 'Snake / Snaking (Espiar Agachado)',
      difficulty: 'Pro / Competitivo',
      howTo: 'Atrás de uma cobertura baixa (caixas/muros), alterne rapidamente entre Deitar (Prone) e Correr/Agachar para levantar a cabeça por frações de segundo.',
      whyProsUse: 'Permite coletar informação da posição inimiga sem expor seu corpo tempo suficiente para levar um tiro.',
      practice: 'Pratique atrás das caixas do modo treino até conseguir subir e descer a visão sem ficar preso na animação de deitar.'
    },
    {
      id: 'mov-6',
      name: 'Dolphin Dive / Drop Shot Tático',
      difficulty: 'Intermediário',
      howTo: 'Em combates curtos inesperados, segure o botão de agachar (ou aperte o botão dedicado de deitar) enquanto já está atirando.',
      whyProsUse: 'Faz o inimigo errar todos os tiros do meio do spray que estavam mirados no seu peito/cabeça.',
      practice: 'Atire em um bot e deite no meio do pente sem tirar a mira do peito dele (compensando a câmera subindo).'
    }
  ]
};

export default function CodmProManual() {
  const [activeTab, setActiveTab] = useState('config');
  const [completedItems, setCompletedItems] = useState({});
  const [expandedMov, setExpandedMov] = useState('mov-1');
  const [dailyStreak, setDailyStreak] = useState(1);

  useEffect(() => {
    const savedProgress = localStorage.getItem('codm_pro_manual_progress');
    const savedStreak = localStorage.getItem('codm_pro_manual_streak');
    if (savedProgress) {
      try {
        setCompletedItems(JSON.parse(savedProgress));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedStreak) {
      setDailyStreak(Number(savedStreak));
    }
  }, []);

  const toggleComplete = (id) => {
    const updated = {
      ...completedItems,
      [id]: !completedItems[id]
    };
    setCompletedItems(updated);
    localStorage.setItem('codm_pro_manual_progress', JSON.stringify(updated));
  };

  const resetProgress = () => {
    if (window.confirm('Deseja zerar todo o seu progresso salvo de treino?')) {
      setCompletedItems({});
      localStorage.removeItem('codm_pro_manual_progress');
    }
  };
  const totalItems = 
    MANUAL_DATA.configuracoes.length + 
    MANUAL_DATA.quickscope.length + 
    MANUAL_DATA.movimentacao.length;
  
  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalItems) * 100);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 pb-12">
      {/* Top Tactical Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/90 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/40 rounded-lg">
                <Crosshair className="w-7 h-7 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-amber-500 text-zinc-950 rounded-sm">
                    MJ Competitivo
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">CODM // PRO FIELD MANUAL</span>
                </div>
                <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase text-white mt-0.5">
                  Manual de Maestria & Memória Muscular
                </h1>
              </div>
            </div>

            {/* Progress Widget */}
            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg flex items-center gap-4 min-w-[240px]">
              <div className="flex-1">
                <div className="flex justify-between text-xs font-bold uppercase mb-1">
                  <span className="text-zinc-400">Maestria Geral</span>
                  <span className="text-amber-400">{progressPercent}% ({completedCount}/{totalItems})</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
              <button 
                onClick={resetProgress}
                title="Resetar progresso"
                className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-900 rounded transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex gap-2 mt-5 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab('config')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                activeTab === 'config'
                  ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/10'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Sliders className="w-4 h-4" />
              1. Sensibilidade & Cérebro
            </button>

            <button
              onClick={() => setActiveTab('quickscope')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                activeTab === 'quickscope'
                  ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/10'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Target className="w-4 h-4" />
              2. Sniper QuickScope
            </button>

            <button
              onClick={() => setActiveTab('movimentacao')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                activeTab === 'movimentacao'
                  ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/10'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Footprints className="w-4 h-4" />
              3. Movimentação Pro (1 a 1)
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-4 mt-6">
        
        {/* TAB 1: CONFIGURAÇÕES & MEMÓRIA MUSCULAR */}
        {activeTab === 'config' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/70 border-l-4 border-amber-500 p-4 rounded-r-lg">
              <h2 className="text-sm font-bold uppercase text-amber-400 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Regra Científica da Memória Muscular
              </h2>
              <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
                O cerebelo aprende por <strong>consistência espacial</strong>: deslizar o polegar por uma distância X precisa sempre girar a câmera no mesmo ângulo. Mantenha os mesmos valores por pelo menos <strong>14 dias</strong> antes de qualquer microajuste.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MANUAL_DATA.configuracoes.map((item) => {
                const isDone = !!completedItems[item.id];
                return (
                  <div 
                    key={item.id}
                    className={`p-5 rounded-xl border transition-all ${
                      isDone 
                        ? 'bg-zinc-900/40 border-emerald-500/40' 
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                        <h3 className="text-base font-bold text-white mt-2">{item.title}</h3>
                      </div>
                      <button
                        onClick={() => toggleComplete(item.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isDone ? 'text-emerald-400 bg-emerald-500/10' : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                        title="Marcar como configurado"
                      >
                        {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                      </button>
                    </div>
                    
                    <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                      {item.detail}
                    </p>

                    <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-start gap-2 text-xs text-zinc-400">
                      <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong className="text-zinc-200">Dica Pro:</strong> {item.proTip}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Calibragem 180 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Teste Prático: A Regra do Giro de 180°
              </h3>
              <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                Entre no Modo de Treinamento, coloque o polegar direito na posição natural de repouso e deslize até a borda direita da tela. Ajuste a <strong>Sensibilidade Padrão</strong> até que esse movimento único gire seu personagem exatamente <strong>180 graus</strong>.
              </p>
            </div>
          </div>
        )}
        {/* TAB 2: SNIPER QUICKSCOPE */}
        {activeTab === 'quickscope' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/70 border-l-4 border-amber-500 p-4 rounded-r-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold uppercase text-amber-400">
                  Sequência Mecânica do QuickScope (4 Fases)
                </h2>
                <p className="text-sm text-zinc-300 mt-1">
                  O segredo dos snipers profissionais não é puxar a mira rápido depois de abrir a luneta, mas sim <strong>alinhar o ponto branco antes</strong> de apertar o botão.
                </p>
              </div>
              <span className="text-xs font-mono bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded text-amber-400 whitespace-nowrap">
                GUNSMITH: 100% ADS SPEED
              </span>
            </div>

            <div className="space-y-4">
              {MANUAL_DATA.quickscope.map((item) => {
                const isDone = !!completedItems[item.id];
                return (
                  <div 
                    key={item.id}
                    className={`p-5 rounded-xl border transition-all ${
                      isDone 
                        ? 'bg-zinc-900/40 border-emerald-500/40' 
                        : 'bg-zinc-900 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-mono font-black text-amber-400 shrink-0">
                          {item.step}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white">{item.title}</h3>
                          <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleComplete(item.id)}
                        className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                          isDone ? 'text-emerald-400 bg-emerald-500/10' : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                        title="Marcar fase como dominada"
                      >
                        {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                      </button>
                    </div>

                    <div className="mt-4 ml-0 sm:ml-14 bg-zinc-950/90 border border-zinc-800/80 p-3.5 rounded-lg">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                        Exercício no Campo de Treino:
                      </span>
                      <p className="text-xs text-zinc-300 leading-relaxed">{item.drill}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: MOVIMENTAÇÃO PRO PLAYER (1 A 1) */}
        {activeTab === 'movimentacao' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/70 border-l-4 border-amber-500 p-4 rounded-r-lg">
              <h2 className="text-sm font-bold uppercase text-amber-400 flex items-center gap-2">
                <Flame className="w-4 h-4" />
                Protocolo de Maestria 1 a 1
              </h2>
              <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
                Não tente aprender todas as movimentações ao mesmo tempo. Escolha <strong>apenas 1 técnica abaixo</strong>, pratique por 15 minutos no modo treino e aplique exclusivamente ela nas suas partidas do dia até automatizar.
              </p>
            </div>

            <div className="space-y-3">
              {MANUAL_DATA.movimentacao.map((mov) => {
                const isDone = !!completedItems[mov.id];
                const isExpanded = expandedMov === mov.id;

                return (
                  <div 
                    key={mov.id}
                    className={`rounded-xl border transition-all overflow-hidden ${
                      isDone 
                        ? 'bg-zinc-900/40 border-emerald-500/40' 
                        : 'bg-zinc-900 border-zinc-800'
                    }`}
                  >
                    {/* Accordion Header */}
                    <div 
                      onClick={() => setExpandedMov(isExpanded ? null : mov.id)}
                      className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer hover:bg-zinc-800/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-wrap">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComplete(mov.id);
                          }}
                          className={`p-1 rounded-lg transition-colors ${
                            isDone ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                          title="Marcar movimentação como dominada"
                        >
                          {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                        </button>

                        <div>
                          <h3 className={`text-base font-bold ${isDone ? 'text-emerald-300' : 'text-white'}`}>
                            {mov.name}
                          </h3>
                        </div>

                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          mov.difficulty === 'Essencial' 
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                            : mov.difficulty === 'Intermediário'
                            ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                            : 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                        }`}>
                          {mov.difficulty}
                        </span>
                      </div>

                      <div className="text-zinc-400">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>

                    {/* Accordion Body */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-2 border-t border-zinc-800/80 space-y-4 bg-zinc-950/40">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-zinc-900/90 p-3.5 rounded-lg border border-zinc-800">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                              Como Executar (Sequência de Botões):
                            </span>
                            <p className="text-xs text-zinc-200 leading-relaxed">{mov.howTo}</p>
                          </div>

                          <div className="bg-zinc-900/90 p-3.5 rounded-lg border border-zinc-800">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 block mb-1">
                              Por que os Pros Usam:
                            </span>
                            <p className="text-xs text-zinc-200 leading-relaxed">{mov.whyProsUse}</p>
                          </div>
                        </div>

                        <div className="bg-emerald-950/20 border border-emerald-500/30 p-3.5 rounded-lg">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                            Treino de Maestria (Modo Treinamento):
                          </span>
                          <p className="text-xs text-zinc-200 leading-relaxed">{mov.practice}</p>
                        </div>

                        <div className="flex justify-end">
                          <button
                            onClick={() => toggleComplete(mov.id)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                              isDone
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                            }`}
                          >
                            <Award className="w-4 h-4" />
                            {isDone ? 'Técnica Dominada (Salvo)' : 'Marcar Técnica como Dominada'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

