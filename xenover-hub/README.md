# Xenover Hub

A premium dark-mode digital marketplace + protected admin control center built for **Netlify + GitHub**.

## What this project includes

### Public website
- Home
- Marketplace / Shop
- Courses
- Digital Products
- Software
- AI Services
- Detail pages
- About
- FAQ
- Contact
- WhatsApp conversion buttons with pre-filled messages
- No public login, no public signup, no checkout complexity

### Admin panel
- Protected `/admin` route
- Netlify Identity based login flow
- Role-based admin access
- Dashboard
- Branding manager
- Homepage manager
- Section manager
- Categories manager
- Courses manager
- Digital Products manager
- Software manager
- AI Services manager
- Bundles manager
- Media library
- WhatsApp settings
- Testimonials
- FAQs
- About page
- Contact page
- Footer
- SEO settings
- General settings
- Maintenance mode
- Admin profile
- Logout

### Data architecture
- Public site stays fast and lightweight
- Content is stored in **Netlify Blobs**
- Admin saves content through **Netlify Functions**
- Identity event functions auto-assign the `admin` role to emails listed in `ADMIN_EMAILS`

---

# Tech stack

- React + Vite
- Netlify Functions
- Netlify Blobs
- Netlify Identity
- Role-based redirects in `netlify.toml`

---

# Folder structure

```bash
xenover-hub/
├─ netlify/
│  └─ functions/
│     ├─ site-content.js
│     ├─ identity-signup.js
│     └─ identity-login.js
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ AdminPanel.jsx
│  │  └─ PublicSite.jsx
│  ├─ lib/
│  │  ├─ api.js
│  │  ├─ auth.js
│  │  ├─ defaultContent.js
│  │  └─ whatsapp.js
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ styles.css
├─ index.html
├─ netlify.toml
├─ package.json
└─ README.md
```

---

# Local development

## 1) Install dependencies

```bash
npm install
```

## 2) Recommended: install Netlify CLI

```bash
npm install -g netlify-cli
```

## 3) Start local dev with Netlify Functions

```bash
netlify dev
```

This is better than plain `npm run dev` because:
- Functions work locally
- Identity-compatible local flow is easier to test
- Your function routes resolve correctly

---

# Step-by-step: connect GitHub + Netlify + Admin Login

## Step 1: Upload project to GitHub

Create a new GitHub repository and push this project.

```bash
git init
git add .
git commit -m "Initial Xenover Hub build"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

---

## Step 2: Import the repo into Netlify

1. Open Netlify
2. Click **Add new project**
3. Choose **Import from Git**
4. Select your GitHub repository
5. Netlify should detect:
   - Build command: `npm run build`
   - Publish directory: `dist`

If not, set them manually:
- **Build command** = `npm run build`
- **Publish directory** = `dist`

---

## Step 3: Add environment variable for admins

Go to:

**Project configuration → Environment variables**

Add:

- `ADMIN_EMAILS`

Example value:

```env
ADMIN_EMAILS=admin@yourdomain.com,secondadmin@yourdomain.com
```

These emails will automatically receive the `admin` role during Identity signup/login through the included identity event functions.

---

## Step 4: Enable Netlify Identity

Go to:

**Project configuration → Identity**

Then:
1. Click **Enable Identity**
2. Open **Registration**
3. Set registration preference to **Invite only**

Recommended:
- Keep the admin system invite-only
- Do not allow public registration

---

## Step 5: Invite your admin email

Go to:

**Project configuration → Identity → Users**

Then:
1. Click **Invite users**
2. Enter the same email address that you listed inside `ADMIN_EMAILS`
3. Send invitation
4. Open the invite email
5. Set your password

After this, you can log in through:

```text
https://your-site.netlify.app/admin-login
```

Then open:

```text
https://your-site.netlify.app/admin
```

---

## Step 6: Why the admin route is secure

This project protects `/admin` in two layers:

### Layer 1: Netlify role-based redirect
Inside `netlify.toml`, `/admin` and `/admin/*` are only served when the user has the `admin` role.

### Layer 2: Frontend admin guard
The React app also checks whether the logged-in Identity user has the `admin` role before rendering the dashboard.

That means:
- normal visitors cannot access the admin panel
- even if someone guesses `/admin`, they are redirected away
- only authorized Identity admins can load the admin dashboard

---

## Step 7: First admin save

When you first deploy:
- the site loads default content from the starter JSON
- the first save from admin writes your content into Netlify Blobs
- after that, the public site reads from the stored content

So your admin can manage content without editing code.

---

# How admin login works in this build

## Flow

1. Admin opens `/admin-login`
2. Clicks **Open Admin Login**
3. Netlify Identity widget opens
4. Admin logs in
5. Identity login/signup function checks `ADMIN_EMAILS`
6. If email matches, the `admin` role is added to `app_metadata.authorization.roles`
7. Netlify allows access to `/admin`
8. Admin saves content using secure Netlify function calls

---

# Where website content is stored

This build uses **Netlify Blobs** to store the site content object.

That means:
- the admin panel edits content in a visual interface
- content is saved server-side
- public site loads the latest saved content
- you do not need to manually edit code for normal content updates

---

# How to change brand info

Open admin → **Branding**

You can update:
- website name
- short name
- browser title
- tagline
- subtitle
- color settings
- logo URL
- favicon URL
- font labels

---

# How to manage homepage sections

Open admin → **Section Manager**

You can:
- add section
- duplicate section
- delete section
- hide/show section
- reorder section
- edit title and subtitle
- change CTA text/link
- change background variant
- create custom content blocks

---

# How media works in this starter build

The media manager supports:
- image URLs
- direct local image upload into base64 data for quick usage
- previews inside the admin panel

For a larger production setup with many heavy images, I recommend replacing this with a dedicated media storage/CDN flow such as:
- Cloudinary
- ImageKit
- Netlify Image CDN workflow
- S3-compatible object storage

But this starter is ready to work immediately for light media usage.

---

# How WhatsApp ordering works

Each item type builds its own WhatsApp message template from **WhatsApp Settings**.

Supported types:
- Course
- Digital Product
- Software
- AI Service
- Bundle

You can update all templates from:
- admin → **WhatsApp Settings**

---

# Important admin URLs

- Public website:
  `/`

- Admin login:
  `/admin-login`

- Protected admin panel:
  `/admin`

---

# Recommended deployment checklist

## Before going live
- Replace demo WhatsApp number
- Replace demo emails
- Replace placeholder content
- Replace sample testimonials
- Add your own category assets and thumbnails
- Invite your real admin email in Netlify Identity
- Confirm `ADMIN_EMAILS` is set correctly
- Test `/admin-login`
- Test `/admin`
- Test one content save
- Test public WhatsApp buttons

---

# Optional next upgrades

If you want to extend this build later, the best next upgrades are:
- blog/news module
- analytics dashboard
- order request log
- custom leads inbox
- richer media storage
- multi-admin permissions
- page-level SEO editor per public page
- coupon/promo scheduling
- dark/light theme switch
- external database for advanced querying

---

# Production notes

This is a strong starter architecture for a premium Netlify-hosted marketplace with admin-managed content.

Best fit:
- lightweight digital marketplace
- WhatsApp-first selling flow
- founder-operated product stores
- premium course + digital goods sites
- service-first digital businesses

If you want heavy-scale workflows later, migrate the content layer from a single blob object to:
- multiple stores
- structured database
- external headless CMS

But for Xenover Hub’s current model, this setup is clean, fast, and very practical.