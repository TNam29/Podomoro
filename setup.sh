#!/bin/bash

echo "========================================"
echo "Task Timer - Pomodoro App Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[OK] Node.js is installed"
node --version
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "[ERROR] npm is not installed!"
    exit 1
fi

echo "[OK] npm is installed"
npm --version
echo ""

echo "========================================"
echo "Installing dependencies..."
echo "This may take a few minutes..."
echo "========================================"
echo ""

npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "[ERROR] Installation failed!"
    echo "Trying with --legacy-peer-deps..."
    npm install --legacy-peer-deps
fi

if [ $? -ne 0 ]; then
    echo ""
    echo "[ERROR] Installation failed!"
    echo "Please check your internet connection and try again."
    exit 1
fi

echo ""
echo "========================================"
echo "Installation completed successfully!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Run: npm start"
echo "2. Scan QR code with Expo Go app"
echo "3. Or press 'w' for web, 'a' for Android, 'i' for iOS"
echo ""
echo "For detailed instructions, see SETUP.md"
echo ""
