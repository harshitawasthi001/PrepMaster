# PrepMaster

Placement preparation platform with aptitude, company-specific, and programming practice tests.

## Requirements

- **Node.js** `>= 20.16.0` (use `.nvmrc` with `nvm use` to pin the version)
- **npm** `>= 10.x` (comes bundled with Node 20)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
```

Output is placed in the `dist/` folder.

### 4. Preview the production build locally

```bash
npm run preview
```

## Project Structure

```
prepmaster/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx          # React entry point
│   └── PrepMaster.jsx    # Main application component
├── index.html            # Vite HTML template
├── vite.config.js        # Vite configuration
├── package.json
├── .nvmrc                # Pins Node.js 20.16.0
└── .eslintrc.cjs
```

## Demo Login

```
Email:    demo@prepmaster.com
Password: Demo@123
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI framework |
| Vite | 5.4 | Build tool & dev server |
| Node.js | 20.16.0 | Runtime |
| ESLint | 8.57 | Linting |

## Node.js 20 Compatibility Notes

- Uses **ES Modules** (`"type": "module"` in `package.json`) — fully supported in Node 20.
- `vite.config.js` targets `es2022`, matching the V8 version shipped with Node 20.
- No CommonJS (`require`) patterns — all imports use ESM `import/export` syntax.
