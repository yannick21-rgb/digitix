# Newsletter setup

The site form posts to `/api/subscribe`. The Vercel function forwards the email
to `NEWSLETTER_ENDPOINT` as JSON:

```json
{ "email": "person@example.com", "source": "/" }
```

1. Create a newsletter list or automation with a provider such as Buttondown,
   MailerLite, ConvertKit, Loops, or a Zapier/Make webhook.
2. If the provider's native API does not accept this JSON shape, create a
   Zapier/Make webhook that receives the JSON and adds the email to the list.
   Use that webhook URL as `NEWSLETTER_ENDPOINT`.
3. In Vercel, open the project → Settings → Environment Variables and add:
   - `NEWSLETTER_ENDPOINT` = the webhook/API URL
   - `NEWSLETTER_AUTH` = optional bearer token, if the provider needs one
4. Redeploy the site.
5. Test with a real email address. Check that the provider receives it and that
   any double opt-in confirmation arrives.
6. When a new collection is published, send a broadcast to the list from the
   newsletter provider. That is the notification for new collections.

Until `NEWSLETTER_ENDPOINT` is set, the form returns a clear “not connected”
message instead of pretending the subscription worked.

# Analytics

The consent banner loads Vercel Web Analytics only after “Accept analytics”.
Enable Web Analytics in the Vercel project dashboard if it is not already on.
You can also set `plausible` or `goatcounter` in `consent.js` if you prefer
another provider.
