// Shared path matcher for editor backups and lock files (issues #298 and #539).
// Match basenames so directory names such as .changeset are never rejected.
const FORBIDDEN_BASENAME = /^(?:\\.!\\d+!.*|\\.#.*|.*~|.*\\.(?:bak|orig|rej|swp|swo)|\\.DS_Store)$/i;

export function isForbiddenBackupFile(path) {
  const basename = path.slice(path.lastIndexOf('/') + 1);
  return FORBIDDEN_BASENAME.test(basename);
}
