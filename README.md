# برنامه مدیریت مالی شخصی

نسخه: **1.10.24** | تاریخ: **1405/09/22**

## ویژگی‌ها

✅ مدیریت هوشمند مخارج و درآمد  
✅ دریافت خودکار پیامک بانکی و ثبت تراکنش‌ها  
✅ مدیریت اقساط با یادآوری هوشمند  
✅ ردیابی بیمه‌نامه‌ها با یادآوری سررسید  
✅ لیست خرید و یادداشت‌های سریع  
✅ همگام‌سازی با فضای ابری (AWS S3)  
✅ سیستم چندکاربره با نقش‌های سازنده، کاربر و ناظر  
✅ **جدید:** حذف اقساط با دکمه حذف در اقساط فعال و پرداخت‌شده

## تغییرات نسخه 1.10.24

- اضافه شدن دکمه حذف قسط در بخش اقساط فعال
- اضافه شدن دکمه حذف در اقساط پرداخت‌شده
- پیاده‌سازی تابع `delInst()` برای حذف قسط با تأیید کاربر
- بهبود مدیریت اقساط و تجربه کاربری

## نصب و راه‌اندازی

### پیش‌نیازها
- Android Studio یا Gradle CLI
- JDK 11 یا بالاتر
- AWS S3 Bucket (اختیاری - برای همگام‌سازی)

### مراحل بیلد

1. کلون کردن مخزن:
```bash
git clone https://github.com/your-username/personal-finance-app.git
cd personal-finance-app
```

2. بیلد با Gradle:
```bash
./gradlew assembleRelease
```

3. فایل APK در مسیر زیر قرار می‌گیرد:
```
app/build/outputs/apk/release/app-release.apk
```

### بیلد خودکار با GitHub Actions

این مخزن دارای workflow خودکار GitHub Actions است که:
- در هر push به برنچ `main` فعال می‌شود
- APK را بیلد می‌کند
- به عنوان artifact ذخیره می‌کند

برای استفاده از بیلد خودکار:
1. کد را به GitHub push کنید
2. به تب **Actions** بروید
3. آخرین workflow را باز کنید
4. فایل APK را از بخش **Artifacts** دانلود کنید

## ساختار پروژه

```
├── app/
│   ├── src/main/
│   │   ├── assets/
│   │   │   └── index.html          # وب‌اپلیکیشن اصلی (Single File)
│   │   ├── java/ir/personal/sms/
│   │   │   ├── MainActivity.java   # Activity اصلی
│   │   │   ├── SmsReceiver.java    # دریافت SMS
│   │   │   ├── UpdateManager.java  # مدیریت بروزرسانی
│   │   │   └── Store.java          # مدیریت داده‌ها
│   │   └── AndroidManifest.xml
│   └── build.gradle
├── .github/workflows/
│   └── build.yml                   # CI/CD workflow
└── README.md
```

## تنظیمات اولیه

### 1. تنظیم کلیدهای AWS S3 (اختیاری)

برای استفاده از همگام‌سازی ابری:
1. یک S3 Bucket در AWS ایجاد کنید
2. IAM User با دسترسی S3 بسازید
3. Access Key و Secret Key را در برنامه وارد کنید

### 2. افزودن سرشماره‌های بانکی

1. به بخش **پیامک بانکی** بروید
2. سرشماره‌های بانک‌ها را اضافه کنید (مثلاً `500011`)
3. شماره حساب‌های خود را وارد کنید

### 3. ایجاد کاربران (چندکاربره)

1. به بخش **نقش کاربران** بروید (فقط سازنده)
2. کاربران جدید با نقش‌های مختلف ایجاد کنید
3. رمز اولیه را به کاربران ارسال کنید

## مجوزهای مورد نیاز

```xml
<uses-permission android:name="android.permission.RECEIVE_SMS"/>
<uses-permission android:name="android.permission.READ_SMS"/>
<uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
<uses-permission android:name="android.permission.INTERNET"/>
```

## سیستم بروزرسانی خودکار

برنامه به صورت خودکار از فایل `version.json` در S3 بررسی می‌کند:
- اگر نسخه جدیدتری موجود باشد، نوتیفیکیشن نمایش می‌دهد
- فایل HTML جدید دانلود می‌شود
- در ورود بعدی، نسخه جدید بارگذاری می‌شود

## لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

## توسعه‌دهنده

ساخته شده با ❤️ برای مدیریت بهتر امور مالی شخصی
