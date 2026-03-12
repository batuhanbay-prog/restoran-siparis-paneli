# Restoran Sipariş Paneli

Modern ve kullanıcı dostu bir restoran sipariş yönetim sistemi. Çoklu masa desteği, kategori filtreleme ve gerçek zamanlı veri senkronizasyonu ile restoranlar için geliştirilmiş web tabanlı sipariş uygulaması.

## Özellikler

- **Çoklu Masa Yönetimi**: 5 sabit masa + sınırsız yeni masa ekleme
- **Ürün Yönetimi**: Ürün ekleme, düzenleme, silme
- **Kategori Sistemi**: Yemek, İçecek, Tatlı kategorileri
- **Arama & Filtreleme**: Hızlı ürün arama ve kategori bazlı filtreleme
- **Sipariş Yönetimi**: Masa bazlı sipariş takibi, adet artırma/azaltma
- **Ödeme Sistemi**: Masa bazlı ödeme alma ve sipariş sıfırlama
- **Responsive Tasarım**: Mobil, tablet ve desktop uyumlu
- **Gerçek Zamanlı Veri**: Firebase Firestore entegrasyonu

## Teknolojiler

- **Frontend**: React.js (Functional Components & Hooks)
- **UI Framework**: Bootstrap 5 & react-bootstrap
- **Backend**: Firebase Firestore
- **Hosting**: Firebase Hosting
- **Icons**: react-icons
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: localStorage (masa verileri)

## Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn
- Firebase hesabı

### Adımlar

1. Projeyi klonlayın
```bash
git clone <repository-url>
cd restoran-siparis-paneli
```

2. Bağımlılıkları yükleyin
```bash
npm install
```

3. Firebase yapılandırması

`src/firebase/config.js` dosyasını kendi Firebase bilgilerinizle güncelleyin:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

4. Firebase Firestore kurallarını ayarlayın
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

## Kullanım

### Geliştirme Ortamı

```bash
npm start
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde açılacaktır.

### Production Build

```bash
npm run build
```

### Firebase Deployment

```bash
firebase deploy --only hosting
```

## Kullanım Kılavuzu

1. **Masa Seçimi**: Sağ panelden bir masa seçin veya yeni masa oluşturun
2. **Ürün Ekleme**: Sol menüden ürünlere "Siparişe Ekle" butonuna tıklayın
3. **Filtreleme**: Kategori butonları veya arama kutusu ile ürün bulun
4. **Sipariş Yönetimi**: Masa panelinde adet artırma/azaltma veya silme yapın
5. **Ödeme**: "Ödeme Al ve Kapat" butonu ile masayı sıfırlayın

## Proje Yapısı

```
src/
├── components/
│   ├── AddProductForm.js    # Yeni ürün ekleme formu
│   ├── MenuList.js          # Ürün listesi ve filtreleme
│   ├── OrderItem.js         # Sipariş öğesi
│   ├── OrderPanel.js        # Sipariş paneli (eski)
│   ├── ProductCard.js       # Ürün kartı
│   └── TableManager.js      # Masa yönetim paneli
├── firebase/
│   └── config.js            # Firebase yapılandırması
├── App.js                   # Ana uygulama bileşeni
├── App.css                  # Stil dosyası
└── index.js                 # Giriş noktası
```

## Lisans

MIT

## İletişim

Proje Sahibi: Batuhan BAYTUN
