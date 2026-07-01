/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Award, 
  TrendingUp, 
  Zap, 
  Compass, 
  Calendar, 
  Film, 
  Copy, 
  RefreshCw, 
  ShieldAlert, 
  ShieldCheck, 
  PhoneCall, 
  Download, 
  User, 
  CheckCircle,
  HelpCircle,
  Check,
  Building,
  Info
} from 'lucide-react';
import { DiagnosticResult } from '../types';
import RadarChart from './RadarChart';
import { INDUSTRY_ADVICE } from '../data/advice';

interface ResultReportProps {
  result: DiagnosticResult;
  onReset: () => void;
}

export default function ResultReport({ result, onReset }: ResultReportProps) {
  const [copied, setCopied] = useState(false);
  const [modalType, setModalType] = useState<'consult' | 'template' | null>(null);

  // Helper to get grade badge style
  const getGradeStyle = (grade: string) => {
    switch (grade) {
      case 'A':
        return {
          bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
          accent: 'bg-emerald-600',
          text: 'text-emerald-600',
          ring: 'ring-emerald-100',
          iconColor: 'text-emerald-500'
        };
      case 'B':
        return {
          bg: 'bg-teal-50 border-teal-200 text-teal-800',
          accent: 'bg-teal-600',
          text: 'text-teal-600',
          ring: 'ring-teal-100',
          iconColor: 'text-teal-500'
        };
      case 'C':
        return {
          bg: 'bg-amber-50 border-amber-200 text-amber-800',
          accent: 'bg-amber-600',
          text: 'text-amber-600',
          ring: 'ring-amber-100',
          iconColor: 'text-amber-500'
        };
      case 'D':
      default:
        return {
          bg: 'bg-rose-50 border-rose-200 text-rose-800',
          accent: 'bg-rose-600',
          text: 'text-rose-600',
          ring: 'ring-rose-100',
          iconColor: 'text-rose-500'
        };
    }
  };

  const style = getGradeStyle(result.grade);

  // Copy diagnostic summary logic
  const handleCopySummary = async () => {
    const textToCopy = `=== 《大健康机构短剧获客诊断》咨询诊断报告 ===
【机构类型】：${result.institutionType}
【诊断总分】：${result.weightedScore} 分 (加权)
【评级档位】：${result.grade}档 - ${result.gradeName}
【准备度/启动准备】：启动准备度【${result.preparedness}】
【获客模型定位】：${result.acquisitionType}
【最强优势维度】：${result.strongestDimension.name} (${result.strongestDimension.score}分)
【最大短板维度】：${result.weakestDimension.name} (${result.weakestDimension.score}分)

一、行业专属建议：
${INDUSTRY_ADVICE[result.institutionType] || '大健康专属建议：打通专家信任与案例池，合规运营。'}

二、基于商业方法论的顾问视角建议：
1. Alex Hormozi 视角 (Offer及结果承诺)：
   ${result.advisorAlex}
2. Russell Brunson 视角 (获客漏斗及私域承接)：
   ${result.advisorRussell}
3. Donald Miller 视角 (故事逻辑与大白话科普)：
   ${result.advisorDonald}

三、未来30天落地行动计划：
${result.actionSteps.map((step, idx) => `第 ${idx + 1} 步: ${step}`).join('\n')}

四、优先推荐拍摄的3类爆款短剧方向：
${result.recommendedDramas.map((d, idx) => `${idx + 1}. 【${d.title}】\n   说明: ${d.desc}`).join('\n')}

五、合规合规警告与防线：
${result.complianceWarning || '合规状况健康，请持续建立内容发布前的三级审核。'}

*注：本诊断报告基于公开商业方法论模拟输出，用于指导实体店通过自制短剧提高精准开口率。
=============================================`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      // fallback
      const textArea = document.createElement("textarea");
      textArea.value = textToCopy;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 md:py-12 animate-fade-in" id="diagnostic-report-container">
      {/* Printable / Viewable Card Container */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        {/* Header Ribbon for Professional Diagnostic Feel */}
        <div className="bg-emerald-950 text-emerald-300 px-6 py-3 text-xs font-mono flex flex-wrap justify-between items-center gap-2 border-b border-emerald-900 select-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>BUSINESS-TO-BUSINESS (B2B) DIAGNOSTIC REPORT</span>
          </div>
          <div>REPORT ID: #DH-{Math.floor(Math.random() * 90000) + 10000}</div>
        </div>

        {/* Report Title Area */}
        <div className="p-6 md:p-10 bg-linear-to-b from-slate-50 to-white border-b border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 flex items-center gap-1">
                  <Building size={12} />
                  {result.institutionType}
                </span>
                <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-full flex items-center gap-1">
                  启动准备度：{result.preparedness}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold font-display text-slate-900 tracking-tight">
                大健康短剧获客适配诊断报告
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                本报告评估机构主打项目在抖音、快手、视频号等内容生态下的“转化力、引流空间及安全合规壁垒”
              </p>
            </div>

            {/* Overall Score Badge */}
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
              <div className="relative flex items-center justify-center w-20 h-20 rounded-full ring-4 ring-slate-100">
                <div className="text-center">
                  <span className="text-3xl font-extrabold font-display text-slate-900 leading-none">
                    {result.weightedScore}
                  </span>
                  <span className="text-[10px] text-slate-400 block -mt-1">诊断总分</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 font-medium">诊断评级</div>
                <div className="text-xl font-bold font-display text-emerald-800 flex items-center gap-1">
                  <span className={`inline-block w-6 h-6 rounded-full text-center text-sm leading-6 font-mono font-extrabold ${style.bg}`}>
                    {result.grade}
                  </span>
                  <span>{result.gradeName}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Grade & Breakdown Banner */}
        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Overall diagnostic + Radar chart */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Executive Summary Card */}
            <div className="bg-emerald-50/40 rounded-2xl p-6 border border-emerald-100/50">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-500 rounded-lg text-white mt-0.5">
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">
                    诊断结论
                  </h3>
                  <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                    {result.gradeDescription}
                  </div>
                </div>
              </div>
            </div>

            {/* Core Strength / Core Weakness */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Strength Card */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 mb-2 text-emerald-700 font-semibold text-sm">
                  <span className="p-1.5 bg-emerald-100 rounded-lg">
                    <TrendingUp size={16} />
                  </span>
                  <span>最强优势：{result.strongestDimension.name}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  当前该项得分最高（{result.strongestDimension.score}分），可优先作为短剧前期放大的最有力内容支柱，提炼经典案例。
                </p>
              </div>

              {/* Weakness Card */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 mb-2 text-rose-700 font-semibold text-sm">
                  <span className="p-1.5 bg-rose-100 rounded-lg">
                    <Zap size={16} />
                  </span>
                  <span>最大短板：{result.weakestDimension.name}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  这是你未来急需补齐的致命漏洞（{result.weakestDimension.score}分）。否则内容做爆也无法将流量留存在私域或实现升单。
                </p>
              </div>
            </div>

            {/* Acquisition Type Card */}
            <div className="p-6 rounded-2xl border border-slate-100 bg-white shadow-xs">
              <h4 className="text-xs font-mono text-slate-400 tracking-wider uppercase mb-2">
                适合获客定位 (Acquisition Path)
              </h4>
              <div className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-4 bg-emerald-600 rounded-sm inline-block" />
                {result.acquisitionType}
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                {result.acquisitionTypeDesc}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Radar Map */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h3 className="text-slate-900 font-bold text-sm mb-4 text-center lg:text-left flex items-center justify-center lg:justify-start gap-1">
              <Compass size={16} className="text-slate-400" />
              <span>机构六维适配度指标</span>
            </h3>
            <RadarChart scores={result.dimensionScores} />
          </div>
        </div>

        {/* Specialized Industry Advice Section */}
        <div className="p-6 md:p-10 border-t border-slate-100 bg-slate-50/50">
          <h3 className="text-slate-900 font-extrabold text-lg mb-4 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-teal-600 rounded-full" />
            针对【{result.institutionType}】的行业专属突破口
          </h3>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
            <p className="text-slate-700 text-sm leading-relaxed">
              {INDUSTRY_ADVICE[result.institutionType] || '大健康专属建议：通过内容展示对生活习惯的温和科普与服务人文关怀。'}
            </p>
          </div>
        </div>

        {/* Dynamic Multi-Advisor Insight Cards */}
        <div className="p-6 md:p-10 border-t border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-900 font-extrabold text-lg flex items-center gap-2">
                <span className="w-1.5 h-5 bg-emerald-600 rounded-full" />
                基于公开商业方法论的“顾问视角”模拟建议
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                *以下建议为基于公开商业模型进行推演的诊断性分析，不代表原作者本人参与或背书。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Alex Hormozi Card */}
            <div className="bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between transition-colors duration-200">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-slate-950 rounded-full flex items-center justify-center text-white text-xs font-mono tracking-tight font-black select-none">
                    ALEX
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Alex Hormozi 视角</h4>
                    <span className="text-[10px] text-slate-400">Offer设计与结果高额承载</span>
                  </div>
                </div>
                <p className="text-slate-700 text-xs leading-relaxed">
                  {result.advisorAlex}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100/50 text-[10px] text-slate-400 font-sans italic">
                “短剧只能放大一个已经成立的Offer，不能拯救一个没有吸引力的项目。”
              </div>
            </div>

            {/* Russell Brunson Card */}
            <div className="bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between transition-colors duration-200">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-950 rounded-full flex items-center justify-center text-white text-xs font-mono tracking-tight font-black select-none">
                    RUSSELL
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Russell Brunson 视角</h4>
                    <span className="text-[10px] text-slate-400">获客漏斗及私域承接闭环</span>
                  </div>
                </div>
                <p className="text-slate-700 text-xs leading-relaxed">
                  {result.advisorRussell}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100/50 text-[10px] text-slate-400 font-sans italic">
                “每一个短视频都是为了拉起一个钩子，没有体验升单闭环，爆播放只是数字热闹。”
              </div>
            </div>

            {/* Donald Miller Card */}
            <div className="bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between transition-colors duration-200">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center text-white text-xs font-mono tracking-tight font-black select-none">
                    DONALD
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Donald Miller 视角</h4>
                    <span className="text-[10px] text-slate-400">故事逻辑及大白话降维表达</span>
                  </div>
                </div>
                <p className="text-slate-700 text-xs leading-relaxed">
                  {result.advisorDonald}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100/50 text-[10px] text-slate-400 font-sans italic">
                “客户来看你是因为他们有困境，客户必须是剧里的主角，你只是那个送地图的向导。”
              </div>
            </div>
          </div>
        </div>

        {/* Future 30 Days Implementation Action Steps */}
        <div className="p-6 md:p-10 border-t border-slate-100 bg-linear-to-r from-slate-50/50 to-white">
          <h3 className="text-slate-900 font-extrabold text-lg mb-2 flex items-center gap-2">
            <Calendar className="text-emerald-600" size={20} />
            面向未来 30 天：落地启动行动计划
          </h3>
          <p className="text-slate-500 text-xs mb-6 -mt-1">
            针对你目前得分较低的【{result.weakestDimension.name}】板块，定制出的避坑落地实操周期表：
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {result.actionSteps.map((step, idx) => {
              const weekColors = [
                'bg-emerald-50 text-emerald-800 border-emerald-100',
                'bg-teal-50 text-teal-800 border-teal-100',
                'bg-cyan-50 text-cyan-800 border-cyan-100',
                'bg-indigo-50 text-indigo-800 border-indigo-100'
              ];
              const weekText = ['WEEK 1 / 筹备期', 'WEEK 2 / 磨合期', 'WEEK 3 / 测试期', 'WEEK 4 / 验证期'];
              
              return (
                <div key={idx} className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className={`inline-block px-2.5 py-1 text-[10px] font-mono font-bold rounded-md mb-3 ${weekColors[idx]}`}>
                      {weekText[idx]}
                    </span>
                    <p className="text-slate-700 text-xs leading-relaxed">
                      {step.split('：')[1] || step}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[10px] text-slate-400 font-medium">
                    {step.split('：')[0]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended 3 Short Drama Series Formats */}
        <div className="p-6 md:p-10 border-t border-slate-100">
          <h3 className="text-slate-900 font-extrabold text-lg mb-2 flex items-center gap-2">
            <Film className="text-emerald-600" size={20} />
            优先推荐机构拍摄的 3 类“爆款短剧主题”
          </h3>
          <p className="text-slate-500 text-xs mb-6 -mt-1">
            基于你得分最高的优势板块【{result.strongestDimension.name}】，最大化提炼痛点与流量：
          </p>

          <div className="space-y-4">
            {result.recommendedDramas.map((drama, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4 hover:border-slate-200 transition-colors duration-200">
                <span className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">
                    {drama.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {drama.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Guardrails Warning Board */}
        <div className="p-6 md:p-10 border-t border-slate-100 bg-slate-50/50">
          <h3 className="text-slate-900 font-extrabold text-lg mb-4 flex items-center gap-2">
            <span className="p-1 bg-amber-100 text-amber-700 rounded-lg">
              <ShieldAlert size={18} />
            </span>
            大健康宣传内容“合规防火墙”
          </h3>

          {/* Compliance warning banner */}
          <div className={`p-5 rounded-2xl mb-6 border ${
            result.complianceLevel === 'danger' 
              ? 'bg-rose-50 border-rose-200 text-rose-900' 
              : result.complianceLevel === 'warning' 
              ? 'bg-amber-50 border-amber-200 text-amber-900' 
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}>
            <div className="flex gap-3">
              {result.complianceLevel === 'safe' ? (
                <ShieldCheck size={20} className="text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert size={20} className="text-amber-600 shrink-0 mt-0.5" />
              )}
              <div className="text-xs leading-relaxed whitespace-pre-line">
                {result.complianceWarning}
              </div>
            </div>
          </div>

          {/* General medical advertising redlines checklist */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100">
            <h4 className="text-xs font-bold text-slate-700 uppercase mb-3 select-none">
              医疗大健康宣传发布“七不红线准则”：
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>1. 严禁使用“根治、保证痊愈、包治断根”等绝对化治疗承诺</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>2. 严禁展示露骨、血腥、过度裸露或引起不适的敏感局部图</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>3. 严禁泄露任何未签署书面脱敏许可的真实患者肖像和私隐信息</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>4. 严禁将偶然治愈的极端个案，宣传包装为百分百必然的群体疗效</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>5. 严禁在非医疗主体账号发布涉及“开药、诊断、手术流程”等强监管话题</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>6. 严禁过度贬低、挖苦普通人体形、肤色，严防制造极度心理容貌焦虑</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>7. 坚决对视频中提及的数据或原理提供可溯源的权威医学/学术指南支撑</span>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Navigation actions inside report */}
        <div className="px-6 py-6 bg-slate-100/50 border-t border-slate-100 flex flex-wrap gap-4 justify-between items-center select-none">
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors text-sm font-semibold cursor-pointer"
          >
            <RefreshCw size={14} />
            <span>重新评估诊断</span>
          </button>

          <button
            onClick={handleCopySummary}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              copied 
                ? 'bg-emerald-600 text-white' 
                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md'
            }`}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? '复制成功，可发送给顾问' : '复制诊断摘要数据'}</span>
          </button>
        </div>
      </div>

      {/* Leads Conversion Section / Conversion Call to action cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
        
        {/* Book Diagnosis Action Card */}
        <div className="p-6 md:p-8 bg-linear-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl border border-emerald-800 shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-8 text-emerald-800 opacity-20 pointer-events-none">
            <PhoneCall size={120} />
          </div>
          <div className="relative z-10">
            <span className="px-3 py-1 bg-emerald-800 text-emerald-200 text-[10px] font-mono font-bold rounded-md uppercase tracking-wider">
              B2B STRATEGY CALL
            </span>
            <h3 className="text-xl font-bold font-display mt-3 mb-2 tracking-tight">
              预约一次【机构私域诊断】
            </h3>
            <p className="text-emerald-100/80 text-xs leading-relaxed mb-6">
              对准核心Offer，由大健康短视频短剧诊断专家，帮您1对1深剖“机构痛点、医生IP话术和升单流程”，破译到店流量卡点。
            </p>
          </div>
          <button
            onClick={() => setModalType('consult')}
            className="relative z-10 w-full py-3 bg-white text-emerald-900 hover:bg-emerald-50 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <PhoneCall size={14} />
            <span>免费预约 1对1 电话拆解咨询</span>
          </button>
        </div>

        {/* Download templates Card */}
        <div className="p-6 md:p-8 bg-linear-to-br from-slate-900 to-slate-950 text-white rounded-3xl border border-slate-800 shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-8 text-slate-800 opacity-20 pointer-events-none">
            <Download size={120} />
          </div>
          <div className="relative z-10">
            <span className="px-3 py-1 bg-slate-800 text-slate-300 text-[10px] font-mono font-bold rounded-md uppercase tracking-wider">
              MARKETING TEMPLATE
            </span>
            <h3 className="text-xl font-bold font-display mt-3 mb-2 tracking-tight">
              领取《大健康短剧获客选题模板》
            </h3>
            <p className="text-slate-300/80 text-xs leading-relaxed mb-6">
              内含产康、中医、疼痛等 50 个大健康垂类金牌短剧选题库、痛点反转剧本结构、出镜医生快速破冰大纲。
            </p>
          </div>
          <button
            onClick={() => setModalType('template')}
            className="relative z-10 w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <Download size={14} />
            <span>限时免费获取选题剧本大纲</span>
          </button>
        </div>
      </div>

      {/* Interactive Modal System for Conversion */}
      {modalType && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 select-none animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full border border-slate-100 shadow-2xl p-6 relative animate-scale-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                {modalType === 'consult' ? <PhoneCall size={18} /> : <Download size={18} />}
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {modalType === 'consult' ? '预约一次机构获客诊断' : '领取选题模板'}
              </h3>
            </div>

            <div className="text-slate-600 text-xs leading-relaxed space-y-3">
              <p>
                尊敬的机构伙伴，您好！
              </p>
              <p className="font-semibold text-slate-800">
                🚀 您当前正在使用的是《大健康机构短剧获客诊断》交互 Demo 版本。
              </p>
              <p>
                在正式运营版本中，此处按钮可以无缝对接您的如下系统：
              </p>
              <ul className="list-disc pl-5 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] text-slate-700">
                <li>企业微信客服自动拉群或专属添加</li>
                <li>第三方表单或预约系统 (如美团、有赞)</li>
                <li>CRM 线索收集及跟进漏斗记录</li>
                <li>自动触发微信服务号资料推送下载</li>
              </ul>
              <p className="text-emerald-600 font-medium">
                本 Demo 所有核心算法、一票降级机制及雷达图逻辑皆在本地运行完毕。推荐将上方“复制诊断摘要数据”一键复制后发送至您的内部顾问群。
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setModalType(null)}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
