# iOS Deployment Guide - EVENTBIKE

## Förutsättningar
- Mac med Xcode installerat
- Apple Developer Account ($99/år)
- Node.js och npm installerat

## Steg-för-steg iOS-deployment

### 1. Exportera och klona projektet
```bash
# Exportera till GitHub via Lovable interface
# Klona sedan projektet lokalt
git clone [din-github-repo-url]
cd pedal-for-kids-event
npm install
```

### 2. Lägg till iOS-plattform
```bash
npx cap add ios
```

### 3. Bygg och synka
```bash
npm run build
npx cap sync ios
```

### 4. Öppna i Xcode
```bash
npx cap open ios
```

### 5. iOS-specifika inställningar i Xcode

#### App Information:
- **Bundle Identifier**: `app.lovable.260e2ef2f9884f8a8db9c6ead9515954`
- **Display Name**: `EVENTBIKE`
- **Version**: `1.0.0`

#### Permissions (lägg till i Info.plist vid behov):
- Kamera (för QR-kodskanning)
- Platsåtkomst (för kartor)
- Internet-åtkomst

#### App Icons:
- Lägg till app-ikoner i `ios/App/App/Assets.xcassets/AppIcon.appiconset/`
- Krav: 1024x1024px för App Store

### 6. Testa på simulator
1. Välj simulator i Xcode
2. Tryck Cmd+R för att köra

### 7. Testa på fysisk enhet
1. Anslut iPhone via USB
2. Välj enheten i Xcode
3. Första gången: Lita på utvecklarcertifikatet i iOS Inställningar

### 8. Publicera till App Store

#### Förberedelser:
1. **Apple Developer Account** - Registrera på developer.apple.com
2. **App Store Connect** - Skapa ny app på appstoreconnect.apple.com

#### Archive och Upload:
1. I Xcode: Product → Archive
2. Välj "Distribute App"
3. Välj "App Store Connect"
4. Följ instruktionerna för uppladdning

#### App Store Review:
- Väntetid: 1-7 dagar
- Följ Apples riktlinjer
- Beskriv tydligt appens syfte (välgörenhetsapp för Barncancerfonden)

## Vanliga problem och lösningar

### Build-fel:
```bash
# Rensa cache
npx cap sync ios --deployment
rm -rf ios/App/build
```

### Signing-problem:
- Kontrollera Apple Developer Account
- Uppdatera provisioning profiles
- Välj rätt Team i Xcode Project Settings

### Hot-reload utveckling:
Appen är konfigurerad för hot-reload från Lovable sandbox under utveckling.

## Live Testing
Appen kommer att ladda innehåll från Lovable-servern för utveckling, vilket gör det enkelt att testa uppdateringar i realtid.

---
**Support:** För ytterligare hjälp, kontakta Lovable support eller besök docs.lovable.dev