# 👨‍💻 Muzaffer Savcıoğlu - Kişisel Portfolyo

Merhaba 👋 Burası benim dijital dünyam. Yazılım geliştirme serüvenimde öğrendiklerimi, ürettiğim projeleri ve yeteneklerimi sergilemek için hazırladığım kişisel portfolyo sitemin kaynak kodlarındasınız.

Bu projeyi hem modern web teknolojilerini pratik etmek hem de kendimi ve işlerimi profesyonel bir şekilde sunabilmek için geliştirdim. Tasarımda sadelik ve kullaıcı deneyimini ön planda tutmaya çalıştım.

## 🚀 Proje Hakkında

Bu portfolyo sitesi, modern bir frontend geliştiricisinin ihtiyaç duyacağı güncel araçlar kullanılarak hazırlandı. Sadece statik bir site değil, etkileşimli ve dinamik bir yapıya sahip.

### Öne Çıkan Özellikler

*   **Çalışan projeler:** Yol bulma ve süreç zamanlama algoritmaları ile dijital saat sayfanın içinde çalışır.
*   **Gezi haritası:** Gezilen ülkeler gerçek coğrafi veriyle çizilir.
*   **Aydınlık/karanlık mod** ve **Türkçe/İngilizce** dil desteği.
*   **Mobil uyumlu** tek sayfa yapı.

## 🛠️ Kullanılan Teknolojiler

React, Vite ve sade CSS. Harita verisi `d3-geo` ve `world-atlas` ile önceden üretilir.

## 🏁 Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak isterseniz, aşağıdaki adımları takip edebilirsiniz. Oldukça basit!

1.  **Repoyu Klonlayın:**
    ```bash
    git clone https://github.com/muzaffersavci/muzaffer-portfolio.git
    cd MuzafferPortfolio
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    ```

3.  **Geliştirme Sunucusunu Başlatın:**
    ```bash
    npm run dev
    ```

4.  **Tarayıcıda Açın:**
    Terminalde size verilen linke (genellikle `http://localhost:5173`) tıklayarak siteyi görüntüleyebilirsiniz.

## 📂 Proje Yapısı

*   `src/data/content.js`: Sitedeki bütün metinler (TR ve EN) ve bağlantılar. Güncellemeler için genelde yalnızca bu dosya yeter.
*   `src/components`: Cümle çizimi, canlı proje örnekleri, çizimler ve gezi haritası.
*   `src/lib.js`: Yol bulma ve zamanlama algoritmaları.
*   `scripts/build-map.mjs`: Gezi haritasını üretir. Yeni ülke eklemek için burayı ve `content.js` dosyasını güncelleyip `node scripts/build-map.mjs` çalıştır.
*   `public/cv.pdf`: İndirilen CV.

---

Umarım projeyi incelerken keyif alırsınız! Herhangi bir sorunuz veya öneriniz olursa benimle iletişime geçmekten çekinmeyin. Kodlamaya devam! 🚀
