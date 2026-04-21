import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'src');

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      
      content = content.replace(/className="([^"]*)text-\[#F5F5F7\]([^"]*)"/g, (match, prefix, suffix) => {
        if (
          prefix.includes('bg-[') || prefix.includes('bg-indigo-') || prefix.includes('bg-gradient-') ||
          suffix.includes('bg-[') || suffix.includes('bg-indigo-') || suffix.includes('bg-[') ||
          prefix.includes('bg-green-') || suffix.includes('bg-green-') ||
          prefix.includes('bg-red-') || suffix.includes('bg-red-') ||
          prefix.includes('bg-[#FF6A3D]') || suffix.includes('bg-[#FF6A3D]')
        ) {
          return match;
        }
        return `className="${prefix}text-gray-900 dark:text-[#F5F5F7]${suffix}"`;
      });
      // also replace the hover states that were text-[#F5F5F7]
      content = content.replace(/hover:text-\[#F5F5F7\]/g, 'hover:text-gray-900 dark:hover:text-[#F5F5F7]');

      // Fix for text-white on labels, span tag not matching className="..." perfectly if they spanned multiple lines
      // But we will skip. Just basic is fine.

      // Also there was text-[#A1A1AA] hover:text-white in Sidebar
      content = content.replace(/hover:text-white([^:]+)/g, 'hover:text-gray-900 dark:hover:text-white$1');

      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

try {
  processDirectory(directoryPath);
  console.log('Migration 2 completed successfully!');
} catch (error) {
  console.error("Migration failed:", error);
}
