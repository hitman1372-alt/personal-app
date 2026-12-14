بسته به‌روزرسانی جزئی نسخه 1.10.23

این بسته فقط فایل‌های تغییرکرده را دارد. ZIP را روی رایانه/گوشی استخراج کنید و فایل‌ها را با همان مسیرها در ریشه مخزن GitHub جایگزین کنید:

1) docs/app.html
   نسخه وب برنامه که GitHub Pages منتشر می‌کند.
2) docs/version.json
   اطلاعات نسخه و توضیحات تغییرات.
3) app/src/main/assets/index.html
   نسخه محلی HTML که داخل APK قرار می‌گیرد؛ در Workflow نیز از docs/app.html همگام می‌شود.
4) app/src/main/java/ir/personal/sms/SmsReceiver.java
   جداکردن اعلان آزمایشی عمومی از پیامک آزمایشی بانکی.
5) app/build.gradle
   شماره نسخه پایه 1.10.23؛ Workflow پس از اجرا شماره انتشار را به‌روز می‌کند.

پس از Commit/Push، GitHub Actions را باز کنید. اجرای موفق، APK امضاشده را با نام Artifact برابر personal-sms-release می‌سازد.

توجه: تغییرات HTML از طریق GitHub Pages خودکار به برنامه‌های نصب‌شده می‌رسد. تغییر Java مربوط به اعلان آزمایشی نیازمند ساخت و نصب APK جدید است. امضای خروجی به همان کلید Debug ذخیره‌شده در Cache اکشن وابسته است.
