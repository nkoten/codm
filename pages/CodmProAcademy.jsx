import React, { useState, useEffect } from 'react';
import {
  Shield,
  Lock,
  Unlock,
  CheckCircle2,
  Circle,
  Trophy,
  Target,
  Crosshair,
  Flame,
  RotateCcw,
  Award,
  BookOpen,
  Zap,
  ChevronRight
} from 'lucide-react';

const TRAINING_CURRICULUM = [
  {
    moduleId: 'mod-1',
    moduleTag: 'MÓDULO 01 // FUNDAÇÃO UNIVERSAL',
    moduleTitle: 'Mecânica Base & Movimentação Essencial (Qualquer Arma/Modo)',
    moduleDesc: 'O alicerce obrigatório. Sem dominar esses fundamentos, nenhuma estratégia avançada ou mira rápida funciona.',
    weeks: [
      {
        week: 1,
        title: 'Semana 1: Crosshair Placement & Strafe',
        focusMovement: 'Strafe (Movimento Lateral Errático) + Pré-Mira',
        concept: 'Pro players não dependem de reflexo sobre-humano; eles andam com o ponto branco central já posicionado na altura do peito/cabeça nas quinas onde o inimigo vai aparecer, enquanto se movem lateralmente (A-D) para dificultar o alvo.',
        lessons: [
          { id: 'w1-l1', text: 'Estabilidade de Sensibilidade: Jogar toda a semana sem alterar 1 ponto sequer da sua sensi.' },
          { id: 'w1-l2', text: 'Regra da Altura: Manter o ponto branco central na altura do peito ao cruzar qualquer corredor ou quina.' },
          { id: 'w1-l3', text: 'Strafe Constante: Nunca atirar parado; mover o analógico esquerdo para esquerda/direita durante todas as trocas.' }
        ],
        dailyDrill: '15 min/dia no Modo Treino: Ativar bots em movimento rápido e rastrear a cabeça/peito apenas com o ponto branco (sem atirar) fazendo strafe lateral.',
        masteryExam: 'Prova de Maestria: Jogar 3 partidas públicas/ranked focando exclusivamente em nunca olhar para o chão e terminar com K/D positivo morrendo menos de 5 vezes.'
      },
      {
        week: 2,
        title: 'Semana 2: Slide Cancel & Quebra de Pixel',
        focusMovement: 'Slide Cancel (Cancelamento de Deslize)',
        concept: 'Deslizar até o fim deixa seu personagem lento e vulnerável ("dead slide"). Cancelar o deslize com Pulo ou Mira (ADS) na metade da animação mantém velocidade máxima e quebra a previsão de mira do inimigo.',
        lessons: [
          { id: 'w2-l1', text: 'Sequência Motora: Correr -> Agachar (Slide) -> Pular ou Mirar antes do deslize acabar.' },
          { id: 'w2-l2', text: 'Peek Agressivo: Usar o Slide Cancel para sair de trás de uma parede já mirando no pixel do inimigo.' },
          { id: 'w2-l3', text: 'Peeker’s Advantage: Entender que quem abre o pixel em alta velocidade vê o inimigo milissegundos antes.' }
        ],
        dailyDrill: '15 min/dia: Dar 5 voltas completas no campo de treino usando Slide Cancel a cada 2 segundos sem cometer nenhum "dead slide" (agachar sem deslizar).',
        masteryExam: 'Prova de Maestria: Executar 15 eliminações em partidas abrindo quinas com Slide Cancel + Mira instantânea.'
      },
      {
        week: 3,
        title: 'Semana 3: Jump Shot & Controle de Espaço',
        focusMovement: 'Corner Jump Shot (Pulo Lateral em Quinas)',
        concept: 'Quando o inimigo já está pré-mirando na altura do seu peito, abrir pulando tira a sua cabeça da linha de tiro dele e força o adversário a reajustar a mira verticalmente no meio do combate.',
        lessons: [
          { id: 'w3-l1', text: 'Timing do Pulo: Pular lateralmente para fora da cobertura e abrir a mira ainda no ar.' },
          { id: 'w3-l2', text: 'Centering Aéreo: Manter o ponto branco no alvo enquanto o personagem sobe e desce no pulo.' },
          { id: 'w3-l3', text: 'Drop Shot Situacional: Deitar no meio do tiro apenas em combates à queima-roupa (menos de 5m).' }
        ],
        dailyDrill: '15 min/dia: Usar uma pilastra no modo treino como cobertura, pular para fora e acertar 3 balas no peito do bot antes de tocar o chão (repetir 30 vezes).',
        masteryExam: 'Prova de Maestria: Vencer 10 duelos diretos de frente usando Jump Shot sem perder o controle do recuo da arma.'
      }
    ]
  },
  {
    moduleId: 'mod-2',
    moduleTag: 'MÓDULO 02 // INTELIGÊNCIA DE JOGO & AVANÇADO',
    moduleTitle: 'Leitura de Mapa, Spawns & Movimentação Tática',
    moduleDesc: 'O que separa jogadores mecânicos de pro players reais: posicionamento, informação sem exposição e leitura de mapa.',
    weeks: [
      {
        week: 4,
        title: 'Semana 4: Snaking & Uso de Headglitch',
        focusMovement: 'Snaking (Espiar Atrás de Cobertura Baixa)',
        concept: 'Pros nunca expõem o corpo inteiro para checar uma rota. Usar coberturas na altura do peito (headglitch) e alternar rapidamente entre deitar e levantar (snaking) coleta informação sem dar alvo.',
        lessons: [
          { id: 'w4-l1', text: 'Mecânica do Snake: Atrás de uma caixa, alternar Deitar (Prone) e Correr/Agachar rapidamente.' },
          { id: 'w4-l2', text: 'Regra dos 2 Segundos: Nunca reabrir o mesmo ângulo parado se um sniper já sabe que você está ali.' },
          { id: 'w4-l3', text: 'Shoulder Peek: Dar um passo rápido para fora e voltar antes de atirar para forçar o inimigo a gastar balas.' }
        ],
        dailyDrill: '10 min/dia: Atrás das caixas do modo treino, praticar 50 repetições de Snaking fluido sem travar na animação de deitar.',
        masteryExam: 'Prova de Maestria: Sobreviver a uma partida inteira de Localizar e Destruir (S&D) coletando informação com Snaking/Shoulder Peek e vencendo pelo menos 2 clutches.'
      },
      {
        week: 5,
        title: 'Semana 5: Leitura de Minimapa, Spawns & B-Hop',
        focusMovement: 'B-Hop (Bunny Hop) & Rotação Antecipada',
        concept: 'O minimapa mostra onde seus aliados estão olhando; por eliminação, os inimigos nascem (spawn) onde NÃO há aliados. Combinar essa leitura com B-Hop permite rotacionar antes do time adversário.',
        lessons: [
          { id: 'w5-l1', text: 'Inversão de Spawn: Se 3 aliados avançaram até o fundo inimigo, vire imediatamente: o inimigo vai nascer atrás de você.' },
          { id: 'w5-l2', text: 'Bunny Hop: Slide -> Pular no fim -> Pular novamente no exato milissegundo em que tocar o chão.' },
          { id: 'w5-l3', text: 'Controle de Áudio: Usar passos (Dead Silence/Alerta) para saber a distância exata sem precisar ver o inimigo.' }
        ],
        dailyDrill: '15 min/dia: Treinar sequências de 3 pulos seguidos em B-Hop mantendo velocidade máxima e olhar no minimapa a cada 3 segundos.',
        masteryExam: 'Prova de Maestria: Em Zona de Conflito (Hardpoint), rotacionar para o próximo ponto 15 segundos antes de abrir e garantir a ancoragem do spawn.'
      }
    ]
  },
  {
    moduleId: 'mod-3',
    moduleTag: 'MÓDULO 03 // ESPECIALIZAÇÃO SNIPER',
    moduleTitle: 'Maestria em Sniper Rifle & QuickScope Competitivo',
    moduleDesc: 'Domínio completo de precisão, sincronia de dedos (3/4 dedos), cancelamento de ferrolho e movimentação agressiva de Sniper.',
    weeks: [
      {
        week: 6,
        title: 'Semana 6: Fundamentos do QuickScope & Centering',
        focusMovement: 'Abertura Sincronizada + Troca Rápida (QQ Switch)',
        concept: 'No QuickScope, o polegar direito alinha o ponto branco ANTES de abrir a luneta. Os indicadores apenas executam o ritmo: Segurar Mira -> Atirar no instante da retícula -> Trocar para faca/pistola.',
        lessons: [
          { id: 'w6-l1', text: 'Configuração Obrigatória: Botões de Mira e Tiro separados + "Segurar para Mirar" + Gunsmith 100% ADS Speed.' },
          { id: 'w6-l2', text: 'Alinhamento Zero: O centro da tela deve estar no inimigo antes de apertar o botão de luneta.' },
          { id: 'w6-l3', text: 'QQ Switch: Trocar para secundária imediatamente após o disparo para cancelar o ferrolho e liberar o Slide.' }
        ],
        dailyDrill: '20 min/dia: Acertar 50 QuickScopes seguidos em bots parados sem segurar a luneta aberta por mais de 0.3 segundos, sempre fazendo QQ Switch + Slide após cada tiro.',
        masteryExam: 'Prova de Maestria: Acertar 20 QuickScopes em uma única partida Mata-Mata em Equipe usando apenas Sniper (DL Q33, Locus, Tundra ou Koshka).'
      },
      {
        week: 7,
        title: 'Semana 7: Micro-Flicks, Blankscope & Alvos Móveis',
        focusMovement: 'Slide-Peek + Flick Curto de Sniper',
        concept: 'Em partidas reais, o inimigo nunca fica parado. Você precisa dominar o Blankscope (atirar no milissegundo em que a retícula aparece) combinado com micro-flicks de 1cm a 2cm para corrigir movimentos bruscos.',
        lessons: [
          { id: 'w7-l1', text: 'Timing do Blankscope: Descobrir o frame exato em que a bala deixa de sair torta (hip-fire) e vai reta no centro.' },
          { id: 'w7-l2', text: 'Micro-Flicks: Nunca arrastar a tela inteira mirado; se o alvo fugir muito, feche a mira, reajuste no hip-fire e reabra.' },
          { id: 'w7-l3', text: 'Slide QuickScope: Deslizar para fora da cobertura, cancelar o slide abrindo a mira e disparar.' }
        ],
        dailyDrill: '20 min/dia: Colocar bots em velocidade máxima aleatória e acertar 40 QuickScopes em movimento usando Slide + QuickScope + QQ Switch.',
        masteryExam: 'Prova de Maestria: Vencer 3 duelos 1v1 de Sniper (ou partidas S&D) acertando pelo menos 65% dos disparos sem ficar "hardscoping" (mirando parado).'
      },
      {
        week: 8,
        title: 'Semana 8: Sniper Agressiva & Integração Total (Pro Level)',
        focusMovement: 'Combo Completo: Slide Cancel -> Jump Peek -> QuickScope -> QQ -> B-Hop',
        concept: 'A graduação final. Unir leitura de spawn, movimentação avançada e QuickScope sob pressão de múltiplas trocas, sabendo quando segurar um ângulo (hardscope tático) e quando avançar agressivamente.',
        lessons: [
          { id: 'w8-l1', text: 'Gestão de Distância: Usar movimento (Slide/Jump) para ganhar tempo entre o primeiro e o segundo tiro caso erre.' },
          { id: 'w8-l2', text: 'Wallbang & Pre-fire: Atirar através de paredes finas em pontos comuns onde inimigos fazem headglitch.' },
          { id: 'w8-l3', text: 'Revisão de VOD: Gravar 1 partida ranqueada de Sniper e anotar cada morte causada por mau posicionamento.' }
        ],
        dailyDrill: '20 min/dia: Simular situações de 1v3 no modo treino eliminando 3 bots em sequência usando cobertura, Jump Shot e QuickScope.',
        masteryExam: 'Prova Final de Graduação: Ser MVP de uma partida Ranqueada (MJ) jogando exclusivamente de Sniper agressiva.'
      }
    ]
  }
];

export default function CodmProAcademy() {
  const [unlockedWeek, setUnlockedWeek] = useState(1);
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [completedTasks, setCompletedTasks] = useState({});

  useEffect(() => {
    const savedWeek = localStorage.getItem('codm_academy_unlocked_week');
    const savedTasks = localStorage.getItem('codm_academy_tasks');
    if (savedWeek) {
      const w = Number(savedWeek);
      setUnlockedWeek(w);
      setSelectedWeek(w);
    }
    if (savedTasks) {
      try {
        setCompletedTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleTask = (taskId) => {
    const updated = { ...completedTasks, [taskId]: !completedTasks[taskId] };
    setCompletedTasks(updated);
    localStorage.setItem('codm_academy_tasks', JSON.stringify(updated));
  };

  const advanceToNextWeek = (currentWeekNum) => {
    const next = Math.min(8, currentWeekNum + 1);
    if (next > unlockedWeek) {
      setUnlockedWeek(next);
      localStorage.setItem('codm_academy_unlocked_week', String(next));
    }
    setSelectedWeek(next);
  };

  const resetAcademy = () => {
    if (window.confirm('Deseja reiniciar toda a Academia Pro Player para a Semana 1?')) {
      setUnlockedWeek(1);
      setSelectedWeek(1);
      setCompletedTasks({});
      localStorage.removeItem('codm_academy_unlocked_week');
      localStorage.removeItem('codm_academy_tasks');
    }
  };

  // Encontra dados da semana selecionada
  let activeModule = TRAINING_CURRICULUM[0];
  let activeWeekData = TRAINING_CURRICULUM[0].weeks[0];

  for (const mod of TRAINING_CURRICULUM) {
    const found = mod.weeks.find((w) => w.week === selectedWeek);
    if (found) {
      activeModule = mod;
      activeWeekData = found;
      break;
    }
  }

  // Verifica se todas as lições, treino diário e prova da semana atual estão marcados
  const lessonIds = activeWeekData.lessons.map((l) => l.id);
  const drillId = `w${activeWeekData.week}-drill`;
  const examId = `w${activeWeekData.week}-exam`;
  const allWeekIds = [...lessonIds, drillId, examId];
  const isCurrentWeekMastered = allWeekIds.every((id) => !!completedTasks[id]);
  const totalProgressPercent = Math.round(((unlockedWeek - 1 + (isCurrentWeekMastered ? 1 : 0)) / 8) * 100);
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 pb-14">
      {/* Header Tático */}
      <header className="border-b border-zinc-800 bg-zinc-900/95 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/40 rounded-lg">
              <Trophy className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-amber-500 text-zinc-950 rounded-sm">
                  Plano 8 Semanas
                </span>
                <span className="text-xs text-zinc-400 font-mono">CODM // PRO ACADEMY</span>
              </div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase text-white mt-0.5">
                Trilha de Formação Pro Player
              </h1>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg flex items-center gap-4 min-w-[260px]">
            <div className="flex-1">
              <div className="flex justify-between text-xs font-bold uppercase mb-1">
                <span className="text-zinc-400">Semana {unlockedWeek} de 8</span>
                <span className="text-amber-400">{totalProgressPercent}% Concluído</span>
              </div>
              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${totalProgressPercent}%` }}
                />
              </div>
            </div>
            <button onClick={resetAcademy} title="Reiniciar Trilha" className="p-2 text-zinc-500 hover:text-red-400 rounded">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SIDEBAR: MÓDULOS E SEMANAS (COM BLOQUEIO PROGRESSIVO) */}
        <aside className="lg:col-span-4 space-y-4">
          {TRAINING_CURRICULUM.map((mod) => (
            <div key={mod.moduleId} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
                {mod.moduleTag}
              </span>
              <h2 className="text-sm font-bold text-white mt-0.5">{mod.moduleTitle}</h2>
              <p className="text-xs text-zinc-400 mt-1 mb-3">{mod.moduleDesc}</p>

              <div className="space-y-2">
                {mod.weeks.map((w) => {
                  const isUnlocked = w.week <= unlockedWeek;
                  const isSelected = w.week === selectedWeek;
                  const isPassed = w.week < unlockedWeek || (w.week === 8 && isCurrentWeekMastered && selectedWeek === 8);

                  return (
                    <button
                      key={w.week}
                      disabled={!isUnlocked}
                      onClick={() => setSelectedWeek(w.week)}
                      className={`w-full text-left p-3 rounded-lg border transition-all flex items-center justify-between gap-2 ${
                        !isUnlocked
                          ? 'bg-zinc-950/50 border-zinc-800/60 text-zinc-600 cursor-not-allowed'
                          : isSelected
                          ? 'bg-amber-500/15 border-amber-500 text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {!isUnlocked ? (
                          <Lock className="w-4 h-4 text-zinc-600 shrink-0" />
                        ) : isPassed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Unlock className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                        <span className="text-xs font-bold truncate">{w.title}</span>
                      </div>
                      {isUnlocked && <ChevronRight className="w-4 h-4 shrink-0 text-zinc-500" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>
        {/* PAINEL PRINCIPAL: CONTEÚDO DA SEMANA ATIVA */}
        <section className="lg:col-span-8 space-y-5">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase text-amber-400">{activeModule.moduleTag}</span>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">{activeWeekData.title}</h2>
              </div>
              <span className="text-xs font-bold uppercase px-3 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Foco: {activeWeekData.focusMovement}
              </span>
            </div>

            {/* Conceito Tático */}
            <div className="mt-5 bg-zinc-950 border-l-4 border-sky-500 p-4 rounded-r-lg">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Conceito & Mentalidade Pro Player
              </h3>
              <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">{activeWeekData.concept}</p>
            </div>

            {/* Lições da Semana */}
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 mb-3 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" /> 1. Lições Teóricas & Mecânicas (Marque ao estudar)
              </h3>
              <div className="space-y-2.5">
                {activeWeekData.lessons.map((lesson) => {
                  const done = !!completedTasks[lesson.id];
                  return (
                    <div
                      key={lesson.id}
                      onClick={() => toggleTask(lesson.id)}
                      className={`p-3.5 rounded-lg border cursor-pointer transition-all flex items-start gap-3 ${
                        done ? 'bg-emerald-950/20 border-emerald-500/40 text-zinc-200' : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" /> : <Circle className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />}
                      <span className="text-sm leading-relaxed">{lesson.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Treino Diário */}
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-amber-400" /> 2. Rotina de Treino Diário (7 Dias)
              </h3>
              <div
                onClick={() => toggleTask(drillId)}
                className={`p-4 rounded-lg border cursor-pointer transition-all flex items-start gap-3 ${
                  completedTasks[drillId] ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {completedTasks[drillId] ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" /> : <Circle className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />}
                <p className="text-sm text-zinc-200 leading-relaxed">{activeWeekData.dailyDrill}</p>
              </div>
            </div>

            {/* Prova de Maestria */}
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                <Flame className="w-4 h-4" /> 3. Prova de Maestria (Requisito para Avançar)
              </h3>
              <div
                onClick={() => toggleTask(examId)}
                className={`p-4 rounded-lg border cursor-pointer transition-all flex items-start gap-3 ${
                  completedTasks[examId] ? 'bg-amber-500/15 border-amber-500' : 'bg-zinc-950 border-amber-500/30 hover:border-amber-500/60'
                }`}
              >
                {completedTasks[examId] ? <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" /> : <Circle className="w-5 h-5 text-amber-500/60 shrink-0 mt-0.5" />}
                <p className="text-sm text-zinc-100 font-medium leading-relaxed">{activeWeekData.masteryExam}</p>
              </div>
            </div>

            {/* Botão de Desbloqueio da Próxima Semana */}
            <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">
                {isCurrentWeekMastered
                  ? 'Todos os requisitos desta semana foram concluídos!'
                  : 'Conclua todas as lições, o treino diário e a prova acima para desbloquear a próxima semana.'}
              </p>

              {activeWeekData.week < 8 ? (
                <button
                  disabled={!isCurrentWeekMastered}
                  onClick={() => advanceToNextWeek(activeWeekData.week)}
                  className={`px-5 py-3 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shrink-0 ${
                    isCurrentWeekMastered
                      ? 'bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-lg shadow-amber-500/20 cursor-pointer'
                      : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  Avançar para Semana {activeWeekData.week + 1}
                </button>
              ) : (
                <div
                  className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase flex items-center gap-2 ${
                    isCurrentWeekMastered ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-800 text-zinc-500'
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  {isCurrentWeekMastered ? 'Formação Pro Concluída!' : 'Complete a Prova Final'}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

