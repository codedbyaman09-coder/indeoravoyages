const fs = require('fs');
const content = fs.readFileSync('content/pages/(destinations)/destinations/page.tsx', 'utf8');
const regex = /<section id=\"([^\"]+)\" className=\"destination-chapter\">/g;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log(match[1]);
}
