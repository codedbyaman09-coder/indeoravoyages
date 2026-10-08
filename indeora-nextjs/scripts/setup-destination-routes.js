import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, '../content/pages/(destinations)');
const appDir = path.join(__dirname, '../app');

const dirs = fs.readdirSync(srcDir).filter(f => fs.statSync(path.join(srcDir, f)).isDirectory());

dirs.forEach(dir => {
    if (dir === 'destinations') return; // handled manually
    const targetDir = path.join(appDir, dir);
    if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
    }
    const targetFile = path.join(targetDir, 'page.jsx');
    const content = `export { default, metadata } from '../../content/pages/(destinations)/${dir}/page';\n`;
    fs.writeFileSync(targetFile, content);
});

console.log('Destination routes setup successfully in app/ directory');
