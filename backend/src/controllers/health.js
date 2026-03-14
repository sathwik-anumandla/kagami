export async function healthCheck(req, res) {
  res.status(200).json({
    status: "ok",
    service: "kagami-backend",
    timestamp: new Date().toISOString()
  });
}