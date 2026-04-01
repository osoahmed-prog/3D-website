const fs = require('fs');
const glob = require('glob');

// Use glob to find all page.tsx files in src/app
glob('src/app/**/*.tsx', (err, files) => {
  if (err) {
    console.error("Error finding files", err);
    return;
  }
  
  files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // 1. Change MUTED to #ffffff
    content = content.replace(/const MUTED = "(#[0-9a-fA-F]+)";/g, 'const MUTED = "#ffffff";');

    // 2. Increase text sizes
    content = content.replace(/className="text-sm leading-relaxed"/g, 'className="text-lg md:text-xl leading-relaxed"');
    content = content.replace(/className="text-base mt-6 max-w-lg mx-auto leading-relaxed"/g, 'className="text-lg md:text-xl mt-6 max-w-lg mx-auto leading-relaxed"');
    
    // 3. Any explicit text-zinc-400 or other greys -> text-white
    content = content.replace(/text-zinc-400/g, 'text-white');
    content = content.replace(/text-zinc-500/g, 'text-white');
    content = content.replace(/text-zinc-700/g, 'text-white');
    content = content.replace(/text-\[\#888888\]/g, 'text-white');
    content = content.replace(/text-\[\#666666\]/g, 'text-white');
    content = content.replace(/text-\[\#a09c96\]/g, 'text-white');

    if (content !== original) {
      fs.writeFileSync(file, content);
      console.log(`Updated fonts/colors in ${file}`);
    }
  });
});
