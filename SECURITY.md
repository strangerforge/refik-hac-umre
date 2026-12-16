# Security Policy

## Privacy & Architecture Principles

- **Offline-First & Zero Telemetry:** Refik stores user data (tawaf history, checklist, budget, emergency ID) strictly on-device (`localStorage` / IndexedDB). No accounts, analytics, ads, or tracking SDKs are included.
- **Minimal Permissions:** Android permissions are strictly limited to on-device pilgrimage features (location for Qibla/Tawaf/hotel pin, camera for gate/shoe-rack photos, notifications for prayer alerts, optional voice input). No contacts, SMS, call logs, or background location are requested.
- **OTA Update Integrity:** Native Android OTA updates (`RefikOtaPlugin.java`) enforce HTTPS-only downloads, SHA-256 hash verification, Zip-Slip path traversal protection, and a 10-second automatic rollback watchdog.

## Reporting a Vulnerability

If you discover a security issue, please report it privately via **GitHub Private Vulnerability Reporting** under the **Security → Advisories** tab of this repository rather than opening a public issue.
