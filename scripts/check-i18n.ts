import fs from 'node:fs';
import path from 'node:path';

const LOCALES = ['ar', 'tr', 'en'] as const;
const MESSAGES_DIR = path.resolve(process.cwd(), 'messages');

function flattenObject(
  obj: Record<string, unknown>,
  prefix = '',
): Map<string, string> {
  const result = new Map<string, string>();

  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      const nested = flattenObject(value as Record<string, unknown>, fullKey);
      for (const [nestedKey, nestedValue] of nested.entries()) {
        result.set(nestedKey, nestedValue);
      }
    } else if (typeof value === 'string') {
      result.set(fullKey, value);
    } else {
      throw new Error(`Non-string translation value at key "${fullKey}"`);
    }
  }

  return result;
}

function main(): void {
  const localeMaps = new Map<string, Map<string, string>>();
  let hasErrors = false;

  for (const locale of LOCALES) {
    const filePath = path.join(MESSAGES_DIR, `${locale}.json`);
    if (!fs.existsSync(filePath)) {
      process.stderr.write(`Missing locale file: ${filePath}\n`);
      hasErrors = true;
      continue;
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const flattened = flattenObject(parsed);
    localeMaps.set(locale, flattened);

    for (const [key, value] of flattened.entries()) {
      if (value.trim().length === 0) {
        process.stderr.write(
          `Empty translation string in ${locale}.json at "${key}"\n`,
        );
        hasErrors = true;
      }
    }
  }

  const allKeys = new Set<string>();
  for (const map of localeMaps.values()) {
    for (const key of map.keys()) {
      allKeys.add(key);
    }
  }

  for (const locale of LOCALES) {
    const map = localeMaps.get(locale);
    if (!map) {
      continue;
    }
    for (const key of allKeys) {
      if (!map.has(key)) {
        process.stderr.write(
          `Missing translation key "${key}" in ${locale}.json\n`,
        );
        hasErrors = true;
      }
    }
  }

  if (hasErrors) {
    process.exit(1);
  }

  process.stdout.write(
    `i18n parity check passed: ${allKeys.size} keys across ${LOCALES.join(', ')}\n`,
  );
}

main();
