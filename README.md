# Adaptiv Repetitor

Android və veb üçün dərin diaqnostika və tam mənimsəmə platforması.

## Hazırkı mərhələ: 0.1.0 — ilkin tətbiq skeleti

- Azərbaycan dili, Riyaziyyat və İngilis dili seçimi
- 20 / 40 / 80 suallıq diaqnostika həcmi
- Hər dəfə 10 suallıq blok prinsipi üçün başlanğıc interfeys
- Mobil və masaüstü üçün uyğunlaşan interfeys
- Capacitor vasitəsilə Android APK quruluşu
- GitHub Actions ilə avtomatik debug APK build
- İlkin lokal parametrlərin cihazda saxlanması

## Android APK yaratmaq

1. GitHub repozitoriyasının **Actions** bölməsini aç.
2. **Build Android APK** workflow-unu seç.
3. **Run workflow** düyməsini bas.
4. Build bitdikdən sonra **Artifacts** hissəsindən `adaptiv-repetitor-debug-apk` faylını yüklə.
5. Arxivi aç və `app-debug.apk` faylını Android cihazına köçür.

Yeni dəyişikliklər `main` branch-inə göndərildikdə də build avtomatik işə düşür.

## Lokal inkişaf

```bash
npm install
npm run dev
```

Android platformasını lokalda yaratmaq üçün:

```bash
npm run build
npx cap add android
npx cap sync android
```

## Hələ hazırlanmalıdır

- Real sual bankı və I yarımil proqram xəritəsi
- Cavabların mövzu / alt-bacarıq / çətinlik / səhv tipi üzrə analizi
- Ardıcıl 3 düzgün cavabla mənimsəmə izləyicisi
- Sokratik repetitor və AI model seçimi
- Təhlükəsiz server tərəfli AI inteqrasiyası
- İstifadəçi profili, sinxronizasiya və Bilik Xəritəsi
- Elmi əsaslı təkrar və irəliləyiş hesabatları

**Qeyd:** Bu commit ilkin işlək interfeys və APK build avtomatlaşdırmasını yaradır; tam AI repetitor və diaqnostika mühərriki hələ qoşulmayıb.
