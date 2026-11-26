import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, BookOpen, HelpCircle, ShieldCheck, Copy, Check, Download, Plus, MessageSquare } from 'lucide-react';

export interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  keyTerms?: { term: string; plainDefinition: string }[];
  questionsForDoctor?: string[];
  sources?: { name: string; topic: string }[];
}

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  initialCategory?: string;
}

const PRESET_CONVERSATIONS: { title: string; category: string; prompt: string }[] = [
  {
    title: 'Pathology report help',
    category: 'Explain terms',
    prompt: 'My pathology report mentions "moderately differentiated adenocarcinoma with clear margins." Can you explain what this means in plain language?',
  },
  {
    title: 'Scan results questions',
    category: 'Appointment questions',
    prompt: 'My CT scan showed a 1.4 cm hypermetabolic lymph node and says "clinical correlation recommended." What questions should I ask my oncologist?',
  },
  {
    title: 'Side effects tonight',
    category: 'Treatments',
    prompt: 'I had my second cycle of chemotherapy two days ago and I am feeling strong fatigue and mild nausea tonight. What is normal and when should I call my care team?',
  },
  {
    title: 'Tests, treatments, and trials',
    category: 'Research',
    prompt: 'How do targeted therapy and immunotherapy differ from traditional chemotherapy, and how do I know if a clinical trial is worth asking about?',
  },
];

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  initialPrompt = '',
  initialCategory = 'Explain terms',
}) => {
  const [category, setCategory] = useState(initialCategory);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Understanding cancer shouldn't feel overwhelming. Ask about a diagnosis, a pathology report, scan results, or a treatment plan. I'll explain it in plain language, show the trusted medical sources behind each answer, and help you prepare questions for your care team.",
      keyTerms: [
        {
          term: 'Pathology Report',
          plainDefinition: 'A medical document written by a pathologist after examining cells or tissue under a microscope to confirm a diagnosis.',
        },
        {
          term: 'Clear Margins',
          plainDefinition: 'No cancer cells were found at the outer edge of the removed tissue, suggesting the visible tumor was completely removed.',
        },
      ],
      questionsForDoctor: [
        'What stage is my cancer, and what does that mean for my treatment options?',
        'Do we need any additional biomarker or genetic testing before choosing a treatment plan?',
        'What symptoms or side effects mean I should call the clinic right away?',
      ],
      sources: [
        { name: 'National Cancer Institute (NCI)', topic: 'Pathology Reports & Staging Guides' },
        { name: 'MedlinePlus', topic: 'Understanding Cancer Diagnosis & Terminology' },
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && initialPrompt) {
      handleSend(initialPrompt, initialCategory);
    }
  }, [isOpen, initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turns, loading]);

  if (!isOpen) return null;

  const handleSend = async (customText?: string, customCategory?: string) => {
    const promptToSend = (customText ?? input).trim();
    if (!promptToSend || loading) return;

    const activeCat = customCategory || category;
    const userTurn: ChatTurn = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: promptToSend,
    };

    setTurns((prev) => [...prev, userTurn]);
    if (!customText) setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptToSend,
          category: activeCat,
          history: turns.map((t) => ({ role: t.role, text: t.text })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to reach CodeTheCure AI service.');
      }

      const assistantTurn: ChatTurn = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: data.answer || 'Here is a plain-language breakdown of your question.',
        keyTerms: Array.isArray(data.keyTerms) ? data.keyTerms : [],
        questionsForDoctor: Array.isArray(data.questionsForDoctor) ? data.questionsForDoctor : [],
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
      setTurns((prev) => [...prev, assistantTurn]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyQuestions = (id: string, questions: string[]) => {
    const formatted = questions.map((q, i) => `${i + 1}. ${q}`).join('\n');
    navigator.clipboard.writeText(formatted);
    setCopiedIdx(id);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleDownloadSummary = () => {
    const content = turns
      .map((t) => {
        if (t.role === 'user') return `\n--- YOUR QUESTION ---\n${t.text}\n`;
        let block = `\n--- CODETHECURE AI EXPLANATION ---\n${t.text}\n`;
        if (t.keyTerms?.length) {
          block += `\nKey Terms:\n` + t.keyTerms.map((k) => `• ${k.term}: ${k.plainDefinition}`).join('\n') + '\n';
        }
        if (t.questionsForDoctor?.length) {
          block += `\nQuestions for Your Care Team:\n` + t.questionsForDoctor.map((q, i) => `${i + 1}. ${q}`).join('\n') + '\n';
        }
        return block;
      })
      .join('\n');

    const blob = new Blob([`CodeTheCure AI — Care Team Visit Summary\nGenerated for educational support\n${content}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CodeTheCure-Visit-Questions.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="CodeTheCure AI Companion"
    >
      <div className="relative flex h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#0a0b0e] text-white shadow-2xl">
        {/* Sidebar matching codethecure.app/ai */}
        <aside className="hidden w-72 flex-col border-r border-white/10 bg-[#07080a] p-4 md:flex">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <img src="/code-the-cure.png" alt="CodeTheCure" className="h-7 w-7 object-contain" />
              <div>
                <p className="text-sm font-semibold tracking-tight text-white">CodeTheCure AI</p>
                <p className="text-[11px] text-white/50">Lotus 1.3 Mini · Plain-Language Care</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setTurns([
                turns[0],
              ])
            }
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs font-medium text-white transition hover:bg-white/10"
          >
            <Plus className="h-4 w-4" />
            Start a new chat
          </button>

          <p className="mt-6 px-2 text-[11px] font-medium text-white/40">Saved Conversations & Prompts</p>
          <div className="mt-2 flex-1 space-y-1.5 overflow-y-auto">
            {PRESET_CONVERSATIONS.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setCategory(item.category);
                  handleSend(item.prompt, item.category);
                }}
                className="flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs text-white/75 transition hover:bg-white/[0.07] hover:text-white"
              >
                <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                <div>
                  <p className="font-medium text-white/90">{item.title}</p>
                  <p className="mt-0.5 text-[11px] text-white/45">{item.category}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] leading-relaxed text-white/55">
            <p className="font-medium text-white/80">Where the answers come from</p>
            <p className="mt-1">
              MedlinePlus · National Cancer Institute · ClinicalTrials.gov · PubMed · openFDA · RxNorm
            </p>
            <p className="mt-2 text-[10px] text-white/40">
              Chat is for education only, not diagnosis or treatment. Your care team makes treatment decisions.
            </p>
          </div>
        </aside>

        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <div className="flex items-center gap-2 overflow-x-auto">
              {['Explain terms', 'Treatments', 'Appointment questions', 'Research'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
                    category === cat
                      ? 'bg-white text-black'
                      : 'bg-white/[0.05] text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadSummary}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                Download Visit Notes
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/75 transition hover:bg-white/15 hover:text-white"
                aria-label="Close AI Companion"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
            {turns.map((turn) => (
              <div
                key={turn.id}
                className={`flex flex-col ${turn.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                {turn.role === 'user' ? (
                  <div className="max-w-2xl rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black shadow">
                    {turn.text}
                  </div>
                ) : (
                  <div className="w-full max-w-3xl space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>CodeTheCure AI · Plain-Language Explanation</span>
                    </div>

                    <div className="space-y-3 text-sm leading-relaxed text-white/90 whitespace-pre-line">
                      {turn.text}
                    </div>

                    {turn.keyTerms && turn.keyTerms.length > 0 && (
                      <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
                          <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                          <span>Key Medical Terms Translated</span>
                        </div>
                        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                          {turn.keyTerms.map((kt, idx) => (
                            <div key={idx} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                              <p className="text-xs font-semibold text-white">{kt.term}</p>
                              <p className="mt-1 text-xs leading-relaxed text-white/65">{kt.plainDefinition}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {turn.questionsForDoctor && turn.questionsForDoctor.length > 0 && (
                      <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
                            <HelpCircle className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Questions Ready for Your Care Team</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyQuestions(turn.id, turn.questionsForDoctor!)}
                            className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85 transition hover:bg-white/20"
                          >
                            {copiedIdx === turn.id ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy questions
                              </>
                            )}
                          </button>
                        </div>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-white/80">
                          {turn.questionsForDoctor.map((q, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-mono text-white/45">{idx + 1}.</span>
                              <span>{q}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {turn.sources && turn.sources.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-white/55">
                        <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                        <span className="font-medium text-white/70">Sources:</span>
                        {turn.sources.map((s, idx) => (
                          <span key={idx}>
                            {s.name} ({s.topic}){idx < turn.sources!.length - 1 ? ' · ' : ''}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-3 text-xs text-white/70">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  <span>Translating medical research into plain language and preparing care team questions...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="max-w-2xl rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-200">
                {error}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="border-t border-white/10 bg-[#07080a] p-4"
          >
            <div className="mx-auto flex max-w-4xl items-center gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a diagnosis, pathology report, medical term, or treatment option..."
                className="flex-1 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-white/40 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
                <span>Ask AI</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
