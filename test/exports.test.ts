import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import * as pkg from '../src/index';
import * as shared from '../src/shared';

// The package's `.` entry is src/index.ts, which re-exports src/shared.ts by
// name. A symbol added to shared.ts but not to that list ships only inside the
// bundle, unreachable (#3034: `normalizeDisplayName` was announced in the
// changelog yet missing from ESM, CJS and the .d.ts of 0.8.3 to 0.8.5). Every
// export of shared.ts is public.
describe('package entry point', () => {
  it('re-exports every runtime export of src/shared.ts', () => {
    const missing = Object.keys(shared).filter((name) => !(name in pkg));
    expect(missing).toEqual([]);
  });

  it('re-exports every exported type of src/shared.ts', () => {
    const src = (file: string) =>
      fs
        .readFileSync(path.join(__dirname, '../src', file), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
    const sharedSrc = src('shared.ts');
    const typeNames = [
      ...[...sharedSrc.matchAll(/^export (?:type|interface) (\w+)/gm)].map((m) => m[1]),
      ...[...sharedSrc.matchAll(/^export type \{([^}]*)\}/gm)].flatMap((m) => namesIn(m[1])),
    ];
    // Only names inside an `export { ... }` / `export type { ... }` list of the
    // entry point (index.ts) or of ./events (which index.ts `export *`s) count.
    const reExported = new Set(
      [src('index.ts'), src('events.ts')].flatMap((file) =>
        [...file.matchAll(/^export (?:type )?\{([^}]*)\}/gm)].flatMap((m) => namesIn(m[1])),
      ),
    );
    expect(typeNames.length).toBeGreaterThan(20);
    expect(typeNames.filter((name) => !reExported.has(name))).toEqual([]);
  });
});

/** The exported names in an export list body: `A, type B, C as D` → A, B, D. */
function namesIn(list: string): string[] {
  return list
    .split(',')
    .map((part) => part.trim().replace(/^type\s+/, ''))
    .filter(Boolean)
    .map((part) => part.split(/\s+as\s+/).pop()!.trim());
}
