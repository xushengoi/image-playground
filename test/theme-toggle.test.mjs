import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('app defaults to light theme', async () => {
    const layout = await read('src/app/layout.tsx');

    assert.match(layout, /defaultTheme='light'/);
    assert.doesNotMatch(layout, /defaultTheme='dark'/);
});

test('homepage renders a theme toggle in a theme-aware shell', async () => {
    const page = await read('src/app/page.tsx');

    assert.match(page, /import \{ ThemeToggle \} from '@\/components\/theme-toggle';/);
    assert.match(page, /bg-background/);
    assert.match(page, /text-foreground/);
    assert.match(page, /<ThemeToggle \/>/);
});

test('theme toggle uses next-themes with hydration-safe client rendering', async () => {
    const toggle = await read('src/components/theme-toggle.tsx');

    assert.match(toggle, /'use client';/);
    assert.match(toggle, /useTheme/);
    assert.match(toggle, /resolvedTheme/);
    assert.match(toggle, /setTheme\(nextTheme\)/);
    assert.match(toggle, /useState\(false\)/);
    assert.match(toggle, /setMounted\(true\)/);
    assert.match(toggle, /Moon/);
    assert.match(toggle, /Sun/);
});

test('mode toggle active state overrides tabs primitive active background', async () => {
    const modeToggle = await read('src/components/mode-toggle.tsx');

    assert.match(modeToggle, /data-\[state=active\]:bg-primary/);
    assert.match(modeToggle, /data-\[state=active\]:text-primary-foreground/);
    assert.doesNotMatch(modeToggle, /\? 'border-primary bg-primary text-primary-foreground'/);
});

test('mode toggle does not render dashed borders around inactive tabs', async () => {
    const modeToggle = await read('src/components/mode-toggle.tsx');

    assert.doesNotMatch(modeToggle, /border-dashed/);
});

test('primary submit buttons suppress the default focus ring', async () => {
    const generationForm = await read('src/components/generation-form.tsx');
    const editingForm = await read('src/components/editing-form.tsx');

    assert.match(generationForm, /focus-visible:ring-0/);
    assert.match(editingForm, /focus-visible:ring-0/);
});

test('custom size option uses a solid icon instead of a dashed box', async () => {
    const generationForm = await read('src/components/generation-form.tsx');
    const editingForm = await read('src/components/editing-form.tsx');

    assert.doesNotMatch(generationForm, /SquareDashed/);
    assert.doesNotMatch(editingForm, /SquareDashed/);
    assert.match(generationForm, /Ruler/);
    assert.match(editingForm, /Ruler/);
});
