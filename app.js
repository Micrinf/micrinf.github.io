(() => {
  const I18N = {
    en: {
      'nav.features': 'Features',
      'nav.bench': 'Benchmarks',
      'nav.models': 'Models',
      'nav.arch': 'Engine',
      'nav.install': 'Install',
      'hero.eyebrow': 'Apple M5 (32 GB) · Linux NVIDIA (Thor · RTX) · Apache-2.0',
      'hero.title': 'Run a <span class="accent">35B local AI</span> on your own computer,<br>with zero cloud bills',
      'hero.sub': 'A light inference engine built with Rust and Metal.<br><strong>64\u201375 tok/s</strong> on a 32 GB M5 Mac (DFlash 2 speculative decoding, on by default), <strong>up to 1M context</strong>, Korean/Global language modes, and <strong>Claude Code &amp; Zed</strong> connections.',
      'hero.download': 'Download Mac App (.dmg)',
      'hero.cli': 'Install & upgrade',
      'hero.hf': 'Model on Hugging Face',
      'hero.note': 'Based on Qwen4-35B-A3B · macOS 26 (Apple M5 or later, 32 GB) & Linux CUDA',
      'metric.speed': 'M5 MacBook Air 32 GB decode speed (DFlash 2 by default; Korean, English, code)',
      'metric.kl': 'Next-token distribution gap to the original (BF16), KL, lower is closer (code 0.011 \u00b7 English 0.021 \u00b7 Korean 0.050)',
      'metric.size': 'Rust runtime size (Docker image ~1 GB, vLLM image ~38 GB)',
      'metric.ctx': 'Live context resize · 288K in memory · 1M with SSD (opt-in)',
      'shot.title': 'Chat in the Mac app',
      'shot.desc': 'Talk to the model right in the app, with the speed of every reply',
      'shot.tab.chat': 'Chat',
      'shot.tab.cc': 'Claude Code',
      'shot.tab.zed': 'Zed',
      'shot.tab.menubar': 'Menu bar',
      'shot.cc.title': 'Claude Code',
      'shot.cc.desc': 'One click in Settings › Connect other apps and Claude Code runs on the local model',
      'shot.zed.title': 'Zed',
      'shot.zed.desc': 'Use the Micrinf model in Zed\u2019s agent panel',
      'shot.mb.title': 'Menu bar control',
      'shot.mb.desc': 'Server state, context and memory footprint at a glance while you work',
      'feat.title': 'Fast, and close to the original: a local 35B',
      'feat.sub': 'Speculative decoding is on by default, and the 3.8-bit model, made for the Mac\u2019s GPU, stays close to the original (BF16).',
      'feat.1.t': 'DFlash 2 speculative decoding, on by default',
      'feat.1.d': 'The DFlash 2 draft model that ships in the model folder proposes several tokens per cycle, and the model verifies a tree of up to 16 drafts in one pass. Greedy output is identical with and without it, and sampled tokens follow the same distribution. Nothing to set up; change it with <code>--speculate auto|dflash2|mtp|off</code> or <strong>Settings › Speculative decoding</strong> in the app.',
      'feat.2.t': 'A 3.8-bit Mac model close to the original',
      'feat.2.d': 'The experts, dense layers, n-gram embedding and output head are trellis-coded in formats made for the Mac\u2019s GPU. KL to the original (BF16) is Korean 0.0388 (excluding blocked positions), English 0.0206, code 0.0107 (lower is closer).',
      'feat.3.t': 'Korean / Global language mode',
      'feat.3.d': 'Two output heads. <code>korean</code> uses 148,104 tokens tuned for Korean, English and code and is slightly faster; <code>global</code> uses all 248,320 tokens for every language, with ~3\u20135 % slower decode. Only the chosen head is loaded, and the last choice is remembered.',
      'feat.4.t': 'Server-measured speed line',
      'feat.4.d': 'Each reply ends with one line: total time, thinking time, prompt reading (with cached tokens) and generation speed, measured by the server and also sent to clients (<code>usage.micrinf</code>).',
      'feat.5.t': 'More thinking options',
      'feat.5.d': 'Pick an effort of <code>off · low (2K) · high (16K) · xhigh (32K) · max (\u221e)</code>; your last choice is remembered. The thinking text can be <code>auto</code>, <code>show</code> or <code>hide</code> (default: a one-line header, Ctrl+T expands it).',
      'feat.6.t': 'Settings \u00b7 models folder',
      'feat.6.d': 'Section tabs and search, an unsaved-changes bar (Save / Revert), a folded Advanced section, and a \u201cCurrent status\u201d card for memory, context use, thermal state and requests in flight. Choose where models are kept; the display language switches between Korean and English at once.',
      'feat.7.t': 'Safer model downloads',
      'feat.7.d': 'Downloading into an existing folder replaces every file that differs, even at the same size (checked by SHA-256), and lists old files you no longer need. A model mixed from two versions is refused with a hint to download again.',
      'feat.8.t': 'Chat and coding agents side by side',
      'feat.8.d': 'Up to 4 requests (32 on Jetson Thor) from the app chat, Claude Code and Zed subagents are served together by priority. On the Mac, several answers at once use DFlash 2 as well, and requests that start with the same text share that part of the memory.',
      'feat.9.t': 'Live context resize · 1M context',
      'feat.9.d': 'Grow the context without a restart (up to 288K in memory on a 32 GB Mac). The experimental SSD page cache allows 512K\u20131M, and conversations kept on disk continue after a restart.',
      'bench.title': 'Measured speed and quality',
      'bench.sub': 'Mac speed and quality against the original (BF16), measured on the same device under the same conditions.',
      'bench.tab.mac': 'Mac M5 speed',
      'bench.tab.acc': 'Quality (vs original BF16)',
      'bench.tab.rtx': 'RTX 3080 (10 GB)',
      'bench.tab.plat': 'Platforms',
      'bench.mac.dflash': 'DFlash 2 (default) decode speed · tok/s, higher is faster',
      'bench.mac.code': 'Code', 'bench.mac.en': 'English', 'bench.mac.ko': 'Korean',
      'bench.mac.mtp': 'Same model with the MTP head (no DFlash 2) · tok/s',
      'bench.mac.code2': 'Code', 'bench.mac.en2': 'English', 'bench.mac.ko2': 'Korean',
      'bench.mac.note': 'M5 MacBook Air 32 GB, cool, greedy, thinking off, 512 generated tokens. Actual speed varies with the prompt and the device\u2019s temperature.',
      'bench.acc.col1': 'Next-token distribution gap to the original (BF16), KL (lower is closer)',
      'bench.acc.col2': 'Micrinf 3.8-bit Mac',
      'bench.acc.ko': 'Korean',
      'bench.acc.ko2': 'Korean (excluding positions blocked in korean mode)',
      'bench.acc.en': 'English',
      'bench.acc.code': 'Code',
      'bench.task.col1': 'Task accuracy (thinking off, same questions and conditions)',
      'bench.task.col2': 'Original BF16',
      'bench.task.col3': 'Micrinf 3.8-bit',
      'bench.task.kmmlu': 'KMMLU-Pro (Korean expert knowledge, 500 questions)',
      'bench.task.mmlu': 'MMLU-Pro (English knowledge, 500 questions)',
      'bench.task.ifeval': 'IFEval (instruction following, strict / loose)',
      'bench.task.crux': 'CRUXEval-O (predicting code output, temperature 0)',
      'bench.task.note': 'Measured with the engine aids (system hint, language-switch penalty, repetition guard) off and the official Qwen sampling; the original BF16 ran on vLLM. Every item is within the margin of error of the original. This table was measured on the previous 3.8-bit build; the current KMMLU-Pro and MMLU-Pro scores are in the first table.',
      'bench.acc.note': '12 documents of Korean, English and code, measured with the Micrinf engine.',
      'bench.rtx.col': 'RTX 3080 10 GB + 32 GB RAM',
      'bench.rtx.speed': 'Decode speed',
      'bench.rtx.ttft': 'First token (8K / 16K)',
      'bench.rtx.kl': 'KL vs BF16 (ko / en / code, lower is better)',
      'bench.rtx.hanja': 'Hanja chars in Korean (6 prompts)',
      'bench.rtx.note': 'All measured on an RTX 3080 10 GB with the same prompts, no MTP, thinking off (Strata at its default settings; 100 questions carry about \u00b15 points of error). The second request with the same 20K prompt starts in 0.75 s via the prefix cache.',
      'bench.plat.col': 'Metric',
      'bench.plat.run': 'Execution',
      'bench.plat.mac.run': 'Only what is needed in memory, the rest on SSD',
      'bench.plat.thor.run': 'All experts in unified memory',
      'bench.plat.rtx.run': 'Experts in RAM, only what is needed in VRAM',
      'bench.plat.single': 'Single-stream decode',
      'bench.plat.mac.single': 'about 64\u201375 tok/s (DFlash 2)',
      'bench.plat.conc': 'Concurrent requests',
      'bench.plat.mac.conc': 'Up to 4 (~99 tok/s total)',
      'bench.plat.thor.conc': 'Default 4 (~95) · up to 32 (~215 tok/s)',
      'bench.plat.rtx.conc': '2 (~80 tok/s total)',
      'bench.plat.ctx': 'Max context',
      'bench.plat.mem': 'Memory footprint',
      'bench.plat.spec': 'DFlash 2 speculative decoding',
      'bench.plat.spec.mac': 'On by default',
      'bench.plat.spec.lin': 'Mac only',
      'models.title': 'Models: from 1.9 to 5.2 bits',
      'models.sub': 'Choose one in the app\u2019s model table. Every Mac model includes the DFlash 2 draft model.',
      'models.c1': 'Model',
      'models.c2': 'Memory (64K)',
      'models.c3': 'Download',
      'models.c4': 'Language modes',
      'models.c5': 'Notes',
      'models.rec': 'Recommended',
      'models.r2': 'Linux only',
      'models.note': 'The 1.9-bit model and the CUDA models in the table need v0.3.3 or later. If you downloaded the 3.8-bit model with 0.2.x, download it again (same repository); see Install & upgrade below. With the same model and version, greedy answers are identical with and without speculative decoding.',
      'arch.title': 'A small, light engine',
      'arch.sub': 'Built directly in Rust with Apple Metal (Mac) and CUDA (Linux), with only the essentials a personal user needs.',
      'arch.1.t': 'Trellis quantization',
      'arch.1.d': 'Bits are allocated by importance for Korean, English and code: experts at 2.5\u20138 bits per part (about 3.8 on average), all other layers with an 8-bit trellis code. Only what is needed stays in memory and the rest is read from the SSD, giving quality close to the original in little memory.',
      'arch.2.t': 'Tree-verified speculative decoding',
      'arch.2.d': 'The DFlash 2 draft proposes several tokens per cycle and the model verifies a tree of up to 16 of them in one pass, branching where the draft is unsure. Greedy and sampled output keep the same distribution. Without a draft the model\u2019s MTP head is used.',
      'arch.3.t': 'Shared KV cache and saved conversations',
      'arch.3.d': 'Requests that start with the same text share that part of the memory, and conversations pushed out move to the SSD. Recent conversations are saved to disk when the server stops, so they resume without being read again; only those computed by the same model are restored.',
      'arch.4.t': 'OpenAI- and Anthropic-compatible server',
      'arch.4.d': 'One server speaks both the OpenAI and Anthropic APIs, so Claude Code, Zed and others connect from \u201cConnect other apps\u201d in the app. Guards against repetition and language mixing are built in.',
      'inst.title': 'Install and start right away',
      'inst.sub': 'No Rust or Python setup required. Prebuilt Mac app or one-line Linux installer.',
      'inst.tab.upgrade': 'Upgrade from 0.2.x',
      'inst.tab.docker': 'Linux · Docker (Recommended)',
      'inst.tab.linux': 'Linux · Local Install',
      'inst.mac.req': 'Requires: Apple M5 or later · 32 GB memory · macOS 26 · about 46 GB free disk (model ~45 GB)',
      'inst.mac.model': 'The first time the app opens, the 3.8-bit model is selected in the model table. Keep it or pick another size, then click <strong>Download</strong> (once).',
      'inst.mac.cli': 'From the terminal, run <code>micrinf</code> (chat), <code>micrinf -p "question"</code>, or <code>micrinf serve --mode global</code>.',
      'inst.mac.dmg': 'Download Micrinf.dmg →',
      'inst.mac.hf': 'Model card on Hugging Face →',
      'inst.up.req': 'The 3.8-bit model from 0.2.x does not open in v0.3.0 or later: update the app, then download the model again (about 45 GB). Mac models from 0.3.x keep working.',
      'inst.up.sub': 'You can also download it in the app\u2019s <strong>Settings › Model</strong>. Downloading again into the old folder works too (differing files are replaced and checked by SHA-256, and unneeded old files are listed).',
      'inst.up.rel': 'Release notes →',
      'inst.docker.req': 'Requires: RTX 30xx or later (10 GB+ VRAM, 32 GB RAM, AVX2) or Jetson Thor · NVIDIA Container Toolkit',
      'inst.docker.sub': '~1 GB Docker image · the host <code>micrinf</code> CLI starts and stops the container automatically.',
      'inst.cuda.doc': 'Read CUDA Guide →',
      'inst.linux.req': 'Requires: RTX 30xx or later (10 GB+ VRAM, driver 525+) or Jetson Thor (JetPack 7) · no root needed',
      'inst.linux.sub': 'Installs into <code>~/.micrinf</code>. Chat with <code>micrinf</code>, run the daemon with <code>micrinf start</code>.',
      'inst.srv.doc': 'Read Server Docs →',
      'feat.10.t': 'Ask about text selected in any app',
      'feat.10.d': 'Select text and press ⌥⇧Space for a small panel beside it. Translate, explain, rewrite or correct the text, or type a request of your own; ⇧Enter asks further. Buttons and shortcut can be changed in Settings.',
      'feat.11.t': 'Long prompts start sooner',
      'feat.11.d': 'On a 32 GB M5 MacBook Air with the 3.8-bit model, the first token arrives after 1.38 s for a 2,048-token prompt and after 15.5 s for 20,480 tokens. While a prompt is read, the app shows how far it is and how fast.',
      'feat.12.t': 'From 1.9 to 5.2 bits',
      'feat.12.d': 'Four models for different amounts of memory and quality. The 1.9-bit model is the smallest, with a download of about 24 GB and about 13 GB of memory; 5.2-bit is for Macs with 48 GB or more. 3.8-bit is the default.',
      'bench.k11.col1': 'Model',
      'bench.k11.col2': 'Base weights',
      'bench.k11.col3': 'KLD-11 (lower is closer to the original)',
      'bench.k11.col4': 'Same top next token',
      'bench.k11.more': 'Comparison with other quantized models',
      'bench.k11.note': 'KLD-11 compares the next-token distribution with the original (BF16) on 382 documents in 11 domains, full vocabulary. Each task is one run of 500 questions; the 1.9-bit model has not been evaluated on them yet.',
      'models.n19': 'Smallest, lower quality',
      'models.n25': 'Small',
      'models.n38': 'The default',
      'models.n52': '48 GB+ Macs, closest to BF16',
      'copy': 'Copy',
      'copied': 'Copied',
    },
  };

  // Capture initial Korean strings from DOM so KO needs no duplication
  const koText = {};
  const koHtml = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    koText[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    koHtml[el.dataset.i18nHtml] = el.innerHTML;
  });

  let lang = 'ko';

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ko';
    document.documentElement.lang = lang;
    document.title = lang === 'en'
      ? 'Micrinf — A 35B Local AI on Your Own Computer'
      : 'Micrinf — 내 컴퓨터에서 돌리는 35B 로컬 AI';
    const dict = I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = lang === 'en' && dict[k] ? dict[k] : koText[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      el.innerHTML = lang === 'en' && dict[k] ? dict[k] : koHtml[k];
    });
    document.getElementById('lang-btn').textContent = lang === 'en' ? '한국어' : 'EN';
    try { localStorage.setItem('micrinf_site_lang', lang); } catch (_) {}
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.getElementById('theme-btn').textContent = theme === 'dark' ? '☀' : '☾';
    try { localStorage.setItem('micrinf_site_theme', theme); } catch (_) {}
  }

  // Screenshot tabs
  document.querySelectorAll('[data-shot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.shot;
      document.querySelectorAll('[data-shot]').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('[data-shot-panel]').forEach((p) => { p.hidden = p.dataset.shotPanel !== k; });
    });
  });

  // Benchmark tabs
  document.querySelectorAll('[data-bench]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.bench;
      document.querySelectorAll('[data-bench]').forEach((b) => {
        const on = b.dataset.bench === k;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      document.querySelectorAll('[data-bench-panel]').forEach((p) => {
        p.classList.toggle('hidden', p.dataset.benchPanel !== k);
      });
    });
  });

  // Install tabs
  document.querySelectorAll('[data-inst]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.inst;
      document.querySelectorAll('[data-inst]').forEach((b) => {
        const on = b.dataset.inst === k;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      document.querySelectorAll('[data-inst-panel]').forEach((p) => {
        p.classList.toggle('hidden', p.dataset.instPanel !== k);
      });
    });
  });

  // Copy buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = document.getElementById(btn.dataset.copy);
      if (!pre) return;
      const lines = pre.textContent.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n').trim();
      try {
        await navigator.clipboard.writeText(lines);
        btn.classList.add('copied');
        btn.textContent = lang === 'en' ? I18N.en.copied : '복사됨';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = lang === 'en' ? I18N.en.copy : koText.copy;
        }, 1600);
      } catch (_) {}
    });
  });

  // Language & Theme toggles
  document.getElementById('lang-btn').addEventListener('click', () => {
    applyLang(lang === 'ko' ? 'en' : 'ko');
  });

  document.getElementById('theme-btn').addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme || 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // Init theme
  const savedTheme = (() => { try { return localStorage.getItem('micrinf_site_theme'); } catch (_) { return null; } })();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  // Init lang (?lang=en supported)
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = (() => { try { return localStorage.getItem('micrinf_site_lang'); } catch (_) { return null; } })();
  applyLang(urlLang || savedLang || 'ko');
})();
