package ir.personal.sms;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

public class UpdateManager {
    private static final String TAG = "UpdateManager";
    private static final String PREFS_NAME = "AppUpdatePrefs";
    private static final String KEY_HTML_HASH = "htmlSha256";
    private static final String HTML_URL =
        "https://hitman1372-alt.github.io/personal-app/app.html";

    private final Context context;
    private final SharedPreferences prefs;

    public interface UpdateCallback {
        void onUpdateFinished(boolean updated);
    }

    public UpdateManager(Context context) {
        this.context = context.getApplicationContext();
        this.prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    }

    /**
     * Every app launch: fetch the published HTML without relying on a version number.
     * If its content changed, atomically replace the local copy and notify the activity.
     */
    public void checkForUpdates(UpdateCallback callback) {
        new Thread(() -> {
            boolean updated = false;
            HttpURLConnection conn = null;
            try {
                URL url = new URL(HTML_URL + "?nocache=" + System.currentTimeMillis());
                conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("GET");
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);
                conn.setUseCaches(false);
                conn.setRequestProperty("Cache-Control", "no-cache, no-store");
                conn.setRequestProperty("Pragma", "no-cache");

                int code = conn.getResponseCode();
                if (code == HttpURLConnection.HTTP_OK) {
                    byte[] data;
                    try (InputStream in = conn.getInputStream();
                         ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                        byte[] buffer = new byte[8192];
                        int n;
                        while ((n = in.read(buffer)) != -1) out.write(buffer, 0, n);
                        data = out.toByteArray();
                    }

                    String head = new String(data, 0, Math.min(data.length, 512),
                            java.nio.charset.StandardCharsets.UTF_8).toLowerCase();
                    if (data.length > 5000 &&
                            (head.contains("<!doctype html") || head.contains("<html"))) {
                        String remoteHash = sha256(data);
                        String savedHash = prefs.getString(KEY_HTML_HASH, "");
                        File target = getHtmlFile();
                        String currentHash = target.isFile() ? sha256File(target) : "";

                        if (!remoteHash.equals(savedHash) || !remoteHash.equals(currentHash)) {
                            File temp = new File(context.getFilesDir(), "app.html.download");
                            try (FileOutputStream fos = new FileOutputStream(temp)) {
                                fos.write(data);
                                fos.getFD().sync();
                            }
                            if (target.exists() && !target.delete()) {
                                throw new java.io.IOException("Cannot replace old HTML file");
                            }
                            if (!temp.renameTo(target)) {
                                throw new java.io.IOException("Cannot activate downloaded HTML");
                            }
                            prefs.edit().putString(KEY_HTML_HASH, remoteHash).apply();
                            updated = true;
                            Log.i(TAG, "Web app updated automatically");
                        }
                    } else {
                        Log.w(TAG, "Remote response is not a valid HTML page");
                    }
                } else {
                    Log.w(TAG, "Update server returned HTTP " + code);
                }
            } catch (Exception e) {
                Log.e(TAG, "Automatic web update failed; keeping current app", e);
            } finally {
                if (conn != null) conn.disconnect();
                if (callback != null) callback.onUpdateFinished(updated);
            }
        }).start();
    }

    private String sha256(byte[] data) throws Exception {
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(data);
        return toHex(digest);
    }

    private String sha256File(File file) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new java.io.FileInputStream(file)) {
            byte[] buffer = new byte[8192];
            int n;
            while ((n = in.read(buffer)) != -1) md.update(buffer, 0, n);
        }
        return toHex(md.digest());
    }

    private String toHex(byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) sb.append(String.format(java.util.Locale.US, "%02x", b & 0xff));
        return sb.toString();
    }

    public File getHtmlFile() {
        return new File(context.getFilesDir(), "app.html");
    }

    public boolean hasLocalUpdate() {
        File f = getHtmlFile();
        return f.isFile() && f.length() > 5000;
    }
}
