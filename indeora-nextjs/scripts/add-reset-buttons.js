import fs from 'fs';
const file = 'c:/Users/amans/Downloads/indeora-nextjs/app/admin/home/page.jsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  /<button type="submit" disabled=\{saving([A-Za-z]+)\}(.*?)>\s*\{saving[A-Za-z]+ \? 'Saving\.\.\.' : '(Save (.*?))'\}\s*<\/button>/g,
  (match, Name, btnClass, saveText, sectionName) => {
    // skip hero since we already did it
    if (Name === 'Hero') return match;
    
    const upperName = Name.toUpperCase();
    return `<div className="flex gap-4">
            <button type="submit" disabled={saving${Name}}${btnClass}>
              {saving${Name} ? 'Saving...' : '${saveText}'}
            </button>
            <button type="button" onClick={() => set${Name}Data(DEFAULT_${upperName})} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset ${sectionName}
            </button>
          </div>`;
  }
);

fs.writeFileSync(file, content);
console.log('Replaced buttons successfully.');
