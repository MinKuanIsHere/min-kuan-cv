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

test('only three external links, no forbidden text', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.links a')).toHaveCount(3);
  const hrefs = await page.locator('a[href^="http"], a[href^="mailto"]').evaluateAll(as => [...new Set(as.map(a => a.href))]);
  expect(hrefs.every(h => /github\.com\/MinKuanIsHere|linkedin\.com\/in\/min-kuan-chen-89a525236|mailto:minkuanchen99@gmail\.com|doi\.org/.test(h))).toBe(true);
  const body = await page.locator('body').innerText();
  for (const bad of [/AI Solutions Engineer/i, /open to work/i, /canva/i, /\.pdf/i]) expect(body).not.toMatch(bad);
});
