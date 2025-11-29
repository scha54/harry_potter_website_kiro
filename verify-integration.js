#!/usr/bin/env node

/**
 * Integration Verification Script
 * Verifies that all required files exist and are properly structured
 */

import { existsSync, readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const REQUIRED_FILES = {
  html: ['index.html'],
  css: [
    'css/reset.css',
    'css/variables.css',
    'css/layout.css',
    'css/components.css',
    'css/animations.css'
  ],
  js: [
    'js/data.js',
    'js/CardRenderer.js',
    'js/PopupManager.js',
    'js/EventHandler.js',
    'js/AccessibilityManager.js',
    'js/main.js'
  ],
  config: [
    'package.json',
    'vitest.config.js'
  ],
  tests: [
    'tests/test-utils.js',
    'tests/README.md',
    'tests/SETUP.md',
    'tests/MANUAL_TESTING_CHECKLIST.md',
    'tests/BROWSER_COMPATIBILITY.md',
    'tests/INTEGRATION_SUMMARY.md'
  ]
};

const REQUIRED_CONTENT = {
  'index.html': [
    '<!DOCTYPE html>',
    'lang="en"',
    'viewport',
    'character-cards-container',
    'popup',
    'role="dialog"',
    'aria-modal="true"',
    'aria-live',
    'type="module"'
  ],
  'css/variables.css': [
    '--color-gryffindor',
    '--color-slytherin',
    '--color-ravenclaw',
    '--color-hufflepuff'
  ],
  'css/layout.css': [
    'grid-template-columns',
    '@media',
    '768px',
    '1024px'
  ],
  'css/animations.css': [
    '@keyframes',
    'prefers-reduced-motion',
    'will-change'
  ],
  'js/data.js': [
    'export',
    'Harry Potter',
    'Hermione Granger',
    'validate'
  ],
  'js/main.js': [
    'import',
    'CardRenderer',
    'PopupManager',
    'EventHandler',
    'AccessibilityManager'
  ]
};

let errors = 0;
let warnings = 0;

console.log('🔍 Verifying Integration...\n');

// Check file existence
console.log('📁 Checking Required Files...');
for (const [category, files] of Object.entries(REQUIRED_FILES)) {
  console.log(`\n  ${category.toUpperCase()}:`);
  for (const file of files) {
    if (existsSync(file)) {
      console.log(`    ✅ ${file}`);
    } else {
      console.log(`    ❌ ${file} - MISSING`);
      errors++;
    }
  }
}

// Check file content
console.log('\n\n📝 Checking File Content...');
for (const [file, requiredContent] of Object.entries(REQUIRED_CONTENT)) {
  if (!existsSync(file)) {
    continue; // Already reported as missing
  }
  
  console.log(`\n  ${file}:`);
  const content = readFileSync(file, 'utf-8');
  
  for (const required of requiredContent) {
    if (content.includes(required)) {
      console.log(`    ✅ Contains: ${required}`);
    } else {
      console.log(`    ⚠️  Missing: ${required}`);
      warnings++;
    }
  }
}

// Check character images
console.log('\n\n🖼️  Checking Character Images...');
if (existsSync('images/characters')) {
  const files = readdirSync('images/characters');
  const imageFiles = files.filter(f => 
    f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.jpeg')
  );
  
  console.log(`  Found ${imageFiles.length} image files`);
  
  if (imageFiles.length >= 8) {
    console.log(`  ✅ At least 8 character images present`);
    imageFiles.forEach(img => console.log(`    - ${img}`));
  } else {
    console.log(`  ⚠️  Only ${imageFiles.length} images found (need at least 8)`);
    warnings++;
  }
} else {
  console.log('  ❌ images/characters directory not found');
  errors++;
}

// Check test files
console.log('\n\n🧪 Checking Test Files...');
const testDirs = ['tests/properties', 'tests/integration'];
for (const dir of testDirs) {
  if (existsSync(dir)) {
    const files = readdirSync(dir).filter(f => f.endsWith('.test.js'));
    console.log(`  ${dir}: ${files.length} test files`);
    files.forEach(f => console.log(`    - ${f}`));
  } else {
    console.log(`  ⚠️  ${dir} not found`);
    warnings++;
  }
}

// Summary
console.log('\n\n' + '='.repeat(50));
console.log('📊 VERIFICATION SUMMARY');
console.log('='.repeat(50));

if (errors === 0 && warnings === 0) {
  console.log('✅ All checks passed! Integration is complete.');
  console.log('\n🚀 Next Steps:');
  console.log('   1. Run automated tests: npm test');
  console.log('   2. Open index.html in a browser');
  console.log('   3. Follow manual testing checklist');
  console.log('   4. Test in multiple browsers');
  process.exit(0);
} else {
  if (errors > 0) {
    console.log(`❌ ${errors} error(s) found`);
  }
  if (warnings > 0) {
    console.log(`⚠️  ${warnings} warning(s) found`);
  }
  console.log('\n⚠️  Please address the issues above before proceeding.');
  process.exit(1);
}
