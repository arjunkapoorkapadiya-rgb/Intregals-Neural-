import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PAGES_HTML } from './data/pagesHtml';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AuthModal } from './components/AuthModal';
import { Sparkles } from 'lucide-react';

const FAQ_ANSWERS: Record<string, string> = {
  'Is CodeTheCure really free?':
    'Yes. CodeTheCure is free for anyone who needs it. We believe cancer information should be accessible to everyone, especially in the difficult first weeks after a diagnosis. Donations help us keep it free and improve the platform.',
  'Does CodeTheCure replace my doctor?':
    "No. CodeTheCure is an educational resource, not a medical tool. We do not diagnose conditions, recommend treatments, or replace your healthcare providers. All treatment decisions should be made in consultation with your oncology team. We help you understand, prepare questions, and feel more informed - we don't give medical advice.",
  'What data do you collect?':
    'We are built for cancer education, not generic chatbot conversations. We use your messages to run the service (including chat history and safety). We do not use your chats to train our own models. Third-party AI providers process requests under their terms; see our Privacy Policy at /privacy for how we handle data and vendors.',
  'How does the AI work?':
    'CodeTheCure AI draws on peer-reviewed research from PubMed and trusted sources like the National Cancer Institute and MedlinePlus. It translates medical terms into plain language, helps you prepare questions for your care team, and summarizes research for your cancer type and stage, showing the sources it used. It can make mistakes, so check anything important with your care team.',
  'Who is CodeTheCure for?':
    "We're designed for people who have recently received a cancer diagnosis and want to understand what their doctors are telling them, feel more prepared for appointments, ask informed questions about their care, and explore research relevant to their situation. Caregivers and family members also use CodeTheCure to support loved ones.",
  'What is CodeTheCure Labs?':
    'CodeTheCure Labs is our innovation division. While our AI product delivers support today, Labs develops next-generation software and hardware to improve the cancer care journey - like Lotus 1.3 Mini, our flagship medical AI model, and RiverTide, a voice-driven wellness OS for patients.',
  'How do I get started?':
    'Sign up for a free account to access CodeTheCure AI. You can also try our AI chat without signing up. To explore what Labs is building, visit the Labs page.',
  'How can I support CodeTheCure?':
    'Donations help us keep CodeTheCure free and expand our resources. You can donate at codethecure.app/donate. We also hire - check our Join the Team page for open roles.',
};

const ORBIT_TILES = [
  '/videos/tiles/orbit-9244233.jpg',
  '/videos/tiles/orbit-6010953.jpg',
  '/videos/tiles/orbit-8852415.jpg',
  '/videos/tiles/orbit-7658922.jpg',
  '/videos/tiles/orbit-8381455.jpg',
  '/videos/tiles/orbit-9373536.jpg',
  '/videos/tiles/hero-1.jpg',
  '/videos/tiles/hero-2.jpg',
  '/videos/tiles/hero-3.jpg',
  '/videos/tiles/hero-4.jpg',
  '/videos/tiles/hero-5.jpg',
  '/videos/tiles/hero-6.jpg',
  '/videos/tiles/hero-7.jpg',
  '/videos/tiles/hero-8.jpg',
  '/videos/tiles/hero-9.jpg',
  '/videos/tiles/hero-10.jpg',
  '/videos/tiles/hero-11.jpg',
  '/videos/tiles/hero-12.jpg',
  '/videos/tiles/hero-13.jpg',
  '/videos/tiles/hero-14.jpg',
  '/videos/tiles/hero-15.jpg',
  '/videos/tiles/hero-16.jpg',
  '/videos/tiles/hero-17.jpg',
  '/videos/tiles/hero-18.jpg',
  '/videos/tiles/hero-19.jpg',
];

const AI_TOPIC_PROMPTS: Record<string, { category: string; prompt: string }> = {
  'Explain terms': {
    category: 'Explain terms',
    prompt: 'Can you explain common pathology report terms like grade, stage, margins, and differentiation in plain language?',
  },
  Treatments: {
    category: 'Treatments',
    prompt: 'What are the main differences between chemotherapy, immunotherapy, targeted therapy, and radiation therapy?',
  },
  'Appointment questions': {
    category: 'Appointment questions',
    prompt: 'What are the most important questions I should ask my oncologist at my first treatment planning appointment?',
  },
  Research: {
    category: 'Research',
    prompt: 'How can I find and understand peer-reviewed clinical studies and clinical trials relevant to my diagnosis?',
  },
  'Appointments and medications': {
    category: 'Appointment questions',
    prompt: 'Help me organize my questions for my upcoming oncology appointment and keep track of my supportive medications.',
  },
  "How I'm feeling": {
    category: 'Treatments',
    prompt: 'I am feeling overwhelmed and fatigued after my recent diagnosis. What supportive steps and questions for my care team can help?',
  },
  'Tests, treatments, and trials': {
    category: 'Research',
    prompt: 'Can you help me understand genomic biomarker testing, standard treatment options, and how clinical trials work?',
  },
  'Costs and support': {
    category: 'Appointment questions',
    prompt: 'What financial navigation resources, social work support, and insurance questions should I ask my cancer center about?',
  },
  'Take a short break': {
    category: 'Explain terms',
    prompt: 'Can you guide me through a calm, 2-minute grounding and breathing exercise before I review my medical notes?',
  },
  'Pathology report help': {
    category: 'Explain terms',
    prompt: 'My pathology report mentions moderately differentiated cells and lymphovascular invasion. What does that mean in everyday terms?',
  },
  'Scan results questions': {
    category: 'Appointment questions',
    prompt: 'My recent scan report says "mildly FDG-avid node, correlate clinically." What questions should I bring to my doctor?',
  },
  'Side effects tonight': {
    category: 'Treatments',
    prompt: 'What side effects after treatment can wait until morning versus which symptoms mean I should call my oncology team tonight?',
  },
};

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (clean === '/careers') return '/work';
  if (PAGES_HTML[clean]) return clean;
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState('');
  const [aiInitialCategory, setAiInitialCategory] = useState('Explain terms');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeHomeScene, setActiveHomeScene] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  }, []);

  const navigateTo = useCallback((href: string) => {
    const [pathPart, hashPart] = href.split('#');
    if (pathPart === '/signup') {
      setAuthMode('signup');
      setAuthModalOpen(true);
      return;
    }
    const targetPath = normalizePath(pathPart || '/');
    window.history.pushState({}, '', targetPath + (hashPart ? `#${hashPart}` : ''));
    setCurrentPath(targetPath);

    setTimeout(() => {
      if (hashPart) {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }, 20);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Homepage scrollytelling controller matching codethecure.app
  useEffect(() => {
    if (currentPath !== '/') return;
    const root = containerRef.current;
    if (!root) return;

    const editorial = root.querySelector<HTMLElement>('.ctc-editorial');
    const stage = root.querySelector<HTMLElement>('.ctc-editorial-stage');
    const lightPage = root.querySelector<HTMLElement>('.ctc-light-page');
    const darkPage = root.querySelector<HTMLElement>('.ctc-dark-page');
    const videoOpening = root.querySelector<HTMLElement>('.ctc-video-opening');
    const videoOrbit = root.querySelector<HTMLElement>('.ctc-video-orbit');
    const orbitField = root.querySelector<HTMLElement>('.ctc-orbit-field');
    const orbitTiles = Array.from(root.querySelectorAll<HTMLElement>('.ctc-orbit-tile'));
    const orbitHeading = videoOrbit?.querySelector<HTMLElement>('h2');
    const narrative1 = root.querySelector<HTMLElement>('.narrative-1');
    const narrative2 = root.querySelector<HTMLElement>('.narrative-2');
    const sculpture = root.querySelector<HTMLElement>('.ctc-sculpture');
    const aiDoodle = root.querySelector<HTMLElement>('.ctc-ai-doodle');
    const labsDoodle = root.querySelector<HTMLElement>('.ctc-labs-doodle');
    const handsFinale = root.querySelector<HTMLElement>('.ctc-hands-finale');

    // Populate orbit tile images so Scene 2 displays the 25 video/photo tiles
    orbitTiles.forEach((tile, idx) => {
      const img = tile.querySelector('img');
      if (img && ORBIT_TILES[idx]) {
        img.src = ORBIT_TILES[idx];
      }
    });

    // Ensure hero video plays
    const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video'));
    videos.forEach((v) => {
      if (v.getAttribute('src')) {
        v.muted = true;
        v.play().catch(() => {});
      }
    });

    const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
    const mapRange = (v: number, inMin: number, inMax: number, outMin: number, outMax: number) => {
      const t = clamp((v - inMin) / (inMax - inMin || 1), 0, 1);
      return outMin + (outMax - outMin) * t;
    };

    const updateScrollScene = () => {
      if (!editorial) return;
      const rect = editorial.getBoundingClientRect();
      const totalScroll = Math.max(1, editorial.offsetHeight - window.innerHeight);
      const scrolled = clamp(-rect.top, 0, totalScroll);
      const p = scrolled / totalScroll; // 0 .. 1

      const sceneIdx = p < 0.16 ? 0 : p < 0.42 ? 1 : p < 0.64 ? 2 : p < 0.84 ? 3 : 4;
      setActiveHomeScene(sceneIdx);

      // Scene 0 -> 1: Video opening scales down and fades into the orbit field
      if (videoOpening) {
        const openOpacity = p < 0.14 ? 1 : mapRange(p, 0.14, 0.24, 1, 0);
        const openScale = p < 0.05 ? 1 : mapRange(p, 0.05, 0.22, 1, 0.28);
        videoOpening.style.opacity = String(openOpacity);
        videoOpening.style.transform = `scale(${openScale.toFixed(3)})`;
        videoOpening.style.pointerEvents = openOpacity > 0.1 ? 'auto' : 'none';
      }

      // Scene 1: Video orbit tiles & heading ("Built around cancer care. Centered on you.")
      if (videoOrbit) {
        const orbitOpacity = p < 0.12 ? 0 : p < 0.22 ? mapRange(p, 0.12, 0.22, 0, 1) : p < 0.40 ? 1 : mapRange(p, 0.40, 0.45, 1, 0);
        videoOrbit.style.opacity = String(orbitOpacity);
        videoOrbit.removeAttribute('inert');
        if (orbitHeading) {
          orbitHeading.style.opacity = String(p < 0.18 ? mapRange(p, 0.13, 0.18, 0, 1) : 1);
        }

        const fw = orbitField?.clientWidth || window.innerWidth;
        const fh = orbitField?.clientHeight || window.innerHeight;
        orbitTiles.forEach((tile, idx) => {
          if (orbitOpacity <= 0.02) {
            tile.style.visibility = 'hidden';
            return;
          }
          const angle = idx * 2.39996 + p * 1.8;
          const ring = 140 + (idx % 5) * 65;
          const x = Math.cos(angle) * ring * (fw / 1280);
          const y = Math.sin(angle) * ring * (fh / 820);
          // Keep center clear for the h2 headline
          if (Math.abs(x) < 220 && Math.abs(y) < 110) {
            tile.style.visibility = 'hidden';
            return;
          }
          const scale = 0.65 + (idx % 3) * 0.14;
          const rot = idx % 2 === 0 ? 4 : -5;
          tile.style.visibility = 'visible';
          tile.style.opacity = String(clamp(orbitOpacity * 0.92, 0, 1));
          tile.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale}) rotate(${rot}deg)`;
        });
      }

      // Transition from light page (Scene 0 & 1) to dark page (Scene 2, 3, 4)
      if (lightPage && darkPage) {
        const slideT = clamp((p - 0.40) / 0.05, 0, 1);
        lightPage.style.transform = `translateY(${(-slideT * 100).toFixed(1)}%)`;
        darkPage.style.transform = `translateY(${((1 - slideT) * 100).toFixed(1)}%)`;
        // Scene 4 transitions darkPage background to white for the hands finale
        const finaleWhiteT = clamp((p - 0.82) / 0.05, 0, 1);
        const rgb = Math.round(finaleWhiteT * 255);
        darkPage.style.backgroundColor = `rgb(${rgb}, ${rgb}, ${rgb})`;
      }

      if (stage) {
        stage.style.color = p >= 0.42 && p < 0.84 ? '#f5f5f2' : '#111111';
      }

      // Scene 2: Narrative 1 ("CodeTheCure AI — Make care easier to understand.")
      if (narrative1) {
        const n1Opacity =
          p < 0.41 ? 0 : p < 0.46 ? mapRange(p, 0.41, 0.46, 0, 1) : p < 0.61 ? 1 : mapRange(p, 0.61, 0.65, 1, 0);
        narrative1.style.opacity = String(n1Opacity);
        narrative1.style.pointerEvents = n1Opacity > 0.4 ? 'auto' : 'none';
        if (n1Opacity > 0.2) {
          narrative1.removeAttribute('inert');
          narrative1.setAttribute('aria-hidden', 'false');
          narrative1.querySelectorAll('[inert]').forEach((el) => el.removeAttribute('inert'));
        }
      }

      // Scene 3: Narrative 2 ("CodeTheCure Labs — Build tools around patients.")
      if (narrative2) {
        const n2Opacity =
          p < 0.63 ? 0 : p < 0.68 ? mapRange(p, 0.63, 0.68, 0, 1) : p < 0.81 ? 1 : mapRange(p, 0.81, 0.85, 1, 0);
        narrative2.style.opacity = String(n2Opacity);
        narrative2.style.pointerEvents = n2Opacity > 0.4 ? 'auto' : 'none';
        if (n2Opacity > 0.2) {
          narrative2.removeAttribute('inert');
          narrative2.setAttribute('aria-hidden', 'false');
          narrative2.querySelectorAll('[inert]').forEach((el) => el.removeAttribute('inert'));
        }
      }

      // Sculpture & Doodles (AI doodle on right for Scene 2, Labs doodle on left for Scene 3)
      if (sculpture && aiDoodle && labsDoodle) {
        const rightPct = mapRange(p, 0.61, 0.66, 4, 56);
        sculpture.style.right = `${rightPct.toFixed(1)}%`;
        const aiOp = p < 0.41 ? 0 : p < 0.46 ? mapRange(p, 0.41, 0.46, 0, 1) : p < 0.61 ? 1 : mapRange(p, 0.61, 0.65, 1, 0);
        const labsOp = p < 0.63 ? 0 : p < 0.68 ? mapRange(p, 0.63, 0.68, 0, 1) : p < 0.81 ? 1 : mapRange(p, 0.81, 0.85, 1, 0);
        aiDoodle.style.opacity = String(aiOp);
        labsDoodle.style.opacity = String(labsOp);
      }

      // Scene 4: Hands Finale ("More human. More within reach.")
      if (handsFinale) {
        const fOp = p < 0.83 ? 0 : mapRange(p, 0.83, 0.89, 0, 1);
        handsFinale.style.opacity = String(fOp);
        handsFinale.style.pointerEvents = fOp > 0.4 ? 'auto' : 'none';
        if (fOp > 0.2) {
          handsFinale.removeAttribute('inert');
          handsFinale.setAttribute('aria-hidden', 'false');
        }
      }
    };

    updateScrollScene();
    window.addEventListener('scroll', updateScrollScene, { passive: true });
    window.addEventListener('resize', updateScrollScene);
    return () => {
      window.removeEventListener('scroll', updateScrollScene);
      window.removeEventListener('resize', updateScrollScene);
    };
  }, [currentPath]);

  // Attach interactive behaviors on rendered page DOM
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // Ensure any inline videos play
    root.querySelectorAll<HTMLVideoElement>('video').forEach((v) => {
      if (v.getAttribute('src')) {
        v.muted = true;
        v.play().catch(() => {});
      }
    });

    // Highlight active nav link in header
    root.querySelectorAll<HTMLAnchorElement>('header nav a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === currentPath) {
        a.classList.add('text-white', 'bg-white/10');
      }
    });
  }, [currentPath]);

  const jumpToHomeScene = (sceneIdx: number) => {
    const root = containerRef.current;
    const editorial = root?.querySelector<HTMLElement>('.ctc-editorial');
    if (!editorial) return;
    const totalScroll = Math.max(1, editorial.offsetHeight - window.innerHeight);
    const targetProgress = [0, 0.28, 0.52, 0.74, 0.94][sceneIdx] ?? 0;
    const top = editorial.getBoundingClientRect().top + window.scrollY + totalScroll * targetProgress;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  // Delegated click handler for all 15 pages
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    // 1. Team page: Department filter tabs (.team-tab)
    const teamTab = target.closest<HTMLButtonElement>('.team-tab');
    if (teamTab && containerRef.current) {
      e.preventDefault();
      const rawText = teamTab.childNodes[0]?.textContent?.trim() || 'All';
      containerRef.current.querySelectorAll<HTMLButtonElement>('.team-tab').forEach((btn) => {
        const isMatch = btn === teamTab;
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        btn.classList.toggle('team-tab--active', isMatch);
      });
      containerRef.current.querySelectorAll<HTMLElement>('article.lanyard').forEach((card) => {
        const dept = card.querySelector('.lanyard__department')?.textContent?.trim() || '';
        const show = rawText === 'All' || dept.toLowerCase() === rawText.toLowerCase();
        card.style.display = show ? '' : 'none';
      });
      return;
    }

    // 2. Team page: 3D Lanyard Badge flip (don't intercept external LinkedIn links)
    if (!target.closest('a[href^="http"]')) {
      const lanyardArticle = target.closest<HTMLElement>('article.lanyard');
      if (lanyardArticle) {
        e.preventDefault();
        const badge = lanyardArticle.querySelector<HTMLElement>('.lanyard__badge');
        if (badge) {
          const isFlipped = badge.getAttribute('data-flipped') === 'true';
          badge.setAttribute('data-flipped', isFlipped ? 'false' : 'true');
          lanyardArticle.setAttribute('data-reading', isFlipped ? 'false' : 'true');
        }
        return;
      }
    }

    // 3. FAQ page: Accordion disclosures (.ctc-disclosure__trigger)
    const faqTrigger = target.closest<HTMLButtonElement>('.ctc-disclosure__trigger');
    if (faqTrigger) {
      e.preventDefault();
      const disclosure = faqTrigger.closest<HTMLElement>('.ctc-disclosure');
      if (!disclosure) return;
      const questionText = faqTrigger.querySelector('span')?.textContent?.trim() || '';
      const isOpen = disclosure.getAttribute('data-open') === 'true';
      const iconSpan = faqTrigger.querySelector<HTMLElement>('.ctc-disclosure__icon');

      if (isOpen) {
        disclosure.removeAttribute('data-open');
        faqTrigger.setAttribute('aria-expanded', 'false');
        if (iconSpan) iconSpan.style.transform = 'rotate(0deg)';
        disclosure.querySelector('.ctc-faq-panel')?.remove();
      } else {
        disclosure.setAttribute('data-open', 'true');
        faqTrigger.setAttribute('aria-expanded', 'true');
        if (iconSpan) {
          iconSpan.style.transition = 'transform 0.25s ease';
          iconSpan.style.transform = 'rotate(45deg)';
        }
        const answer =
          FAQ_ANSWERS[questionText] ||
          'CodeTheCure provides free, plain-language cancer education and tools to help you prepare questions for your oncology care team.';
        const panel = document.createElement('div');
        panel.className = 'ctc-faq-panel overflow-hidden';
        panel.innerHTML = `<p class="max-w-[62ch] px-5 pb-5 text-[15px] leading-[1.7] text-white/70">${answer}</p>`;
        disclosure.appendChild(panel);
      }
      return;
    }

    // 4. Check for internal or external <a> links
    const anchor = target.closest<HTMLAnchorElement>('a');
    if (anchor) {
      const href = anchor.getAttribute('href') || '';
      if (!href) return;

      // Close mobile <details> menu if open
      const openDetails = anchor.closest('details[open]');
      if (openDetails) openDetails.removeAttribute('open');

      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
        return; // Allow normal external navigation
      }

      e.preventDefault();
      if (href === '/signup') {
        setAuthMode('signup');
        setAuthModalOpen(true);
        return;
      }
      navigateTo(href);
      return;
    }

    // 5. Check for <button> clicks (Header Log In / Get Started, AI Page demo topics, etc.)
    const button = target.closest<HTMLButtonElement>('button');
    if (button) {
      const btnText = (button.textContent || '').trim();

      if (btnText === 'Log In' || btnText.toLowerCase() === 'log in') {
        e.preventDefault();
        setAuthMode('login');
        setAuthModalOpen(true);
        return;
      }

      if (
        btnText === 'Get Started' ||
        btnText.toLowerCase().includes("get started, it's free") ||
        btnText.toLowerCase().includes('try the demo') ||
        btnText.toLowerCase().includes('start a new chat') ||
        btnText.toLowerCase().includes('ask the ai')
      ) {
        e.preventDefault();
        setAiInitialPrompt('');
        setAiInitialCategory('Explain terms');
        setAiModalOpen(true);
        return;
      }

      // Check if button matches any of the /ai interactive topics
      for (const [topicKey, cfg] of Object.entries(AI_TOPIC_PROMPTS)) {
        if (btnText.includes(topicKey)) {
          e.preventDefault();
          setAiInitialCategory(cfg.category);
          setAiInitialPrompt(cfg.prompt);
          setAiModalOpen(true);
          return;
        }
      }

      // Careers / Work page department or role buttons
      if (currentPath === '/work' && btnText) {
        if (btnText.toLowerCase().includes('apply')) {
          e.preventDefault();
          showToast('Application portal ready — email your resume or project links to servicecodethecure@gmail.com.');
          return;
        }
      }

      // Donate page buttons
      if (currentPath === '/donate' && btnText) {
        e.preventDefault();
        showToast(`Thank you for supporting CodeTheCure (${btnText}). Every contribution keeps cancer tools 100% free for patients.`);
        return;
      }
    }
  };

  // Delegated form submission handler for /partners, /contact, /ai, etc.
  const handleContainerSubmit = (e: React.FormEvent<HTMLDivElement>) => {
    const form = (e.target as HTMLElement).closest('form');
    if (!form) return;
    e.preventDefault();

    const textInput = form.querySelector<HTMLInputElement | HTMLTextAreaElement>('input[type="text"], textarea');
    if (currentPath === '/ai' && textInput && textInput.value.trim()) {
      setAiInitialPrompt(textInput.value.trim());
      setAiModalOpen(true);
      textInput.value = '';
      return;
    }

    if (currentPath === '/partners') {
      showToast('Partnership inquiry received! Our partnerships team will reply within 24–48 hours.');
      form.reset();
      return;
    }

    if (currentPath === '/contact') {
      showToast('Message sent! Thank you for reaching out to CodeTheCure — we aim to respond within 24 hours.');
      form.reset();
      return;
    }

    showToast('Submitted successfully! Thank you for connecting with CodeTheCure.');
  };

  const pageHtml = PAGES_HTML[currentPath] || PAGES_HTML['/'];

  return (
    <div className="relative min-h-screen">
      {/* Rendered Exact CodeTheCure DOM */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        onSubmit={handleContainerSubmit}
        dangerouslySetInnerHTML={{ __html: pageHtml }}
      />

      {/* Floating Scrollytelling Scene Switcher & Live AI Trigger on Homepage */}
      {currentPath === '/' && (
        <div className="fixed bottom-4 right-4 z-[80] flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-black/85 px-3 py-1.5 text-xs text-white shadow-2xl backdrop-blur-md">
          {[
            { label: '01 Hero', idx: 0 },
            { label: '02 Orbit', idx: 1 },
            { label: '03 AI', idx: 2 },
            { label: '04 Labs', idx: 3 },
            { label: '05 Finale', idx: 4 },
          ].map((s) => (
            <button
              key={s.idx}
              type="button"
              onClick={() => jumpToHomeScene(s.idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition ${
                activeHomeScene === s.idx
                  ? 'bg-white text-black'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
          <div className="mx-1 h-3.5 w-[1px] bg-white/20" />
          <button
            type="button"
            onClick={() => {
              setAiInitialPrompt('');
              setAiModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 px-3 py-1 text-[11px] font-semibold text-sky-200 transition hover:bg-sky-500/30 whitespace-nowrap"
          >
            <Sparkles className="h-3 w-3 text-sky-300" />
            <span>Try CodeTheCure AI</span>
          </button>
        </div>
      )}

      {/* Floating Live AI Companion Trigger on Subpages */}
      {currentPath !== '/' && (
        <button
          type="button"
          onClick={() => {
            setAiInitialPrompt('');
            setAiModalOpen(true);
          }}
          className="fixed bottom-5 right-5 z-[80] inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/90 px-4 py-2.5 text-xs font-semibold text-white shadow-2xl backdrop-blur-md transition hover:bg-neutral-900 whitespace-nowrap"
        >
          <img src="/code-the-cure.png" alt="" className="h-4 w-4 object-contain" />
          <span>Try CodeTheCure AI Live</span>
        </button>
      )}

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-16 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-white/20 bg-[#111216] px-5 py-3 text-xs font-medium text-white shadow-2xl"
        >
          {toastMessage}
        </div>
      )}

      {/* Live Gemini-Powered CodeTheCure AI Modal */}
      <AiAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        initialPrompt={aiInitialPrompt}
        initialCategory={aiInitialCategory}
      />

      {/* CodeTheCure Log In / Sign Up Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onLaunchAi={() => {
          setAiInitialPrompt('');
          setAiModalOpen(true);
        }}
      />
    </div>
  );
}
