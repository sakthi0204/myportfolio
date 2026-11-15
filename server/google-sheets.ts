import { google } from 'googleapis';
import type { InsertContact } from '@shared/schema';

export interface GoogleSheetsConfig {
  spreadsheetId: string;
  sheetName: string;
  serviceAccountKey: string; // JSON string of the service account key
}

export class GoogleSheetsService {
  private sheets: any;
  private config: GoogleSheetsConfig;

  constructor(config: GoogleSheetsConfig) {
    this.config = config;
    
    try {
      const serviceAccountKey = JSON.parse(config.serviceAccountKey);
      
      const auth = new google.auth.GoogleAuth({
        credentials: serviceAccountKey,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      this.sheets = google.sheets({ version: 'v4', auth });
    } catch (error) {
      console.error('Failed to initialize Google Sheets service:', error);
      throw new Error('Invalid Google Sheets configuration');
    }
  }

  async appendContactToSheet(contact: InsertContact & { submittedAt: Date }): Promise<void> {
    try {
      const values = [
        [
          contact.submittedAt.toISOString(),
          contact.name,
          contact.email,
          contact.subject || '',
          contact.message,
        ]
      ];

      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.config.spreadsheetId,
        range: `${this.config.sheetName}!A:E`,
        valueInputOption: 'RAW',
        insertDataOption: 'INSERT_ROWS',
        resource: {
          values,
        },
      });

      console.log('Contact successfully added to Google Sheets');
    } catch (error) {
      console.error('Failed to append to Google Sheets:', error);
      throw new Error('Failed to save contact to Google Sheets');
    }
  }

  async initializeSheetHeaders(): Promise<void> {
    try {
      const headers = [
        ['Submitted At', 'Name', 'Email', 'Subject', 'Message']
      ];

      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.config.spreadsheetId,
        range: `${this.config.sheetName}!A1:E1`,
        valueInputOption: 'RAW',
        resource: {
          values: headers,
        },
      });

      console.log('Sheet headers initialized');
    } catch (error) {
      console.error('Failed to initialize sheet headers:', error);
      throw new Error('Failed to initialize Google Sheets headers');
    }
  }
}

// Helper function to create the service instance
export function createGoogleSheetsService(): GoogleSheetsService | null {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const sheetName = process.env.GOOGLE_SHEETS_SHEET_NAME || 'Portfolio Contacts';
  const serviceAccountKey = process.env.GOOGLE_SHEETS_SERVICE_ACCOUNT_KEY;

  if (!spreadsheetId || !serviceAccountKey) {
    console.log('Google Sheets configuration not found, skipping integration');
    return null;
  }

  try {
    return new GoogleSheetsService({
      spreadsheetId,
      sheetName,
      serviceAccountKey,
    });
  } catch (error) {
    console.error('Failed to create Google Sheets service:', error);
    return null;
  }
}