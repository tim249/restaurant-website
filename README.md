# Savannah Kitchen – Restaurant Website

A simple restaurant website built with **React (Vite)** for the frontend and **PHP** for the backend. It was built step by step as a learning project.

> **Sample content:** The restaurant name, address, menu items, prices and opening hours are sample details. Replace them with real ones (see [Changing the content](#changing-the-content)).

## What the website has

- **Home page:** restaurant name, welcome message, food photo, opening hours and a button to the menu
- **Menu page:** sample dishes with names, descriptions and prices (in UGX)
- **Contact page:** address, phone, email, a Google Maps link, opening hours and a contact form
- **Navigation and footer** on every page, with a layout that works on phones and computers
- **A contact form** that checks the visitor's input and sends it to a PHP file, which saves the message to a file on the server

## Prerequisites

You need these installed on your computer:

| Tool | What it is for | How to check |
| --- | --- | --- |
| Node.js (with npm) | Runs the React/Vite frontend. Use a current version; Vite needs Node 20.19+ or 22.12+. | `node --version` and `npm --version` |
| PHP 7.4 or newer (8.x recommended) | Runs the backend. The `mbstring` extension must be enabled (it is in standard builds and XAMPP). | `php --version` |

A code editor such as Visual Studio Code is recommended.

**Windows notes**

- If PowerShell says `running scripts is disabled` when you use `npm`, run this once, then open a new terminal:
  `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`
  (You can also use Command Prompt instead of PowerShell.)
- If `php` is "not recognized" but you have XAMPP, use XAMPP's copy: `C:\xampp\php\php.exe` in place of `php`.

## Folder structure

```
restaurant-website/
├── api/
│   ├── contact.php          PHP endpoint that receives the contact form
│   ├── hello.php            Small test file (safe to delete)
│   └── messages.log.php     Created automatically when the first message is saved
├── public/
│   ├── images/
│   │   └── hero.jpg         The homepage food photo
│   ├── favicon.svg          Browser tab icon (from the Vite starter)
│   └── icons.svg            Unused (from the Vite starter)
├── src/
│   ├── components/
│   │   ├── Header.jsx       Logo and navigation links
│   │   ├── Footer.jsx       Footer shown on every page
│   │   ├── MenuCard.jsx     One dish on the menu page
│   │   └── ContactForm.jsx  The contact form
│   ├── data/
│   │   ├── menuItems.js     The list of dishes and prices
│   │   └── restaurantInfo.js  Name, address, phone, email, opening hours
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   └── Contact.jsx
│   ├── utils/
│   │   └── validateContact.js  Checks the contact form fields
│   ├── App.jsx              Page routes, header and footer
│   ├── main.jsx             Starts React
│   └── style.css            All the styling (plain CSS)
├── index.html               The single HTML page React fills in
├── vite.config.js           Vite settings, including the /api proxy
├── package.json             Project info and dependencies
└── README.md                This file
```

Your project may also contain leftover Vite starter files (such as `src/App.css`, `src/index.css` and `src/assets/`). The website does not use them.

## Installation

1. Open the project folder in a terminal.
2. Install the frontend packages:

   ```
   npm install
   ```

The only packages added beyond the Vite React template are `react-router-dom` (page navigation). There is no database and there are no PHP packages to install.

## Running the website (development)

You need **two terminals open at the same time**, both in the project's top folder.

**Terminal 1 – the React frontend**

```
npm run dev
```

**Terminal 2 – the PHP backend**

```
php -S localhost:8000
```

(Use `C:\xampp\php\php.exe -S localhost:8000` if `php` is not on your Path.)

### Local URLs

| What | URL |
| --- | --- |
| The website (open this one) | http://localhost:5173 |
| PHP test file | http://localhost:8000/api/hello.php |
| Contact form endpoint (direct) | http://localhost:8000/api/contact.php |

Always view the website at **http://localhost:5173**. While you work, Vite forwards any request starting with `/api` to PHP on port 8000 (this is the `proxy` setting in `vite.config.js`). If you change `vite.config.js`, stop `npm run dev` with Ctrl+C and start it again.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the frontend development server |
| `npm run build` | Creates a production version of the frontend in a `dist/` folder |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code for common mistakes (if listed in your `package.json`) |

## How the contact form works

1. The visitor fills in **name**, **email** and **message** on the Contact page.
2. React (`src/components/ContactForm.jsx`) checks the fields using `src/utils/validateContact.js` and shows a message under any field with a problem.
3. If everything is valid, React sends the data as JSON to `/api/contact.php`.
4. PHP (`api/contact.php`) checks the data again (the browser check can be bypassed, so PHP must not trust it). If something is wrong, it replies with an error and messages for each field.
5. If the data is valid, PHP **saves the message as one line in `api/messages.log.php`** and replies with success.
6. React shows a green success message or a red error message.

**Where messages go:** into `api/messages.log.php` on the computer running PHP. Open the file in your editor to read them. The first line of that file stops a web browser from showing its contents, so visitors cannot read other people's messages.

**Important – no email is sent.** This website does not email you when someone sends a message. Messages are only saved to the file above. See the limitations below.

## Changing the content

| To change… | Edit this file |
| --- | --- |
| Restaurant name, address, phone, email, opening hours | `src/data/restaurantInfo.js` |
| Dishes, descriptions and prices | `src/data/menuItems.js` |
| The homepage photo | Replace `public/images/hero.jpg` (and update the `alt` text in `src/pages/Home.jsx`) |
| Welcome message | `src/pages/Home.jsx` |
| Colors and fonts | The `:root` section at the top of `src/style.css` |
| Page title and description | `index.html` |

Check that any photo you use is licensed for use on your website.

## Limitations and what is needed for deployment

This project works for local development and learning. Before putting it on the internet, note the following.

- **No email delivery.** Contact messages are saved to a file only. To receive them by email you would need to set up either PHP's `mail()` with a working mail server, or an email service (SMTP or an email API). This needs credentials, which must be kept out of the code (for example in a configuration file that is not uploaded to GitHub).
- **No database.** The message file is simple and fine for a few messages, but it is not searchable and has no way to mark messages as read.
- **The PHP server used here is for development only.** `php -S` is not meant for real visitors. A live site needs a web host that runs PHP (for example Apache or Nginx with PHP).
- **The `/api` proxy only works in development.** On a live site, the frontend and `api/contact.php` need to be served from the same domain so that `/api/contact.php` works. If you host the frontend and PHP separately, the PHP file will also need CORS settings.
- **Single-page app routing.** Addresses like `/menu` and `/contact` are handled by React. A live web server must be set to serve `index.html` for these addresses, or reloading those pages will show "Not Found".
- **The production build is untested.** `npm run build` creates the `dist/` folder to upload, but this has not been tested for this project yet.
- **The message file must be protected and writable.** The `api` folder needs permission for PHP to create and write `messages.log.php`. Check on your host that the file cannot be downloaded.
- **No spam protection.** Anyone can send messages repeatedly. A live site should add protection such as a CAPTCHA, a hidden "honeypot" field or rate limiting.
- **Time zone.** Saved times use PHP's default time zone, which is often UTC. Set the time zone in PHP if you want local time.
- **Privacy.** The form collects names and email addresses. A live site should tell visitors what happens to this information.
- **Sample content.** Replace all sample text, prices and details, and make sure the photo licence allows its use.
- **Basic accessibility only.** The site has labelled form fields, visible keyboard focus and readable color contrast, but it has not been tested with a screen reader or a full accessibility audit.

## Troubleshooting

- **`Failed to resolve import` error:** a file name or folder does not match the `import` line. File names are case-sensitive in code (`MenuCard.jsx` is not `menucard.jsx`).
- **The contact form says "could not reach the server":** PHP is not running, or `vite.config.js` has no `/api` proxy, or you did not restart `npm run dev` after editing it.
- **Photo missing on the homepage:** check that the file is `public/images/hero.jpg`.
- **`http://localhost:8000/api/messages.log.php` shows 403 or Not Found:** this is expected. Open the file in your editor instead.
- **Port already in use:** use a different PHP port (for example `php -S localhost:8001`) and change `8000` to `8001` in `vite.config.js`.