import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'src');

const replacements = [
  // Backgrounds
  { search: /bg-\[#0E0F12\]/g, replace: 'bg-gray-50 dark:bg-[#0E0F12]' },
  { search: /bg-\[#151821\]/g, replace: 'bg-white dark:bg-[#151821]' },
  { search: /bg-\[#1E2029\]/g, replace: 'bg-gray-100 dark:bg-[#1E2029]' },
  { search: /bg-\[#1E1F26\]/g, replace: 'bg-gray-100 dark:bg-[#1E1F26]' },
  { search: /hover:bg-\[#1E1F26\]/g, replace: 'hover:bg-gray-100 dark:hover:bg-[#1E1F26]' },
  { search: /hover:bg-\[#2A2D3A\]/g, replace: 'hover:bg-gray-200 dark:hover:bg-[#2A2D3A]' },
  { search: /hover:bg-\[#1E2029\]/g, replace: 'hover:bg-gray-200 dark:hover:bg-[#1E2029]' },
  
  // Borders
  { search: /border-\[#2A2D3A\]/g, replace: 'border-gray-200 dark:border-[#2A2D3A]' },
  { search: /border-\[#1E1F26\]/g, replace: 'border-gray-200 dark:border-[#1E1F26]' },
  
  // Safe Text Colors
  { search: /text-\[#A1A1AA\]/g, replace: 'text-gray-500 dark:text-[#A1A1AA]' },
  { search: /text-gray-400([^a-zA-Z-\[\]]|$)/g, replace: 'text-gray-500 dark:text-gray-400$1' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      
      for (const { search, replace } of replacements) {
        content = content.replace(search, replace);
      }
      
      // Basic text-white to text-gray-900 dark:text-white logic
      content = content.replace(/className="([^"]*)text-white([^"]*)"/g, (match, prefix, suffix) => {
        if (
          prefix.includes('bg-[') || prefix.includes('bg-indigo-') || prefix.includes('bg-gradient-') ||
          suffix.includes('bg-[') || suffix.includes('bg-indigo-') || suffix.includes('bg-gradient-') ||
          prefix.includes('bg-green-') || suffix.includes('bg-green-') ||
          prefix.includes('bg-red-') || suffix.includes('bg-red-')
        ) {
          return match;
        }
        return `className="${prefix}text-gray-900 dark:text-white${suffix}"`;
      });
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath.replace(__dirname, '')}`);
      }
    }
  }
}

function cleanupDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        cleanupDirectory(fullPath);
      } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
        let content = fs.readFileSync(fullPath, 'utf8');
        let orig = content;
        content = content.replace(/text-gray-500 dark:text-gray-500 dark:text-\[#A1A1AA\]/g, 'text-gray-500 dark:text-[#A1A1AA]');
        content = content.replace(/text-gray-900 dark:text-gray-900 dark:text-white/g, 'text-gray-900 dark:text-white');
        content = content.replace(/bg-gray-50 dark:bg-gray-50 dark:bg-\[#0E0F12\]/g, 'bg-gray-50 dark:bg-[#0E0F12]');
        content = content.replace(/bg-white dark:bg-white dark:bg-\[#151821\]/g, 'bg-white dark:bg-[#151821]');
        content = content.replace(/border-gray-200 dark:border-gray-200 dark:border-\[#2A2D3A\]/g, 'border-gray-200 dark:border-[#2A2D3A]');
        content = content.replace(/bg-gray-100 dark:bg-gray-100 dark:bg-\[#1E1F26\]/g, 'bg-gray-100 dark:bg-[#1E1F26]');
        content = content.replace(/border-gray-200 dark:border-gray-200 dark:border-\[#1E1F26\]/g, 'border-gray-200 dark:border-[#1E1F26]');

        if (content !== orig) {
            fs.writeFileSync(fullPath, content, 'utf8');
        }
      }
    }
}

try {
  processDirectory(directoryPath);
  cleanupDirectory(directoryPath);
  console.log('Migration completed successfully!');
} catch (error) {
  console.error("Migration failed:", error);
}
