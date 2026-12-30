import React, { useState, useEffect } from 'react';
import {
  Crosshair,
  Compass,
  Eye,
  Target,
  CheckCircle2,
  Circle,
  Sliders,
  AlertTriangle,
  RotateCcw,
  Save,
  Sparkles,
  MoveHorizontal,
  ZoomIn
} from 'lucide-react';

const CALIBRATION_STEPS = [
  {
    id: 'step-0',
    phase: 'FASE 0',
    title: 'Preparação do Ambiente (Zerar Variáveis)',
    subtitle: 'Antes de mexer em qualquer número, elimine o que sabota o seu cérebro.',
    why: 'Se o jogo alterar a velocidade do seu dedo dinamicamente ou mudar o tamanho visual dos alvos no meio do processo, seu córtex motor nunca vai criar uma referência física fixa.',
    howTo: [
      'Modo de Rotação: Selecione "Velocidade Fixa" (Fixed Speed) e deixe o valor base em 120.',
      'Vincular Sensibilidade com Resolução: Deixe DESATIVADO (Off).',
      'Campo de Visão (FOV): Defina em 75 (padrão competitivo para Snipers e ARs).',
      'Giroscópio: Desligue temporariamente para achar sua sensibilidade pura de dedo primeiro.'
    ],
    checkpoint: 'Entre no Modo de Treinamento, fique de frente para a parede principal e verifique se a tela responde de forma linear.'
  },
  {
    id: 'step-1',
    phase: 'FASE 1',
    title: 'Calibragem Base: A Regra do Giro de 180°',
    subtitle: 'Descobrindo a sua Sensibilidade Padrão (Câmera sem mirar).',
    why: 'No MJ, você precisa virar de costas instantaneamente quando toma tiro sem precisar levantar o polegar da tela. Essa distância física define o limite máximo da sua área de deslize confortável.',
    howTo: [
      'Coloque o polegar direito na posição natural de repouso na tela (onde ele fica ao andar).',
      'Deslize o dedo em um movimento único e confortável até encostar na borda direita da tela.',
      'Observe o quanto o personagem girou: se girou MENOS de 180° (não olhou totalmente para trás), AUMENTE a Sensibilidade Padrão de 10 em 10.',
      'Se girou MAIS de 180° (passou do ponto), DIMINUA de 10 em 10 até parar exatamente de costas.'
    ],
    checkpoint: 'Repita o deslize 5 vezes seguidas. Em pelo menos 4 delas, você deve terminar olhando exatamente para a parede oposta.'
  },
  {
    id: 'step-2',
    phase: 'FASE 2',
    title: 'Ajuste de Precisão: Sensibilidade de Mira (ADS)',
    subtitle: 'Calibrando o controle de recuo e a troca de alvos próximos.',
    why: 'A mira aberta (ADS) precisa ser mais lenta que a câmera livre para permitir microcorreções milimétricas no peito/cabeça do inimigo sem que a mira "escorregue" para fora do corpo dele.',
    whyFormula: 'Regra de ouro: sua Sensibilidade de Mira (ADS) deve ficar entre 65% e 80% do valor que você encontrou na Sensibilidade Padrão.',
    howTo: [
      'Pegue uma AR ou SMG sem acessórios de controle de recuo (ex: M4 ou Rus-79U).',
      'Fique a 15 metros de distância dos alvos no Modo Treino.',
      'Mire em um alvo, atire 5 balas e puxe a mira para o alvo imediatamente ao lado.',
      'DIAGNÓSTICO DO ERRO: Se a mira PASSAR direto do segundo alvo (Overflick), abaixe o ADS em 5 pontos. Se a mira PARAR ANTES de chegar no alvo (Underflick), aumente em 5 pontos.'
    ],
    checkpoint: 'Você consegue alternar o tiro entre dois alvos lado a lado parando a mira exatamente no centro de ambos sem corrigir duas vezes.'
  },
  {
    id: 'step-3',
    phase: 'FASE 3',
    title: 'Teste de Rastreamento (Tracking em Movimento)',
    subtitle: 'Validando se a sua sensi acompanha inimigos correndo e deslizando.',
    why: 'Alvos parados enganam. No MJ real, jogadores fazem slide e strafe. Sua sensibilidade precisa permitir que você acompanhe a velocidade lateral do inimigo sem fazer força excessiva no dedo.',
    howTo: [
      'No painel do Modo Treino, ative os bots em movimento com velocidade RÁPIDA e direção aleatória.',
      'Sem atirar, apenas mire (ADS) e tente manter o centro da retícula colado no peito do bot enquanto você também anda para os lados.',
      'Se a sua mira ficar "atrás" do bot correndo, aumente 3 pontos.',
      'Se a sua mira ficar "tremendo" ou passando na frente dele, diminua 3 pontos.'
    ],
    checkpoint: 'Conseguir manter a mira colada em um bot correndo por 3 segundos contínuos.'
  },
  {
    id: 'step-4',
    phase: 'FASE 4',
    title: 'Calibragem Específica: Mira de Sniper (QuickScope)',
    subtitle: 'Ajustando a puxada curta (Flick) da luneta de precisão.',
    why: 'Para QuickScope, você não arrasta a tela inteira com a luneta aberta; você usa micro-flicks de 1cm a 2cm para corrigir alvos que se mexeram no último milissegundo.',
    howTo: [
      'Comece colocando a Sensibilidade de Mira de Precisão (Sniper Scope) entre 45 e 65.',
      'Coloque o ponto branco central a cerca de 2 dedos de distância ao lado de um bot parado.',
      'Aperte para abrir a mira e, durante a animação de subida da luneta, dê um toque seco com o polegar até o peito do bot e atire.',
      'Se o tiro passar do bot, reduza 3 pontos. Se ficar curto e acertar o ar ao lado dele, aumente 3 pontos.'
    ],
    checkpoint: 'Acertar 8 de 10 quickscopes com microajuste lateral sem precisar arrastar o dedo lentamente.'
  }
];

export default function CodmSensiFinder() {
  const [completedSteps, setCompletedSteps] = useState({});
  const [sensiValues, setSensiValues] = useState({
    cameraStandard: '',
    adsStandard: '',
    sniperScope: '',
    firingCamera: '',
    firingAds: '',
    firingSniper: ''
  });
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const savedSteps = localStorage.getItem('codm_sensi_steps');
    const savedVals = localStorage.getItem('codm_sensi_values');
    if (savedSteps) {
      try {
        setCompletedSteps(JSON.parse(savedSteps));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedVals) {
      try {
        setSensiValues(JSON.parse(savedVals));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleStep = (id) => {
    const updated = { ...completedSteps, [id]: !completedSteps[id] };
    setCompletedSteps(updated);
    localStorage.setItem('codm_sensi_steps', JSON.stringify(updated));
  };

  const handleInputChange = (field, value) => {
    const updated = { ...sensiValues, [field]: value };
    setSensiValues(updated);
    localStorage.setItem('codm_sensi_values', JSON.stringify(updated));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  const copyCameraToFiring = () => {
    const updated = {
      ...sensiValues,
      firingCamera: sensiValues.cameraStandard,
      firingAds: sensiValues.adsStandard,
      firingSniper: sensiValues.sniperScope
    };
    setSensiValues(updated);
    localStorage.setItem('codm_sensi_values', JSON.stringify(updated));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  const resetAll = () => {
    if (window.confirm('Deseja limpar seus valores salvos e reiniciar o guia de calibragem?')) {
      setCompletedSteps({});
      setSensiValues({
        cameraStandard: '',
        adsStandard: '',
        sniperScope: '',
        firingCamera: '',
        firingAds: '',
        firingSniper: ''
      });
      localStorage.removeItem('codm_sensi_steps');
      localStorage.removeItem('codm_sensi_values');
    }
  };
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const totalSteps = CALIBRATION_STEPS.length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  // Sugestão automática de ADS (72% da Câmera Padrão)
  const suggestedAds = sensiValues.cameraStandard
    ? Math.round(Number(sensiValues.cameraStandard) * 0.72)
    : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 pb-14">
      {/* Header Tático */}
      <header className="border-b border-zinc-800 bg-zinc-900/95 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/40 rounded-lg">
                <Compass className="w-7 h-7 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-amber-500 text-zinc-950 rounded-sm">
                    Laboratório de Calibragem
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">CODM // SENSI FINDER</span>
                </div>
                <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase text-white mt-0.5">
                  Como Achar Sua Sensibilidade Perfeita
                </h1>
              </div>
            </div>

            {/* Barra de Progresso + Reset */}
            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg flex items-center gap-4 min-w-[250px]">
              <div className="flex-1">
                <div className="flex justify-between text-xs font-bold uppercase mb-1">
                  <span className="text-zinc-400">Etapas Concluídas</span>
                  <span className="text-amber-400">{progressPercent}% ({completedCount}/{totalSteps})</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
              <button
                onClick={resetAll}
                title="Resetar tudo"
                className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-900 rounded transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-6 space-y-8">
        {/* PAINEL DE REGISTRO DA SUA SENSIBILIDADE (LOCALSTORAGE) */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                Sua Ficha de Sensibilidade (Salva Automaticamente)
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Vá preenchendo os números conforme avança nas fases abaixo.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {savedNotice && (
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1 animate-pulse">
                  <Save className="w-3.5 h-3.5" /> Salvo!
                </span>
              )}
              <button
                onClick={copyCameraToFiring}
                className="text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-400 border border-zinc-700 transition-colors"
              >
                Espelhar Câmera → Disparo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
            {/* Coluna 1: Sensibilidade da Câmera */}
            <div className="space-y-3 bg-zinc-950/60 p-4 rounded-lg border border-zinc-800/80">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <Eye className="w-4 h-4 text-amber-400" />
                Sensibilidade da Câmera (Olhar)
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Padrão (180°)</label>
                  <input
                    type="number"
                    placeholder="Ex: 110"
                    value={sensiValues.cameraStandard}
                    onChange={(e) => handleInputChange('cameraStandard', e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded px-3 py-2 text-sm font-mono text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Mira (ADS)</label>
                  <input
                    type="number"
                    placeholder={suggestedAds ? `Sug: ${suggestedAds}` : 'Ex: 80'}
                    value={sensiValues.adsStandard}
                    onChange={(e) => handleInputChange('adsStandard', e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded px-3 py-2 text-sm font-mono text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Mira Sniper</label>
                  <input
                    type="number"
                    placeholder="Ex: 55"
                    value={sensiValues.sniperScope}
                    onChange={(e) => handleInputChange('sniperScope', e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded px-3 py-2 text-sm font-mono text-white outline-none"
                  />
                </div>
              </div>

              {suggestedAds && (
                <p className="text-[11px] text-amber-400/90 flex items-center gap-1.5 pt-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  Ponto de partida ideal para sua Mira (ADS): <strong>{suggestedAds}</strong> (72% da Padrão).
                </p>
              )}
            </div>

            {/* Coluna 2: Sensibilidade de Disparo */}
            <div className="space-y-3 bg-zinc-950/60 p-4 rounded-lg border border-zinc-800/80">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-emerald-400" />
                Sensibilidade de Disparo (Atirando)
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Padrão</label>
                  <input
                    type="number"
                    placeholder="Ex: 110"
                    value={sensiValues.firingCamera}
                    onChange={(e) => handleInputChange('firingCamera', e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-emerald-500 rounded px-3 py-2 text-sm font-mono text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Mira (ADS)</label>
                  <input
                    type="number"
                    placeholder="Ex: 80"
                    value={sensiValues.firingAds}
                    onChange={(e) => handleInputChange('firingAds', e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-emerald-500 rounded px-3 py-2 text-sm font-mono text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Mira Sniper</label>
                  <input
                    type="number"
                    placeholder="Ex: 55"
                    value={sensiValues.firingSniper}
                    onChange={(e) => handleInputChange('firingSniper', e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-emerald-500 rounded px-3 py-2 text-sm font-mono text-white outline-none"
                  />
                </div>
              </div>

              <p className="text-[11px] text-zinc-400 pt-1">
                *Pros mantêm Disparo igual à Câmera para o cérebro não sentir mudança brusca ao apertar o gatilho.
              </p>
            </div>
          </div>
        </section>
        {/* GUIA PASSO A PASSO DE CALIBRAGEM */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-amber-400" />
              Protocolo de Teste em Campo (Passo a Passo)
            </h2>
            <span className="text-xs text-zinc-400 hidden sm:inline">
              Marque cada fase após validar no Modo Treino
            </span>
          </div>

          <div className="space-y-5">
            {CALIBRATION_STEPS.map((step) => {
              const isDone = !!completedSteps[step.id];

              return (
                <article
                  key={step.id}
                  className={`rounded-xl border transition-all p-5 sm:p-6 ${
                    isDone
                      ? 'bg-zinc-900/40 border-emerald-500/40'
                      : 'bg-zinc-900 border-zinc-800'
                  }`}
                >
                  {/* Cabeçalho do Card */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                          {step.phase}
                        </span>
                        {isDone && (
                          <span className="text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                            Calibrado
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mt-2">{step.title}</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">{step.subtitle}</p>
                    </div>

                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`p-2 rounded-lg transition-colors shrink-0 ${
                        isDone
                          ? 'text-emerald-400 bg-emerald-500/10'
                          : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800'
                      }`}
                      title={isDone ? 'Desmarcar etapa' : 'Concluir etapa'}
                    >
                      {isDone ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                    </button>
                  </div>

                  {/* Por que fazer */}
                  <div className="mt-4 bg-zinc-950/80 border-l-2 border-sky-500 p-3.5 rounded-r-lg">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 block mb-1">
                      Por que fazer isso (Neurociência & Mecânica):
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{step.why}</p>
                    {step.whyFormula && (
                      <p className="text-xs font-mono text-amber-400 mt-2 bg-amber-500/10 inline-block px-2.5 py-1 rounded">
                        {step.whyFormula}
                      </p>
                    )}
                  </div>

                  {/* Como fazer passo a passo */}
                  <div className="mt-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-2">
                      Como Executar na Prática:
                    </span>
                    <ul className="space-y-2">
                      {step.howTo.map((instruction, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                          <span className="w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 text-amber-400 font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{instruction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Checkpoint de Validação */}
                  <div className="mt-5 pt-3.5 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2 text-xs text-emerald-300">
                      <MoveHorizontal className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Ponto de Aprovação:</strong> {step.checkpoint}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-zinc-800 hover:bg-amber-500 text-zinc-200 hover:text-zinc-950'
                      }`}
                    >
                      {isDone ? 'Fase Concluída ✓' : 'Validar Fase'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ALERTA FINAL DE TRAVAMENTO DE MEMÓRIA */}
        <footer className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 flex items-start gap-3.5">
          <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold uppercase text-amber-400">
              Regra de Ouro Pós-Calibragem: Trave Seus Números
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
              Depois de finalizar a Fase 4, <strong>não altere sua sensibilidade por 14 dias</strong>, mesmo em dias em que sua mira parecer "pesada" ou "pinando". Dias ruins fazem parte da fadiga neural; mudar os números no meio da semana apaga o mapeamento espacial que o seu cerebelo já construiu.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

