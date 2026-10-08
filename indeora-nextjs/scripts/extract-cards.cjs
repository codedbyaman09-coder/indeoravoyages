const fs = require('fs');
const content = fs.readFileSync('content/pages/(destinations)/destinations/page.tsx', 'utf8');

const regex = /<section id="([^"]+)" className="destination-chapter">.*?<div className="section region-pair">.*?<div className="page-cards">\s*<a className="page-card" href="([^"]+)">(.*?)<\/a>\s*<a className="page-card" href="([^"]+)">(.*?)<\/a>/gs;
let match;
while ((match = regex.exec(content)) !== null) {
  const chapterId = match[1];
  
  const extractCard = (html, href) => {
    const imgRegex = /<img\s+src="([^"]+)"/;
    const eyebrowRegex = /<p className="eyebrow">\s*\{?"([^"]+)"\}?\s*<\/p>/;
    const titleRegex = /<h3>\s*\{?"([^"]+)"\}?\s*<\/h3>/;
    const descRegex = /<p>\s*\{?"([^"]+)"\}?\s*<\/p>/;
    const linkTextRegex = /<span className="text-link">\s*\{?"([^"]+)"\}?\s*<\/span>/;
    
    return {
      link: href,
      image: html.match(imgRegex)?.[1] || '',
      eyebrow: html.match(eyebrowRegex)?.[1] || '',
      title: html.match(titleRegex)?.[1] || '',
      desc: html.match(descRegex)?.[1] || '',
      linkText: html.match(linkTextRegex)?.[1] || ''
    };
  };
  
  const card1 = extractCard(match[3], match[2]);
  const card2 = extractCard(match[5], match[4]);
  
  console.log(`id: '${chapterId}', cards: [`, card1, `,`, card2, `]`);
}
