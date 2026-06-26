# Gmail App Password Setup Guide

Follow these steps to configure Gmail SMTP for sending low stock alert emails.

## Step 1: Enable 2-Step Verification

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Under "Signing in to Google", click **2-Step Verification**
3. Follow the prompts to enable it (you'll need your phone)

[Open Google Account Security](https://myaccount.google.com/security)

## Step 2: Generate App Password

1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - You may need to sign in again
2. Under "Select app", choose **Mail**
3. Under "Select device", choose **Other (Custom name)**
4. Type **"Inventory System"** and click **Generate**
5. Google will show you a **16-character password** like: `xxxx xxxx xxxx xxxx`
6. **Copy this password** - you'll need it in the Settings section below

[Open App Passwords](https://myaccount.google.com/apppasswords)

### Important Notes

- The password will be shown with spaces (e.g., `xxxx xxxx xxxx xxxx`)
- You can enter it with or without spaces in the Settings page - the system will automatically remove spaces
- This is NOT your regular Gmail password - it's a special App Password for this application
- Keep it secure - anyone with this password can send emails from your Gmail account

## Configure Settings

In the **Settings** section below, configure:

1. **Sender Email**: Your Gmail address (e.g., `yourname@gmail.com`)
   - This is the email address that will appear as the "FROM" address

2. **Gmail App Password**: Paste the 16-character App Password you generated above
   - You can paste it with spaces (e.g., `xxxx xxxx xxxx xxxx`) or without (e.g., `xxxxxxxxxxxxxxxx`)
   - The system will automatically remove spaces

3. **Low Stock Alerts Enabled**: Toggle to enable/disable receiving alerts
   - Alerts will be sent to your **registered email address**

## Example Configuration

- **Sender Email**: `your-email@gmail.com` (example)
- **Gmail App Password**: `xxxx xxxx xxxx xxxx` (or `xxxxxxxxxxxxxxxx`) (example)
- **Low Stock Alerts Enabled**: ✅ Enabled
- **Alerts will be sent to**: Your registered email address

## Testing

After configuration, test by:
1. Creating an item with `quantity` ≤ `low_stock_threshold`
2. Or updating an item's quantity to be at/below threshold
3. Check your **registered email inbox** for the alert

## Troubleshooting

**Email not sending?**
- Verify 2-Step Verification is enabled on your Google account
- Check that the App Password is correct (try removing spaces if you pasted with spaces)
- Ensure Sender Email matches the Gmail account where you generated the App Password
- Make sure Low Stock Alerts Enabled is turned on
- Check that your registered email address is valid

