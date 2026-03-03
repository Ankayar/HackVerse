const fs = require('fs');
const files = [
    'src/pages/Achievements.tsx',
    'src/pages/DDay.tsx',
    'src/pages/DoubtDesk.tsx',
    'src/pages/HackProtocol.tsx',
    'src/pages/Spark.tsx',
    'src/pages/Support.tsx',
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/animate="visible"/g, 'whileInView="visible" viewport={{ once: true, margin: "-50px" }}');
    fs.writeFileSync(file, content);
});
console.log('done');
