# dataview-website

Zero-dependency, vanilla JS interactive data table demos — from a simple embedded CSV to a full XLSX viewer and a filterable item manager.

All demos share the same design system (dark/light mode, sticky headers, search, sort) and require no build tools or npm packages.

---

## Structure

```
dataview-website/
└── demos/
    ├── 01-csv-inline/      Self-contained HTML — CSV data embedded in the file
    ├── 02-csv-external/    Loads CSV from a separate file (requires local server)
    ├── 03-xlsx-viewer/     Loads data.xlsx or data.csv (SheetJS optional)
    └── 04-item-manager/    Filterable item manager with category/type/location filters
```

---

## Demos

### `demos/01-csv-inline` — [live demo](https://dataview--01-csv-inline.vercel.app)
Open `index.html` directly in a browser — no server needed.
Edit the `<script id="csv-data">` block to replace with your own data.

**Features:** search, sort, pagination, CSV export

---

### `demos/02-csv-external` — [live demo](https://dataview--02-csv-external.vercel.app)
Loads `mock-data.csv` via `fetch`. Requires a local HTTP server:

```bash
npx serve demos/02-csv-external
# or
python -m http.server 8000 --directory demos/02-csv-external
```

Supports `?csv=path/to/file.csv` URL parameter and a file-picker fallback.

**Features:** search, sort, pagination, CSV export, file picker, URL param

---

### `demos/03-xlsx-viewer` — [live demo](https://dataview--03-xlsx-viewer.vercel.app)
Loads `data.xlsx` first, falls back to `data.csv`. Include `xlsx.full.min.js` (SheetJS) for Excel support.

Requires a local HTTP server (same as above).

**Features:** search, sort, XLSX + CSV support, configurable sheet/row/column offset

---

### `demos/04-item-manager` — [live demo](https://dataview-04-item-manager.vercel.app)
Filterable item manager with multi-dimensional filters (category, type, location) and live search. Data is defined in `scripts.js` — replace the `items` array with your own dataset.

Open `index.html` directly in a browser — no server needed.

**Features:** search, multi-filter, item count, local/remote badges

---

## SheetJS (for demo 03)

Download from [sheetjs.com](https://sheetjs.com) or use the CDN:

```html
<script src="https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js"></script>
```

Place `xlsx.full.min.js` in `demos/03-xlsx-viewer/` alongside `index.html`.

---

## License

MIT
