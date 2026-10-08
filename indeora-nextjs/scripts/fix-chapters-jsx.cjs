const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../content/pages/(destinations)/destinations/page.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// Fix src and href
content = content.replace(/src="\{getChapterData(.+?)\.image\}"/g, 'src={getChapterData$1.image}');
content = content.replace(/href="\{getChapterData(.+?)\.link\}"/g, 'href={getChapterData$1.link}');

// Fix eyebrow, title, desc which are wrapped in {"{...}"}
content = content.replace(/\{"\{getChapterData(.+?)\.eyebrow\}"\}/g, '{getChapterData$1.eyebrow}');
content = content.replace(/\{"\{getChapterData(.+?)\.title\}"\}/g, '{getChapterData$1.title}');
content = content.replace(/\{"\{getChapterData(.+?)\.desc\}"\}/g, '{getChapterData$1.desc}');

fs.writeFileSync(targetFile, content);
console.log('Fixed syntax in JSX');
