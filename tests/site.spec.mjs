import { test, expect } from '@playwright/test';

test('toc order and labels', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.toc-top')).toHaveText(['Profile', 'Projects', 'Publications', 'Experience', 'Other Projects']);
  await expect(page.locator('.toc-sub:not([href^="#op-"])'))
    .toHaveText(['AI Fan-Selection Agent', 'Medical RAG', 'InfoWeaver (RAG)', 'Compose → K8s']);
  await expect(page.locator('a.toc-sub[href^="#op-"]')).toHaveText([
    'Algorithmic Trading Thesis', 'HAPPY (Options Trading)', 'TPEx Trading Supervision', 'RL for Options',
    'Real-time Options Platform', 'Federated Learning', 'CNN + Self-attention',
  ]);
});

test('every toc href has a target', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('.toc a').evaluateAll(as => as.map(a => a.getAttribute('href')));
  expect(hrefs.length).toBe(16);
  for (const href of hrefs) await expect(page.locator(href)).toHaveCount(1);
});

test('defaults to system and follows dark scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /./);
  await expect(page.locator('[data-mode="system"]')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(17, 18, 20)');
});

test('manual choice persists across reload', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-mode="dark"]');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('[data-mode="dark"]')).toHaveAttribute('aria-pressed', 'true');
  await page.click('[data-mode="system"]');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /./);
});

test('works when localStorage throws', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e));
  await page.goto('/');
  await page.click('[data-mode="dark"]');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(errors).toEqual([]);
});

test('clicking a sub-item activates it and its parent', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  await page.click('.toc-sub[href="#infoweaver"]');
  await expect(page.locator('.toc-sub[href="#infoweaver"]')).toHaveClass(/is-active/);
  await expect(page.locator('.toc-top[href="#projects"]')).toHaveClass(/is-active/);
  await expect(page.locator('.toc .is-active')).toHaveCount(2);
});

test('clicking a short section near the bottom keeps it active', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  await page.click('.toc-sub[href="#op-realtime-platform"]');
  await page.waitForTimeout(1200);
  await expect(page.locator('.toc-sub[href="#op-realtime-platform"]')).toHaveClass(/is-active/);
});

test('short section stays active after a slow smooth scroll', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 8 });
  await page.evaluate(() => {
    Element.prototype.scrollIntoView = function () {
      const target = this.getBoundingClientRect().top + window.scrollY;
      const start = window.scrollY;
      const go = y => window.scrollTo({ top: y, behavior: 'instant' });
      setTimeout(() => {
        const t0 = performance.now(), dur = 2500;
        (function step(t) {
          const p = Math.min(1, (t - t0) / dur);
          go(start + (target - start) * p);
          if (p < 1) requestAnimationFrame(step);
          else window.dispatchEvent(new Event('scrollend'));
        })(t0);
      }, 1800);
    };
  });
  await page.locator('.toc-sub[href="#op-realtime-platform"]').evaluate(a => {
    a.addEventListener('click', ev => { ev.preventDefault(); document.querySelector('#op-realtime-platform').scrollIntoView(); }, { once: true });
  });
  await page.click('.toc-sub[href="#op-realtime-platform"]');
  await page.waitForTimeout(5500);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await expect(page.locator('.toc-sub[href="#op-realtime-platform"]')).toHaveClass(/is-active/);
});

test('after a TOC click, scrolling by hand moves the highlight again', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  await page.click('.toc-sub[href="#infoweaver"]');
  await expect(page.locator('.toc-sub[href="#infoweaver"]')).toHaveClass(/is-active/);
  await expect.poll(() => page.locator('#infoweaver h3').evaluate(h => Math.round(h.getBoundingClientRect().top))).toBeLessThan(120);
  await page.waitForTimeout(300);
  await page.mouse.move(800, 400);
  await page.mouse.wheel(0, -100000);
  await expect(page.locator('.toc-top[href="#profile"]')).toHaveClass(/is-active/);
});

test('deep link heading is visible below any top bar', async ({ page, isMobile }) => {
  await page.goto('/#infoweaver');
  await page.waitForTimeout(300);
  const top = await page.locator('#infoweaver h3').evaluate(h => h.getBoundingClientRect().top);
  const bar = isMobile ? await page.locator('.topbar').evaluate(b => b.getBoundingClientRect().bottom) : 0;
  expect(top).toBeGreaterThanOrEqual(bar);
  expect(top).toBeLessThan(400);
});

test('bottom of page activates last item', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator('.toc-sub[href="#op-cnn-attention"]')).toHaveClass(/is-active/);
  await expect(page.locator('.toc-top[href="#other-projects"]')).toHaveClass(/is-active/);
});

test('mobile drawer opens, navigates, closes; Esc closes', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/');
  await expect(page.locator('.toc')).not.toBeInViewport();
  await expect(page.locator('[data-mode="dark"]')).toBeInViewport();
  await page.click('.menu-btn');
  await expect(page.locator('.menu-btn')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.toc')).toBeInViewport();
  await page.click('.toc-sub[href="#k8s"]');
  await expect(page.locator('body')).not.toHaveClass(/drawer-open/);
  await expect(page.locator('#k8s h3')).toBeInViewport();
  await page.click('.menu-btn');
  await page.keyboard.press('Escape');
  await expect(page.locator('body')).not.toHaveClass(/drawer-open/);
  await expect(page.locator('.menu-btn')).toHaveAttribute('aria-expanded', 'false');
});

test('profile facts', async ({ page }) => {
  await page.goto('/');
  const t = await page.locator('#profile').innerText();
  for (const s of [
    'National Yang Ming Chiao Tung University', 'National Chengchi University', 'National Taipei University of Technology',
    '4.21/4.3', '3.87/4.0', '陳添福', '廖四郎', '吳牧恩', 'LangGraph', 'Kubernetes', 'Data Mining',
  ]) expect(t).toContain(s);
  await expect(page.locator('#profile .skills .group')).toHaveCount(6);
});

test('publications', async ({ page }) => {
  await page.goto('/');
  const sec = page.locator('#publications');
  await expect(sec.locator('li')).toHaveCount(5);
  const first = sec.locator('li').first();
  await expect(first.locator('.badge')).toHaveText('Best Student Paper Award');
  await expect(first).toContainText('Chi-Fang Chao, Ming-Hua Hsieh, Min-Kuan Chen, and Mu-En Wu');
  await expect(first).toContainText('AI-based Predictive System for Bull-Side Put Spread Trading Strategy Using Decision Tree Algorithm');
  await expect(first).toContainText('ECC 2024');
  await expect(first).toContainText('Xiamen, China');
  await expect(sec.locator('a[href="https://doi.org/10.1016/j.eswa.2024.124948"]')).toHaveCount(1);
  await expect(sec.locator('strong.me')).toHaveCount(5);
  await expect(sec).not.toContainText('Hsiehc');
});

test('experience and other projects', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience article')).toHaveCount(2);
  await expect(page.locator('#experience')).toContainText('Feb 2021');
  await expect(page.locator('#experience')).toContainText('增輝');
  await expect(page.locator('#experience')).toContainText('將來銀行');
  await expect(page.locator('#other-projects article')).toHaveCount(7);
  await expect(page.locator('#other-projects article p.desc')).toHaveCount(7);
  await expect(page.locator('#op-tpex')).toContainText('台灣櫃檯買賣中心');
  await expect(page.locator('#op-tpex')).toContainText('Jan 2023 – Dec 2023');
  await expect(page.locator('#op-realtime-platform')).toContainText('國科會大專生研究計畫');
  await expect(page.locator('#op-cnn-attention a[href="https://github.com/MinKuanIsHere/CNN-Selfattention"]')).toHaveCount(1);
});

const projects = {
  avc: ['Industry Project', '奇鋐', 'AI Fan-Selection Agent', 'Technical Project Lead', '~60×', '500+', '~30', 'Jul 2025 – Aug 2026'],
  'medical-rag': ['Research Collaboration', '台北榮總眼科部', 'Medical RAG', 'RAG Developer', '593', '<2%', '85%', 'Feb 2025 – Oct 2025'],
  infoweaver: ["Master's Thesis", 'InfoWeaver', '2.52×', '−81.7%', '−69.3%', 'Jan 2026 – Aug 2026'],
  k8s: ['Side Project', 'KnowledgeDeck', '46 s', '125 s', 'Mar 2026 – Apr 2026'],
};
for (const [id, strings] of Object.entries(projects)) {
  test(`project ${id}`, async ({ page }) => {
    await page.goto('/');
    const a = page.locator(`#${id}`);
    for (const s of strings) await expect(a).toContainText(s);
    await expect(a.locator('.stat')).toHaveCount(3);
    await expect(a.locator('.stat.hl')).toHaveCount(1);
    await expect(a.locator('.carousel')).toHaveCount(1);
    await expect(a.locator('figure.diagram')).toHaveCount(0);
    expect(await a.locator('ul.bullets li').count()).toBeGreaterThanOrEqual(1);
  });
}

test('phone content uses the screen width (side padding ≤ 20px)', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/');
  const box = await page.locator('#profile > h2').boundingBox();
  expect(box.x).toBeLessThanOrEqual(20);
});

test('no horizontal overflow at 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

const slideIds = {
  avc: ['avc-discovery', 'avc-architecture', 'avc-domain-knowledge', 'avc-inference', 'avc-security'],
  infoweaver: ['infoweaver-intro', 'infoweaver-evidence', 'infoweaver-results'],
  k8s: ['k8s-compose-to-k8s', 'k8s-measurements', 'k8s-troubleshooting'],
  'medical-rag': ['medical-rag'],
};

test('slides per project, in deck order, all images load', async ({ page }) => {
  await page.goto('/');
  for (const [id, slides] of Object.entries(slideIds)) {
    const srcs = await page.locator(`#${id} .slide img`).evaluateAll(imgs => imgs.map(i => i.getAttribute('src')));
    expect(srcs).toEqual(slides.map(s => `images/slides/${s}.svg`));
  }
  await expect(page.locator('#avc .slide-title').nth(1)).toHaveText('An Integrated AI Solution on a Single DGX Spark');
  await expect(page.locator('#k8s .slide-foot').first()).toContainText('vLLM pods are mocks');
  for (const img of await page.locator('.slide img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate(i => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  }
});

test('carousel next/prev buttons and arrow keys', async ({ page }) => {
  await page.goto('/');
  const car = page.locator('#avc .carousel');
  await car.scrollIntoViewIfNeeded();
  await expect(car.locator('.car-count')).toHaveText('1 / 5');
  await expect(car.locator('.car-prev')).toBeDisabled();
  await car.locator('.car-next').click();
  await expect(car.locator('.car-count')).toHaveText('2 / 5');
  await car.locator('.track').focus();
  await page.keyboard.press('ArrowRight');
  await expect(car.locator('.car-count')).toHaveText('3 / 5');
  await page.keyboard.press('ArrowLeft');
  await expect(car.locator('.car-count')).toHaveText('2 / 5');
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  await expect(car.locator('.car-count')).toHaveText('5 / 5');
  await expect(car.locator('.car-next')).toBeDisabled();
});

test('swiping the track updates counter and bars', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('#infoweaver .track');
  await track.scrollIntoViewIfNeeded();
  await track.evaluate(t => t.scrollTo({ left: t.clientWidth, behavior: 'instant' }));
  await expect(page.locator('#infoweaver .car-count')).toHaveText('2 / 3');
  await expect(page.locator('#infoweaver .car-bars i').nth(1)).toHaveClass(/on/);
  await expect(page.locator('#infoweaver .car-bars i').nth(0)).not.toHaveClass(/on/);
});

test('single-slide project has no carousel navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#medical-rag .car-prev')).toBeHidden();
  await expect(page.locator('#medical-rag .car-next')).toBeHidden();
  await expect(page.locator('#medical-rag .car-count')).toBeHidden();
  await expect(page.locator('#medical-rag .slide img')).toBeVisible();
});

test('enlarge opens the current slide full screen with its own navigation', async ({ page, isMobile }) => {
  await page.goto('/');
  const car = page.locator('#avc .carousel');
  await car.scrollIntoViewIfNeeded();
  await car.locator('.car-next').click();
  await expect(car.locator('.car-count')).toHaveText('2 / 5');
  await car.locator('.diagram-expand').click();
  const dlg = page.locator('dialog[open]');
  await expect(dlg.locator('img')).toHaveAttribute('src', 'images/slides/avc-architecture.svg');
  await expect(dlg).toContainText('Sanitized logical architecture');
  await dlg.locator('.dlg-next').click();
  await expect(dlg.locator('img')).toHaveAttribute('src', 'images/slides/avc-domain-knowledge.svg');
  await dlg.locator('.dlg-prev').click();
  await expect(dlg.locator('img')).toHaveAttribute('src', 'images/slides/avc-architecture.svg');
  if (isMobile) {
    const box = await dlg.boundingBox();
    expect(box.width).toBeGreaterThanOrEqual(388);
    expect(box.height).toBeGreaterThanOrEqual(800);
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
});

test('arrow keys keep working in the enlarged view after reaching the last slide', async ({ page }) => {
  await page.goto('/');
  await page.locator('#avc .carousel').scrollIntoViewIfNeeded();
  await page.locator('#avc .diagram-expand').click();
  const img = page.locator('dialog[open] img');
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowRight');
  await expect(img).toHaveAttribute('src', 'images/slides/avc-security.svg');
  await page.keyboard.press('ArrowLeft');
  await expect(img).toHaveAttribute('src', 'images/slides/avc-inference.svg');
  expect(await page.evaluate(() => !!document.activeElement.closest('dialog'))).toBe(true);
});

test('keyboard focus is not lost when a carousel button becomes disabled', async ({ page }) => {
  await page.goto('/');
  const car = page.locator('#infoweaver .carousel');
  await car.scrollIntoViewIfNeeded();
  await car.locator('.car-next').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(car.locator('.car-count')).toHaveText('3 / 3');
  expect(await page.evaluate(() => document.activeElement.tagName)).not.toBe('BODY');
  expect(await page.evaluate(() => !!document.activeElement.closest('#infoweaver .carousel'))).toBe(true);
});

test('counter live region only changes when the slide changes', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('#avc .track');
  await track.scrollIntoViewIfNeeded();
  await track.evaluate(t => t.scrollTo({ left: t.clientWidth * 2, behavior: 'instant' }));
  await expect(page.locator('#avc .car-count')).toHaveText('3 / 5');
  await page.locator('#avc .car-count').evaluate(el => {
    window.__mut = 0;
    new MutationObserver(ms => { window.__mut += ms.length; }).observe(el, { childList: true, characterData: true, subtree: true });
  });
  await track.evaluate(t => t.scrollTo({ left: 0, behavior: 'smooth' }));
  await page.waitForTimeout(1500);
  await expect(page.locator('#avc .car-count')).toHaveText('1 / 5');
  expect(await page.evaluate(() => window.__mut)).toBeLessThanOrEqual(2);
});

test('project bullets come before the carousel', async ({ page }) => {
  await page.goto('/');
  for (const id of ['avc', 'medical-rag', 'infoweaver', 'k8s']) {
    const before = await page.locator(`#${id}`).evaluate(a => {
      const ul = a.querySelector('ul.bullets'), car = a.querySelector('.carousel');
      return !!(ul.compareDocumentPosition(car) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(before, id).toBe(true);
  }
});

test('Tab right after following a TOC link keeps the pinned highlight', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  await page.locator('.toc-sub[href="#op-federated"]').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await page.waitForTimeout(2000);
  await expect(page.locator('.toc-sub[href="#op-federated"]')).toHaveClass(/is-active/);
});

test('clicking a slide also opens it full screen', async ({ page }) => {
  await page.goto('/');
  await page.locator('#medical-rag .slide img').click();
  await expect(page.locator('dialog[open] img')).toHaveAttribute('src', 'images/slides/medical-rag.svg');
  await expect(page.locator('dialog[open] .dlg-next')).toBeHidden();
  await page.locator('dialog[open] .dialog-close').click();
  await expect(page.locator('dialog[open]')).toHaveCount(0);
});

test('slides sit on a white card in dark mode', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-mode="dark"]');
  expect(await page.locator('#avc .paper').first().evaluate(p => getComputedStyle(p).backgroundColor)).toBe('rgb(255, 255, 255)');
});

test('mobile top bar: name, Chinese name and toggle do not overlap', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/');
    const zh = await page.locator('.brand .zh').boundingBox();
    const name = await page.locator('.brand .name').boundingBox();
    const toggle = await page.locator('.theme-toggle').boundingBox();
    expect(zh.width).toBeGreaterThan(0);
    expect(zh.x + zh.width).toBeLessThanOrEqual(toggle.x);
    expect(name.x + name.width).toBeLessThanOrEqual(toggle.x);
  }
});

test('mobile top bar: name fits its box and clears the toggle down to 320px', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  for (const width of [320, 340, 360]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/');
    const fits = await page.locator('.brand .name').evaluate(n => n.scrollWidth <= n.clientWidth);
    expect(fits, `name overflows at ${width}px`).toBe(true);
    const name = await page.locator('.brand .name').boundingBox();
    const toggle = await page.locator('.theme-toggle').boundingBox();
    expect(name.x + name.width).toBeLessThanOrEqual(toggle.x);
  }
});

test('short desktop window keeps the active TOC item visible', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const active = page.locator('.toc-sub[href="#op-cnn-attention"]');
  await expect(active).toHaveClass(/is-active/);
  await expect(active).toBeInViewport();
});

test('Esc on drawer returns focus to menu button; content inert while open', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/');
  await page.click('.menu-btn');
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await page.locator('.toc-sub[href="#k8s"]').focus();
  await page.keyboard.press('Escape');
  await expect(page.locator('.menu-btn')).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert', /.*/);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('mobile still shows contact links and contents', async ({ page, isMobile }) => {
    test.skip(!isMobile);
    await page.goto('/');
    await expect(page.locator('.menu-btn')).toBeHidden();
    await expect(page.locator('.hero .links a').first()).toBeVisible();
    await expect(page.locator('.toc-top').first()).toBeVisible();
  });
});


test('theme pill: Auto/Light/Dark with icons, rounded, active filled', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const buttons = page.locator('.theme-toggle button');
  await expect(buttons).toHaveCount(3);
  for (const [i, label] of ['Auto', 'Light', 'Dark'].entries()) {
    await expect(buttons.nth(i)).toHaveAccessibleName(label);
    await expect(buttons.nth(i).locator('svg')).toHaveCount(1);
  }
  expect(parseFloat(await page.locator('.theme-toggle').evaluate(t => getComputedStyle(t).borderTopLeftRadius))).toBeGreaterThan(8);
  expect(await page.locator('[data-mode="system"]').evaluate(b => getComputedStyle(b).backgroundColor)).toBe('rgb(0, 47, 167)');
});

test('fonts load from the site itself', async ({ page }) => {
  const hosts = new Set();
  page.on('request', r => hosts.add(new URL(r.url()).host));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('700 16px "Space Grotesk"'))).toBe(true);
  expect(await page.evaluate(() => document.fonts.check('500 16px "JetBrains Mono"'))).toBe(true);
  expect(await page.locator('#avc h3').evaluate(e => getComputedStyle(e).fontFamily)).toMatch(/^"Space Grotesk"/);
  expect(await page.locator('#avc .stat b').first().evaluate(e => getComputedStyle(e).fontFamily)).toMatch(/^"JetBrains Mono"/);
  const loaded = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
  expect(loaded).toEqual(expect.arrayContaining(['Space Grotesk', 'JetBrains Mono']));
  expect([...hosts]).toEqual(['127.0.0.1:8123']);
});

test('hero band: name, About from resume, contact links', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const hero = page.locator('#profile .hero');
  await expect(hero).toContainText('Min-Kuan Chen');
  await expect(hero).toContainText('陳旻寬');
  await expect(hero.locator('.about')).toHaveText(
    'M.S. in Computer Science, delivering on-premises Generative AI from requirements discovery and PoC to deployment and acceptance. Hands-on with system integration, agents and MCP tools, RAG evaluation, vLLM serving and capacity planning, and Docker/Kubernetes troubleshooting.'
  );
  expect(await hero.evaluate(h => getComputedStyle(h).backgroundColor)).toBe('rgb(0, 47, 167)');
  await expect(hero.locator('.links a')).toHaveText(['Email', 'GitHub', 'LinkedIn']);
  await expect(page.locator('.sidebar .links')).toHaveCount(0);
});

test('only three external links, no forbidden text', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero .links a')).toHaveCount(3);
  const hrefs = await page.locator('a[href^="http"], a[href^="mailto"]').evaluateAll(as => [...new Set(as.map(a => a.href))]);
  expect(hrefs.every(h => /github\.com\/MinKuanIsHere|linkedin\.com\/in\/min-kuan-chen-89a525236|mailto:minkuanchen99@gmail\.com|doi\.org/.test(h))).toBe(true);
  const body = await page.locator('body').innerText();
  for (const bad of [/AI Solutions Engineer/i, /open to work/i, /canva/i, /\.pdf/i]) expect(body).not.toMatch(bad);
});
