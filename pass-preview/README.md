# Pass Preview

A mobile-first Wallet-inspired demo for a College Football Playoff sample pass. The pass shows Luke Christensen. All event information is for the prototype, with an explanation in the **About this pass** panel. The pass has no barcode, NFC, or admission functionality.

## Run locally

In the project folder, run:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Localhost supports the service worker. For testing on an iPhone, use the HTTPS GitHub Pages URL.

## Deploy to GitHub Pages

1. Copy the project files to the root of a GitHub repository on the `main` branch. Include the `assets` directory and the hidden `.nojekyll` file.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/ (root)**, then **Save**.
4. When Pages finishes publishing, use the HTTPS link shown in **Settings → Pages**. For a project site, the address usually looks like `https://USERNAME.github.io/REPOSITORY/`.

The asset paths, manifest, and service worker are scoped to the project folder.

## Add to the iPhone Home Screen

1. Open the deployed HTTPS link in Safari on the iPhone.
2. Tap **Share**, then **Add to Home Screen**. If needed, scroll through the Share actions to find it.
3. Leave **Open as Web App** enabled if Safari offers that switch, then tap **Add**.
4. Open **Pass Preview** from the Home Screen. It launches in standalone mode without Safari’s address bar.

Open the app once online so the service worker can finish saving its files. Subsequent launches can work offline. When publishing changes to the app files, increment the version in `sw.js` and close existing app tabs or windows so the updated cache can take over.
