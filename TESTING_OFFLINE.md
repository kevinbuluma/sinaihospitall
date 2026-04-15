# Testing Offline Functionality

This guide shows you how to test the offline capabilities of Sinai Hospital's web application.

## Quick Start

```bash
# Build production version with PWA
npm run build

# Preview the production build locally
npm run preview
```

Then open `http://localhost:4173` in your browser.

## Testing Offline in Browser DevTools

### Chrome/Edge DevTools

1. **Open DevTools**: Press `F12` or `Cmd+Option+I` (Mac)

2. **Go to Application tab**:
   - Click "Application" tab
   - Select "Service Workers" in left panel
   - You should see the service worker registered and active

3. **Test Offline Mode**:
   - Go to "Network" tab
   - Check "Offline" checkbox at top
   - Try navigating pages - cached content still loads!

4. **View Cached Files**:
   - Go to "Application" tab
   - Select "Cache Storage" in left panel
   - Expand cache names (images, api-cache, pages, assets)
   - Click on each to see cached files

5. **View Stored Data**:
   - Go to "Application" tab
   - Select "Local Storage" in left panel
   - View your profile and appointment data stored offline

### Firefox DevTools

1. **Open DevTools**: Press `F12` or `Cmd+Option+I`

2. **Go to Storage tab**:
   - Click "Storage" tab
   - View Cache Storage, Local Storage

3. **Test Offline**:
   - Use Web Console to run: `window.localStorage.getItem('sinai_patient')`
   - Toggle offline in Network tab

4. **View Service Worker**:
   - About > Debugging > This Firefox
   - Look for registered service workers

## Testing Offline Scenarios

### Scenario 1: First Visit Offline

1. Register/login with internet connected
2. Toggle offline in DevTools
3. Refresh page - your profile loads from cache!
4. Navigate to different pages - all cached content shows

**Expected**: Profile data, appointments, and pages load perfectly

### Scenario 2: Low Connectivity

1. In Chrome DevTools > Network tab
2. Set throttling to "Slow 2G" or "Slow 3G"
3. Try booking an appointment
4. The app queues the action and syncs when fast

**Expected**: App remains responsive even with slow connection

### Scenario 3: Connection Loss During Action

1. Set network to "Offline"
2. Try to update your profile
3. The form queues the change
4. Go "Online" and it auto-syncs

**Expected**: Yellow offline indicator appears, then syncs automatically

### Scenario 4: Multiple Offline Sessions

1. Load appointment page (online)
2. Go offline and update appointment notes
3. Navigate around offline
4. Go online - all changes sync back

**Expected**: No data loss, everything syncs seamlessly

## Performance Testing

### Load Time Comparison

**First visit** (cold cache):
```bash
# In DevTools > Network tab
# Check load sizes with throttling enabled
Initial load: ~2-3 MB (first time only)
```

**Subsequent visits** (warm cache):
```bash
# Reload page with cache:
# -> Almost instant (cache used)
# -> ~100 KB of new data only
```

### Cache Hit Rate

1. Open DevTools > Application > Service Workers
2. You should see:
   - `google-fonts` cache (CSS fonts)
   - `images` cache (graphics)
   - `api-cache` (data requests)
   - `pages` (HTML pages)
   - `assets` (JS/CSS)

All these appear = offline mode working!

## Simulating Real-World Conditions

### Add Service Worker Delays

In Chrome DevTools:
1. Application > Service Workers
2. Find "Sinai Hospital" service worker
3. Enable "Update on Reload"
4. Enable "Offline" checkbox
5. Reload and watch how pages load from cache

### Test Slow Networks

In Network tab:
1. Set throttling to "Fast 2G"
2. Book an appointment
3. Watch the app handle slow requests gracefully
4. Check that offline indicator shows appropriately

### Test Interrupted Connections

1. Enable offline
2. Start loading a page
3. Go online mid-load
4. The page completes normally from cache

**Expected**: Seamless recovery, no error messages

## Debugging Offline Issues

### Check Service Worker Installation

```javascript
// Open DevTools console and run:
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    console.log('Service Workers:', registrations);
    registrations.forEach(reg => console.log('Scope:', reg.scope, 'Active:', reg.active));
  });
}
```

### View Stored Patient Data

```javascript
// In DevTools console:
const patient = localStorage.getItem('sinai_patient');
console.log('Patient Data:', JSON.parse(patient));

const appointments = localStorage.getItem('sinai_appointments');
console.log('Appointments:', JSON.parse(appointments));
```

### Check Queued Actions

```javascript
// View actions waiting to sync:
const queue = localStorage.getItem('sinai_queue_actions');
console.log('Queued Actions:', JSON.parse(queue || '[]'));
```

### Monitor Cache Updates

```javascript
// In DevTools console:
caches.keys().then(names => {
  console.log('Available caches:', names);
  names.forEach(name => {
    caches.open(name).then(cache => {
      cache.keys().then(requests => {
        console.log(`Cache [${name}]: ${requests.length} files`);
      });
    });
  });
});
```

## Testing on Real Devices

### iOS (iPhone/iPad)

1. Open Safari
2. Go to Sinai Hospital website
3. Tap Share → "Add to Home Screen"
4. Open the app from home screen
5. DevTools not available, but you can:
   - Go offline in Settings > WiFi
   - Tap airplane mode
   - App works perfectly!

### Android Phone

1. Open Chrome
2. Go to Sinai Hospital website
3. Tap Menu (⋮) → "Install app"
4. Open from app drawer
5. Simulate offline:
   - Toggle airplane mode
   - Disable WiFi & mobile data
   - App continues working!

## Common Issues & Fixes

### Service Worker Not Installing

```bash
# Clear everything and restart:
npm run build
rm -rf dist node_modules
npm install
npm run build
npm run preview
```

### Cache Not Updating

In DevTools:
1. Application > Service Workers
2. Click "Unregister"
3. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
4. Reload page to re-register

### Data Not Syncing

```javascript
// In console, manually trigger sync:
navigator.serviceWorker.ready.then(reg => {
  reg.sync.register('sync-tag').then(() => {
    console.log('Sync registered');
  });
});
```

## Performance Metrics

After setting up offline, you should see:

- ✅ Service Worker active
- ✅ Cache hit on repeated visits
- ✅ Offline indicator shows correctly
- ✅ Data syncs within 24 hours
- ✅ No 404 errors when offline
- ✅ Appointment data persists offline

## Monitoring in Production

### Check Service Worker Health

```javascript
navigator.serviceWorker.oncontrollerchange = () => {
  console.log('Service Worker updated!');
};

navigator.serviceWorker.onmessage = (event) => {
  console.log('Message from SW:', event.data);
};
```

### Monitor Cache Size

```javascript
// Estimate cache usage:
let totalSize = 0;
caches.keys().then(names => {
  names.forEach(name => {
    caches.open(name).then(cache => {
      cache.keys().then(requests => {
        Promise.all(
          requests.map(req => cache.match(req))
        ).then(responses => {
          responses.forEach(resp => {
            totalSize += resp.blob().size;
          });
          console.log('Total cache size:', (totalSize / 1024 / 1024).toFixed(2), 'MB');
        });
      });
    });
  });
});
```

## Best Practices Verified ✅

- PWA manifest configured correctly
- Service Worker auto-registers
- Images cached for 30 days
- API responses cached for 1 hour
- Old caches auto-cleaned
- Background sync enabled
- Works on slow networks (2G/3G)
- iOS and Android native app feel
- Automatic offline detection
- User-friendly offline UI

---

**Last Updated**: April 2026
**Version**: 1.0
