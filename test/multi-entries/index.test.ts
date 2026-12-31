import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import test, { expect } from '@playwright/test';
import { createRsbuild } from '@rsbuild/core';

import { pluginTailwindCSS } from '../../src';

const __dirname = dirname(fileURLToPath(import.meta.url));

test('should dev with tailwind utilities in multiple entries', async ({
  page,
}) => {
  const rsbuild = await createRsbuild({
    cwd: __dirname,
    rsbuildConfig: {
      dev: {
        writeToDisk: true,
      },
      source: {
        entry: {
          a: './a.js',
          b: './b.js',
          c: './c.js',
          d: './d.js',
          e: './e.js',
        },
      },
      plugins: [pluginTailwindCSS()],
    },
  });

  const { server, urls } = await rsbuild.startDevServer();

  await page.goto(`${urls[0]}/a`);
  const locator = page.locator('#test');
  await expect(locator).toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/b`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/c`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).toHaveCSS('padding-left', '16px'); // px-4
  await expect(locator).toHaveCSS('padding-right', '16px'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/d`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/e`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).toHaveCSS('justify-content', 'flex-end'); // justify-end

  await server.close();
});

test('should build with tailwind utilities in multiple entries', async ({
  page,
}) => {
  const rsbuild = await createRsbuild({
    cwd: __dirname,
    rsbuildConfig: {
      source: {
        entry: {
          a: './a.js',
          b: './b.js',
          c: './c.js',
          d: './d.js',
          e: './e.js',
        },
      },
      plugins: [pluginTailwindCSS()],
    },
  });

  await rsbuild.build();
  const { server, urls } = await rsbuild.preview();

  await page.goto(`${urls[0]}/a`);
  const locator = page.locator('#test');
  await expect(locator).toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/b`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/c`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).toHaveCSS('padding-left', '16px'); // px-4
  await expect(locator).toHaveCSS('padding-right', '16px'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/d`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).toHaveCSS('z-index', '20'); // z-20
  await expect(locator).not.toHaveCSS('justify-content', 'flex-end'); // justify-end

  await page.goto(`${urls[0]}/e`);
  await expect(locator).not.toHaveCSS('display', 'flex'); // flex
  await expect(locator).not.toHaveCSS('width', '32px'); // w-8
  await expect(locator).not.toHaveCSS('padding-left', '0'); // px-4
  await expect(locator).not.toHaveCSS('padding-right', '0'); // px-4
  await expect(locator).not.toHaveCSS('z-index', '20'); // z-20
  await expect(locator).toHaveCSS('justify-content', 'flex-end'); // justify-end

  await server.close();
});

test('should include only utilities from entries sharing each CSS asset', async () => {
  const rsbuild = await createRsbuild({
    cwd: __dirname,
    rsbuildConfig: {
      source: {
        entry: { a: './a.js', b: './b.js', isolated: './isolated.js' },
      },
      tools: {
        rspack: {
          optimization: { splitChunks: { chunks: 'all', minSize: 0 } },
        },
      },
      plugins: [pluginTailwindCSS()],
    },
  });

  await rsbuild.build();
  const dir = join(__dirname, 'dist/static/css');
  const files = (await readdir(dir)).filter((file) => file.endsWith('.css'));
  expect(files).toHaveLength(2);
  const styles = await Promise.all(
    files.map((file) => readFile(join(dir, file), 'utf8')),
  );
  const shared = styles.find((css) => css.includes('.flex'));
  expect(shared).toContain('.w-8');
  expect(shared).not.toContain('.text-center');
  const isolated = styles.find((css) => css.includes('.text-center'));
  expect(isolated).toBeDefined();
  expect(isolated).not.toContain('.flex');
  expect(isolated).not.toContain('.w-8');
});
