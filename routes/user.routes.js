const router = require("express").Router();
const pool = require("../config/database");
const { validateId } = require("../middleware/validate.middleware");
function validate(body, partial=false) {
  const errors=[];
  if (!partial || body.name !== undefined) if (typeof body.name !== "string" || !body.name.trim()) errors.push("name is required");
  if (!partial || body.email !== undefined) if (typeof body.email !== "string" || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(body.email)) errors.push("valid email is required");
  return errors;
}
router.get("/", async (req,res,next)=>{ try { const [r]=await pool.query("SELECT * FROM users ORDER BY id DESC"); res.json(r); } catch(e){next(e);} });
router.get("/:id",validateId,async(req,res,next)=>{try{const [r]=await pool.execute("SELECT * FROM users WHERE id=?",[req.recordId]);if(!r.length)return res.status(404).json({message:"User not found"});res.json(r[0]);}catch(e){next(e);}});
router.post("/",async(req,res,next)=>{const errors=validate(req.body);if(errors.length)return res.status(400).json({message:"Validation failed",errors});try{const [r]=await pool.execute("INSERT INTO users(name,email) VALUES(?,?)",[req.body.name.trim(),req.body.email.trim()]);const [rows]=await pool.execute("SELECT * FROM users WHERE id=?",[r.insertId]);res.status(201).json(rows[0]);}catch(e){next(e);}});
router.put("/:id",validateId,async(req,res,next)=>{const errors=validate(req.body,true);if(errors.length)return res.status(400).json({message:"Validation failed",errors});const fields=[],values=[];if(req.body.name!==undefined){fields.push("name=?");values.push(req.body.name.trim());}if(req.body.email!==undefined){fields.push("email=?");values.push(req.body.email.trim());}if(!fields.length)return res.status(400).json({message:"Provide name or email"});try{const [x]=await pool.execute("SELECT id FROM users WHERE id=?",[req.recordId]);if(!x.length)return res.status(404).json({message:"User not found"});values.push(req.recordId);await pool.execute(`UPDATE users SET ${fields.join(",")} WHERE id=?`,values);const [r]=await pool.execute("SELECT * FROM users WHERE id=?",[req.recordId]);res.json(r[0]);}catch(e){next(e);}});
router.delete("/:id",validateId,async(req,res,next)=>{try{const [r]=await pool.execute("DELETE FROM users WHERE id=?",[req.recordId]);if(!r.affectedRows)return res.status(404).json({message:"User not found"});res.json({message:"User deleted"});}catch(e){next(e);}});
module.exports=router;
