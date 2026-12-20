import test from 'node:test';
import assert from 'node:assert/strict';
import { isForbiddenBackupFile } from './backup-file-patterns.mjs';

test('rejects the tracked Emacs-style numbered editor lock file', () => {
  assert.equal(isForbiddenBackupFile('sdk/examples/.!24156!quorum-release.ts'), true);
});

test('rejects common editor backup, lock, and swap files', () => {
  for (const path of [
    'src/file.ts.bak', 'src/file.ts.orig', 'src/file.ts.rej',
    'src/file.ts~', 'src/.#file.ts', 'src/file.ts.swp',
    'src/file.ts.swo', 'src/.DS_Store',
  ]) assert.equal(isForbiddenBackupFile(path), true, path);
});

test('does not reject legitimate dotfiles or normal source files', () => {
  for (const path of [
    '.gitignore', '.gitattributes', '.changeset/config.json',
    'sdk/examples/quorum-release.ts', 'src/README.md',
  ]) assert.equal(isForbiddenBackupFile(path), false, path);
});
