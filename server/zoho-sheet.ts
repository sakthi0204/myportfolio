import type { InsertContact } from '@shared/schema';

const defaultResourceId = '69eji45d6d14c6c0a4e0490013fbc13808238';
const accountsUrl = 'https://accounts.zoho.in/oauth/v2/token';
const addRecordsUrl = 'https://sheet.zoho.in/api/v2/addrecords';

interface ZohoSheetConfig {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  resourceId: string;
  worksheetName: string;
}

interface ZohoTokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
}

interface ZohoAddRecordsResponse {
  status?: string;
  code?: string;
  message?: string;
}

export class ZohoSheetService {
  private accessToken: string | null = null;
  private tokenExpiresAt = 0;
  private tokenRequest: Promise<string> | null = null;

  constructor(private readonly config: ZohoSheetConfig) {}

  async appendContactToSheet(
    contact: InsertContact & { submittedAt: Date }
  ): Promise<void> {
    const form = new URLSearchParams({
      resource_id: this.config.resourceId,
      worksheet_name: this.config.worksheetName,
      header_row: '1',
      json_data: JSON.stringify([{
        'Submitted At': contact.submittedAt.toISOString(),
        Name: contact.name,
        Email: contact.email,
        Subject: contact.subject || '',
        Message: contact.message,
      }]),
    });

    const response = await fetch(addRecordsUrl, {
      method: 'POST',
      headers: {
        Authorization: `Zoho-oauthtoken ${await this.getAccessToken()}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: form,
    });
    const result = await response.json() as ZohoAddRecordsResponse;

    if (!response.ok || result.status !== 'success') {
      const reason = result.message || result.code || `HTTP ${response.status}`;
      throw new Error(`Zoho Sheet rejected the contact row: ${reason}`);
    }
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiresAt) {
      return this.accessToken;
    }

    if (!this.tokenRequest) {
      this.tokenRequest = this.refreshAccessToken();
    }

    try {
      return await this.tokenRequest;
    } finally {
      this.tokenRequest = null;
    }
  }

  private async refreshAccessToken(): Promise<string> {
    const form = new URLSearchParams({
      refresh_token: this.config.refreshToken,
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      grant_type: 'refresh_token',
    });
    const response = await fetch(accountsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
    });
    const result = await response.json() as ZohoTokenResponse;

    if (!response.ok || !result.access_token) {
      throw new Error(`Zoho OAuth token refresh failed: ${result.error || `HTTP ${response.status}`}`);
    }

    this.accessToken = result.access_token;
    this.tokenExpiresAt = Date.now() + Math.max((result.expires_in || 3600) - 60, 0) * 1000;
    return this.accessToken;
  }
}

export function createZohoSheetService(): ZohoSheetService | null {
  const clientId = process.env.ZOHO_SHEET_CLIENT_ID;
  const clientSecret = process.env.ZOHO_SHEET_CLIENT_SECRET;
  const refreshToken = process.env.ZOHO_SHEET_REFRESH_TOKEN;
  const worksheetName = process.env.ZOHO_SHEET_WORKSHEET_NAME;
  if (!clientId || !clientSecret || !refreshToken || !worksheetName) {
    const missingSettings = [
      ...(!clientId ? ['ZOHO_SHEET_CLIENT_ID'] : []),
      ...(!clientSecret ? ['ZOHO_SHEET_CLIENT_SECRET'] : []),
      ...(!refreshToken ? ['ZOHO_SHEET_REFRESH_TOKEN'] : []),
      ...(!worksheetName ? ['ZOHO_SHEET_WORKSHEET_NAME'] : []),
    ];
    console.log(`Zoho Sheet integration disabled; missing settings: ${missingSettings.join(', ')}`);
    return null;
  }

  return new ZohoSheetService({
    clientId,
    clientSecret,
    refreshToken,
    resourceId: process.env.ZOHO_SHEET_RESOURCE_ID || defaultResourceId,
    worksheetName,
  });
}
