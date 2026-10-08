import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcPath = path.join(__dirname, '../content/pages/(destinations)/destinations/page.tsx');
const destPath = path.join(__dirname, '../content/pages/destinations.jsx');

let srcContent = fs.readFileSync(srcPath, 'utf8');
let destContent = fs.readFileSync(destPath, 'utf8');

// The section in page.tsx has className={"destination-orientation"}
// We want to extract it
const srcRegex = /<section className={\"destination-orientation\"}>([\s\S]*?)<\/section>/;
const srcMatch = srcContent.match(srcRegex);

if (srcMatch) {
    let srcSection = srcMatch[0];
    // Remove the brackets around string literals like className={"something"} -> className="something"
    srcSection = srcSection.replace(/className={\"([^\"]+)\"}/g, 'className="$1"');
    srcSection = srcSection.replace(/id={\"([^\"]+)\"}/g, 'id="$1"');
    srcSection = srcSection.replace(/href={\"([^\"]+)\"}/g, 'href="$1"');
    srcSection = srcSection.replace(/src={\"([^\"]+)\"}/g, 'src="$1"');
    srcSection = srcSection.replace(/alt={\"([^\"]+)\"}/g, 'alt="$1"');
    srcSection = srcSection.replace(/width={\"([^\"]+)\"}/g, 'width="$1"');
    srcSection = srcSection.replace(/height={\"([^\"]+)\"}/g, 'height="$1"');
    srcSection = srcSection.replace(/decoding={\"([^\"]+)\"}/g, 'decoding="$1"');
    srcSection = srcSection.replace(/loading={\"([^\"]+)\"}/g, 'loading="$1"');
    srcSection = srcSection.replace(/aria-label={\"([^\"]+)\"}/g, 'aria-label="$1"');
    srcSection = srcSection.replace(/xmlns={\"([^\"]+)\"}/g, 'xmlns="$1"');
    srcSection = srcSection.replace(/viewBox={\"([^\"]+)\"}/g, 'viewBox="$1"');
    srcSection = srcSection.replace(/d={\"([^\"]+)\"}/g, 'd="$1"');
    
    // Convert all remaining text brackets like {"Some text"} -> Some text
    srcSection = srcSection.replace(/>{\"([^<]+)\"}</g, '>$1<');

    const destRegex = /<section className=\"destination-orientation\">[\s\S]*?<\/section>/;
    const newDestContent = destContent.replace(destRegex, srcSection);
    fs.writeFileSync(destPath, newDestContent);
    console.log('Successfully replaced destination-orientation section');
} else {
    console.log('Could not find destination-orientation in source');
}
