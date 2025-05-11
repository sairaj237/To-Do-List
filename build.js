import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function build() {
  try {
    // Install dependencies
    console.log('Installing dependencies...');
    await execAsync('npm install');

    // Build frontend
    console.log('Building frontend...');
    await execAsync('npm run build');

    console.log('Build completed successfully!');
  } catch (error) {
    console.error('Build failed:', error);
    process.exit(1);
  }
}

build(); 