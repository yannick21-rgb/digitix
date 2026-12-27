module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  var body = req.body || {};
  var email = String(body.email || "").trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return res.status(400).json({ ok: false, error: "invalid_email" });
  }

  var endpoint = process.env.NEWSLETTER_ENDPOINT;
  if (!endpoint) {
    return res.status(503).json({
      ok: false,
      error: "not_configured",
      message: "Newsletter endpoint is not set."
    });
  }

  try {
    var headers = { "Content-Type": "application/json" };
    if (process.env.NEWSLETTER_AUTH) {
      headers.Authorization = "Bearer " + process.env.NEWSLETTER_AUTH;
    }

    var response = await fetch(endpoint, {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        email: email,
        source: String(body.source || "website").slice(0, 200)
      })
    });

    if (!response.ok) {
      return res.status(502).json({ ok: false, error: "provider_error" });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(502).json({ ok: false, error: "provider_unreachable" });
  }
};
