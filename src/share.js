// Bundle for the file share page (share/index.html): a few Lucide icons and the QR code maker.
// Kept separate from the dashboard bundle so the share page stays small (no chart library).
import {
    ArrowLeft, Check, Clipboard, Copy, Download, File, FileArchive, FileImage, FileMusic, FileText, Film, FolderUp,
    HardDrive, Laptop, Package, QrCode, Send, Smartphone, Trash, TriangleAlert, Upload, X, createElement, createIcons,
} from "lucide";
import qrcode from "qrcode-generator";
import { SdCard } from "./sd-card-icon.js";

const ICONS = {
    ArrowLeft, Check, Clipboard, Copy, Download, File, FileArchive, FileImage, FileMusic, FileText, Film, FolderUp,
    HardDrive, Laptop, Package, QrCode, SdCard, Send, Smartphone, Trash, TriangleAlert, Upload, X,
};
const BY_NAME = Object.fromEntries(
    Object.entries(ICONS).map(([pascal, node]) => [pascal.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), node]),
);

window.shareIcon = (name, className = "icon") => {
    const svg = createElement(BY_NAME[name] || File);
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    return svg;
};

window.shareQr = (text) => {
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
};

createIcons({ icons: ICONS });
