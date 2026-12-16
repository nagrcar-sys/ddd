#!/usr/bin/env node
/**
 * validate-placeholders.js
 * Pre-build validation script to detect unreplaced {{PLACEHOLDER}} values
 *
 * Usage: node scripts/validate-placeholders.js
 * Exit codes: 0 = clean, 1 = placeholders found, 2 = error
 */

import fs from 'fs';
import path from 'path';

const PROJECT_ROOT = path.resolve(process.cwd());
const FILES_TO_CHECK = [
  'src/data/businessConfig.js',
  'index.html',
];

const ALLOW_TEMPLATE =
  process.argv.includes('--allow-template') ||
  process.env.ALLOW_TEMPLATE_PLACEHOLDERS === '1';

// Pattern to match {{PLACEHOLDER}} - captures the placeholder name
const PLACEHOLDER_REGEX = /\{\{([A-Z0-9_]+)\}\}/g;

// Known acceptable placeholders that are intentionally left as examples
// (e.g., in comments or documentation)
const ALLOWLIST = new Set([
  // None by default - all placeholders must be replaced
]);

// Files/patterns to skip entirely
const SKIP_PATTERNS = [
  /node_modules/,
  /\.git/,
  /dist\//,
  /coverage\//,
  /\.tmp$/,
  /PROMPT_MAESTRO\.md/,
];

function shouldSkip(filePath) {
  return SKIP_PATTERNS.some(pattern => pattern.test(filePath));
}

function findPlaceholders(content, filePath) {
  const matches = [];
  let match;

  while ((match = PLACEHOLDER_REGEX.exec(content)) !== null) {
    const placeholder = match[1];
    const lineNumber = content.substring(0, match.index).split('\n').length;
    const column = match.index - content.lastIndexOf('\n', match.index);

    // Get context line for better reporting
    const lines = content.split('\n');
    const contextLine = lines[lineNumber - 1]?.trim() || '';

    matches.push({
      file: filePath,
      line: lineNumber,
      column,
      placeholder,
      context: contextLine.substring(0, 120),
    });
  }

  return matches;
}

function main() {
  console.log('Validating placeholders...\n');

  let totalPlaceholders = 0;
  const allFindings = [];

  for (const file of FILES_TO_CHECK) {
    const filePath = path.join(PROJECT_ROOT, file);

    if (!fs.existsSync(filePath)) {
      console.warn(`[warn] File not found: ${file}`);
      continue;
    }

    if (shouldSkip(filePath)) {
      continue;
    }

    const content = fs.readFileSync(filePath, 'utf-8');
    const findings = findPlaceholders(content, file);

    if (findings.length > 0) {
      console.log(`[found] ${file}: ${findings.length} placeholder(s)`);
      findings.forEach(f => {
        console.log(`   Line ${f.line}:${f.column}  {{${f.placeholder}}}`);
        console.log(`   -> ${f.context}`);
      });
      console.log('');
      totalPlaceholders += findings.length;
      allFindings.push(...findings);
    } else {
      console.log(`[ok] ${file}: clean`);
    }
  }

  // Also scan for any .js/.jsx/.ts/.tsx files in src/ that might have placeholders
  // (in case developers add them in components)
  const srcDir = path.join(PROJECT_ROOT, 'src');
  if (fs.existsSync(srcDir)) {
    function scanDir(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (shouldSkip(fullPath)) continue;

        if (entry.isDirectory()) {
          scanDir(fullPath);
        } else if (/\.(js|jsx|ts|tsx)$/.test(entry.name)) {
          // Skip the main businessConfig.js since we already checked it
          if (fullPath.includes('businessConfig.js')) continue;

          const content = fs.readFileSync(fullPath, 'utf-8');
          const findings = findPlaceholders(content, path.relative(PROJECT_ROOT, fullPath));

          if (findings.length > 0) {
            console.log(`[found] ${path.relative(PROJECT_ROOT, fullPath)}: ${findings.length} placeholder(s)`);
            findings.forEach(f => {
              console.log(`   Line ${f.line}:{{${f.placeholder}}}`);
            });
            console.log('');
            totalPlaceholders += findings.length;
            allFindings.push(...findings);
          }
        }
      }
    }
    scanDir(srcDir);
  }

  // Summary
  console.log('--------------------------------------------------');
  if (totalPlaceholders === 0) {
    console.log('OK: All placeholders replaced. Build can proceed.');
    return 0;
  }

  console.log(`Found ${totalPlaceholders} unreplaced placeholder(s).`);
  console.log('\nPlaceholders to replace:');
  const uniquePlaceholders = [...new Set(allFindings.map(f => f.placeholder))];
  uniquePlaceholders.forEach(p => console.log(`   {{${p}}}`));

  if (ALLOW_TEMPLATE) {
    console.log('\nALLOW_TEMPLATE_PLACEHOLDERS=1 / --allow-template activo: se permite continuar (modo plantilla).');
    return 0;
  }

  console.log('\nEdit the files above and replace all {{PLACEHOLDER}} values with real content.');
  console.log('Then run this script again to verify.');
  return 1;
}

const exitCode = main();
process.exit(exitCode);
