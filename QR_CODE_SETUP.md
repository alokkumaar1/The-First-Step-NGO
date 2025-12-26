# QR Code Setup Guide

## ❌ Problem: QR Code nahi aa raha hai

Agar QR code display nahi ho raha, to yeh steps follow karein:

## ✅ Solution: QR Code Image Add Karein

### Step 1: QR Code Image Download/Prepare Karein

1. Apni Google Pay QR code image ko ready karein
2. Image format: PNG ya JPG
3. Image size: Minimum 256x256 pixels (512x512 recommended)

### Step 2: Image ko Public Folder me Add Karein

**Option A: Manual Copy**
1. Apni QR code image ko copy karein
2. Project folder me jayein: `F:\vikash\NGO Website\public\`
3. Image ko paste karein
4. Image ka naam change karein: `qr-code.png` (exact naam)

**Option B: Using File Explorer**
1. Windows Explorer open karein
2. Navigate to: `F:\vikash\NGO Website\public\`
3. QR code image ko drag & drop karein
4. Rename to: `qr-code.png`

### Step 3: File Name Important Hai!

Image ka naam **exactly** yeh hona chahiye:
- ✅ `qr-code.png` (correct)
- ✅ `qr-code.jpg` (correct)
- ❌ `QR-code.png` (wrong - capital letters)
- ❌ `qr_code.png` (wrong - underscore)
- ❌ `qrcode.png` (wrong - no hyphen)

### Step 4: Server Restart Karein

Image add karne ke baad:
```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
```

### Step 5: Test Karein

1. Browser me jayein: `http://localhost:3000/donate`
2. "QR Code Payment" button click karein
3. QR code display hona chahiye

## 🔍 Troubleshooting

### Issue 1: Image still nahi dikh raha

**Check karein:**
- File naam exactly `qr-code.png` hai?
- File `public` folder me hai? (not in `public/images`)
- Server restart kiya?

**Solution:**
```bash
# Check if file exists
cd "F:\vikash\NGO Website"
dir public\qr-code.*
```

### Issue 2: Image broken ya error

**Check karein:**
- Image file corrupt to nahi?
- Image format PNG ya JPG hai?
- File size too large to nahi? (should be < 5MB)

**Solution:**
- Image ko kisi image editor me open karein
- Save as PNG format
- Size check karein (256x256 ya 512x512)

### Issue 3: Next.js Image Error

Agar Next.js image error aaye, to:

1. **next.config.js** me check karein (already configured hai)
2. Image ko direct `<img>` tag se try karein (temporary)

## 📝 Quick Checklist

- [ ] QR code image ready hai
- [ ] Image ko `public` folder me copy kiya
- [ ] File naam `qr-code.png` hai (exact)
- [ ] Server restart kiya
- [ ] Browser me `/donate` page check kiya
- [ ] QR Code Payment option select kiya

## 🎯 Alternative: Direct Image Tag

Agar Next.js Image component se problem ho, to yeh code use karein:

```tsx
<img 
  src="/qr-code.png" 
  alt="QR Code" 
  className="w-64 h-64 object-contain"
  onError={(e) => {
    e.currentTarget.style.display = 'none';
  }}
/>
```

## 📞 Still Not Working?

Agar abhi bhi problem ho, to:
1. Browser console me error check karein (F12)
2. Network tab me check karein - image load ho rahi hai ya nahi
3. File path verify karein: `public/qr-code.png`

---

**Note:** Image file ko Git me commit nahi karna (already in .gitignore)



