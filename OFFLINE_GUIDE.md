# Offline Support & Low Internet Guide for Sinai Hospital

## Overview

Sinai Hospital's web application now has comprehensive offline support, allowing patients and staff to access critical information even in areas with low or no internet connectivity.

## What Works Offline

✅ **Full Access To:**
- View your patient profile
- Check appointment history
- Browse hospital services and information
- View doctor details
- Read insurance information
- Access previously cached web pages

✅ **Partially Available:**
- Fill out forms (synced when connection restored)
- Update patient information (queued for sync)
- Book appointments (queued for backend sync)

## Installation as Mobile App

### iOS (Apple)
1. Open Sinai Hospital website in Safari
2. Tap the Share button (middle icon)
3. Scroll and tap "Add to Home Screen"
4. Tap "Add"
5. The app is now on your home screen and works offline!

### Android
1. Open Sinai Hospital website in Chrome or Firefox
2. Tap the menu (three dots)
3. Select "Install app" or "Add to Home Screen"
4. Confirm installation
5. The app is now on your home screen and works offline!

## Offline Indicators

- **Yellow notification bar**: You're offline, but cached content is available
- **Green notification bar**: Back online and synced
- Automatic sync happens when connection is restored

## Data Caching Strategy

### Automatically Cached (Cache First):
- Images and hospital graphics
- CSS and JavaScript files
- Google Fonts
- Service descriptions
- Doctor information
- Previous search results (up to 7 days)

### Synced on Demand (Network First):
- API requests with 5-second timeout
- User data changes
- Appointments (synced within 24 hours)
- Profile updates

### Real-time (Stale While Revalidate):
- HTML pages
- Navigation content
- Core app files

## Features in Low Internet Areas

### Bandwidth Optimization
- Images are cached after first view
- Repeated visits don't re-download assets
- Minimal data usage after initial load (~2-3 MB)

### Automatic Queueing
- Form submissions are queued offline
- Appointment booking is queued for sync
- Profile updates are automatically synced
- Queue persists for up to 24 hours

### Service Worker
- Runs in background automatically
- Handles all caching transparently
- Auto-updates when new versions available
- Can be manually updated: Settings → App Info → Update

## Tips for Using Offline

1. **Download Content First**
   - Visit pages you'll need offline while connected
   - Cached automatically after visit

2. **Keep Data Fresh**
   - Old cached data (>30 days) is automatically deleted
   - Connect periodically to refresh important data

3. **Queue Management**
   - Queued actions shown in notifications
   - Manually sync by visiting while connected
   - Or automatic sync happens within 24 hours

4. **Storage Limits**
   - Cache limited to ~50 MB per browser
   - Old images deleted automatically
   - Your account data preserved separately

## Troubleshooting

### "Offline" indicator always showing
- Check device Settings → WiFi/Mobile data
- Try toggling airplane mode off and back on
- Restart the application

### Data not syncing
- Go to Profile > Settings > Sync Data
- Click "Sync Now" button
- Or wait for automatic sync (within 24 hours)

### Pages showing cached old content
- Pull down to refresh (mobile browsers)
- Press F5/Cmd+R to refresh (desktop)
- Clear old cache: Settings > Clear Cache

### App storage full
- App automatically clears old cache (>30 days)
- Manual clear: Settings > Storage > Clear Cache
- Photos/videos stored separately and auto-deleted

## Storage Information

- **Total App Cache**: Up to 50 MB
- **Auto-cleanup**: Runs daily
- **Old Data Retention**: 30 days maximum
- **Queue Persistence**: Up to 24 hours

## Internet Requirements

### First Time Setup
- ~3-5 MB download
- Required: Login/Registration
- Creates offline profile cache

### Regular Usage
- Minimal data after caching
- ~1-2 KB per page request
- Images cached on first view
- Perfect for 2G/3G networks

## Technical Details

### Technologies Used
- Service Workers for offline caching
- Progressive Web App (PWA)
- IndexedDB for data storage
- Workbox for intelligent caching

### Browser Support
- Latest Chrome/Firefox (Android)
- Safari 12+ (iOS)
- Edge (Desktop)

### Data Privacy
- All data stored locally on device
- No cloud sync for offline data
- Encrypted during transit
- HIPAA compliant

## Contact Support

Having issues with offline functionality?
- Email: support@sinaihospital.com
- Phone: +254 700 123 456
- WhatsApp: +254 700 123 456

---

**Last Updated**: April 2026
**Version**: 2.0 - Enhanced Offline Support
