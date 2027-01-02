import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebasePath = path.join(__dirname, 'src/firebase.js');

try {
  const code = fs.readFileSync(firebasePath, 'utf8');
  console.log('File read OK, length:', code.length);
  console.log('Contains import.meta.env:', code.includes('import.meta.env'));

  // Check for hardcoded Firebase API keys (pattern: AIza followed by 35 chars)
  const hasHardcodedKey = /AIza[0-9A-Za-z\-_]{35}/.test(code);
  console.log('Contains hardcoded apiKey:', hasHardcodedKey);

  let passed = true;

  if (!code.includes('import.meta.env')) {
    console.error('ERROR: firebase.js does not use import.meta.env for configuration');
    passed = false;
  }

  if (hasHardcodedKey) {
    console.error('ERROR: firebase.js contains hardcoded API keys');
    passed = false;
  }

  if (passed) {
    console.log('Validation passed!');
  } else {
    process.exit(1);
  }
} catch (err) {
  console.error('ERROR: Failed to read firebase.js:', err.message);
  process.exit(1);
}