# Priyam International School Website

Complete school website with **User Panel** + **Full Admin Panel**.

## Features

### User Website (index.html)
- Modern responsive design
- All sections: Home, About, Academics, Admissions, Faculty, Gallery, News, Contact
- Full SEO (meta tags, Open Graph, JSON-LD structured data)
- Contact form (saves enquiries)
- Mobile friendly

### Admin Panel (admin.html)
- Secure login
- Dashboard with stats
- Full CRUD for:
  - Site Settings (name, phone, email, address, social)
  - Hero Section
  - About Us + Statistics
  - Academics / Courses
  - Admissions (steps + documents)
  - Faculty members
  - Gallery images
  - News & Events
  - Contact info
- View & delete contact enquiries
- Change admin username/password
- Reset to default data

## How to Use (Local)

1. Open `index.html` in any browser → Public website
2. Open `admin.html` → Admin login
3. Default login:
   - **Username:** `admin`
   - **Password:** `admin123`

## Deploy on Netlify (Free Hosting) — Recommended

### Method 1: Drag & Drop (Sabse Easy)

1. https://app.netlify.com pe jao aur account banao / login karo
2. Dashboard pe **"Add new site"** → **"Deploy manually"**
3. Is folder ko **zip** karke drag & drop kar do (ya seedha folder drop karo)
4. 10-20 second me site live ho jayegi
5. Netlify aapko free URL dega jaise: `https://random-name.netlify.app`

### Method 2: GitHub se (Best for future updates)

1. GitHub pe naya repository banao
2. Is folder ke saare files upload kar do
3. Netlify → **Add new site** → **Import from Git**
4. GitHub repository select karo
5. Build settings:
   - Build command: *(khali chhodo)*
   - Publish directory: `.`  (dot)
6. **Deploy Site** dabao

### After Deploy

- Public website: `https://your-site.netlify.app`
- Admin panel: `https://your-site.netlify.app/admin.html`
- Custom domain bhi add kar sakte ho (Settings → Domain management)

## Important Notes

- All data is saved in **browser localStorage** (har visitor ke browser me alag data hota hai)
- Admin panel se changes usi browser me dikhenge jahan aap login kiye ho
- Change the default password from Admin Panel → Change Password
- Real production ke liye backend (Firebase / Supabase) lagana better hota hai, lekin abhi ke liye yeh kaafi hai

## Folder Structure

```
priyam-school-website/
├── index.html          ← Public website
├── admin.html          ← Admin panel
├── css/style.css
├── js/
│   ├── data.js         ← Default content
│   ├── main.js         ← Frontend logic
│   └── admin.js        ← Admin CRUD
└── assets/             ← Put your images here
```

## Customization Tips

- Replace school name, phone, email from **Site Settings**
- Add real images by putting image URLs in Gallery / Faculty
- For better SEO after hosting: update the canonical URL and og:image in index.html

---

Made with ❤️ for education.
