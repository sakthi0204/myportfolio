# Zoho Sheet Contact Storage

The contact form can append each submission to the Zoho Sheet workbook provided
for this portfolio. The app uses Zoho's API from the server; do not put OAuth
credentials in frontend code or commit them to the repository.

## 1. Prepare the worksheet

In the workbook, choose the worksheet tab where contacts should be saved. Set
these exact column headers in row 1:

| Submitted At | Name | Email | Subject | Message |
| --- | --- | --- | --- | --- |

## 2. Create Zoho OAuth credentials

1. Sign in to the Zoho account that can edit the workbook and open the
   [Zoho API Console](https://api-console.zoho.in/).
2. Register a **Server-based Application**. Use an HTTPS redirect URL you
   control, as required by the API Console.
3. Generate an authorization grant for the scope `ZohoSheet.dataAPI.UPDATE`,
   authorizing the same Zoho account that owns or can edit the workbook. Request
   offline access (`access_type=offline`) and consent so Zoho returns a refresh
   token. Exchange the one-time authorization code at
   `https://accounts.zoho.in/oauth/v2/token` with `grant_type=authorization_code`,
   the client ID, client secret, and the same redirect URI registered in the API
   Console. Store the resulting client ID, client secret, and refresh token as
   deployment secrets.

Zoho's official references:

- [Add records to a worksheet](https://www.zoho.com/sheet/help/api/v2/add-records.html)
- [Zoho OAuth web-server app token flow](https://www.zoho.com/developer/oauth/web-server-apps/get-access-token.html)
- [Zoho Sheet API domains](https://www.zoho.com/sheet/help/api/v2/api_domain.html)

## 3. Set server environment variables

Add these in your hosting provider's environment/secrets settings:

```env
ZOHO_SHEET_CLIENT_ID=your_client_id
ZOHO_SHEET_CLIENT_SECRET=your_client_secret
ZOHO_SHEET_REFRESH_TOKEN=your_refresh_token
ZOHO_SHEET_WORKSHEET_NAME=Sheet1
```

Replace `Sheet1` with the exact worksheet tab name you prepared. The workbook
resource ID defaults to the ID from the provided Zoho link. If you use another
workbook, set `ZOHO_SHEET_RESOURCE_ID` to its ID. Restart or redeploy the app
after adding secrets.

When configured, each contact is sent to Zoho Sheet as a new row. If Zoho is
not configured, the form continues to save contacts locally and use any other
configured integrations. Zoho API errors are logged by the server.
