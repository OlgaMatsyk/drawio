# Self-check script: Page Lock

Installs: Playwright under test/ (`cd test && npm install && npx playwright install --with-deps chromium`).
Start: the script starts a static server on src/main/webapp itself (port 8124).
Run (from the drawio clone root): `NODE_PATH=test/node_modules node implementation/page_lock/self-check-script/shots.js`
Output: PNG files in implementation/page_lock/screenshots/, named S{id}-{NN}-{what}.png.
No token, password or personal data.
