const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../content/pages/(destinations)/destinations/page.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// Update props
content = content.replace(
    /export default function Page\(\{ heroData, bannerData, navData, mapData \}: \{ heroData\?: any, bannerData\?: any, navData\?: any, mapData\?: any \}\) \{/,
    `export default function Page({ heroData, bannerData, navData, mapData, chaptersData }: { heroData?: any, bannerData?: any, navData?: any, mapData?: any, chaptersData?: any }) {`
);

// Add getChapterData helper
const helperFunc = `
    const getChapterData = (id: string, defaultData: any) => {
        if (!chaptersData) return defaultData;
        const chapter = chaptersData.find((c: any) => c.id === id);
        return chapter ? chapter : defaultData;
    };
`;

if (!content.includes('getChapterData')) {
    content = content.replace(
        /(const getRegionData = [^}]+};\s*)/,
        `$1\n${helperFunc}\n`
    );
}

const chapters = [
    {
        id: 'inde-du-nord',
        eyebrow: 'Forteresses, villes peintes et routes du désert.',
        title: 'Le Rajasthan, mémoire des royaumes.',
        desc: 'Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.',
        link: '/inde-du-nord',
        image: '/jaipur-opt-960.webp'
    },
    {
        id: 'inde-du-sud',
        eyebrow: 'Temples, plantations et backwaters.',
        title: 'L’Inde du Sud, entre nature et ferveur.',
        desc: 'Un rythme différent, souvent plus doux. On traverse des paysages luxuriants, du Tamil Nadu aux eaux tranquilles du Kerala.',
        link: '/inde-du-sud',
        image: '/kerala-opt-960.webp'
    },
    {
        id: 'himalaya-ladakh',
        eyebrow: 'Monastères, vallées et hautes altitudes.',
        title: 'Himalaya et Ladakh, au sommet du monde.',
        desc: 'Le Ladakh offre des horizons minéraux grandioses et une culture bouddhiste vivante, accessible principalement en été.',
        link: '/himalaya-ladakh',
        image: '/himalaya-opt-960.webp'
    },
    {
        id: 'gange-spiritualite',
        eyebrow: 'Ghats, rituels et héritage colonial.',
        title: 'Gange et Bengale, l’Inde sacrée.',
        desc: 'De l’effervescence des pèlerinages de Varanasi à l’atmosphère littéraire et coloniale de Kolkata. Une Inde plus intense.',
        link: '/gange-bengale',
        image: '/varanasi-opt-960.webp'
    }
];

chapters.forEach(ch => {
    const escapeRegex = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    
    content = content.replace(
        new RegExp(`(<section id="${ch.id}" className="destination-chapter">\\s*<div className="editorial-row">\\s*<img[^>]+>\\s*<div>\\s*<p className="eyebrow">\\s*\\{")([^"]+)("\\}\\s*</p>)`, 'g'),
        `$1{getChapterData('${ch.id}', { eyebrow: "${ch.eyebrow}" }).eyebrow}$3`
    );
    
    content = content.replace(
        new RegExp(`(<section id="${ch.id}".*?<p className="eyebrow">.*?</p>\\s*<h2>\\s*\\{")([^"]+)("\\}\\s*</h2>)`, 'gs'),
        `$1{getChapterData('${ch.id}', { title: "${ch.title}" }).title}$3`
    );
    
    content = content.replace(
        new RegExp(`(<section id="${ch.id}".*?<h2>.*?</h2>\\s*<p>\\s*\\{")([^"]+)("\\}\\s*</p>)`, 'gs'),
        `$1{getChapterData('${ch.id}', { desc: "${ch.desc}" }).desc}$3`
    );
    
    content = content.replace(
        new RegExp(`(<section id="${ch.id}".*?<a className="text-link" href=")([^"]+)(")`, 'gs'),
        `$1{getChapterData('${ch.id}', { link: "${ch.link}" }).link}$3`
    );
    
    content = content.replace(
        new RegExp(`(<section id="${ch.id}" className="destination-chapter">\\s*<div className="editorial-row">\\s*<img\\s+src=")([^"]+)(")`, 'gs'),
        `$1{getChapterData('${ch.id}', { image: "${ch.image}" }).image}$3`
    );
});

fs.writeFileSync(targetFile, content);
console.log('Done');
