function notFound(req, res, next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}
function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ success:false, message:"Duplicate value. Check unique fields such as email." });
  if (err.code === "ER_NO_REFERENCED_ROW_2") return res.status(400).json({ success:false, message:"The category_id does not exist." });
  if (err.code === "ER_ROW_IS_REFERENCED_2") return res.status(409).json({ success:false, message:"This record is still referenced by another record." });
  res.status(500).json({ success:false, message:"Internal server error" });
}
module.exports = { notFound, errorHandler };
