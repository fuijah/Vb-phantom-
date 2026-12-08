
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const { paymentId, txid } = req.body || {};
  const apiKey = process.env.PI_API_KEY;

  if (!paymentId || !txid || !apiKey) {
    return res.status(400).json({
      error: "Missing payment ID, transaction ID or API key"
    });
  }

  try {
    const response = await fetch(
      `https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/complete`,
      {
        method: "POST",
        headers: {
          Authorization: `Key ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ txid })
      }
    );

    const result = await response.json();

    return res.status(response.status).json(result);

  } catch (error) {
    return res.status(500).json({
      error: "Pi payment completion failed"
    });
  }
}
