package ir.personal.sms;
import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.*;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.util.Log;
import android.widget.Toast;
import java.io.*;

public class MainActivity extends Activity {
  WebView w;
  UpdateManager updateManager;
  
  public void onCreate(Bundle b){
    super.onCreate(b);
    requestPermissions(new String[]{Manifest.permission.RECEIVE_SMS,Manifest.permission.READ_SMS,Manifest.permission.POST_NOTIFICATIONS,Manifest.permission.INTERNET},1);
    
    // ایجاد UpdateManager
    updateManager = new UpdateManager(this);
    
    w=new WebView(this);
    w.setBackgroundColor(android.graphics.Color.WHITE);
    WebSettings s=w.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(true);
    s.setAllowContentAccess(true);
    s.setJavaScriptCanOpenWindowsAutomatically(true);
    s.setCacheMode(WebSettings.LOAD_NO_CACHE);
    final boolean[] fallbackUsed = {false};
    w.setWebChromeClient(new WebChromeClient(){
      @Override public boolean onConsoleMessage(ConsoleMessage m) {
        Log.e("PersonalWebView", m.message()+" -- line "+m.lineNumber());
        return true;
      }
    });
    w.setWebViewClient(new WebViewClient(){
      @Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){
        if (r != null && r.isForMainFrame() && !fallbackUsed[0]) {
          fallbackUsed[0] = true;
          Log.e("PersonalWebView", "HTML load failed: "+e.getDescription());
          v.loadUrl("file:///android_asset/index.html");
        }
      }
      @Override public void onPageFinished(WebView v, String url) {
        super.onPageFinished(v, url);
        Log.d("PersonalWebView", "Page loaded: "+url);
      }
    });
    w.addJavascriptInterface(new Br(),"Android");
    setContentView(w);

    // ابتدا فایل همراه برنامه بارگذاری می‌شود؛ در صورت معتبر بودن، آپدیت محلی قابل استفاده است.
    loadHtml();    
    // بررسی آپدیت
    if ("ACTION_UPDATE_APP".equals(getIntent().getAction())) {
      showUpdateDialog();
    } else {
      updateManager.checkForUpdates();
    }
  }
  
  private void loadHtml() {
    // فایل آپدیت ناقص/خالی نباید صفحه سفید ایجاد کند.
    if (updateManager.hasLocalUpdate()) {
      File f = updateManager.getHtmlFile();
      if (f.isFile() && f.length() > 5000) {
        try (FileInputStream in = new FileInputStream(f)) {
          byte[] head = new byte[256];
          int n = in.read(head);
          String start = n > 0 ? new String(head, 0, n, "UTF-8").toLowerCase() : "";
          if (start.contains("<!doctype html") || start.contains("<html")) {
            w.loadUrl("file://" + f.getAbsolutePath());
            return;
          }
        } catch (Exception e) {
          Log.e("PersonalWebView", "Invalid local update; using bundled HTML", e);
        }
      }
    }
    w.loadUrl("file:///android_asset/index.html");
  }

  private void showUpdateDialog() {
    new AlertDialog.Builder(this)
      .setTitle("بروزرسانی در دسترس است")
      .setMessage("آیا می‌خواهید نسخه جدید را دانلود کنید؟")
      .setPositiveButton("بروزرسانی", (d, i) -> downloadUpdate())
      .setNegativeButton("بعداً", null)
      .show();
  }
  
  private void downloadUpdate() {
    Toast.makeText(this, "در حال دانلود...", Toast.LENGTH_SHORT).show();
    new Thread(() -> {
      boolean success = updateManager.downloadUpdate();
      runOnUiThread(() -> {
        if (success) {
          Toast.makeText(this, "بروزرسانی دانلود شد! لطفاً اپلیکیشن را ببندید و دوباره باز کنید.", Toast.LENGTH_LONG).show();
        } else {
          Toast.makeText(this, "خطا در دانلود", Toast.LENGTH_SHORT).show();
        }
      });
    }).start();
  }
  
  protected void onNewIntent(Intent i){super.onNewIntent(i);w.evaluateJavascript("smsCheck()",null);}
  public void onBackPressed(){moveTaskToBack(true);}
  
  class Br {
    @JavascriptInterface public String pending(){return Store.sp(MainActivity.this).getString("pending","[]");}
    @JavascriptInterface public void done(String id){Store.done(MainActivity.this,id);}
    @JavascriptInterface public String senders(){return Store.senders(MainActivity.this);}
    @JavascriptInterface public void setSenders(String v){Store.sp(MainActivity.this).edit().putString("senders",v).apply();}
    @JavascriptInterface public String getS3Keys(){return Store.sp(MainActivity.this).getString("s3keys","[]");}
    @JavascriptInterface public void saveS3Keys(String accessKey,String secretKey){
      Store.sp(MainActivity.this).edit().putString("s3keys","[\""+accessKey+"\",\""+secretKey+"\"]").apply();
    }
    @JavascriptInterface public int scan(){
      int n=0;
      try(Cursor c=getContentResolver().query(Uri.parse("content://sms/inbox"),new String[]{"address","body","date"},null,null,"date DESC LIMIT 300")){
        while(c!=null&&c.moveToNext()){
          if(Store.match(MainActivity.this,c.getString(0))&&Store.add(MainActivity.this,c.getString(1),c.getLong(2)))n++;
        }
      }catch(Exception e){}
      return n;
    }
  }
}
