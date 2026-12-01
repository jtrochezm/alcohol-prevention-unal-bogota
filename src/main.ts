import './styles.css';
import { reflectionQuestions } from './questionnaire';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root was not found.');

const answers: (number | null)[] = reflectionQuestions.map(() => null);
let reflectionComplete = false;
let hasBegun = false;

const landingMarkup = `
  <main class="campaign-shell" id="main-content">
    <header class="campaign-header" aria-label="Campaign">
      <a class="wordmark" href="#home" aria-label="Alcohol Awareness, UNAL Bogotá, home">
        <span class="wordmark-mark" aria-hidden="true"><i></i><i></i></span>
        <span class="wordmark-text">ALCOHOL AWARENESS <span>·</span> UNAL BOGOTÁ</span>
      </a>
    </header>

    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title" tabindex="-1"><span>Your choices.</span><span>Your night.</span><span class="accent-line">Your reflection.</span></h1>
        <p class="hero-support">What might you notice when you pause and look at your drinking habits?</p>

        <button class="primary-button" type="button" data-action="start">
          <span>Start your reflection</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>

        <div class="experience-note" aria-label="About this experience">
          <span class="note-rule" aria-hidden="true"></span>
          <p>A private, five-question reflection based on selected AUDIT items. It is for awareness—not a diagnosis.</p>
          <span class="duration"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.1" stroke="currentColor" stroke-width="1.4"/><path d="M10 5.7V10l2.7 1.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg> About 2–4 minutes</span>
        </div>
      </div>

      <div class="hero-art" aria-hidden="true">
        <div class="orbit orbit-outer"></div>
        <div class="orbit orbit-middle"></div>
        <div class="orbit orbit-inner"></div>
        <div class="orbit-core"><span></span><span></span></div>
        <span class="orbit-dot dot-one"></span>
        <span class="orbit-dot dot-two"></span>
        <span class="art-caption">PAUSE<br />NOTICE<br />CHOOSE</span>
        <span class="art-number">01 / 05</span>
      </div>
    </section>

    <footer class="campaign-footer">
      <span>UNIVERSITY AWARENESS CAMPAIGN</span>
      <span class="footer-mark" aria-hidden="true">BOGOTÁ <i>↗</i></span>
    </footer>
  </main>
`;

const introductionMarkup = `
  <main class="campaign-shell intro-shell" id="main-content">
    <header class="campaign-header" aria-label="Campaign">
      <a class="wordmark" href="#home" aria-label="Alcohol Awareness, UNAL Bogotá, home">
        <span class="wordmark-mark" aria-hidden="true"><i></i><i></i></span>
        <span class="wordmark-text">ALCOHOL AWARENESS <span>·</span> UNAL BOGOTÁ</span>
      </a>
      <button class="text-button" type="button" data-action="home">Back</button>
    </header>
    <section class="intro-content" aria-labelledby="intro-title">
      <h1 id="intro-title" tabindex="-1">A moment<br />for yourself</h1>
      <p class="intro-lead">This is a personal reflection activity, not a test. There are no right or wrong answers. Please answer honestly for yourself.</p>
      <div class="privacy-note">
        <span class="privacy-icon" aria-hidden="true">i</span>
        <div>
          <p>Your answers are not stored or transmitted.</p>
          <p>This activity does not diagnose alcohol-related conditions or replace professional advice.</p>
        </div>
      </div>
      <button class="primary-button intro-begin" type="button" data-action="begin">
        <span>Begin</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </section>
    <footer class="campaign-footer"><span>UNIVERSITY AWARENESS CAMPAIGN</span><span class="footer-mark">BOGOTÁ <i aria-hidden="true">↗</i></span></footer>
  </main>
`;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!);
}

function questionMarkup(questionIndex: number): string {
  const question = reflectionQuestions[questionIndex]!;
  const selectedAnswer = answers[questionIndex];
  const isLastQuestion = questionIndex === reflectionQuestions.length - 1;
  const choiceMarkup = question.options.map((option, optionIndex) => `
    <label class="answer-option${selectedAnswer === optionIndex ? ' is-selected' : ''}">
      <input type="radio" name="question-${questionIndex + 1}" value="${optionIndex}" data-answer-choice="${optionIndex}"${selectedAnswer === optionIndex ? ' checked' : ''}>
      <span>${escapeHtml(option)}</span>
    </label>
  `).join('');
  const sourceMarkup = question.sources.map((source) => `
    <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>
  `).join('<span aria-hidden="true"> · </span>');
  const feedbackMarkup = `
    <section class="reflection-note" data-feedback${selectedAnswer === null ? ' hidden' : ''} aria-live="polite" aria-atomic="true">
      <p class="feedback-copy">${escapeHtml(question.feedback)}</p>
      <p class="explanation-copy">${escapeHtml(question.explanation)}</p>
      <p class="source-links">${sourceMarkup}</p>
    </section>
  `;

  return `
    <main class="campaign-shell intro-shell questionnaire-shell" id="main-content">
      <header class="campaign-header" aria-label="Campaign">
        <a class="wordmark" href="#home" aria-label="Alcohol Awareness, UNAL Bogotá, home">
          <span class="wordmark-mark" aria-hidden="true"><i></i><i></i></span>
          <span class="wordmark-text">ALCOHOL AWARENESS <span>·</span> UNAL BOGOTÁ</span>
        </a>
      </header>
      <section class="question-content" aria-labelledby="question-heading" data-question-index="${questionIndex}">
        <div class="question-progress">
          <span class="question-count">Question ${questionIndex + 1} of ${reflectionQuestions.length}</span>
          <progress max="${reflectionQuestions.length}" value="${questionIndex + 1}" aria-label="Question ${questionIndex + 1} of ${reflectionQuestions.length}"></progress>
        </div>
        <p class="question-category">${escapeHtml(question.title)}</p>
        <h1 id="question-heading" tabindex="-1">${escapeHtml(question.prompt)}</h1>
        <p class="question-instruction">Choose the option that best reflects your experience.</p>
        <fieldset class="answer-list" aria-describedby="question-heading">
          <legend class="sr-only">Choose one response</legend>
          ${choiceMarkup}
        </fieldset>
        ${feedbackMarkup}
        <nav class="question-navigation" aria-label="Question navigation">
          <button class="text-button question-back" type="button" data-action="back">Back</button>
          <button class="primary-button question-continue" type="button" data-action="continue"${selectedAnswer === null ? ' disabled' : ''}><span>${isLastQuestion ? 'Finish reflection' : 'Continue'}</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </nav>
      </section>
      <footer class="campaign-footer"><span>UNIVERSITY AWARENESS CAMPAIGN</span><span class="footer-mark">BOGOTÁ <i aria-hidden="true">↗</i></span></footer>
    </main>
  `;
}

function congratulationsMarkup(): string {
  return `
    <main class="campaign-shell congratulations-shell" id="main-content">
      <section class="congratulations-content" aria-labelledby="congratulations-title">
        <div class="celebration-art" aria-hidden="true">
          <svg viewBox="0 0 240 190" fill="none">
            <circle class="celebration-orbit celebration-orbit-outer" cx="120" cy="95" r="72" stroke="#2563EB" stroke-opacity=".68" stroke-width="1.5" stroke-dasharray="210 28 80 20" />
            <circle class="celebration-orbit celebration-orbit-inner" cx="120" cy="95" r="50" stroke="#CBD5E1" stroke-opacity=".42" stroke-width="1.5" stroke-dasharray="136 24 90 10" />
            <circle cx="120" cy="95" r="25" fill="#FBBF24" />
            <path d="M111 95h18M120 86v18" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round" />
            <path d="M32 53v12m-6-6h12M199 46v12m-6-6h12M46 145v8m-4-4h8M194 139v8m-4-4h8" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" />
            <circle cx="70" cy="45" r="3" fill="#F8FAFC" fill-opacity=".7" />
            <circle cx="178" cy="147" r="3" fill="#2563EB" />
          </svg>
        </div>
        <h1 id="congratulations-title" tabindex="-1"><span>Congratulations —</span><span>you’ve completed your</span><span class="congratulations-accent">self-reflection.</span></h1>
        <p>Taking a moment to reflect can support greater awareness of your habits.</p>
        <button class="primary-button congratulations-button" type="button" data-action="flyer">
          <span>Continue to the awareness flyer</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </section>
    </main>
  `;
}

function awarenessFlyerMarkup(): string {
  return `
    <main class="campaign-shell flyer-shell" id="main-content">
      <header class="campaign-header flyer-header" aria-label="Campaign">
        <a class="wordmark" href="#home" aria-label="Alcohol Awareness, UNAL Bogotá, return to campaign start">
          <span class="wordmark-mark" aria-hidden="true"><i></i><i></i></span>
          <span class="wordmark-text">ALCOHOL AWARENESS <span>·</span> UNAL BOGOTÁ</span>
        </a>
      </header>

      <section class="flyer-hero flyer-reveal" aria-labelledby="flyer-title">
        <h1 id="flyer-title" tabindex="-1">Pause.<br />Notice.<br /><span>Choose.</span></h1>
        <p>A little awareness can help you make choices that feel like your own.</p>
        <svg class="flyer-hero-art" viewBox="0 0 280 270" fill="none" aria-hidden="true">
          <circle cx="140" cy="135" r="103" stroke="#2563EB" stroke-opacity=".62" stroke-width="1.5" stroke-dasharray="190 24 80 32" />
          <circle cx="140" cy="135" r="75" stroke="#CBD5E1" stroke-opacity=".48" stroke-width="1.5" stroke-dasharray="110 24 72 18" />
          <circle cx="140" cy="135" r="42" fill="#FBBF24" />
          <path d="M125 135h30m-15-15v30" stroke="#0F172A" stroke-width="3" stroke-linecap="round" />
          <circle cx="48" cy="75" r="5" fill="#FBBF24" />
          <circle cx="225" cy="203" r="4" fill="#2563EB" />
        </svg>
      </section>

      <div class="flyer-content">
        <article class="flyer-block flyer-brain flyer-reveal">
          <div class="flyer-illustration" aria-hidden="true">
            <svg viewBox="0 0 180 160" fill="none">
              <path d="M91 31c-10-14-34-8-36 10-18-4-29 14-20 29-14 10-10 32 6 37-2 17 16 29 31 20 7 17 27 17 35 3V42c-3-6-8-10-16-11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M90 31c10-14 34-8 36 10 18-4 29 14 20 29 14 10 10 32-6 37 2 17-16 29-31 20-7 17-27 17-35 3V42c3-6 8-10 16-11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M24 130h31l12-21 16 32 16-52 13 29h44" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="24" cy="130" r="4" fill="#FBBF24" /><circle cx="156" cy="118" r="4" fill="#FBBF24" />
            </svg>
          </div>
          <div class="flyer-copy">
            <h2>Alcohol can affect the moment</h2>
            <p>Alcohol can affect how the brain communicates. It may change mood and behavior and make clear thinking and coordination harder. Effects vary by person and situation.</p>
            <p class="flyer-citations"><a href="https://www.niaaa.nih.gov/alcohols-effects-health/alcohols-effects-body" target="_blank" rel="noopener noreferrer">NIAAA</a><span aria-hidden="true"> · </span><a href="https://www.who.int/news-room/fact-sheets/detail/alcohol" target="_blank" rel="noopener noreferrer">WHO</a></p>
          </div>
        </article>

        <article class="flyer-block flyer-social flyer-reveal">
          <div class="flyer-illustration" aria-hidden="true">
            <svg viewBox="0 0 180 160" fill="none">
              <path d="M28 111c15-15 29-22 48-22m76 22c-15-15-29-22-48-22M90 34v32" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              <circle cx="90" cy="81" r="23" fill="#FBBF24" />
              <circle cx="28" cy="118" r="17" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
              <circle cx="152" cy="118" r="17" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
              <circle cx="90" cy="27" r="17" fill="#0F172A" />
              <path d="M83 81h14m-7-7v14M22 118h12m-6-6v12m118-6h12m-6-6v12" stroke="#0F172A" stroke-width="2" stroke-linecap="round" />
              <path d="M42 48c9-8 20-8 29 0m38 0c9-8 20-8 29 0" stroke="#2563EB" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 5" />
            </svg>
          </div>
          <div class="flyer-copy">
            <h2>Social settings can shape choices</h2>
            <p>Influence can come through direct offers, seeing others drink, or assumptions about what peers usually do. You can pause, check in with yourself, and decide what feels right for you.</p>
            <p class="flyer-citations"><a href="https://doi.org/10.1016/S0899-3289(01)00098-0" target="_blank" rel="noopener noreferrer">Borsari &amp; Carey, 2001</a></p>
          </div>
        </article>

        <article class="flyer-block flyer-stress flyer-reveal">
          <div class="flyer-illustration" aria-hidden="true">
            <svg viewBox="0 0 180 160" fill="none">
              <path d="M90 22c28 0 50 22 50 50s-22 50-50 50-50-22-50-50 22-50 50-50Z" stroke="#2563EB" stroke-opacity=".75" stroke-width="2" />
              <path d="M90 40c18 0 32 14 32 32s-14 32-32 32-32-14-32-32 14-32 32-32Z" stroke="currentColor" stroke-opacity=".7" stroke-width="2" />
              <path d="M90 59c7 0 13 6 13 13s-6 13-13 13-13-6-13-13 6-13 13-13Z" fill="#FBBF24" />
              <path d="M25 137c16-10 30-10 44 0m42 0c16-10 30-10 44 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              <circle cx="31" cy="42" r="4" fill="#FBBF24" /><circle cx="149" cy="47" r="4" fill="#2563EB" />
            </svg>
          </div>
          <div class="flyer-copy">
            <h2>Stress deserves more than one response</h2>
            <p>Some students report drinking to cope with stress. In one study of undergraduates, coping-related drinking motives were associated with higher alcohol consumption; this does not mean the same pattern applies to every student. If stress is part of the picture, consider talking with someone you trust or a qualified professional.</p>
            <p class="flyer-citations"><a href="https://doi.org/10.1080/10826084.2023.2294967" target="_blank" rel="noopener noreferrer">Brenman et al., 2024</a></p>
          </div>
        </article>

        <article class="flyer-block flyer-safety flyer-reveal">
          <div class="flyer-illustration" aria-hidden="true">
            <svg viewBox="0 0 180 160" fill="none">
              <path d="M27 119c28 0 30-72 61-72 24 0 21 70 47 70h20" stroke="#FBBF24" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 7" />
              <path d="M90 27c-16 0-28 12-28 28 0 21 28 45 28 45s28-24 28-45c0-16-12-28-28-28Z" fill="#2563EB" />
              <circle cx="90" cy="55" r="9" fill="#F8FAFC" />
              <circle cx="34" cy="119" r="10" fill="#FBBF24" />
              <circle cx="155" cy="117" r="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2" />
              <path d="M20 142h40m60 0h38" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round" />
            </svg>
          </div>
          <div class="flyer-copy">
            <h2>Make a plan that looks out for you and others</h2>
            <p>If you choose to drink, plan how you’ll get home without driving and consider checking in with someone you trust. Alcohol can affect judgment and coordination. If someone is difficult to wake, has slow or irregular breathing, or has a seizure, seek emergency help immediately. Don’t leave them alone while help is on the way.</p>
            <p class="flyer-citations"><a href="https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose" target="_blank" rel="noopener noreferrer">NIAAA: Alcohol overdose</a></p>
          </div>
        </article>
      </div>

      <section class="flyer-references flyer-reveal" aria-labelledby="flyer-references-title">
        <h2 id="flyer-references-title">References</h2>
        <ol>
          <li><a href="https://www.who.int/news-room/fact-sheets/detail/alcohol" target="_blank" rel="noopener noreferrer">World Health Organization. (2024, June 28). <em>Alcohol</em>.</a></li>
          <li><a href="https://www.niaaa.nih.gov/alcohols-effects-health/alcohols-effects-body" target="_blank" rel="noopener noreferrer">National Institute on Alcohol Abuse and Alcoholism. <em>Alcohol’s Effects on the Body</em>.</a></li>
          <li><a href="https://doi.org/10.1016/S0899-3289(01)00098-0" target="_blank" rel="noopener noreferrer">Borsari, B., &amp; Carey, K. B. (2001). Peer influences on college drinking: A review of the research. <em>Journal of Substance Abuse, 13</em>(4), 391–424. doi:10.1016/S0899-3289(01)00098-0.</a></li>
          <li><a href="https://doi.org/10.1080/10826084.2023.2294967" target="_blank" rel="noopener noreferrer">Brenman, A. M., Wegmann, J., Zale, E. L., Mattson, R. E., &amp; Mastroleo, N. R. (2024). The moderating role of stress mindset on the relationship between drinking to cope and alcohol consumption among undergraduate college student drinkers. <em>Substance Use &amp; Misuse, 59</em>(5), 665–672. doi:10.1080/10826084.2023.2294967.</a></li>
          <li><a href="https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose" target="_blank" rel="noopener noreferrer">National Institute on Alcohol Abuse and Alcoholism. <em>Understanding the Dangers of Alcohol Overdose</em>.</a></li>
        </ol>
      </section>
    </main>
  `;
}

function bindFlyerReveal(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  const flyer = app!.querySelector<HTMLElement>('.flyer-shell');
  const revealTargets = app!.querySelectorAll<HTMLElement>('.flyer-reveal');
  flyer?.classList.add('flyer-motion-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  revealTargets.forEach((target) => observer.observe(target));
}

function readRoute(): { kind: 'home' | 'introduction' | 'question' | 'congratulations' | 'flyer'; questionIndex?: number } {
  if (window.location.hash === '#introduction') return { kind: 'introduction' };
  if (window.location.hash === '#congratulations') return reflectionComplete ? { kind: 'congratulations' } : { kind: 'home' };
  if (window.location.hash === '#awareness-flyer') return { kind: 'flyer' };
  const match = window.location.hash.match(/^#question-(\d)$/);
  if (match) {
    const questionIndex = Number(match[1]) - 1;
    if (questionIndex >= 0 && questionIndex < reflectionQuestions.length) return { kind: 'question', questionIndex };
  }
  return { kind: 'home' };
}

function normalizeRoute(): void {
  const hash = window.location.hash;
  const questionMatch = hash.match(/^#question-(\d)$/);
  let destination: string | null = null;

  if (questionMatch) {
    const requestedIndex = Number(questionMatch[1]) - 1;
    const firstUnanswered = answers.findIndex((answer) => answer === null);
    const highestSequentialQuestion = firstUnanswered === -1 ? reflectionQuestions.length - 1 : firstUnanswered;
    if (!hasBegun) destination = '#home';
    else if (requestedIndex < 0 || requestedIndex >= reflectionQuestions.length) destination = `#question-${Math.max(0, highestSequentialQuestion) + 1}`;
    else if (requestedIndex > highestSequentialQuestion) destination = `#question-${highestSequentialQuestion + 1}`;
  } else if (hash === '#congratulations' && !(reflectionComplete && answers.every((answer) => answer !== null))) {
    if (!hasBegun) destination = '#home';
    else {
      const firstUnanswered = answers.findIndex((answer) => answer === null);
      const nextQuestion = firstUnanswered === -1 ? reflectionQuestions.length : firstUnanswered + 1;
      destination = `#question-${Math.min(nextQuestion, reflectionQuestions.length)}`;
    }
  }

  if (destination && destination !== hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${destination}`);
  }
}

function navigate(hash: string): void {
  if (window.location.hash === hash) render();
  else window.location.hash = hash;
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function render(): void {
  normalizeRoute();
  const route = readRoute();
  if (route.kind === 'congratulations') {
    app!.innerHTML = congratulationsMarkup();
    document.title = 'Congratulations · Alcohol Awareness';
    app!.querySelector<HTMLButtonElement>('[data-action="flyer"]')?.addEventListener('click', () => navigate('#awareness-flyer'));
    requestAnimationFrame(() => app!.querySelector<HTMLElement>('#congratulations-title')?.focus());
  } else if (route.kind === 'flyer') {
    app!.innerHTML = awarenessFlyerMarkup();
    document.title = 'Awareness flyer · Alcohol Awareness';
    bindFlyerReveal();
    requestAnimationFrame(() => app!.querySelector<HTMLElement>('#flyer-title')?.focus());
  } else if (route.kind === 'question') {
    const index = route.questionIndex!;
    app!.innerHTML = questionMarkup(index);
    document.title = `Question ${index + 1} of 5 · Alcohol Awareness`;
    bindQuestionEvents(index);
    requestAnimationFrame(() => app!.querySelector<HTMLElement>('#question-heading')?.focus());
  } else if (route.kind === 'introduction') {
    app!.innerHTML = introductionMarkup;
    document.title = 'A moment for yourself · Alcohol Awareness';
    app!.querySelector<HTMLButtonElement>('[data-action="home"]')?.addEventListener('click', () => navigate('#home'));
    app!.querySelector<HTMLButtonElement>('[data-action="begin"]')?.addEventListener('click', () => {
      hasBegun = true;
      navigate('#question-1');
    });
    requestAnimationFrame(() => app!.querySelector<HTMLElement>('#intro-title')?.focus());
  } else {
    app!.innerHTML = landingMarkup;
    document.title = 'Alcohol Awareness · UNAL Bogotá';
    app!.querySelector<HTMLButtonElement>('[data-action="start"]')?.addEventListener('click', () => {
      answers.fill(null);
      reflectionComplete = false;
      hasBegun = false;
      navigate('#introduction');
    });
    requestAnimationFrame(() => app!.querySelector<HTMLElement>('#hero-title')?.focus());
  }

  const shell = app!.querySelector<HTMLElement>('.campaign-shell');
  requestAnimationFrame(() => shell?.classList.add('is-visible'));
}

function bindQuestionEvents(questionIndex: number): void {
  const content = app!.querySelector<HTMLElement>('[data-question-index]');
  const question = reflectionQuestions[questionIndex]!;
  const feedback = app!.querySelector<HTMLElement>('[data-feedback]');

  content?.querySelectorAll<HTMLInputElement>('[data-answer-choice]').forEach((input) => {
    input.addEventListener('change', () => {
      const selected = Number(input.value);
      answers[questionIndex] = selected;
      reflectionComplete = false;
      content.querySelectorAll('.answer-option').forEach((option, optionIndex) => {
        option.classList.toggle('is-selected', optionIndex === selected);
      });
      if (feedback) feedback.hidden = false;
      const continueButton = content.querySelector<HTMLButtonElement>('[data-action="continue"]');
      if (continueButton) continueButton.disabled = false;
    });
  });

  app!.querySelectorAll<HTMLButtonElement>('[data-action="back"]').forEach((button) => {
    button.addEventListener('click', () => {
      reflectionComplete = false;
      navigate(questionIndex === 0 ? '#introduction' : `#question-${questionIndex}`);
    });
  });

  app!.querySelector<HTMLButtonElement>('[data-action="continue"]')?.addEventListener('click', () => {
    if (answers[questionIndex] === null) return;
    if (questionIndex === reflectionQuestions.length - 1) {
      reflectionComplete = true;
      navigate('#congratulations');
      return;
    }
    navigate(`#question-${questionIndex + 2}`);
  });
}

// A reload starts a fresh in-memory session, even if the old URL pointed to a question.
if (/^#question-\d$/.test(window.location.hash) || window.location.hash === '#congratulations') {
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#home`);
}

window.addEventListener('hashchange', () => {
  const route = readRoute();
  if (route.kind === 'home') {
    answers.fill(null);
    hasBegun = false;
    reflectionComplete = false;
  } else if (route.kind === 'question' && route.questionIndex !== reflectionQuestions.length - 1) {
    reflectionComplete = false;
  } else if (route.kind === 'introduction' && !hasBegun) {
    reflectionComplete = false;
  }
  render();
});
render();
