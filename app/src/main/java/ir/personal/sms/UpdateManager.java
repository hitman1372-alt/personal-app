package ir.personal.sms;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;
import androidx.core.app.NotificationCompat;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class UpdateManager {
    private static final String TAG = "UpdateManager";
    private static final String PREFS_NAME = "AppUpdatePrefs";
    private static final String KEY_VERSION_CODE = "versionCode";
    private static final String KEY_LAST_CHECK = "lastCheckTime";
    private static final String CHANNEL_ID = "app_updates";
    
    // 🔴 مهم: این URL ها را با آدرس GitHub Pages خود جایگزین کنید
    private static final String VERSION_URL = "https://YOUR_USERNAME.github.io/YOUR_REPO/version.json";
    private static final String HTML_URL = "https://YOUR_USERNAME.github.io/YOUR_REPO/app.html";
    
    private Context context;
    private SharedPreferences prefs;
    
    public UpdateManager(Context context) {
        this.context = context.getApplicationContext();
        this.prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        createNotificationChannel();
    }
    
    /**
     * بررسی وجود آپدیت جدید
     */
    public void checkForUpdates() {
        // جلوگیری از چک مکرر (حداقل 1 ساعت فاصله)
        long lastCheck = prefs.getLong(KEY_LAST_CHECK, 0);
        long currentTime = System.currentTimeMillis();
        if (currentTime - lastCheck < 3600000) { // 1 hour
            Log.d(TAG, "Recently checked, skipping");
            return;
        }
        
        new Thread(() -> {
            try {
                JSONObject versionInfo = fetchVersionInfo();
                if (versionInfo != null) {
                    int remoteVersion = versionInfo.getInt("versionCode");
                    int localVersion = getCurrentVersion();
                    
                    Log.d(TAG, "Local: " + localVersion + ", Remote: " + remoteVersion);
                    
                    if (remoteVersion > localVersion) {
                        showUpdateNotification(versionInfo);
                    }
                }
                
                prefs.edit().putLong(KEY_LAST_CHECK, currentTime).apply();
                
            } catch (Exception e) {
                Log.e(TAG, "Error checking updates", e);
            }
        }).start();
    }
    
    /**
     * دریافت اطلاعات نسخه از سرور
     */
    private JSONObject fetchVersionInfo() {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(VERSION_URL);
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(10000);
            conn.setReadTimeout(10000);
            conn.setRequestProperty("Cache-Control", "no-cache");
            
            int responseCode = conn.getResponseCode();
            if (responseCode == 200) {
                BufferedReader reader = new BufferedReader(
                    new InputStreamReader(conn.getInputStream())
                );
                StringBuilder response = new StringBuilder();
                String line;
                while ((line = reader.readLine()) != null) {
                    response.append(line);
                }
                reader.close();
                
                return new JSONObject(response.toString());
            }
        } catch (Exception e) {
            Log.e(TAG, "Error fetching version info", e);
        } finally {
            if (conn != null) conn.disconnect();
        }
        return null;
    }
    
    /**
     * دانلود HTML جدید
     */
    public boolean downloadUpdate() {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(HTML_URL);
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(30000);
            conn.setReadTimeout(30000);
            
            int responseCode = conn.getResponseCode();
            if (responseCode == 200) {
                File htmlFile = getHtmlFile();
                FileOutputStream fos = new FileOutputStream(htmlFile);
                InputStream is = conn.getInputStream();
                
                byte[] buffer = new byte[4096];
                int bytesRead;
                while ((bytesRead = is.read(buffer)) != -1) {
                    fos.write(buffer, 0, bytesRead);
                }
                
                fos.close();
                is.close();
                
                // ذخیره نسخه جدید
                JSONObject versionInfo = fetchVersionInfo();
                if (versionInfo != null) {
                    int newVersion = versionInfo.getInt("versionCode");
                    prefs.edit().putInt(KEY_VERSION_CODE, newVersion).apply();
                }
                
                Log.d(TAG, "Update downloaded successfully");
                return true;
            }
        } catch (Exception e) {
            Log.e(TAG, "Error downloading update", e);
        } finally {
            if (conn != null) conn.disconnect();
        }
        return false;
    }
    
    /**
     * نمایش نوتیفیکیشن برای بروزرسانی
     */
    private void showUpdateNotification(JSONObject versionInfo) {
        try {
            String versionName = versionInfo.getString("versionName");
            String description = versionInfo.getString("description");
            
            // Intent برای باز کردن اپلیکیشن
            Intent intent = new Intent(context, MainActivity.class);
            intent.setAction("ACTION_UPDATE_APP");
            intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            
            PendingIntent pendingIntent = PendingIntent.getActivity(
                context, 0, intent, 
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            
            NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(android.R.drawable.stat_sys_download_done)
                .setContentTitle("نسخه جدید در دسترس است!")
                .setContentText("نسخه " + versionName + ": " + description)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setAutoCancel(true)
                .setContentIntent(pendingIntent)
                .addAction(android.R.drawable.stat_sys_download, "بروزرسانی", pendingIntent);
            
            NotificationManager notificationManager = 
                (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            
            if (notificationManager != null) {
                notificationManager.notify(1001, builder.build());
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error showing notification", e);
        }
    }
    
    /**
     * ایجاد کانال نوتیفیکیشن (Android 8+)
     */
    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "بروزرسانی‌های اپلیکیشن",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("اعلان‌های مربوط به نسخه‌های جدید");
            
            NotificationManager notificationManager = 
                context.getSystemService(NotificationManager.class);
            
            if (notificationManager != null) {
                notificationManager.createNotificationChannel(channel);
            }
        }
    }
    
    /**
     * دریافت مسیر فایل HTML محلی
     */
    public File getHtmlFile() {
        File dir = context.getFilesDir();
        return new File(dir, "app.html");
    }
    
    /**
     * بررسی وجود HTML محلی
     */
    public boolean hasLocalUpdate() {
        return getHtmlFile().exists();
    }
    
    /**
     * دریافت نسخه فعلی
     */
    public int getCurrentVersion() {
        return prefs.getInt(KEY_VERSION_CODE, 31); // versionCode اولیه
    }
    
    /**
     * پاک کردن HTML محلی
     */
    public void clearLocalUpdate() {
        File htmlFile = getHtmlFile();
        if (htmlFile.exists()) {
            htmlFile.delete();
        }
        prefs.edit().remove(KEY_VERSION_CODE).apply();
    }
}
