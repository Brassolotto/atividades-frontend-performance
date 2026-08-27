const fs = require('fs');
const path = require('path');
const CleanCSS = require('clean-css');
const { minify } = require('terser');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

// Criar pasta dist se não existir
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

console.log('\n🔨 Iniciando build de minificação...\n');

// Arquivos CSS e JS a combinar
const cssFiles = ['base.css', 'botoes.css'];
const jsFiles = ['tema.js', 'interacoes.js'];

// ============================================
// PROCESSAR CSS
// ============================================

async function buildCSS() {
  console.log('📦 Combinando e minificando CSS...');

  let allCSS = '';
  let totalOriginalSize = 0;

  // Ler e combinar arquivos CSS
  for (const file of cssFiles) {
    const filePath = path.join(srcDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    allCSS += '\n/* ' + file + ' */\n' + content;
    totalOriginalSize += content.length;
    console.log(`  ✓ Lido: ${file}`);
  }

  // Minificar com clean-css
  const output = new CleanCSS({ level: 2 }).minify(allCSS);
  const minifiedCSS = output.styles;
  const totalMinifiedSize = minifiedCSS.length;

  // Escrever arquivo minificado
  const outputPath = path.join(distDir, 'styles.min.css');
  fs.writeFileSync(outputPath, minifiedCSS, 'utf8');

  const reduction = ((1 - totalMinifiedSize / totalOriginalSize) * 100).toFixed(2);

  console.log(`\n  Tamanho original CSS: ${(totalOriginalSize / 1024).toFixed(2)} KB`);
  console.log(`  Tamanho minificado: ${(totalMinifiedSize / 1024).toFixed(2)} KB`);
  console.log(`  Redução: ${reduction}%`);
  console.log(`  ✓ Salvo em: dist/styles.min.css\n`);

  return { original: totalOriginalSize, minified: totalMinifiedSize };
}

// ============================================
// PROCESSAR JAVASCRIPT
// ============================================

async function buildJS() {
  console.log('📦 Combinando e minificando JavaScript...');

  let allJS = '';
  let totalOriginalSize = 0;

  // Ler e combinar arquivos JS
  for (const file of jsFiles) {
    const filePath = path.join(srcDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    allJS += '\n// ' + file + '\n' + content + '\n';
    totalOriginalSize += content.length;
    console.log(`  ✓ Lido: ${file}`);
  }

  // Minificar com terser
  const result = await minify(allJS, {
    compress: true,
    mangle: true,
    output: {
      comments: false
    }
  });

  if (result.error) {
    console.error('Erro ao minificar JavaScript:', result.error);
    process.exit(1);
  }

  const minifiedJS = result.code;
  const totalMinifiedSize = minifiedJS.length;

  // Escrever arquivo minificado
  const outputPath = path.join(distDir, 'app.min.js');
  fs.writeFileSync(outputPath, minifiedJS, 'utf8');

  const reduction = ((1 - totalMinifiedSize / totalOriginalSize) * 100).toFixed(2);

  console.log(`\n  Tamanho original JS: ${(totalOriginalSize / 1024).toFixed(2)} KB`);
  console.log(`  Tamanho minificado: ${(totalMinifiedSize / 1024).toFixed(2)} KB`);
  console.log(`  Redução: ${reduction}%`);
  console.log(`  ✓ Salvo em: dist/app.min.js\n`);

  return { original: totalOriginalSize, minified: totalMinifiedSize };
}

// ============================================
// MAIN
// ============================================

async function build() {
  const cssStats = await buildCSS();
  const jsStats = await buildJS();

  const totalOriginal = cssStats.original + jsStats.original;
  const totalMinified = cssStats.minified + jsStats.minified;
  const totalReduction = ((1 - totalMinified / totalOriginal) * 100).toFixed(2);

  console.log('═'.repeat(50));
  console.log('📊 RESUMO DO BUILD');
  console.log('═'.repeat(50));
  console.log(`Total original: ${(totalOriginal / 1024).toFixed(2)} KB`);
  console.log(`Total minificado: ${(totalMinified / 1024).toFixed(2)} KB`);
  console.log(`Redução total: ${totalReduction}%`);
  console.log(`Requisições HTTP economizadas: ${cssFiles.length + jsFiles.length - 2}`);
  console.log('(de ' + (cssFiles.length + jsFiles.length) + ' arquivos para 2)\n');

  console.log('✅ Build concluído com sucesso!');
  console.log(`Arquivos gerados em: ${distDir}\n`);
}

build().catch(error => {
  console.error('Erro durante o build:', error);
  process.exit(1);
});
