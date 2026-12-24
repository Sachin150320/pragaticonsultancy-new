# Render deployment

1. Push this project root to GitHub. Do not upload `node_modules`, `.next`, or local `.env` files.
2. In Render, create a **Web Service** and connect the GitHub repository.
3. Use the settings in `render.yaml`:
   - Build: `npm ci && npm run build`
   - Start: `npm run start`
   - Runtime: Node.js 20
4. Add any real environment variables in Render's Environment settings. Do not commit secrets.
5. Deploy, then check `/`, `/paramedicalcolleges`, and a college URL such as `/paramedicalcolleges/malige-institute-of-para-medical-science`.

The project currently uses local static assets and does not require an external database for the college directory.
