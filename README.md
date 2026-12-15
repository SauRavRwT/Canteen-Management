<div align="center">

# Canteen

**Skip the queue. Order from your seat.**

A canteen ordering app with a live menu for customers and a sales dashboard for staff, built with React and Firebase.

[![Live demo](https://img.shields.io/badge/Live_demo-C41C29?style=flat-square)](https://sauravrwt.github.io/Canteen-Management/)
[![Version](https://img.shields.io/github/package-json/v/SauRavRwT/Canteen-Management?style=flat-square&label=version&color=155B2E)](package.json)
[![React 19](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Firebase 12](https://img.shields.io/badge/Firebase-12-DD2C00?style=flat-square&logo=firebase&logoColor=white)](https://firebase.google.com/)

[Features](#features) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [Security rules](#security-rules) · [Deployment](#deployment) · [Contributing](#contributing)

<br>

<img src="./Images/home-d.png" alt="Canteen menu page with a search banner and dish cards" width="100%">

</div>

## Features

**For customers**

- **Live menu:** search, sort and filter dishes, with stock that updates as people order.
- **Quick checkout:** adjust quantities in the cart, see tax and total, and get a PDF receipt when the order is placed.
- **Order history:** search and sort your own past orders.
- **Secure accounts:** email and password sign-in with email verification and password reset.

**For administrators**

- **Sales overview:** profit, sales, order count and best sellers for the last week, month or year.
- **Menu and stock:** add dishes with a cost and selling price, and adjust stock without overwriting orders in progress.
- **All orders:** find any order by dish, customer email, date or ID.

**For everyone**

- **Six colour themes**, each in light, dark or automatic mode.
- **Responsive layout** with a tab bar and bottom sheets on phones.
- **Reduced motion** support that follows the device setting.

## Screenshots

### Ordering

<table>
  <tr>
    <td width="50%"><img src="./Images/cart-d.png" alt="Cart panel with quantities, tax and total"></td>
    <td width="50%"><img src="./Images/orders-d.png" alt="Customer order history"></td>
  </tr>
  <tr>
    <td align="center">Cart and checkout</td>
    <td align="center">Order history</td>
  </tr>
</table>

### Admin dashboard

<table>
  <tr>
    <td width="50%"><img src="./Images/admin-d.png" alt="Sales overview with profit by dish and best sellers"></td>
    <td width="50%"><img src="./Images/admin-orders-d.png" alt="Searchable table of all orders"></td>
  </tr>
  <tr>
    <td align="center">Sales overview</td>
    <td align="center">All orders</td>
  </tr>
</table>

### Themes

<table>
  <tr>
    <td width="50%"><img src="./Images/themes-d.png" alt="Theme picker open on the Tomato theme in light mode"></td>
    <td width="50%"><img src="./Images/themes-dark-d.png" alt="Theme picker open on the Curry Leaf theme in dark mode"></td>
  </tr>
  <tr>
    <td align="center">Tomato, light</td>
    <td align="center">Curry Leaf, dark</td>
  </tr>
</table>

### Mobile

<table>
  <tr>
    <td width="25%"><img src="./Images/home-m.png" alt="Menu on a phone"></td>
    <td width="25%"><img src="./Images/detail-m.png" alt="Dish details on a phone"></td>
    <td width="25%"><img src="./Images/cart-m.png" alt="Cart on a phone"></td>
    <td width="25%"><img src="./Images/placed-m.png" alt="Order confirmation on a phone"></td>
  </tr>
  <tr>
    <td align="center">Menu</td>
    <td align="center">Dish details</td>
    <td align="center">Cart</td>
    <td align="center">Order placed</td>
  </tr>
</table>

## Tech stack

| Area               | Tools                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Interface          | [React](https://react.dev/) with React Compiler, [React Router](https://reactrouter.com/)                                        |
| Build              | [Vite](https://vite.dev/)                                                                                                        |
| Accounts and data  | [Firebase Authentication](https://firebase.google.com/docs/auth), [Realtime Database](https://firebase.google.com/docs/database) |
| Motion             | [Motion](https://motion.dev/), [Lenis](https://lenis.dev/)                                                                       |
| Charts and exports | [Recharts](https://recharts.org/), [jsPDF](https://github.com/parallax/jsPDF)                                                    |
| Code quality       | [ESLint](https://eslint.org/), [Prettier](https://prettier.io/)                                                                  |

## Getting started

You need [Node.js](https://nodejs.org/) 20.19+, 22.13+ or 24+, and a [Firebase](https://console.firebase.google.com/) project.

### 1. Install

```bash
git clone https://github.com/SauRavRwT/Canteen-Management.git
cd Canteen-Management
npm install
```

### 2. Set up Firebase

In the Firebase console:

1. Register a web app and keep its configuration values for the next step.
2. Under **Authentication**, enable the **Email/Password** provider.
3. Create a **Realtime Database**.
4. Under **Authentication → Users**, add an account for the administrator and copy its UID.
5. In [`src/Database/Database.json`](src/Database/Database.json), replace `AdminUserId` with that UID, then import the file at the root of your database. **Importing replaces any data already there.**
6. Publish your [security rules](#security-rules).

### 3. Add your configuration

```bash
cp env.example .env
```

In PowerShell, use `Copy-Item env.example .env`. Then fill in `.env`:

| Variable                                | Firebase value      |
| --------------------------------------- | ------------------- |
| `VITE_APP_FIREBASE_API_KEY`             | `apiKey`            |
| `VITE_APP_FIREBASE_AUTH_DOMAIN`         | `authDomain`        |
| `VITE_APP_FIREBASE_DATABASE_URL`        | `databaseURL`       |
| `VITE_APP_FIREBASE_PROJECT_ID`          | `projectId`         |
| `VITE_APP_FIREBASE_STORAGE_BUCKET`      | `storageBucket`     |
| `VITE_APP_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_APP_FIREBASE_APP_ID`              | `appId`             |

> [!NOTE]
> Git ignores `.env`, but Vite includes every `VITE_` variable in the code sent to the browser. These values identify your project and are not secrets. Your security rules are what protect the data.

### 4. Run

```bash
npm run dev
```

Open <http://localhost:5173/Canteen-Management/>. Every account, including the administrator's, must verify its email address before it can use the app. Logging in to an unverified account sends the link.

## Scripts

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the development server               |
| `npm run build`   | Create a production build in `dist/`       |
| `npm run preview` | Preview the production build locally       |
| `npm run lint`    | Check the code with ESLint                 |
| `npm run format`  | Format the code with Prettier              |
| `npm run deploy`  | Build and publish to the `gh-pages` branch |

## Security rules

The browser talks to the database directly, so the rules decide who can do what. This repository does not include a rules file. Write your own under **Realtime Database → Rules** to allow the following:

| Path         | Contents                         | Customers                                     | Administrators |
| ------------ | -------------------------------- | --------------------------------------------- | -------------- |
| `admins`     | UIDs of administrators           | Read their own entry                          | Read and write |
| `products`   | Menu, prices and stock           | Read; lower stock only as part of their order | Read and write |
| `sales`      | Every order, grouped by day      | Create orders; read their own                 | Read and write |
| `userOrders` | Index of each customer's orders  | Read their own; add an entry with their order | Read and write |
| `stockMoves` | Last order line to use each dish | Write as part of their order                  | Read           |

> [!IMPORTANT]
> Don't set `.read` or `.write` at the top level. Access granted at a parent path can't be taken away below it.

An order is saved in a single write that records the sale, adds it to the customer's history and lowers the stock, so either all of it happens or none of it does. Your rules should check that prices match the menu, the total adds up, and stock drops by exactly the quantity ordered.

If you change `TAX_RATE` in [`src/utils/format.js`](src/utils/format.js) or what checkout saves in [`src/hooks/useCart.jsx`](src/hooks/useCart.jsx), update the rules to match.

<details>
<summary><strong>Upgrading from 4.0 or earlier</strong></summary>

<br>

1. Deploy the new version of the app.
2. Publish the updated rules straight after.
3. Open the admin page and choose **Add to history**, so customers can see their older orders.

</details>

## Customising themes

All colour themes live in [`src/theme.js`](src/theme.js). Edit a palette to change a theme, or copy a block and give it a new key and name to add one. It appears in the theme picker automatically.

`DEFAULT_THEME` and `DEFAULT_MODE` in the same file set what new visitors see. Borders, tints and secondary text are derived from each palette in [`src/index.css`](src/index.css).

## Project structure

```text
Canteen-Management/
├── Images/             Screenshots
├── public/             Favicon and the GitHub Pages 404 redirect
├── src/
│   ├── components/     Pages and interface components
│   ├── Database/       Starter data to import into Firebase
│   ├── hooks/          Menu, cart, orders and admin access
│   ├── utils/          Formatting, sign-in messages and PDF receipts
│   ├── App.jsx         Routes and providers
│   ├── firebase.js     Firebase setup
│   └── theme.js        Colour themes
├── env.example         Template for .env
└── vite.config.js      Build settings and base path
```

## Deployment

The app is set up for GitHub Pages:

```bash
npm run deploy
```

This builds the app with the values in your local `.env` and pushes `dist/` to the `gh-pages` branch. In the repository settings, set **Pages** to serve from that branch.

Before deploying your own copy:

- If your repository has a different name, change `base` in [`vite.config.js`](vite.config.js) to match it.
- Add your site's domain under **Authentication → Settings → Authorized domains** in Firebase, so password reset emails can link back to the app.

## Contributing

Contributions are welcome. For larger changes, [open an issue](https://github.com/SauRavRwT/Canteen-Management/issues) first to discuss the idea.

1. Fork the repository and create a branch.
2. Make your changes, then run `npm run lint` and `npm run format`.
3. Open a pull request that explains what changed and why, with screenshots for visual changes.

---

<div align="center">

[Live demo](https://sauravrwt.github.io/Canteen-Management/) · [Report a bug](https://github.com/SauRavRwT/Canteen-Management/issues) · Made by [SauRavRwT](https://github.com/SauRavRwT)

</div>
