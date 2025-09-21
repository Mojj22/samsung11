#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Samsung Galaxy Store App...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js from https://nodejs.org/');
  process.exit(1);
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm version: ${npmVersion}`);
} catch (error) {
  console.error('❌ npm is not installed. Please install npm.');
  process.exit(1);
}

// Install Expo CLI if not already installed
try {
  execSync('expo --version', { encoding: 'utf8' });
  console.log('✅ Expo CLI is already installed');
} catch (error) {
  console.log('📦 Installing Expo CLI...');
  try {
    execSync('npm install -g @expo/cli', { stdio: 'inherit' });
    console.log('✅ Expo CLI installed successfully');
  } catch (installError) {
    console.error('❌ Failed to install Expo CLI. Please install manually: npm install -g @expo/cli');
    process.exit(1);
  }
}

// Install project dependencies
console.log('\n📦 Installing project dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies. Please run: npm install');
  process.exit(1);
}

// Create placeholder asset files
console.log('\n🎨 Creating placeholder assets...');

const assetsDir = path.join(__dirname, 'assets');
const fontsDir = path.join(assetsDir, 'fonts');
const imagesDir = path.join(assetsDir, 'images');

// Create directories if they don't exist
[assetsDir, fontsDir, imagesDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Create placeholder files
const placeholderFiles = [
  'assets/icon.png',
  'assets/adaptive-icon.png',
  'assets/favicon.png',
  'assets/splash.png',
];

placeholderFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    // Create a simple placeholder text file
    const placeholderContent = `# Placeholder for ${file}
# Replace this file with the actual image asset
# See assets/images/README.md for specifications`;
    fs.writeFileSync(filePath.replace('.png', '.txt'), placeholderContent);
  }
});

console.log('✅ Placeholder assets created');

// Display next steps
console.log('\n🎉 Setup completed successfully!\n');
console.log('📋 Next Steps:');
console.log('1. Add actual image assets to the assets/ directory');
console.log('2. Add Samsung fonts to assets/fonts/ directory');
console.log('3. Run "npm start" to start the development server');
console.log('4. Install Expo Go app on your mobile device');
console.log('5. Scan the QR code to run the app on your device\n');

console.log('📱 Available Commands:');
console.log('• npm start          - Start the development server');
console.log('• npm run ios        - Run on iOS simulator (macOS only)');
console.log('• npm run android    - Run on Android emulator');
console.log('• npm run web        - Run in web browser\n');

console.log('📚 Documentation:');
console.log('• README.md          - Complete setup and usage guide');
console.log('• assets/README.md   - Asset requirements and specifications\n');

console.log('🌟 Features:');
console.log('• 3D product visualization with Three.js');
console.log('• Cross-platform (iOS & Android)');
console.log('• Premium Samsung-inspired design');
console.log('• Advanced search and filtering');
console.log('• Customer service integration');
console.log('• Haptic feedback and animations\n');

console.log('Happy coding! 🚀');
