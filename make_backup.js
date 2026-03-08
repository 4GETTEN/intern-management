import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const BACKUP_DIR_NAME = 'nidhal backup';
const FILES_AND_FOLDERS_TO_BACKUP = [
  'src',
  'public',
  'index.html',
  'package.json',
  'vite.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  '.eslintrc.cjs',
  '.gitignore',
  'README.md'
];

const sourceDir = __dirname;
const destDir = path.join(sourceDir, BACKUP_DIR_NAME);

console.log(`Starting backup to: ${destDir}`);

// Create backup directory
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir);
} else {
  console.log('Backup directory exists, updating files...');
}

// Helper to copy recursively
function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  if (!exists) return;
  
  const stats = fs.statSync(src);
  const isDirectory = stats.isDirectory();

  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest);
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Execute backup
FILES_AND_FOLDERS_TO_BACKUP.forEach(item => {
    const srcPath = path.join(sourceDir, item);
    const destPath = path.join(destDir, item);
    
    if (fs.existsSync(srcPath)) {
        console.log(`Backing up: ${item}`);
        copyRecursiveSync(srcPath, destPath);
    }
});

console.log('✅ Backup "nidhal backup" created successfully!');