# Email Notifications

The portfolio uses SendGrid to email you whenever someone submits the contact
form. Notifications are sent to `sakthiprakash@zohomail.in` by default, using
that address as the sender. The visitor's email is set as `Reply-To`, so you can
reply directly to them.

## Required setup

1. Create a SendGrid API key with Mail Send permission.
2. Verify `sakthiprakash@zohomail.in` as a sender in SendGrid.
3. Set `SENDGRID_API_KEY` in your deployment environment (or local `.env`):

   ```env
   SENDGRID_API_KEY=your_sendgrid_api_key
   ```

The code defaults `FROM_EMAIL` and `TO_EMAIL` to `sakthiprakash@zohomail.in`.
You can optionally override either using environment variables:

```env
FROM_EMAIL=sakthiprakash@zohomail.in
TO_EMAIL=sakthiprakash@zohomail.in
```

Do not commit the SendGrid API key. Contact form messages continue to be saved
even when email delivery is not configured; configure the key and verified
sender to enable notifications.
