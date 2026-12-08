
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const { paymentId } = req.body || {};
  const apiKey = process.env.PI_API_KEY;

  if (!paymentId || !apiKey) {
    return res.status(400).json({
      error: "Missing payment ID or API key"
    });
  }

  try {
    const check = await fetch(
      `https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: {
          Authorization: `Key ${apiKey}`
        }
      }
    );

    if (!check.ok) {
      return res.status(check.status).json({
        error: "Unable to verify Pi payment"
      });
    }

    const payment = await check.json();

    if (Number(payment.amount) !== 5) {
      return res.status(400).json({
        error: "Premium payment must be 5 Pi"
      });
    }

    const approval = await fetch(
      `https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/approve`,
      {
        method: "POST",
        headers: {
          Authorization: `Key ${apiKey}`
        }
      }
    );

    const result = await approval.json();

    return res.status(approval.status).json(result);

  } catch (error) {
    return res.status(500).json({
      error: "Pi approval failed"
    });
  }
      }
        
