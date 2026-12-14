package ir.personal.sms;

import android.Manifest;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.*;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.provider.Telephony;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;

public class MainActivity extends Activity {
  WebView w; UpdateManager updateManager; volatile boolean openKartOnStart=false;
  private final BroadcastReceiver bankResolvedReceiver=new BroadcastReceiver(){@Override public void onReceive(Context c,Intent i){if(w!=null)w.postDelayed(()->w.evaluateJavascript("if(typeof refreshNativePending==='function'){refreshNativePending()}",null),150);}};
  public void onCreate(Bundle b){
    super.onCreate(b);
    if(Build.VERSION.SDK_INT>=23){String[] perms=Build.VERSION.SDK_INT>=33?new String[]{Manifest.permission.RECEIVE_SMS,Manifest.permission.READ_SMS,Manifest.permission.POST_NOTIFICATIONS}:new String[]{Manifest.permission.RECEIVE_SMS,Manifest.permission.READ_SMS};requestPermissions(perms,1);}
    openKartOnStart=getIntent()!=null&&getIntent().getBooleanExtra("open_kart",false);updateManager=new UpdateManager(this);w=new WebView(this);WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowContentAccess(true);s.setCacheMode(WebSettings.LOAD_DEFAULT);
    w.setWebViewClient(new WebViewClient(){@Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){if(r.isForMainFrame()&&!updateManager.hasLocalUpdate())w.loadUrl("file:///android_asset/index.html");}});
    w.addJavascriptInterface(new Br(),"Android");setContentView(w);IntentFilter bankFilter=new IntentFilter("ir.personal.sms.BANK_RESOLVED");if(Build.VERSION.SDK_INT>=33)registerReceiver(bankResolvedReceiver,bankFilter,Context.RECEIVER_NOT_EXPORTED);else registerReceiver(bankResolvedReceiver,bankFilter);loadHtml();
    updateManager.checkForUpdates(()->runOnUiThread(()->{loadHtml();Toast.makeText(this,"محتوای جدید برنامه دریافت شد",Toast.LENGTH_SHORT).show();}));
  }
  private void loadHtml(){if(updateManager.hasLocalUpdate())w.loadUrl("file://"+updateManager.getHtmlFile().getAbsolutePath());else w.loadUrl("file:///android_asset/index.html");}
  @Override protected void onNewIntent(Intent i){super.onNewIntent(i);setIntent(i);openKartOnStart=i!=null&&i.getBooleanExtra("open_kart",false);if(w!=null){w.postDelayed(()->w.evaluateJavascript("if(typeof refreshNativePending=== 'function'){refreshNativePending()} if(Android.consumeOpenKart&&Android.consumeOpenKart()&&typeof kart==='function'){kart()}",null),400);}}
  @Override protected void onResume(){super.onResume();if(w!=null)w.postDelayed(()->w.evaluateJavascript("if(typeof refreshNativePending=== 'function'){refreshNativePending()}",null),250);}
  @Override protected void onDestroy(){try{unregisterReceiver(bankResolvedReceiver);}catch(Exception ignored){}super.onDestroy();}
  public void onBackPressed(){moveTaskToBack(true);}
  class Br {
    @JavascriptInterface public boolean consumeOpenKart(){boolean v=openKartOnStart;openKartOnStart=false;return v;}
    @JavascriptInterface public String pending(){return Store.pendingForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public String getTransactions(){return Store.pendingForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public String takeResolved(){return Store.takeResolvedForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public void done(String id){Store.done(MainActivity.this,id);}
    @JavascriptInterface public String senders(){return Store.senders(MainActivity.this);}
    @JavascriptInterface public void setSenders(String v){Store.sp(MainActivity.this).edit().putString("senders",v==null?"":v).putString("activeUser","guest").apply();}
    @JavascriptInterface public void setSenders(String v,String username){String owner=username==null||username.isEmpty()?"guest":username;Store.assignLegacyOwner(MainActivity.this,owner);Store.sp(MainActivity.this).edit().putString("senders",v==null?"":v).putString("activeUser",owner).apply();}
    @JavascriptInterface public String getS3Keys(){return Store.sp(MainActivity.this).getString("s3keys","[]");}
    @JavascriptInterface public void saveS3Keys(String accessKey,String secretKey){try{org.json.JSONArray a=new org.json.JSONArray().put(accessKey).put(secretKey);Store.sp(MainActivity.this).edit().putString("s3keys",a.toString()).apply();}catch(Exception ignored){}}
    @JavascriptInterface public int scan(){int n=0;try(Cursor c=getContentResolver().query(Uri.parse("content://sms/inbox"),new String[]{"address","body","date"},null,null,"date DESC LIMIT 300")){while(c!=null&&c.moveToNext()){if(Store.match(MainActivity.this,c.getString(0))&&Store.add(MainActivity.this,c.getString(0),c.getString(1),c.getLong(2)))n++;}}catch(Exception ignored){}return n;}
    @JavascriptInterface public String getInbox(){org.json.JSONArray a=new org.json.JSONArray();try(Cursor c=getContentResolver().query(Uri.parse("content://sms/inbox"),new String[]{"_id","address","body","date"},null,null,"date DESC LIMIT 200")){while(c!=null&&c.moveToNext()){org.json.JSONObject o=new org.json.JSONObject();o.put("id",c.getString(0));o.put("address",c.getString(1));o.put("body",c.getString(2));o.put("date",c.getLong(3));a.put(o);}}catch(Exception ignored){}return a.toString();}
    @JavascriptInterface public int scanInbox(){return scan();}
    @JavascriptInterface public String deleteSms(String id){try{int n=getContentResolver().delete(Uri.parse("content://sms/"+id),null,null);return n>0?"OK":"NO_PERMISSION";}catch(Exception e){return "NO_PERMISSION";}}
    @JavascriptInterface public boolean canDeleteSms(){try{return getPackageName().equals(Telephony.Sms.getDefaultSmsPackage(MainActivity.this));}catch(Exception e){return false;}}
    @JavascriptInterface public void scheduleReminder(String id,String title,String body,long when){try{Intent i=new Intent(MainActivity.this,ReminderReceiver.class).putExtra("title",title).putExtra("body",body).putExtra("id",id);PendingIntent pi=PendingIntent.getBroadcast(MainActivity.this,id.hashCode(),i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);AlarmManager am=(AlarmManager)getSystemService(ALARM_SERVICE);if(am!=null)am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,when,pi);}catch(Exception ignored){}}
    @JavascriptInterface public String testNotification(){try{SmsReceiver.test(MainActivity.this);return "OK";}catch(Exception e){return e.getMessage()==null?"ERROR":e.getMessage();}}
    @JavascriptInterface public void simulateSms(String sender,String body){try{if(Store.add(MainActivity.this,sender,body,System.currentTimeMillis())){org.json.JSONArray a=Store.arr(MainActivity.this,"pending");String id=a.length()>0?a.optJSONObject(a.length()-1).optString("id"):"test";SmsReceiver.notifyUser(MainActivity.this,body,sender,id);}}catch(Exception ignored){}}
    @JavascriptInterface public void openNotificationSettings(){try{Intent i=new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName());startActivity(i);}catch(Exception e){startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+getPackageName())));}}
    @JavascriptInterface public boolean canNotify(){NotificationManager n=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);return Build.VERSION.SDK_INT<24||n.areNotificationsEnabled();}
    @JavascriptInterface public String channelStatus(){if(Build.VERSION.SDK_INT<26)return "OK";NotificationManager n=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);NotificationChannel c=n.getNotificationChannel("bank_transactions");return c==null?"OK":(c.getImportance()==NotificationManager.IMPORTANCE_NONE?"SILENT":"OK");}
  }
}
