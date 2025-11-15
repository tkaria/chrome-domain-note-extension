# Domain Portfolio Manager - Chrome Extension

A Chrome extension to quickly add domains to your Google Sheets portfolio.

## Setup Instructions

### Step 1: Configure Your Client ID

You mentioned you already created credentials. You'll need to update the `manifest.json` file:

1. Open `manifest.json`
2. Find the line: `"client_id": "YOUR_CLIENT_ID_HERE.apps.googleusercontent.com"`
3. Replace `YOUR_CLIENT_ID_HERE` with your actual Client ID from Google Cloud Console

Your Client ID should look something like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`

### Step 2: Verify Your Google Cloud Console Settings

Make sure your OAuth 2.0 Client has:
- **Application type**: Chrome Extension
- **Item ID**: You'll get this after loading the extension (see Step 3)
- **Authorized JavaScript origins**: Not needed for Chrome extensions
- **Authorized redirect URIs**: Not needed for Chrome extensions

### Step 3: Load the Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `domain-extension` folder
5. Copy the Extension ID that appears under the extension name
6. Go back to Google Cloud Console → Your OAuth Client → Update the "Item ID" field with this Extension ID

### Step 4: Enable the Google Sheets API

In Google Cloud Console:
1. Go to "APIs & Services" → "Library"
2. Search for "Google Sheets API"
3. Click "Enable"

### Step 5: Test the Extension

1. Click the extension icon in Chrome
2. It should auto-fill the current page's domain
3. Fill in "Potential Use" and "Notes"
4. Click "Add to Sheet"
5. You may be prompted to authorize the extension on first use

## Features

- 🔍 Auto-detects domain from current browser tab
- 📝 Simple form with just domain, potential use, and notes
- ✅ Directly writes to your Google Sheet (ID: nexDa-zmNCPmJmFnBrLWfnv7ZxtMhjvA)
- 🎨 Clean, modern interface
- ⚡ Fast and lightweight

## Troubleshooting

**"Error: Failed to get auth token"**
- Make sure your Client ID is correctly configured in manifest.json
- Verify the Extension ID matches in Google Cloud Console
- Check that Google Sheets API is enabled

**"Error: Failed to add to sheet"**
- Verify the spreadsheet ID is correct
- Make sure the sheet is named "Domains"
- Check that you have edit permissions on the sheet

**Extension not showing up**
- Make sure Developer mode is enabled in chrome://extensions/
- Try reloading the extension after making changes

## Files Included

- `manifest.json` - Extension configuration
- `popup.html` - Extension popup interface
- `popup.js` - Main functionality and Google Sheets API integration
- `icon16.png`, `icon48.png`, `icon128.png` - Extension icons
- `README.md` - This file

## Notes

- The extension writes to columns A-H of your sheet
- Empty fields (status, registrar, date, price, priority) are left blank for you to fill later
- The form clears automatically after successful submission
