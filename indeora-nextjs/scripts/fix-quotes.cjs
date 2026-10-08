const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../content/pages/(destinations)/destinations/page.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// The quotes around href="{getChapterData(...)}" and src="{getChapterData(...)}" are causing issues.
// We can just match the attribute name, the `="`, the `{getChapterData`, and then the closing `}"`
// To do this reliably, we match `href="{getChapterData` up to `link}"` or `image}"`

content = content.replace(/href="(\{getChapterData.+?\.link\})"/gs, 'href=$1');
content = content.replace(/src="(\{getChapterData.+?\.image\})"/gs, 'src=$1');

fs.writeFileSync(targetFile, content);
console.log('Fixed quotes in JSX');
