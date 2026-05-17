const fs = require('fs');
const path = 'src/pages/AdminDashboard.jsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/className="min-h-screen pt-24 pb-12 bg-slate-50"/g, 'className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300"');
content = content.replace(/text-slate-900/g, 'text-slate-900 dark:text-slate-50');
content = content.replace(/text-slate-600/g, 'text-slate-600 dark:text-slate-400');
content = content.replace(/text-slate-500/g, 'text-slate-500 dark:text-slate-400');
content = content.replace(/bg-white/g, 'bg-white dark:bg-slate-800');
content = content.replace(/border-slate-100/g, 'border-slate-100 dark:border-slate-700');
content = content.replace(/border-slate-50/g, 'border-slate-50 dark:border-slate-700/50');
content = content.replace(/bg-slate-50/g, 'bg-slate-50 dark:bg-slate-900');

fs.writeFileSync(path, content);
console.log('Fixed dark mode!');
