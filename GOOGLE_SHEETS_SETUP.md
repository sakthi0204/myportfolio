# Google Sheets Integration Setup Guide

## Overview
Your portfolio contact form now integrates with Google Sheets to automatically store all contact form submissions. This guide explains how to configure the integration.

## Required Google Sheets Columns
Your Google Sheet should have these columns in row 1 (headers):

| Column A | Column B | Column C | Column D | Column E |
|----------|----------|----------|----------|----------|
| Submitted At | Name | Email | Subject | Message |

## Step-by-Step Setup

### 1. Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "Portfolio Contact Forms"
4. Add the headers in row 1: `Submitted At`, `Name`, `Email`, `Subject`, `Message`
5. Copy the spreadsheet ID from the URL (the long string between `/d/` and `/edit`)

### 2. Create Google Service Account
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

4. Create Service Account:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Fill in service account details
   - Click "Create and Continue"
   - Skip role assignment for now
   - Click "Done"

5. Generate Service Account Key:
   - Click on the created service account
   - Go to "Keys" tab
   - Click "Add Key" > "Create New Key"
   - Choose "JSON" format
   - Download the JSON file

### 3. Share Google Sheet with Service Account
1. Open the JSON file you downloaded
2. Copy the `client_email` value (looks like: `your-service@project-name.iam.gserviceaccount.com`)
3. Go back to your Google Sheet
4. Click "Share" button
5. Add the service account email with "Editor" permission
6. Uncheck "Notify people" and click "Share"

### 4. Configure Environment Variables
In your Replit project, add these secrets in the "Secrets" tab:

#### Required Secrets:
1. **GOOGLE_SHEETS_SPREADSHEET_ID**
   - Value: The spreadsheet ID from step 1 (from the URL)

2. **GOOGLE_SHEETS_SERVICE_ACCOUNT_KEY**
   - Value: The entire contents of the JSON file from step 2 (copy and paste the whole JSON)

3. **GOOGLE_SHEETS_SHEET_NAME** (Optional)
   - Value: Name of the sheet tab (default: "Portfolio Contacts")
   - If your sheet tab has a different name, specify it here

### 5. Initialize Sheet Headers (One-time setup)
After configuring the environment variables:

1. Your application will restart automatically
2. Make a POST request to `/api/setup-sheets` to initialize headers
3. You can do this by running this command in the Shell:
   ```bash
   curl -X POST http://localhost:5000/api/setup-sheets
   ```
4. You should see a success message

### 6. Test the Integration
1. Go to your portfolio website
2. Fill out and submit the contact form
3. Check your Google Sheet - the submission should appear automatically

## Environment Variables Summary
```
GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id_here
GOOGLE_SHEETS_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"...complete_json_here..."}
GOOGLE_SHEETS_SHEET_NAME=Portfolio Contacts
```

## Troubleshooting

### Common Issues:
1. **"Google Sheets not configured"** - Check that all environment variables are set correctly
2. **Permission denied** - Ensure the service account email is shared with the Google Sheet
3. **Invalid JSON** - Make sure the service account key is valid JSON format
4. **Sheet not found** - Verify the spreadsheet ID and sheet name are correct

### Logs:
Check the console logs for detailed error messages. The application will continue to work even if Google Sheets integration fails - contacts will still be saved locally.

## Data Format
Each contact form submission will create a new row with:
- **Submitted At**: ISO timestamp of when the form was submitted
- **Name**: Contact's full name
- **Email**: Contact's email address
- **Subject**: Optional subject line (empty if not provided)
- **Message**: The contact message

## Security Notes
- Keep your service account key secure and never commit it to version control
- The service account only has access to the specific sheet you shared with it
- All data transmission is encrypted via HTTPS