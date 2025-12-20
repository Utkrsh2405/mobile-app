# Agency Website with Admin CMS

A full-stack Next.js application built for a marketing/development agency. It features a dynamic frontend, a secure admin dashboard, and a custom section builder allowing for raw HTML/CSS/JS injection.

## 🚀 Features

*   **Dynamic Page Building**: Create pages (e.g., `/about`, `/services`) on the fly.
*   **Custom Section Builder**: Add "Rich Text" or **"Custom Code"** sections.
    *   *Power User Feature*: Inject raw HTML/Tailwind classes directly from the admin panel.
*   **Global Settings**: Manage Logo, Navbar links, and Footer content via the dashboard.
*   **Authentication**: Secure Admin login using NextAuth.js.
*   **Tech Stack**: Next.js 15 (App Router), Prisma (PostgreSQL), Tailwind CSS, Shadcn UI.

## 🛠️ Setup Instructions

### 1. Clone & Install
```bash
git clone https://github.com/Utkrsh2405/Permanent-website.git
cd Permanent-website
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory:
```env
# Database Connection (PostgreSQL)
DATABASE_URL="postgres://..."

# NextAuth Secret (Generate with: npx auth secret)
AUTH_SECRET="your-secret-key"
```

### 3. Database Setup
Push the schema to your database:
```bash
npx prisma db push
```

### 4. Seed Admin User
Create the initial admin account:
```bash
node scripts/seed.js
```
*Default Credentials:*
*   **Email:** `admin@example.com`
*   **Password:** `admin123`

### 5. Run Locally
```bash
npm run dev
```
Visit `http://localhost:3000`.

## 📦 Deployment (Vercel)

1.  Push code to GitHub.
2.  Import project into Vercel.
3.  Add Environment Variables in Vercel Settings:
    *   `DATABASE_URL`
    *   `AUTH_SECRET`
4.  Deploy!

## ��️ Admin Guide

1.  **Login**: Go to `/login`.
2.  **Global Settings**:
    *   **Navbar**: Edit the JSON to change menu links.
        *   Example: `[{"label": "Home", "href": "/"}, {"label": "Contact", "href": "/contact"}]`
3.  **Pages**:
    *   Create a new page (e.g., Slug: `services`).
    *   Click "Edit" to add sections.
    *   Use "Custom Code" to paste your own HTML designs.

## ⚠️ Security Note
This application allows Admins to inject raw HTML/JS. Ensure only trusted individuals have Admin access to prevent XSS attacks.
