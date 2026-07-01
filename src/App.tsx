/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Activity, 
  Award, 
  HelpCircle, 
  ChevronRight,
  ShieldAlert,
  FileText
} from 'lucide-react';
import { EXPLICIT_QUESTIONS, HIDDEN_QUESTIONS, INSTITUTION_TYPES } from './data/questions';
import { performDiagnosis } from './data/advice';
import { DiagnosticResult } from './types';
import ResultReport from './components/ResultReport';

type Screen = 'intro' | 'institution' | 'questions' | 'loading' | 'result';

export default function App() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [selectedType, setSelectedType] = useState<string>('');
  
  // Answers states
  const [explicitAnswers, setExplicitAnswers] = useState<Record<number, number>>({});
  const [hiddenAnswers, setHiddenAnswers] = useState<Record<number, number>>({});
  
  // Active question index (0 to 27)
  // 0 - 23 are explicit questions, 24 - 27 are hidden questions
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  
  // Transition state for option selecting feedback
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  
  // Loading diagnostic text sequence
  const [loadingStep, setLoadingStep] = useState<number>(0);
  
  // Diagnostic result
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);

  const totalQuestions = EXPLICIT_QUESTIONS.length + HIDDEN_QUESTIONS.length; // 28

  // Calculate current question helpers
  const isHiddenQuestion = currentIdx >= EXPLICIT_QUESTIONS.length;
  const currentQuestion = isHiddenQuestion 
    ? HIDDEN_QUESTIONS[currentIdx - EXPLICIT_QUESTIONS.length]
    : EXPLICIT_QUESTIONS[currentIdx];

  const currentDimensionName = !isHiddenQuestion 
    ? (currentQuestion as typeof EXPLICIT_QUESTIONS[0]).dimensionName
    : '大健康运营准备度评估';

  // Sequenced simulated loader text
  const loaderTexts = [
    '⚡ 正在装载大健康行业专有诊断特征模型...',
    '📊 正在深度评估项目变现力与引流客单价定价空间...',
    '🔥 正在抓取公域流量漏斗卡点与私域咨询承接效率...',
    '🛡️ 正在比对多平台大健康合规规则与敏感红线自查表...',
    '💡 正在适配 Alex Hormozi、Russell Brunson、Donald Miller 顾问观点...',
    '🎉 报告生成完毕！装配 30 天落地行动图谱与首选短剧创意选题...'
  ];

  useEffect(() => {
    if (screen === 'loading') {
      const interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < loaderTexts.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            // Trigger diagnostic completion
            const result = performDiagnosis(selectedType, explicitAnswers, hiddenAnswers);
            setDiagnosticResult(result);
            setScreen('result');
            return prev;
          }
        });
      }, 700);

      return () => clearInterval(interval);
    }
  }, [screen]);

  // Reset state to start over
  const handleReset = () => {
    setExplicitAnswers({});
    setHiddenAnswers({});
    setCurrentIdx(0);
    setSelectedOptionIdx(null);
    setLoadingStep(0);
    setDiagnosticResult(null);
    setScreen('institution');
  };

  // Select an option
  const handleSelectOption = (score: number, optionIdx: number) => {
    setSelectedOptionIdx(optionIdx);

    // Save score
    if (!isHiddenQuestion) {
      setExplicitAnswers(prev => ({ ...prev, [currentQuestion.id]: score }));
    } else {
      setHiddenAnswers(prev => ({ ...prev, [currentQuestion.id]: score }));
    }

    // Delayed auto-advance
    const timer = setTimeout(() => {
      setSelectedOptionIdx(null);
      if (currentIdx < totalQuestions - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        // Final question answered, trigger loading screen
        setScreen('loading');
      }
    }, 280);

    return () => clearTimeout(timer);
  };

  // Nav actions
  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
      setSelectedOptionIdx(null);
    } else {
      setScreen('institution');
    }
  };

  const handleNextManual = () => {
    // Verify if current question has an answer
    const currentAnswer = !isHiddenQuestion 
      ? explicitAnswers[currentQuestion.id]
      : hiddenAnswers[currentQuestion.id];

    if (currentAnswer !== undefined) {
      if (currentIdx < totalQuestions - 1) {
        setCurrentIdx(prev => prev + 1);
        setSelectedOptionIdx(null);
      } else {
        setScreen('loading');
      }
    }
  };

  // Quick navigation to questions
  const getCurrentAnswer = () => {
    if (!currentQuestion) return undefined;
    return !isHiddenQuestion 
      ? explicitAnswers[currentQuestion.id]
      : hiddenAnswers[currentQuestion.id];
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      {/* Universal Header */}
      <header className="bg-white border-b border-slate-100 py-4 px-6 sticky top-0 z-40 select-none shadow-xs">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-600 rounded-lg text-white">
              <Activity size={18} />
            </span>
            <span className="font-display font-extrabold text-slate-900 text-sm tracking-tight">
              大健康机构短剧获客诊断
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
            <span>B2B 运营顾问系统 v3.2</span>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        
        {/* SCREEN 1: INTRO SCREEN */}
        {screen === 'intro' && (
          <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-slate-100 p-6 md:p-12 shadow-xl animate-fade-in" id="screen-intro">
            
            {/* Visual Callout Column */}
            <div className="md:col-span-5 flex flex-col justify-center text-center md:text-left bg-linear-to-b from-emerald-50 to-teal-50/50 p-8 rounded-2xl border border-emerald-100/50">
              <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto md:mx-0 shadow-md mb-6 select-none">
                <FileText size={28} />
              </div>
              <h2 className="text-xl font-bold font-display text-emerald-950 mb-3 select-none">
                为什么启动短剧诊断？
              </h2>
              <p className="text-slate-600 text-xs leading-relaxed space-y-2 select-none">
                很多大健康机构不是没有项目，也不是没有专家，而是不会把专业能力转化成用户看得懂、愿意信、愿意咨询的内容。
              </p>
              <div className="mt-6 space-y-3 text-left">
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="text-emerald-600 font-bold">✔</span>
                  <span><strong>避开盲拍：</strong> 挖掘高爆选题，避免自说自话</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="text-emerald-600 font-bold">✔</span>
                  <span><strong>话术闭环：</strong> 跑通企微咨询，破译到店转化</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="text-emerald-600 font-bold">✔</span>
                  <span><strong>杜绝违规：</strong> 绕过平台封号，做到脱敏合规</span>
                </div>
              </div>
            </div>

            {/* Content Text Column */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-100 inline-block mb-3 select-none">
                  大健康 B2B 私域突破利器
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-tight select-none">
                  大健康机构短剧获客诊断
                </h1>
                <p className="text-slate-500 text-sm mt-3 font-medium select-none">
                  3分钟判断你的机构，是否适合用短剧和内容做低成本获客
                </p>
                <div className="h-px bg-slate-100 my-6 select-none" />
                <p className="text-slate-600 text-xs leading-relaxed select-none">
                  本诊断将从<strong>项目变现力、客户痛点强度、专家IP化潜力、短剧故事资产、转化承接能力、合规安全度</strong>六个维度，判断你的机构是否适合启动短剧获客，并给出基于公开商业方法论的改进建议。
                </p>
              </div>

              <div className="mt-10">
                <button
                  onClick={() => setScreen('institution')}
                  className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-emerald-100 cursor-pointer"
                >
                  <span>立即开始机构诊断</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 2: INSTITUTION SELECTION SCREEN */}
        {screen === 'institution' && (
          <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl border border-slate-100 p-6 md:p-10 shadow-xl animate-fade-in" id="screen-institution">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider select-none">
                STEP 01 / 行业细分选择
              </span>
              <h2 className="text-xl md:text-2xl font-bold font-display text-slate-900 mt-2 select-none">
                请选择你的机构类型
              </h2>
              <p className="text-slate-400 text-xs mt-2 select-none">
                不同的机构类型对应不同的行业建议。系统内置行业爆款选题与敏感红线自查模型。
              </p>
            </div>

            {/* Responsive grid of types */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {INSTITUTION_TYPES.map((type) => {
                const isSelected = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between h-28 ${
                      isSelected 
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-sm ring-1 ring-emerald-500' 
                        : 'border-slate-100 hover:border-slate-300 bg-slate-50/30'
                    }`}
                  >
                    <span className={`p-1.5 rounded-lg inline-block self-start ${isSelected ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                      <Building2 size={16} />
                    </span>
                    <span className={`text-xs md:text-sm font-semibold block truncate ${isSelected ? 'text-emerald-950 font-bold' : 'text-slate-700'}`}>
                      {type.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center select-none">
              <button
                onClick={() => setScreen('intro')}
                className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>返回</span>
              </button>

              <button
                disabled={!selectedType}
                onClick={() => setScreen('questions')}
                className={`px-6 py-3 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  selectedType 
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>进入问题测评</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 3: INTERACTIVE QUESTIONNAIRE */}
        {screen === 'questions' && (
          <div className="w-full max-w-3xl mx-auto bg-white rounded-3xl border border-slate-100 p-6 md:p-10 shadow-xl flex flex-col justify-between animate-fade-in" id="screen-questions">
            
            {/* Header: Progress indicators */}
            <div className="select-none">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-100">
                  {currentDimensionName}
                </span>
                <span className="text-xs font-mono font-medium text-slate-400">
                  第 {currentIdx + 1} / {totalQuestions} 题
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text Area */}
            <div className="my-8">
              <h3 className="text-lg md:text-xl font-bold font-display text-slate-900 leading-snug">
                {currentQuestion.questionText}
              </h3>
              {isHiddenQuestion && (
                <span className="inline-block mt-2 text-[10px] bg-amber-50 text-amber-700 font-mono px-2 py-0.5 rounded-md border border-amber-100">
                  * 启动准备度加分题，不计入雷达图，仅做顾问团队诊断分析
                </span>
              )}
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const currentAnswer = getCurrentAnswer();
                const isSelected = currentAnswer === option.score;
                const isTransitioning = selectedOptionIdx === idx;

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option.score, idx)}
                    className={`w-full text-left p-4 rounded-xl border text-xs md:text-sm transition-all duration-150 flex items-center justify-between cursor-pointer gap-4 ${
                      isSelected 
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold shadow-xs ring-1 ring-emerald-500' 
                        : isTransitioning
                        ? 'border-emerald-500 bg-emerald-50/60'
                        : 'border-slate-100 hover:border-slate-200 bg-slate-50/30 text-slate-700'
                    }`}
                  >
                    <span>{option.text}</span>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border text-[10px] font-bold ${
                      isSelected 
                        ? 'bg-emerald-600 border-emerald-600 text-white' 
                        : 'border-slate-200 text-slate-400'
                    }`}>
                      {isSelected ? '✓' : String.fromCharCode(65 + idx)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer Navigation bar */}
            <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center select-none">
              <button
                onClick={handlePrev}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>上一题</span>
              </button>

              <button
                disabled={getCurrentAnswer() === undefined}
                onClick={handleNextManual}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  getCurrentAnswer() !== undefined
                    ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                <span>{currentIdx === totalQuestions - 1 ? '生成诊断报告' : '下一题'}</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 4: LOADING / CALCULATING SCREEN */}
        {screen === 'loading' && (
          <div className="w-full max-w-md mx-auto text-center bg-white rounded-3xl border border-slate-100 p-8 md:p-12 shadow-xl flex flex-col items-center select-none animate-fade-in" id="screen-loading">
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-emerald-600 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity size={24} className="text-emerald-600 animate-pulse" />
              </div>
            </div>
            
            <h3 className="text-slate-900 font-bold text-lg">
              专家顾问模型正在运算
            </h3>
            <p className="text-slate-400 text-xs mt-2 max-w-xs mx-auto">
              系统正在依据您的答题结果，拟合医疗大健康多维变现力权重并组装诊断意见。
            </p>

            {/* Loading text progression */}
            <div className="w-full mt-8 bg-slate-50 p-4 rounded-xl border border-slate-100 min-h-[64px] flex items-center justify-center">
              <p className="text-emerald-700 text-xs font-mono font-semibold tracking-tight text-center leading-relaxed">
                {loaderTexts[loadingStep]}
              </p>
            </div>
          </div>
        )}

        {/* SCREEN 5: FINAL RESULT REPORT SCREEN */}
        {screen === 'result' && diagnosticResult && (
          <ResultReport result={diagnosticResult} onReset={handleReset} />
        )}

      </main>

      {/* Universal Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 px-6 text-center text-xs text-slate-400 select-none">
        <div className="max-w-6xl mx-auto space-y-1">
          <p>© 2026 大健康机构新媒体获客顾问系统. All rights reserved.</p>
          <p>
            免责声明：本诊断及分析结果基于通用内容营销学原理和实体行业公开经营模型计算，不作为任何投资决策承诺及具体医疗诊疗指引。
          </p>
        </div>
      </footer>
    </div>
  );
}
