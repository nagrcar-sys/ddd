#!/usr/bin/env node
/**
 * create-niche-project.mjs
 * Script para crear un nuevo proyecto de nicho clonando web-base
 *
 * Uso:
 *   node create-niche-project.mjs --name "mi-proyecto" --business "Mi Negocio" --sector "clinica" [--target-dir ".."]
 *
 * Requiere: Node.js 18+
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { createInterface } from 'readline';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_BASE_DIR = path.resolve(__dirname, '..');
const DEFAULT_TARGET_DIR = path.resolve(WEB_BASE_DIR, '..');

// Presets válidos (deben coincidir con src/config/themePresets.js)
const VALID_PRESETS = [
  'reformas','clinica','dental','fisioterapia','veterinaria','estetica','peluqueria','centrounas',
  'academia','restaurante','cafeteria','hotel','inmobiliaria','despacho','psicologia','fotografia','ecommerce','startup'
];

const PRESET_LABELS = {
  reformas: 'Reformas/Construcción',
  clinica: 'Clínica médica/salud',
  dental: 'Clínica dental',
  fisioterapia: 'Fisioterapia/rehabilitación',
  veterinaria: 'Veterinaria/mascotas',
  estetica: 'Estética/Belleza',
  peluqueria: 'Peluquería/Barbería',
  centrounas: 'Centro de uñas',
  academia: 'Academia/Educación',
  restaurante: 'Restaurante/Gastronomía',
  cafeteria: 'Cafetería/Panadería',
  hotel: 'Hotel/Alojamiento',
  inmobiliaria: 'Inmobiliaria',
  despacho: 'Despacho/Asesoría legal',
  psicologia: 'Psicología/Terapia',
  fotografia: 'Fotografía/Estudio creativo',
  ecommerce: 'E-commerce/Marcas',
  startup: 'Startup Tech/SaaS'
};

// Utilidades
const log = {
  info: (msg) => console.log(`\x1b[36mâ„¹\x1b[0m  ${msg}`),
  success: (msg) => console.log(`\x1b[32mâœ“\x1b[0m  ${msg}`),
  warn: (msg) => console.log(`\x1b[33mâš \x1b[0m  ${msg}`),
  error: (msg) => console.log(`\x1b[31mâœ—\x1b[0m  ${msg}`),
  step: (msg) => console.log(`\x1b[35mâ–¶\x1b[0m  ${msg}`),
};

function runCmd(cmd, cwd, silent = false) {
  try {
    const output = execSync(cmd, { cwd, encoding: 'utf-8', stdio: silent ? 'ignore' : 'pipe' });
    return { ok: true, output: output.trim() };
  } catch (e) {
    return { ok: false, error: e.message, stdout: e.stdout?.toString() || '', stderr: e.stderr?.toString() || '' };
  }
}

function validateKebabCase(str) {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(str);
}

function askQuestion(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

async function interactiveMode() {
  const rl = createInterface({ input: process.stdin, output: process.stdout });

  console.log('\n\x1b[1mâ”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”\x1b[0m');
  console.log('\x1b[1mðŸ”§  niche-template-generator  (modo interactivo)\x1b[0m');
  console.log('\x1b[1mâ”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”\x1b[0m\n');

  // Nombre carpeta
  let projectName;
  while (true) {
    projectName = await askQuestion(rl, 'Nombre de la carpeta del proyecto (kebab-case, ej: clÃ­nica-dental-centro): ');
    if (!projectName) { log.error('Requerido'); continue; }
    if (!validateKebabCase(projectName)) { log.error('Usa solo minÃºsculas, nÃºmeros y guiones (kebab-case)'); continue; }
    break;
  }

  // Nombre negocio
  let businessName;
  while (true) {
    businessName = await askQuestion(rl, 'Nombre del negocio (para display, ej: ClÃ­nica Dental Centro): ');
    if (!businessName) { log.error('Requerido'); continue; }
    break;
  }

  // Sector
  console.log('\nSectores disponibles:');
  VALID_PRESETS.forEach((p, i) => console.log(`  ${i + 1}. ${p.padEnd(14)} â€” ${PRESET_LABELS[p]}`));

  let sector;
  while (true) {
    const input = await askQuestion(rl, '\nSector / Preset visual (nombre o nÃºmero): ');
    if (!input) { log.error('Requerido'); continue; }
    const num = parseInt(input, 10);
    if (!isNaN(num) && num >= 1 && num <= VALID_PRESETS.length) {
      sector = VALID_PRESETS[num - 1];
      break;
    }
    if (VALID_PRESETS.includes(input.toLowerCase())) {
      sector = input.toLowerCase();
      break;
    }
    log.error('Sector invÃ¡lido. Usa el nombre exacto o el nÃºmero de la lista.');
  }

  // Directorio destino
  const targetDirInput = await askQuestion(rl, `\nDirectorio destino [${DEFAULT_TARGET_DIR}]: `);
  const targetDir = targetDirInput || DEFAULT_TARGET_DIR;

  rl.close();

  return { projectName, businessName, sector, targetDir };
}

function parseArgs() {
  const args = process.argv.slice(2);
  const result = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const val = args[i + 1]?.startsWith('--') ? true : args[i + 1];
      if (val !== true) i++;
      result[key] = val === true ? true : val;
    }
  }
  return result;
}

async function main() {
  console.log('\n\x1b[1mðŸ”§  niche-template-generator\x1b[0m\n');

  let { name, business, sector, targetDir } = parseArgs();

  // Modo interactivo si faltan args
  if (!name || !business || !sector) {
    const interactive = await interactiveMode();
    name = interactive.projectName;
    business = interactive.businessName;
    sector = interactive.sector;
    targetDir = interactive.targetDir;
  }

  // Validaciones
  if (!validateKebabCase(name)) {
    log.error(`Nombre invÃ¡lido: "${name}". Usa kebab-case (ej: mi-proyecto-nuevo)`);
    process.exit(1);
  }

  sector = sector.toLowerCase();
  if (!VALID_PRESETS.includes(sector)) {
    log.error(`Sector invÃ¡lido: "${sector}". Opciones: ${VALID_PRESETS.join(', ')}`);
    process.exit(1);
  }

  const targetBase = path.resolve(targetDir || DEFAULT_TARGET_DIR);
  const projectDir = path.join(targetBase, name);

  if (!fs.existsSync(targetBase)) {
    log.error(`Directorio destino no existe: ${targetBase}`);
    process.exit(1);
  }

  if (fs.existsSync(projectDir)) {
    log.error(`La carpeta ya existe: ${projectDir}`);
    process.exit(1);
  }

  log.step(`Creando proyecto "${name}" en ${projectDir}`);
  log.info(`Negocio: ${business} | Sector: ${sector} (${PRESET_LABELS[sector]})`);

  try {
    // 1. Copiar web-base
    log.step('Copiando plantilla web-base...');
    runCmd(`cp -r "${WEB_BASE_DIR}" "${projectDir}"`, WEB_BASE_DIR);
    log.success('Plantilla copiada');

    // 2. Eliminar node_modules, dist, .git si existen en la copia
    ['node_modules', 'dist', '.git'].forEach(dir => {
      const d = path.join(projectDir, dir);
      if (fs.existsSync(d)) fs.rmSync(d, { recursive: true, force: true });
    });

    // 3. Actualizar package.json
    log.step('Actualizando package.json...');
    const pkgPath = path.join(projectDir, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    pkg.name = name;
    pkg.description = `Web corporativa para ${business} (${PRESET_LABELS[sector]})`;
    pkg.private = true;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    log.success('package.json actualizado');

    // 4. Actualizar ACTIVE_PRESET en src/config/index.js
    log.step(`Configurando ACTIVE_PRESET = '${sector}'...`);
    const configPath = path.join(projectDir, 'src/config/index.js');
    let configContent = fs.readFileSync(configPath, 'utf-8');
    configContent = configContent.replace(
      /const ACTIVE_PRESET = '[^']+';/,
      `const ACTIVE_PRESET = '${sector}';`
    );
    fs.writeFileSync(configPath, configContent);
    log.success('Preset configurado');

    // 5. Actualizar CLIENT_BRIEF.md con sector pre-seleccionado
    log.step('Preparando CLIENT_BRIEF.md...');
    const briefPath = path.join(projectDir, 'CLIENT_BRIEF.md');
    let briefContent = fs.readFileSync(briefPath, 'utf-8');

    // Actualizar la lÃ­nea del sector en el brief
    briefContent = briefContent.replace(
      /- \*\*Sector\*\*: \(.*\)/,
      `- **Sector**: ${sector}`
    );
    // Actualizar nombre en el brief
    briefContent = briefContent.replace(
      /- \*\*Nombre\*\*: \[.*\]/,
      `- **Nombre**: ${business}`
    );
    // Actualizar estado
    briefContent = briefContent.replace(
      /\*\*Estado\*\*: .*/,
      `**Estado**: ðŸŸ¡ Briefing pendiente de completar`
    );
    // Actualizar proyecto
    briefContent = briefContent.replace(
      /\*\*Proyecto\*\*: .*/,
      `**Proyecto**: Web corporativa ${business}`
    );

    fs.writeFileSync(briefPath, briefContent);
    log.success('CLIENT_BRIEF.md preparado');

    // 6. Verificar que businessConfig.js ya tiene placeholders (viene de web-base)
    log.step('Verificando businessConfig.js...');
    const bizConfigPath = path.join(projectDir, 'src/data/businessConfig.js');
    if (fs.existsSync(bizConfigPath)) {
      const content = fs.readFileSync(bizConfigPath, 'utf-8');
      if (content.includes('{{BUSINESS_NAME}}')) {
        log.success('businessConfig.js ya tiene placeholders {{...}} listos');
      } else {
        log.warn('businessConfig.js no parece tener placeholders â€” revisar manualmente');
      }
    }

    // 7. npm install
    log.step('Instalando dependencias (npm install)...');
    const installResult = runCmd('npm install', projectDir, true);
    if (!installResult.ok) {
      log.error(`npm install fallÃ³: ${installResult.error}`);
      log.info('Intenta ejecutar manualmente: cd ' + projectDir + ' && npm install');
      process.exit(1);
    }
    log.success('Dependencias instaladas');

    // 8. npm run build (verificaciÃ³n)
    log.step('Verificando build (npm run build)...');
    const buildResult = runCmd('npm run build', projectDir, true);
    if (!buildResult.ok) {
      log.error(`Build fallÃ³: ${buildResult.error}`);
      log.info('Revisa los errores arriba. Puede que falte configurar algo en businessConfig.js');
      process.exit(1);
    }
    log.success('Build exitoso âœ“');

    // Resumen final
    console.log('\n\x1b[1mâ”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”\x1b[0m');
    console.log('\x1b[1mâœ…  PROYECTO CREADO CON Ã‰XITO\x1b[0m');
    console.log('\x1b[1mâ”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”\x1b[0m\n');
    console.log(`ðŸ“ UbicaciÃ³n: ${projectDir}`);
    console.log(`ðŸ¢ Negocio: ${business}`);
    console.log(`ðŸŽ¨ Sector: ${sector} (${PRESET_LABELS[sector]})`);
    console.log(`ðŸ“¦ Preset: ACTIVE_PRESET = '${sector}'`);
    console.log('\nðŸ“‹ PRÃ“XIMOS PASOS:');
    console.log(`  1. cd "${name}"`);
    console.log(`  2. Rellena CLIENT_BRIEF.md con datos reales del cliente`);
    console.log(`  3. Ejecuta: /client-brief-to-config  (genera businessConfig.js)`);
    console.log(`  4. Ejecuta: /netlify-deploy-setup     (configura deploy)`);
    console.log(`  5. npm run dev                      (desarrollo local)`);
    console.log('\n\x1b[1mâ”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”\x1b[0m\n');

  } catch (err) {
    log.error(`Error inesperado: ${err.message}`);
    console.error(err);
    process.exit(1);
  }
}

main();