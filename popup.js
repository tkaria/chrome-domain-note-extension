// Google Sheets configuration
// const SPREADSHEET_ID = '1nexDa-zmNCPmJmFnBrLWfnv7ZxtMhjvA';
const SPREADSHEET_ID = '1fJDMcB-IEGaH-GqSSkuc_Tu95bUyWEP3aUWj7aZ6Wbg';
const SHEET_NAME = 'Domains';

// Get current tab's domain and auto-fill
chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
  if (tabs[0] && tabs[0].url) {
    try {
      const url = new URL(tabs[0].url);
      const domain = url.hostname.replace('www.', '');
      if (domain && !domain.includes('chrome://') && !domain.includes('chrome-extension://')) {
        document.getElementById('domain').value = domain;
      }
    } catch (e) {
      // Invalid URL, leave empty
    }
  }
});

// Add button click handler
document.getElementById('addButton').addEventListener('click', async function() {
  const domain = document.getElementById('domain').value.trim();
  const potentialUse = document.getElementById('potentialUse').value.trim();
  const notes = document.getElementById('notes').value.trim();
  
  if (!domain) {
    showStatus('Please enter a domain name', 'error');
    return;
  }
  
  const button = document.getElementById('addButton');
  button.disabled = true;
  button.textContent = 'Adding...';
  
  try {
    // Get OAuth token
    const token = await getAuthToken();
    
    // Prepare the row data
    const currentDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
    
    const rowData = [
      domain,
      '', // Availability Status - leave empty
      '', // Registrar - leave empty
      '', // Registration/Renewal Date - leave empty
      '', // Price - leave empty
      '', // Priority/Rating - leave empty
      potentialUse,
      notes
    ];
    
    // Append to sheet
    await appendToSheet(token, rowData);
    
    showStatus('Domain added successfully!', 'success');
    
    // Clear form after 1.5 seconds
    setTimeout(() => {
      document.getElementById('domain').value = '';
      document.getElementById('potentialUse').value = '';
      document.getElementById('notes').value = '';
      button.disabled = false;
      button.textContent = 'Add to Sheet';
      
      // Re-fill domain from current tab
      chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (tabs[0] && tabs[0].url) {
          try {
            const url = new URL(tabs[0].url);
            const domain = url.hostname.replace('www.', '');
            if (domain && !domain.includes('chrome://') && !domain.includes('chrome-extension://')) {
              document.getElementById('domain').value = domain;
            }
          } catch (e) {
            // Invalid URL, leave empty
          }
        }
      });
    }, 1500);
    
  } catch (error) {
    console.error('Error adding domain:', error);
    showStatus('Error: ' + error.message, 'error');
    button.disabled = false;
    button.textContent = 'Add to Sheet';
  }
});

// Get OAuth token
function getAuthToken() {
  return new Promise((resolve, reject) => {
    chrome.identity.getAuthToken({ interactive: true }, function(token) {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else if (token) {
        resolve(token);
      } else {
        reject(new Error('Failed to get auth token'));
      }
    });
  });
}

// Append data to Google Sheet
async function appendToSheet(token, rowData) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${SHEET_NAME}!A:H:append?valueInputOption=USER_ENTERED`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values: [rowData]
    })
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error.message || 'Failed to add to sheet');
  }
  
  return await response.json();
}

// Show status message
function showStatus(message, type) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'status ' + type;
  status.style.display = 'block';
  
  if (type === 'success') {
    setTimeout(() => {
      status.style.display = 'none';
    }, 3000);
  }
}
