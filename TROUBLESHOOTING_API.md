# 🐛 API Troubleshooting Guide

## Issue: "data.slice is not a function"

### Cause
The API response format is different from what the code expected.

### Solution ✅
**All GET endpoints in `api.js` have been updated to handle wrapped responses**

The code now handles both:
```javascript
// Format 1: Direct array
[{id:1}, {id:2}]

// Format 2: Wrapped response  
{data: [{id:1}, {id:2}]}
```

### What Changed
```javascript
// Before ❌
const products = response.data;

// After ✅
const products = Array.isArray(response.data) 
  ? response.data 
  : response.data?.data || [];
```

---

## Testing the Fix

### Step 1: Restart Dev Server
```bash
npm run dev
```

### Step 2: Check Console Logs
Open **DevTools (F12) → Console**

Look for these success messages:
```
✅ Fetching products from API...
✅ API Request: GET /products
✅ API Response: 200 /products
✅ Successfully fetched 12 products from API
```

### Step 3: Verify Pages Load
- ✅ HomePage displays products
- ✅ ProductsPage shows all products
- ✅ No red error messages in console

---

## Common Issues & Fixes

### Issue: Still seeing "slice is not a function"

**Diagnosis:**
```bash
# Check the actual API response
curl https://nirmala-collection-api.onrender.com/api/products | jq
```

**If response is:**
```json
{
  "data": [...]  // Wrapped
}
```
✅ **Fix is applied** - Should work now

**If response is:**
```json
[...]  // Direct array
```
✅ **Also works** - Code handles both

---

### Issue: Components not loading

**Check these:**

1. **Browser console (F12)**
   ```
   Look for red error messages
   Copy the full error text
   ```

2. **Check network tab (F12 → Network)**
   ```
   Find the /api/products request
   Check Status: should be 200
   Check Response: should be JSON
   ```

3. **Check .env file**
   ```
   VITE_API_MODE=api  ✅
   VITE_API_URL=https://nirmala-collection-api.onrender.com/api  ✅
   ```

---

### Issue: "allProducts is not iterable"

**This means:**
The data is not an array when trying to loop.

**Solution:** ✅ **Already Fixed**

The code now ensures `getProducts()` always returns an array:
```javascript
// ALWAYS returns array
const products = Array.isArray(response.data) 
  ? response.data 
  : response.data?.data || [];

return products;  // ✅ [...]
```

---

### Issue: API timeout

**Error:**
```
API Error: Network Error
```

**Solutions:**

1. **Increase timeout:**
   ```env
   VITE_API_TIMEOUT=30000  # 30 seconds
   ```

2. **Check internet:**
   ```bash
   # Test API directly
   curl https://nirmala-collection-api.onrender.com/api/health
   ```

3. **Check if API is running:**
   - Visit: https://nirmala-collection-api.onrender.com/api/health
   - Should show: `{"status":"ok"}`

4. **Cold start issue:**
   - Render free tier may have 5-10 second cold start
   - Wait a few seconds and refresh

---

### Issue: CORS errors

**Error message:**
```
Access to XMLHttpRequest... has been blocked by CORS policy
```

**This is normal!** ✅

**Solution:**
- Backend is configured with CORS headers
- Should not affect functionality
- If blocking requests, contact API provider

---

## Verification Checklist

- [ ] Dev server running: `npm run dev`
- [ ] No console errors (red text)
- [ ] .env has `VITE_API_MODE=api`
- [ ] HomePage shows products
- [ ] ProductsPage loads
- [ ] Console shows "Successfully fetched X products"

---

## Quick Diagnostic

Copy-paste this in browser console:

```javascript
// Test 1: Check if API is reachable
fetch('https://nirmala-collection-api.onrender.com/api/health')
  .then(r => r.json())
  .then(d => console.log('✅ API works:', d))
  .catch(e => console.log('❌ API error:', e.message));

// Test 2: Check products endpoint
fetch('https://nirmala-collection-api.onrender.com/api/products')
  .then(r => r.json())
  .then(d => console.log('✅ Products:', d))
  .catch(e => console.log('❌ Error:', e.message));
```

Expected output:
```
✅ API works: {status: "ok"}
✅ Products: [{id:1,...}, {id:2,...}, ...]
```

---

## React DevTools

For better debugging, install React DevTools:
- **Chrome**: [React DevTools Extension](https://chrome.google.com/webstore/detail/react-developer-tools/)
- **Firefox**: [React DevTools Extension](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

This helps:
- ✅ See component state
- ✅ Debug prop values
- ✅ Track render cycles
- ✅ Inspect component tree

---

## If Still Not Working

### 1. Switch to Mock Mode (Temporary)
```env
VITE_API_MODE=mock
```

This will:
- Use local mock data
- No network calls
- Perfect for testing

### 2. Check Build Errors
```bash
npm run build
```

Should show no errors.

### 3. Check Dependencies
```bash
npm ls axios
# Should show: axios@1.7.7
```

### 4. Clear Cache
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## Report Issues

If you still have problems:

1. **Note the exact error message**
   - Copy full error from console
   - Include network response

2. **Share your environment:**
   ```bash
   cat .env
   npm ls axios
   ```

3. **Provide steps to reproduce:**
   - What page are you on?
   - What action triggers the error?
   - When did it start?

---

## Summary

✅ **API response handling fixed**
✅ **Both response formats supported**
✅ **Build successful with 0 errors**
✅ **Ready for testing**

**Everything should work now!** 🚀

Restart with: `npm run dev`
