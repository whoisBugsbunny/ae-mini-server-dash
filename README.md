<img width="1920" height="3591" alt="screencapture-10-113-255-181-8080-2026-11-25-18_13_10" src="https://github.com/user-attachments/assets/6c1e0b90-1262-4fab-82f0-8ea39c69fea3" />

<img width="1920" height="917" alt="image" src="https://github.com/user-attachments/assets/b6c837e4-92eb-4ece-91f9-6f68eba8fe86" />

## Build

Run `npm ci` and `npm run build` to regenerate `assets/dashboard.bundle.js` and `assets/share.bundle.js`. The bundles include only the ECharts chart components and Lucide icons each page uses; the phone serves them locally and does not need Node.js or an internet connection.

## Pages

- `index.html`: the server dashboard.
- `share/index.html`: **Share**, for sending files and text between devices on the same hotspot. Files are stored on the phone (phone storage or memory card), so nothing goes over the internet. Open it from the dashboard's "Share files" button, or scan its QR code on another device.
