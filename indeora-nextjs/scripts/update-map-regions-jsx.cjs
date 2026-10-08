const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../content/pages/(destinations)/destinations/page.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

const helperFunc = `
    const getRegionData = (id: string, defaultName: string, defaultLink: string) => {
        if (!mapData?.regions) return { name: defaultName, link: defaultLink };
        const region = mapData.regions.find((r: any) => r.id === id);
        return region ? { name: region.name, link: region.link } : { name: defaultName, link: defaultLink };
    };
`;

if (!content.includes('getRegionData')) {
    content = content.replace(
        /(export default function Page\([^)]+\)\s*\{\s*return \(\s*<>)/,
        `export default function Page({ heroData, bannerData, navData, mapData }: { heroData?: any, bannerData?: any, navData?: any, mapData?: any }) {\n${helperFunc}\n    return (\n        <>`
    );
}

const regions = [
    'rajasthan', 'haryana', 'punjab', 'himachal-pradesh', 'uttarakhand',
    'uttar-pradesh', 'bihar', 'jharkhand', 'west-bengal', 'odisha',
    'chhattisgarh', 'andhra-pradesh', 'telangana', 'tamil-nadu', 'kerala',
    'karnataka', 'maharashtra', 'madhya-pradesh', 'gujarat'
];

regions.forEach(id => {
    const regex = new RegExp(
        `<a\\s+href="/destination-${id}"\\s+data-map-name="([^"]+)"\\s+aria-label="([^"]+)">\\s*<title>\\s*\\{"([^"]+)"\\}\\s*</title>`,
        'gs'
    );
    
    content = content.replace(regex, (match, defaultName) => {
        return `<a href={getRegionData('${id}', '${defaultName}', '/destination-${id}').link} data-map-name={getRegionData('${id}', '${defaultName}', '/destination-${id}').name} aria-label={\`Découvrir : \${getRegionData('${id}', '${defaultName}', '/destination-${id}').name}\`}>\n                                            <title>\n                                                {getRegionData('${id}', '${defaultName}', '/destination-${id}').name}\n                                            </title>`;
    });
    
    const regexMultiLine = new RegExp(
        `<a\\s+href="/destination-${id}"\\s*\\n\\s*data-map-name="([^"]+)"\\s*\\n\\s*aria-label="([^"]+)"\\s*>\\s*<title>\\s*\\n\\s*\\{"([^"]+)"\\}\\s*\\n\\s*</title>`,
        'gs'
    );
    
    content = content.replace(regexMultiLine, (match, defaultName) => {
        return `<a href={getRegionData('${id}', '${defaultName}', '/destination-${id}').link} data-map-name={getRegionData('${id}', '${defaultName}', '/destination-${id}').name} aria-label={\`Découvrir : \${getRegionData('${id}', '${defaultName}', '/destination-${id}').name}\`}>\n                                            <title>\n                                                {getRegionData('${id}', '${defaultName}', '/destination-${id}').name}\n                                            </title>`;
    });
});

fs.writeFileSync(targetFile, content);
console.log('Done!');
