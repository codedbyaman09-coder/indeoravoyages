const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../content/pages/(destinations)/destinations/page.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

const chapters = [
    {
        id: 'inde-du-nord',
        cards: [
            { link: '/rajasthan', image: '/jaipur-opt-960.webp', eyebrow: '15 jours suggérés', title: 'De palais en villages', desc: 'Le Rajasthan emblématique, à votre rythme.', linkText: 'Découvrir ce voyage' },
            { link: '/rajasthan-rural', image: '/guide-reference-opt-942.webp', eyebrow: 'Voyage à personnaliser', title: 'Le Rajasthan rural', desc: 'Désert, villages et paysages sauvages.', linkText: 'Découvrir ce voyage' }
        ]
    },
    {
        id: 'inde-du-sud',
        cards: [
            { link: '/parfums-du-sud', image: '/kerala-opt-960.webp', eyebrow: '12 jours suggérés', title: 'Du Tamil Nadu au Kerala', desc: 'Des temples aux backwaters, entre culture et douceur.', linkText: 'Découvrir ce voyage' },
            { link: '/karnataka', image: '/artisan-reference-opt-946.webp', eyebrow: 'Voyage à personnaliser', title: 'Le Karnataka, terres de royaumes', desc: 'Mysore, Coorg et Hampi, avant Goa.', linkText: 'Découvrir ce voyage' }
        ]
    },
    {
        id: 'himalaya-ladakh',
        cards: [
            { link: '/ladakh-route', image: '/ladakh-opt-960.webp', eyebrow: 'Route de montagne', title: 'Vers le Ladakh, par la route', desc: 'Amritsar, Manali et Jispa jusqu’à Leh.', linkText: 'Découvrir ce voyage' },
            { link: '/ladakh-essentiel', image: '/ladakh-opt-960.webp', eyebrow: 'Vallées & monastères', title: 'Le Ladakh, l’essentiel', desc: 'Leh, Nubra et Pangong, selon les conditions.', linkText: 'Découvrir ce voyage' }
        ]
    },
    {
        id: 'gange-spiritualite',
        cards: [
            { link: '/sources-gange', image: '/varanasi-opt-960.webp', eyebrow: 'Culture & spiritualité', title: 'Aux sources du Gange', desc: 'Rishikesh, Haridwar et Varanasi.', linkText: 'Découvrir ce voyage' },
            { link: '/gange-bengale', image: '/varanasi-opt-960.webp', eyebrow: 'Voyage culturel', title: 'Du Gange au Bengale', desc: 'Varanasi, Patna et Kolkata.', linkText: 'Découvrir ce voyage' }
        ]
    }
];

chapters.forEach(ch => {
    const escapeRegex = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const defaultDataStr = `{ cards: [ ${ch.cards.map(c => `{ link: "${c.link}", image: "${c.image}", eyebrow: "${c.eyebrow}", title: "${c.title}", desc: "${c.desc}", linkText: "${c.linkText}" }`).join(', ')} ] }`;

    ch.cards.forEach((card, idx) => {
        // Link
        content = content.replace(
            new RegExp(`(<section id="${ch.id}".*?<div className="page-cards">.*?<a className="page-card" href=")${escapeRegex(card.link)}(")`, 'gs'),
            `$1{getChapterData('${ch.id}', ${defaultDataStr}).cards[${idx}].link}$2`
        );
        
        // Image
        content = content.replace(
            new RegExp(`(<section id="${ch.id}".*?<div className="page-cards">.*?<img\\s+src=")${escapeRegex(card.image)}(")`, 'gs'),
            `$1{getChapterData('${ch.id}', ${defaultDataStr}).cards[${idx}].image}$2`
        );
        
        // Eyebrow
        content = content.replace(
            new RegExp(`(<section id="${ch.id}".*?<div className="page-cards">.*?<p className="eyebrow">\\s*\\{?")${escapeRegex(card.eyebrow)}("\\}?\\s*</p>)`, 'gs'),
            `$1{getChapterData('${ch.id}', ${defaultDataStr}).cards[${idx}].eyebrow}$2`
        );
        
        // Title
        content = content.replace(
            new RegExp(`(<section id="${ch.id}".*?<div className="page-cards">.*?<h3>\\s*\\{?")${escapeRegex(card.title)}("\\}?\\s*</h3>)`, 'gs'),
            `$1{getChapterData('${ch.id}', ${defaultDataStr}).cards[${idx}].title}$2`
        );
        
        // Desc
        content = content.replace(
            new RegExp(`(<section id="${ch.id}".*?<div className="page-cards">.*?<p>\\s*\\{?")${escapeRegex(card.desc)}("\\}?\\s*</p>)`, 'gs'),
            `$1{getChapterData('${ch.id}', ${defaultDataStr}).cards[${idx}].desc}$2`
        );
        
        // Link Text
        content = content.replace(
            new RegExp(`(<section id="${ch.id}".*?<div className="page-cards">.*?<span className="text-link">\\s*\\{?")${escapeRegex(card.linkText)}("\\}?\\s*</span>)`, 'gs'),
            `$1{getChapterData('${ch.id}', ${defaultDataStr}).cards[${idx}].linkText}$2`
        );
    });
});

// Since the regex with .*? can be tricky with multiple cards, let's fix the attributes without quotes
content = content.replace(/src="\{getChapterData([^}]+)\.image\}"/g, 'src={getChapterData$1.image}');
content = content.replace(/href="\{getChapterData([^}]+)\.link\}"/g, 'href={getChapterData$1.link}');
content = content.replace(/\{"\{getChapterData(.+?)\.eyebrow\}"\}/g, '{getChapterData$1.eyebrow}');
content = content.replace(/\{"\{getChapterData(.+?)\.title\}"\}/g, '{getChapterData$1.title}');
content = content.replace(/\{"\{getChapterData(.+?)\.desc\}"\}/g, '{getChapterData$1.desc}');
content = content.replace(/\{"\{getChapterData(.+?)\.linkText\}"\}/g, '{getChapterData$1.linkText}');

fs.writeFileSync(targetFile, content);
console.log('Fixed cards JSX');
