require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const path = require("path");
const fs = require("fs");
const axios = require("axios");
const FormData = require("form-data");
const { SitemapStream, streamToPromise } = require("sitemap");
const { Readable } = require("stream");
const sanitizeHtml = require("sanitize-html");
const PORT = process.env.PORT || 5000;
const app = express();

// ================= CORS =================
const allowedOrigins = [
  "http://localhost:5173",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

// ================= STATIC FILES =================
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// ================= DB CONNECTION =================
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

db.query("SELECT 1", (err) => {
  if (err) console.log("❌ DB ERROR:", err);
  else console.log("✅ DB Connected Stable");
});

// ================= MULTER =================
// Multer is only used as a temp buffer before uploading to Hostinger
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, "public/uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, unique);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only images are allowed"));
  },
});

// ================= HELPER: Upload file to Hostinger =================
// Uploads temp file to upload.php, returns full HTTPS URL, cleans up temp file
const uploadToHostinger = async (tempFilePath) => {
  try {
    const formData = new FormData();
    formData.append("file", fs.createReadStream(tempFilePath));

    const response = await axios.post(
      "https://www.alliancemgt.org/upload.php",
      formData,
      { headers: formData.getHeaders() }
    );

    return response.data.url; // full HTTPS URL from Hostinger
  } finally {
    // Always clean up the temp file, whether upload succeeded or failed
    try {
      if (fs.existsSync(tempFilePath)) fs.unlinkSync(tempFilePath);
    } catch (_) { }
  }
};

// ================= HELPER: Normalize image URL =================
const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  return String(imagePath);
};

// ================= SEO / AEO / GEO DATA =================
// `blogs.seoData` is one LONGTEXT column holding a single JSON object
// with every SEO/AEO/GEO/author/link/social field the admin panel's
// "SEO Optimization" studio collects. It is optional — a row with
// seoData = NULL is a perfectly valid, fully-functional blog post,
// which is what keeps every post created before this feature existed
// working with zero changes. Shape (all keys optional, admin fills in
// only what applies):
//
// {
//   seo:      { seoTitle, focusKeyword, secondaryKeywords[], longTailKeywords[], canonicalUrl, robots },
//   aeo:      { primaryQuestion, shortAnswer, faqs: [{ id, q, a }] },
//   geo:      { entity, locations[], topics[], keyFacts: [{ id, label, value }] },
//   author:   { name, role, bio, image, reviewerName, reviewerRole, publishedDate, updatedDate, reviewDate },
//   localSeo: { primaryLocation, secondaryLocations[], nearbyLocations[], localKeywords[] },
//   links:    { internal: [{ id, anchor, url, type }], external: [{ id, anchor, url, source, description, rel }] },
//   image:    { alt, title, caption, description },
//   social:   { ogTitle, ogDescription, ogImage, twitterTitle, twitterDescription, twitterImage, twitterCard },
//   intent:   { searchIntent, audience[] },
//   schema:   { generateFaqSchema, generateBreadcrumbSchema },
// }
//
// Nothing here is invented or auto-filled on the server — every value
// is exactly what the admin typed into the panel, or is absent.

/** Parse a stored seoData string back into an object. Never throws —
 *  a corrupt or missing value quietly becomes null so the rest of the
 *  post still loads and renders normally. */
const parseSeoData = (raw) => {
  if (!raw) return null;
  if (typeof raw === "object") return raw; // already parsed
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (_) {
    return null;
  }
};

/** Attach a parsed `seo` object to a blog row for API responses.
 *  The raw seoData JSON string is dropped from the response — callers
 *  use the already-parsed `seo` object instead of re-parsing it. */
const withParsedSeo = (row) => {
  const { seoData, ...rest } = row;
  return { ...rest, seo: parseSeoData(seoData) };
};

/** Drop any URL field that isn't a safe http(s)/relative URL, in place. */
const cleanUrlField = (obj, key) => {
  if (obj && typeof obj[key] === "string" && obj[key] && !isSafeUrl(obj[key])) {
    delete obj[key];
  }
};

/** Deep-validate the parts of seoData that carry URLs or enum values.
 *  This runs server-side regardless of what the admin UI already
 *  checked, because the API itself — not just the browser form — is
 *  the actual trust boundary. Unsafe fields are dropped rather than
 *  causing the whole save to fail, so one bad entry cannot block an
 *  otherwise-valid save. */
const sanitizeSeoObject = (obj) => {
  if (obj.seo && typeof obj.seo === "object") {
    cleanUrlField(obj.seo, "canonicalUrl");
    if (obj.seo.robots && !ALLOWED_ROBOTS.has(obj.seo.robots)) {
      obj.seo.robots = "index, follow";
    }
  }
  if (obj.social && typeof obj.social === "object") {
    cleanUrlField(obj.social, "ogImage");
    cleanUrlField(obj.social, "twitterImage");
  }
  if (obj.author && typeof obj.author === "object") {
    cleanUrlField(obj.author, "image");
  }
  if (obj.links && typeof obj.links === "object") {
    if (Array.isArray(obj.links.internal)) {
      obj.links.internal = obj.links.internal.filter((l) => l && isSafeUrl(l.url));
    }
    if (Array.isArray(obj.links.external)) {
      obj.links.external = obj.links.external
        .filter((l) => l && isSafeUrl(l.url))
        .map((l) => ({
          ...l,
          rel: ["follow", "nofollow", "sponsored", "ugc"].includes(l.rel) ? l.rel : "follow",
        }));
    }
  }
  return obj;
};

/** Reject anything that isn't a plain object before it is stringified
 *  and stored, so a malformed request body cannot corrupt the column. */
const serializeSeoData = (value) => {
  if (value === undefined || value === null || value === "") return null;
  let obj = value;
  if (typeof value === "string") {
    try {
      obj = JSON.parse(value);
    } catch (_) {
      return null; // ignore unparsable input rather than storing garbage
    }
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
  try {
    return JSON.stringify(sanitizeSeoObject(obj));
  } catch (_) {
    return null;
  }
};

// ================= HTML SANITIZATION (XSS PREVENTION) =================
// Blog content comes from the Tiptap editor, but the API accepts raw
// HTML in the request body — anyone with a valid admin token (or a
// stolen one) could otherwise post <script> tags or event-handler
// attributes directly. This allow-list matches exactly what the
// Tiptap toolbar in BlogEditor.jsx can produce, so nothing a real
// admin builds in the editor is stripped.
const sanitizeBlogHtml = (html) =>
  sanitizeHtml(String(html || ""), {
    allowedTags: [
      "h1", "h2", "h3", "p", "br", "hr",
      "strong", "b", "em", "i", "u", "s", "strike", "del", "mark", "code", "pre",
      "ul", "ol", "li", "blockquote", "a", "img",
      "table", "thead", "tbody", "tr", "th", "td", "span",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      span: ["style"], // Tiptap text-align uses inline style on span/p
      p: ["style"],
      h1: ["style"], h2: ["style"], h3: ["style"],
      "*": ["class"],
    },
    // Only inline style this content ever needs is text-align.
    allowedStyles: {
      "*": { "text-align": [/^left$/, /^center$/, /^right$/, /^justify$/] },
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
    },
  });

// ================= URL VALIDATION =================
// Used for canonical URLs, OG/Twitter image URLs, and internal /
// external link URLs entered in the SEO studio. Blocks javascript:,
// data:, vbscript: and similar script-executing schemes; allows
// normal http(s) links and site-relative paths ("/blog/...", "#faq").
const isSafeUrl = (url) => {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (_) {
    return false;
  }
};

const ALLOWED_ROBOTS = new Set([
  "index, follow",
  "noindex, follow",
  "index, nofollow",
  "noindex, nofollow",
]);

// ================= JWT MIDDLEWARE =================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(403).json({ success: false, message: "No token provided" });

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err)
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    req.user = decoded;
    next();
  });
};

app.use((req, res, next) => {
  if (
    process.env.NODE_ENV === "production" &&
    req.headers["x-forwarded-proto"] &&
    req.headers["x-forwarded-proto"] !== "https"
  ) {
    return res.redirect("https://" + req.headers.host + req.url);
  }
  next();
});

// ================= ROOT =================
app.get("/", (req, res) => {
  res.send("🚀 Alliance college of hotel management Backend is Working!");
});

// ================= LOGIN =================
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: "Email and password required" });

  db.query("SELECT * FROM admins WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (result.length === 0)
      return res.status(401).json({ success: false, message: "Invalid credentials" });

    const user = result[0];
    const isHashed = user.password.startsWith("$2b$") || user.password.startsWith("$2a$");
    const passwordMatch = isHashed
      ? await bcrypt.compare(password, user.password)
      : password === user.password;

    if (!passwordMatch)
      return res.status(401).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.json({ success: true, token });
  });
});

// ================= CREATE BLOG =================
app.post("/api/blogs", verifyToken, upload.single("image"), async (req, res) => {
  try {
    // ---- Server-side validation (defense in depth — the admin form
    // already requires these, but the API must not trust the client) ----
    const title = String(req.body.title || "").trim();
    const permalink = String(req.body.permalink || "").trim();
    const category = String(req.body.category || "").trim();
    if (!title || !permalink || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, permalink and category are required.",
      });
    }

    let imageUrl = null;

    if (req.file) {
      // Upload temp file to Hostinger, get back full HTTPS URL
      imageUrl = await uploadToHostinger(req.file.path);
    }

    const seoData = serializeSeoData(req.body.seoData);
    const description = sanitizeBlogHtml(req.body.description);

    const sql = `
      INSERT INTO blogs
      (title, permalink, metaDescription, description, category, image, keywords, status, seoData, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        title,
        permalink,
        req.body.metaDescription,
        description,
        category,
        imageUrl,
        req.body.keywords,
        req.body.status,
        seoData,
        new Date(),
        new Date(),
      ],
      (err) => {
        // if (err) {
        //   console.error("DB error creating blog:", err);
        //   return res.status(500).json({ success: false, message: "Failed to create blog" });
        // }
        if (err) {
          console.error("DB error creating blog:", err);

          return res.status(500).json({
            success: false,
            error: err.message,
            sqlError: err,
          });
        }
        res.json({ success: true, message: "Blog created" });
      }
    );
  } catch (err) {
    console.error("Error creating blog:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ================= GET PUBLIC BLOGS =================
app.get("/api/blogs", (req, res) => {
  db.query("SELECT * FROM blogs WHERE status = 'published' ORDER BY createdAt DESC", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch blogs" });

    const blogs = results.map((blog) => ({
      ...withParsedSeo(blog),
      image: getImageUrl(blog.image),
    }));

    res.json(blogs);
  });
});

// ================= GET ALL BLOGS (ADMIN) =================
app.get("/api/admin/blogs", verifyToken, (req, res) => {
  db.query("SELECT * FROM blogs ORDER BY createdAt DESC", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch blogs" });

    const blogs = results.map((blog) => ({
      ...withParsedSeo(blog),
      image: getImageUrl(blog.image),
    }));

    res.json(blogs);
  });
});

// ================= GET SINGLE BLOG BY SLUG =================
app.use("/api/blog", (req, res) => {
  const slug = req.path.replace(/^\//, "");
  if (!slug)
    return res.status(404).json({ success: false, message: "No slug provided" });

  db.query("SELECT * FROM blogs WHERE permalink = ?", [slug], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (result.length === 0)
      return res.status(404).json({ success: false, message: "Blog not found" });

    const blog = { ...withParsedSeo(result[0]), image: getImageUrl(result[0].image) };
    res.json(blog);
  });
});

// ================= UPDATE BLOG =================
app.put("/api/blogs/:id", verifyToken, upload.single("image"), async (req, res) => {
  const { id } = req.params;
  const {
    title,
    permalink,
    metaDescription,
    description,
    category,
    keywords,
    status,
    existingImage, // ✅ sent by frontend when no new file is chosen — preserve current image
  } = req.body;

  if (!String(title || "").trim() || !String(permalink || "").trim() || !String(category || "").trim()) {
    return res.status(400).json({
      success: false,
      message: "Title, permalink and category are required.",
    });
  }

  try {
    let imageUrl;

    if (req.file) {
      // ✅ FIX: New file uploaded → send it to Hostinger upload.php, get full HTTPS URL
      // Previously this was storing a local /uploads/ path which broke on Hostinger
      imageUrl = await uploadToHostinger(req.file.path);
    } else if (existingImage && existingImage.trim() !== "") {
      // ✅ No new file, but frontend passed the current image URL → keep it
      imageUrl = existingImage.trim();
    } else {
      // No file, no existingImage → user intentionally removed the image
      imageUrl = null;
    }

    // ---- SEO data: only overwrite it when the caller actually sent
    // some. The publish / unpublish / quick-status-change calls from
    // the admin panel resend just the core fields, not the full SEO
    // studio payload — without this guard, clicking "Publish" on a
    // draft would silently wipe every SEO/AEO/GEO field it had. ----
    const seoDataProvided = Object.prototype.hasOwnProperty.call(req.body, "seoData");
    let seoData;
    if (seoDataProvided) {
      seoData = serializeSeoData(req.body.seoData);
    } else {
      const [existingRows] = await db.promise().query(
        "SELECT seoData FROM blogs WHERE id = ?",
        [id]
      );
      seoData = existingRows[0]?.seoData ?? null;
    }

    const sql = `
      UPDATE blogs SET
        title = ?,
        permalink = ?,
        metaDescription = ?,
        description = ?,
        category = ?,
        keywords = ?,
        status = ?,
        image = ?,
        seoData = ?,
        updatedAt = ?
      WHERE id = ?
    `;

    const values = [
      title,
      permalink,
      metaDescription,
      sanitizeBlogHtml(description),
      category,
      keywords,
      status,
      imageUrl,   // ✅ always explicitly set — no conditional column building
      seoData,
      new Date(),
      id,
    ];

    db.query(sql, values, (err) => {
      if (err) {
        console.error("DB error updating blog:", err);
        return res.status(500).json({ success: false, message: "Failed to update blog" });
      }
      res.json({ success: true, message: "Blog updated" });
    });
  } catch (err) {
    console.error("Error updating blog:", err);
    res.status(500).json({ success: false, message: "Server error uploading image" });
  }
});

// ================= DELETE BLOG =================
app.delete("/api/blogs/:id", verifyToken, (req, res) => {
  db.query("SELECT image FROM blogs WHERE id = ?", [req.params.id], (err, result) => {
    // Note: images are stored on Hostinger, not locally, so local file deletion is skipped
    // If you want to also delete from Hostinger you'd need a delete endpoint on upload.php

    db.query("DELETE FROM blogs WHERE id = ?", [req.params.id], (err2) => {
      if (err2) return res.status(500).json({ success: false, message: "Failed to delete blog" });
      res.json({ success: true, message: "Blog deleted" });
    });
  });
});



const escapeHtml = (str) =>
  String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
// ================= SITE IDENTITY =================
// Mirrors the constants in frontend/src/data/site.js. Kept here too
// because this backend renders its own HTML (the OG share redirect
// page below) independently of the React app.
const SITE_URL = "https://www.srialakanandatownship.in";
const SITE_NAME = "Sri Alakananda Townships";
const DEFAULT_SHARE_IMAGE = `${SITE_URL}/images/sri-alakananda-township-social-card.png`;

// ================= OG SHARE PREVIEW =================
// Social crawlers (WhatsApp, Facebook, LinkedIn, X) do not run
// JavaScript, so they cannot see the metadata the React app renders
// client-side for /blog/:slug. This route gives them (and only them —
// real visitors bounce straight through via the meta-refresh/script
// below) a plain server-rendered page with the same OG/Twitter tags,
// preferring the admin's own Social/Open Graph overrides when set.
app.use("/share/", (req, res) => {
  const permalink = req.path.replace(/^\//, "");
  if (!permalink) return res.redirect(SITE_URL);

  db.query(
    "SELECT title, metaDescription, image, permalink, seoData FROM blogs WHERE permalink = ?",
    [permalink],
    (err, result) => {
      if (err || result.length === 0) {
        return res.redirect(`${SITE_URL}/blogs`);
      }
      const blog = result[0];
      const seo = parseSeoData(blog.seoData) || {};
      const social = seo.social || {};

      const title = escapeHtml(social.ogTitle || seo.seo?.seoTitle || blog.title || `${SITE_NAME} Blog`);
      const description = escapeHtml(
        social.ogDescription || blog.metaDescription || `Read this article on the ${SITE_NAME} blog.`
      );
      const rawImage = social.ogImage || blog.image || DEFAULT_SHARE_IMAGE;
      const image = escapeHtml(isSafeUrl(rawImage) ? rawImage : DEFAULT_SHARE_IMAGE);
      const canonical = seo.seo?.canonicalUrl && isSafeUrl(seo.seo.canonicalUrl)
        ? seo.seo.canonicalUrl
        : `${SITE_URL}/blog/${blog.permalink}`;
      const twitterCard = escapeHtml(social.twitterCard || "summary_large_image");

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta property="og:type"        content="article" />
  <meta property="og:title"       content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image"       content="${image}" />
  <meta property="og:image:width"  content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url"         content="${canonical}" />
  <meta property="og:site_name"   content="${SITE_NAME}" />
  <meta name="twitter:card"        content="${twitterCard}" />
  <meta name="twitter:title"       content="${escapeHtml(social.twitterTitle || title)}" />
  <meta name="twitter:description" content="${escapeHtml(social.twitterDescription || description)}" />
  <meta name="twitter:image"       content="${escapeHtml(isSafeUrl(social.twitterImage) ? social.twitterImage : image)}" />
  <meta http-equiv="refresh" content="0;url=${canonical}" />
</head>
<body style="margin:0;background:#0D1B4B;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;">
  <div>
    <p style="font-size:14px;color:#aaa;margin-bottom:12px;">Redirecting you to the article…</p>
    <a href="${canonical}" style="color:#D4B49A;font-size:16px;font-weight:bold;">${title}</a>
  </div>
  <script>window.location.replace("${canonical}");</script>
</body>
</html>`);
    }
  );
});
// ================= DYNAMIC SITEMAP =================
// NOTE: this endpoint (and the static page list below it) still lists
// Alliance College of Hotel Management pages and hostname — carried
// over from the template this backend was scaffolded from. It is not
// part of the blog SEO work in this change and was left alone rather
// than guessed at, since the site's real sitemap for static pages is
// already generated separately by frontend/scripts/generate-sitemap.mjs.
// Update the hostname and the static page list here once this
// backend is pointed at Sri Alakananda Townships' own domain — the
// dynamic blog links appended below are already correct.
app.get("/sitemap.xml", (req, res) => {

  db.query(
    "SELECT permalink, updatedAt, seoData FROM blogs WHERE status='published'",
    async (err, results) => {

      if (err) {
        console.log(err);
        return res.status(500).end();
      }

      try {

        const links = [

          // Static Pages
          {
            url: "/",
            changefreq: "daily",
            priority: 1.0,
          },
          {
            url: "/aboutus",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/contact",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/courses",
            changefreq: "weekly",
            priority: 0.9,
          },
          {
            url: "/applynow",
            changefreq: "weekly",
            priority: 0.9,
          },
          {
            url: "/placements",
            changefreq: "weekly",
            priority: 0.8,
          },
          {
            url: "/campus",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/gallery",
            changefreq: "weekly",
            priority: 0.7,
          },
          {
            url: "/blogs",
            changefreq: "daily",
            priority: 0.9,
          },

          // Courses
          {
            url: "/courses/mba",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/courses/bba",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/courses/bhm",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/courses/diploma-hm",
            changefreq: "monthly",
            priority: 0.7,
          },
          {
            url: "/courses/intermediate-hm",
            changefreq: "monthly",
            priority: 0.7,
          },
          {
            url: "/courses/pgdhm",
            changefreq: "monthly",
            priority: 0.7,
          },
          {
            url: "/courses/bca",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/courses/bcom",
            changefreq: "monthly",
            priority: 0.8,
          },
          {
            url: "/courses/travel-tourism",
            changefreq: "monthly",
            priority: 0.7,
          },

          // Policies
          {
            url: "/privacy-policy",
            changefreq: "yearly",
            priority: 0.5,
          },
          {
            url: "/terms",
            changefreq: "yearly",
            priority: 0.5,
          },

        ];

        // ================= DYNAMIC BLOGS =================
        // A post whose admin explicitly set "noindex" in the Robots
        // Meta field is left out of the sitemap — submitting a URL for
        // indexing while also telling crawlers not to index it is a
        // contradiction search engines flag as an error.
        results.forEach((blog) => {
          const seo = parseSeoData(blog.seoData);
          const robots = seo?.seo?.robots || "index, follow";
          if (robots.startsWith("noindex")) return;

          links.push({
            url: `/blog/${blog.permalink}`,
            lastmod: blog.updatedAt,
            changefreq: "weekly",
            priority: 0.8,
          });

        });
        const stream = new SitemapStream({
          hostname: "https://alliancemgt.org",
        });

        res.header("Content-Type", "application/xml");

        const xmlString = await streamToPromise(
          Readable.from(links).pipe(stream)
        ).then((data) => data.toString());

        res.send(xmlString);

      } catch (error) {
        console.log(error);
        res.status(500).end();
      }

    }
  );
});
// ================= DYNAMIC POST XML =================
app.get("/post.xml", (req, res) => {

  db.query(
    "SELECT title, permalink, createdAt, updatedAt FROM blogs WHERE status='published' ORDER BY createdAt DESC",
    (err, results) => {

      if (err) {
        console.log(err);
        return res.status(500).send("Server Error");
      }

      res.header("Content-Type", "application/xml");

      let xml = `<?xml version="1.0" encoding="UTF-8"?>
<posts>`;

      results.forEach((blog) => {

        xml += `
  <post>
    <title><![CDATA[${blog.title}]]></title>
    <url>https://alliancemgt.org/blog/${blog.permalink}</url>
    <slug>${blog.permalink}</slug>
    <publishedDate>${new Date(blog.createdAt).toISOString()}</publishedDate>
    <updatedDate>${new Date(blog.updatedAt).toISOString()}</updatedDate>
  </post>`;

      });

      xml += `
</posts>`;

      res.send(xml);

    }
  );

});
// ================= DYNAMIC TAGS XML =================
app.get("/tags.xml", (req, res) => {

  db.query(
    "SELECT keywords FROM blogs WHERE status='published'",
    (err, results) => {

      if (err) {
        console.log(err);
        return res.status(500).send("Server Error");
      }

      // Collect all keywords
      let allTags = [];

      results.forEach((blog) => {

        if (blog.keywords) {

          const tags = blog.keywords
            .split(",")
            .map(tag => tag.trim().toLowerCase())
            .filter(Boolean);

          allTags.push(...tags);
        }

      });

      // Remove duplicate tags
      const uniqueTags = [...new Set(allTags)];

      res.header("Content-Type", "application/xml");

      let xml = `<?xml version="1.0" encoding="UTF-8"?>
<tags>`;

      uniqueTags.forEach((tag) => {

        const slug = tag
          .replace(/[^a-z0-9 ]/g, "")
          .trim()
          .replace(/\s+/g, "-");

        xml += `
  <tag>
    <name><![CDATA[${tag}]]></name>
    <url>https://alliancemgt.org/tag/${slug}</url>
  </tag>`;

      });

      xml += `
</tags>`;

      res.send(xml);

    }
  );

});
// ================= START =================
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`👉 Open: http://localhost:${PORT}`);
});