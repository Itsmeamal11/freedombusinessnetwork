const crypto = require("crypto");

// Authoritative server-side prices (in INR)
const PRICES = {
  1: 799, 2: 20000, 3: 999, 4: 1999, 5: 15000, 6: 2499, 7: 4999,
  8: 4999, 9: 999, 10: 999, 11: 999, 12: 1999, 13: 1999, 14: 1999,
  15: 499, 16: 299, 17: 599, 18: 1999, 19: 15000, 20: 15000,
  21: 999, 22: 6000, 23: 999, 24: 299, 26: 8280, 28: 5999, 32: 1999
};

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { courseIds, name, email, phone } = req.body || {};
  if (!Array.isArray(courseIds) || !courseIds.length) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const totalInr = courseIds.reduce((sum, id) => sum + (PRICES[id] || 0), 0);
  if (totalInr <= 0) return res.status(400).json({ error: "Invalid courses" });

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  const rpRes = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`
    },
    body: JSON.stringify({
      amount: totalInr * 100, // paise
      currency: "INR",
      receipt: "fbn_" + crypto.randomBytes(6).toString("hex"),
      notes: {
        buyer_name: name || "",
        buyer_email: email || "",
        buyer_phone: phone || "",
        courses: courseIds.join(",")
      }
    })
  });

  const order = await rpRes.json();
  if (!rpRes.ok) return res.status(500).json({ error: order.error?.description || "Razorpay error" });

  res.status(200).json({
    orderId: order.id,
    amount: order.amount,
    keyId
  });
};
