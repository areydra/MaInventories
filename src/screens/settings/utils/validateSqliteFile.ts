const SQLITE_HEADER_MAGIC = 'SQLite format 3\0';

/** Checks a file's leading bytes against the SQLite header magic string. Pure. */
export function isValidSqliteHeader(bytes: Uint8Array): boolean {
  if (bytes.length < SQLITE_HEADER_MAGIC.length) return false;
  for (let i = 0; i < SQLITE_HEADER_MAGIC.length; i++) {
    if (bytes[i] !== SQLITE_HEADER_MAGIC.charCodeAt(i)) return false;
  }
  return true;
}
