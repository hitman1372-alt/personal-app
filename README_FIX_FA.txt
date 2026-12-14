رفع خطای GitHub Actions - Gradle Wrapper

علت خطا: فایل gradlew در بسته قبلی پایان‌خط CRLF ویندوزی داشت. در لینوکس GitHub Actions، مفسر شل به شکل /bin/sh تشخیص داده می‌شد و اجرای ./gradlew با exit code 126 متوقف می‌شد.

محتویات:
- gradlew با پایان‌خط LF
- .github/workflows/build.yml با مرحله نرمال‌سازی خودکار gradlew پیش از اجرا
- .gitattributes برای حفظ پایان‌خط LF

روش اعمال:
1) ZIP را در یک پوشه موقت استخراج کنید.
2) gradlew را در ریشه مخزن جایگزین کنید.
3) پوشه .github را در ریشه مخزن کپی و فایل workflow را جایگزین کنید.
4) .gitattributes را در ریشه مخزن کپی کنید. اگر از قبل وجود دارد، فقط خط «gradlew text eol=lf» را به آن اضافه کنید.
5) در GitHub Desktop تغییرات را Commit و Push کنید.

این بسته فایل‌های app و docs را تغییر نمی‌دهد؛ بنابراین تغییرات برنامه و شماره نسخه دست‌نخورده می‌مانند.
