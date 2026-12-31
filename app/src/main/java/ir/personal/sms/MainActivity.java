package ir.personal.sms;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.*;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.provider.ContactsContract;
import android.provider.OpenableColumns;
import android.text.InputType;
import android.provider.Telephony;
import android.telephony.SmsManager;
import android.telephony.SubscriptionManager;
import android.webkit.*;
import android.widget.Toast;
import android.widget.EditText;
import androidx.core.content.FileProvider;
import android.content.ClipData;
import android.util.Base64;
import java.util.HashMap;
import java.util.Map;
import java.io.*;

public class MainActivity extends Activity {
  private static final Map<String,String> CONTACT_CACHE=new HashMap<>();
  private static final int FILE_CHOOSER_REQUEST=5012;
  private static final int PERSONAL_PICKER_REQUEST=5013;
  private ValueCallback<Uri[]> fileChooserCallback;
  private static boolean CONTACT_CACHE_LOADED=false;
  private static String normalizePhoneForLookup(String value){if(value==null)return "";String d=value.replaceAll("[^0-9]","");if(d.startsWith("0098"))d="0"+d.substring(4);else if(d.startsWith("98")&&d.length()>10)d="0"+d.substring(2);return d.length()>10?d.substring(d.length()-10):d;}
  private void loadContactCache(){synchronized(CONTACT_CACHE){if(CONTACT_CACHE_LOADED)return;}if(Build.VERSION.SDK_INT>=23&&checkSelfPermission(Manifest.permission.READ_CONTACTS)!=PackageManager.PERMISSION_GRANTED)return;java.util.Map<String,String> found=new java.util.HashMap<>();try(Cursor c=getContentResolver().query(ContactsContract.CommonDataKinds.Phone.CONTENT_URI,new String[]{ContactsContract.CommonDataKinds.Phone.NUMBER,ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME},null,null,null)){while(c!=null&&c.moveToNext()){String number=c.getString(0),name=c.getString(1);if(name!=null&&!name.trim().isEmpty()){String key=normalizePhoneForLookup(number);if(!key.isEmpty())found.put(key,name.trim());}}}catch(Exception ignored){}synchronized(CONTACT_CACHE){CONTACT_CACHE.putAll(found);CONTACT_CACHE_LOADED=true;}}
  WebView w; UpdateManager updateManager; volatile boolean openKartOnStart=false; volatile boolean activityResumed=false;
  private final BroadcastReceiver bankResolvedReceiver=new BroadcastReceiver(){@Override public void onReceive(Context c,Intent i){if(activityResumed&&w!=null)w.postDelayed(()->w.evaluateJavascript("if(typeof refreshNativeResolved==='function'){refreshNativeResolved()} if(typeof refreshNativePending==='function'){refreshNativePending()}",null),150);}};
  public void onCreate(Bundle b){
    super.onCreate(b);
    if(Build.VERSION.SDK_INT>=23){String[] perms=Build.VERSION.SDK_INT>=33?new String[]{Manifest.permission.RECEIVE_SMS,Manifest.permission.READ_SMS,Manifest.permission.READ_CONTACTS,Manifest.permission.POST_NOTIFICATIONS}:new String[]{Manifest.permission.RECEIVE_SMS,Manifest.permission.READ_SMS,Manifest.permission.READ_CONTACTS};requestPermissions(perms,1);}
    // Once the app is opened, pending transactions are visible in Cartable; clear
    // stale bank alerts left in Android's shade by earlier bulk inbox scans.
    clearBankTransactionNotifications();
    openKartOnStart=getIntent()!=null&&getIntent().getBooleanExtra("open_kart",false);updateManager=new UpdateManager(this);w=new WebView(this);WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);s.setAllowContentAccess(true);s.setCacheMode(WebSettings.LOAD_DEFAULT);
    w.setWebChromeClient(new WebChromeClient(){
      @Override public boolean onShowFileChooser(WebView webView,ValueCallback<Uri[]> callback,FileChooserParams params){
        if(fileChooserCallback!=null)fileChooserCallback.onReceiveValue(null);
        fileChooserCallback=callback;
        try{
          Intent pick=new Intent(Intent.ACTION_OPEN_DOCUMENT);
          pick.addCategory(Intent.CATEGORY_OPENABLE);
          pick.setType("*/*");
          pick.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"image/*","application/pdf","text/plain","text/markdown","text/csv","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/rtf","application/vnd.oasis.opendocument.text"});
          if(params!=null&&params.getMode()==FileChooserParams.MODE_OPEN_MULTIPLE)pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true);
          pick.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
          startActivityForResult(pick,FILE_CHOOSER_REQUEST);
          return true;
        }catch(Exception e){
          if(fileChooserCallback!=null){fileChooserCallback.onReceiveValue(null);fileChooserCallback=null;}
          Toast.makeText(MainActivity.this,"انتخاب‌گر فایل باز نشد: "+(e.getMessage()==null?"خطای اندروید":e.getMessage()),Toast.LENGTH_LONG).show();
          return true;
        }
      }
      @Override public boolean onJsAlert(WebView view,String url,String message,JsResult result){
        new AlertDialog.Builder(MainActivity.this).setTitle("پیام برنامه").setMessage(message).setPositiveButton("باشه",(d,which)->result.confirm()).setOnCancelListener(d->result.confirm()).show();return true;
      }
      @Override public boolean onJsConfirm(WebView view,String url,String message,JsResult result){
        new AlertDialog.Builder(MainActivity.this).setTitle("تأیید").setMessage(message).setPositiveButton("بله",(d,which)->result.confirm()).setNegativeButton("خیر",(d,which)->result.cancel()).setOnCancelListener(d->result.cancel()).show();return true;
      }
      @Override public boolean onJsPrompt(WebView view,String url,String message,String defaultValue,JsPromptResult result){
        EditText input=new EditText(MainActivity.this);input.setSingleLine(false);input.setText(defaultValue==null?"":defaultValue);input.setSelection(input.getText().length());
        new AlertDialog.Builder(MainActivity.this).setTitle(message).setView(input).setPositiveButton("ثبت",(d,which)->result.confirm(input.getText().toString())).setNegativeButton("انصراف",(d,which)->result.cancel()).setOnCancelListener(d->result.cancel()).show();return true;
      }
    });
    w.setWebViewClient(new WebViewClient(){@Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){if(r.isForMainFrame()&&!updateManager.hasLocalUpdate())w.loadUrl("file:///android_asset/index.html");}});
    w.addJavascriptInterface(new Br(),"Android");setContentView(w);IntentFilter bankFilter=new IntentFilter("ir.personal.sms.BANK_RESOLVED");if(Build.VERSION.SDK_INT>=33)registerReceiver(bankResolvedReceiver,bankFilter,Context.RECEIVER_NOT_EXPORTED);else registerReceiver(bankResolvedReceiver,bankFilter);loadHtml();
    updateManager.checkForUpdates(()->runOnUiThread(()->{loadHtml();Toast.makeText(this,"محتوای جدید برنامه دریافت شد",Toast.LENGTH_SHORT).show();}));
  }
  private void clearBankTransactionNotifications(){
    if(Build.VERSION.SDK_INT<23)return;
    try{
      NotificationManager manager=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);
      if(manager==null)return;
      for(StatusBarNotificationCompat item:activeBankNotifications(manager))manager.cancel(item.id);
    }catch(Exception e){android.util.Log.w("BankNotifications","Could not clear stale bank notifications",e);}
  }
  private static java.util.List<StatusBarNotificationCompat> activeBankNotifications(NotificationManager manager){
    java.util.ArrayList<StatusBarNotificationCompat> result=new java.util.ArrayList<>();
    if(Build.VERSION.SDK_INT>=23){
      for(android.service.notification.StatusBarNotification sbn:manager.getActiveNotifications()){
        if(Build.VERSION.SDK_INT>=26&&"bank_transactions".equals(sbn.getNotification().getChannelId()))result.add(new StatusBarNotificationCompat(sbn.getId()));
      }
    }
    return result;
  }
  private static final class StatusBarNotificationCompat{final int id;StatusBarNotificationCompat(int value){id=value;}}
  private void loadHtml(){if(updateManager.hasLocalUpdate())w.loadUrl("file://"+updateManager.getHtmlFile().getAbsolutePath());else w.loadUrl("file:///android_asset/index.html");}
  @Override protected void onActivityResult(int requestCode,int resultCode,Intent data){
    super.onActivityResult(requestCode,resultCode,data);
    if(requestCode==FILE_CHOOSER_REQUEST&&fileChooserCallback!=null){
      Uri[] result=null;
      if(resultCode==RESULT_OK&&data!=null){
        if(data.getClipData()!=null){int count=data.getClipData().getItemCount();result=new Uri[count];for(int i=0;i<count;i++)result[i]=data.getClipData().getItemAt(i).getUri();}
        else if(data.getData()!=null)result=new Uri[]{data.getData()};
      }
      if(result!=null){for(Uri uri:result){try{getContentResolver().takePersistableUriPermission(uri,Intent.FLAG_GRANT_READ_URI_PERMISSION);}catch(Exception ignored){}}}
      fileChooserCallback.onReceiveValue(result);fileChooserCallback=null;
    }
    if(requestCode==PERSONAL_PICKER_REQUEST){
      if(resultCode!=RESULT_OK||data==null){deliverPersonalPickerResult(new org.json.JSONArray());return;}
      java.util.ArrayList<Uri> picked=new java.util.ArrayList<>();
      if(data.getClipData()!=null){for(int i=0;i<data.getClipData().getItemCount();i++)picked.add(data.getClipData().getItemAt(i).getUri());}
      else if(data.getData()!=null)picked.add(data.getData());
      org.json.JSONArray files=new org.json.JSONArray();
      for(Uri uri:picked){
        try{
          String name="file",mime=getContentResolver().getType(uri);long size=-1;
          try(Cursor c=getContentResolver().query(uri,new String[]{OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE},null,null,null)){if(c!=null&&c.moveToFirst()){int ni=c.getColumnIndex(OpenableColumns.DISPLAY_NAME),si=c.getColumnIndex(OpenableColumns.SIZE);if(ni>=0&&c.getString(ni)!=null)name=c.getString(ni);if(si>=0)size=c.getLong(si);}}
          if(size>10L*1024L*1024L)throw new Exception("حجم فایل «"+name+"» بیشتر از ۱۰ مگابایت است");
          ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] buffer=new byte[8192];int n;try(InputStream in=getContentResolver().openInputStream(uri)){if(in==null)throw new Exception("خواندن فایل ممکن نشد");while((n=in.read(buffer))>0){if(out.size()+n>10L*1024L*1024L)throw new Exception("حجم فایل بیشتر از ۱۰ مگابایت است");out.write(buffer,0,n);}}
          org.json.JSONObject item=new org.json.JSONObject();item.put("name",name);item.put("type",mime==null?"application/octet-stream":mime);item.put("data",Base64.encodeToString(out.toByteArray(),Base64.NO_WRAP));files.put(item);
        }catch(Exception e){android.util.Log.e("PersonalFilePicker","خواندن فایل ناموفق بود",e);}
      }
      deliverPersonalPickerResult(files);
    }
  }
  private void deliverPersonalPickerResult(org.json.JSONArray files){
    if(w==null)return;String payload=org.json.JSONObject.quote(files.toString());
    w.post(()->w.evaluateJavascript("if(typeof onNativePersonalFilesPicked==='function'){onNativePersonalFilesPicked("+payload+")}",null));
  }
  @Override public void onRequestPermissionsResult(int requestCode,String[] permissions,int[] grantResults){super.onRequestPermissionsResult(requestCode,permissions,grantResults);if(requestCode==43){boolean granted=Build.VERSION.SDK_INT<23||checkSelfPermission(Manifest.permission.SEND_SMS)==PackageManager.PERMISSION_GRANTED;if(w!=null)w.post(()->w.evaluateJavascript("if(typeof onSmsPermissionResult===\'function\'){onSmsPermissionResult("+(granted?"true":"false")+")}",null));return;}if(requestCode==42||requestCode==1){boolean contactsGranted=Build.VERSION.SDK_INT<23||checkSelfPermission(Manifest.permission.READ_CONTACTS)==PackageManager.PERMISSION_GRANTED;if(contactsGranted){synchronized(CONTACT_CACHE){CONTACT_CACHE.clear();CONTACT_CACHE_LOADED=false;}if(requestCode==42)Toast.makeText(this,"دسترسی مخاطبین فعال شد",Toast.LENGTH_SHORT).show();if(w!=null)w.postDelayed(()->w.evaluateJavascript("if(typeof refreshMessageBoxFromDevice==='function')refreshMessageBoxFromDevice();else if(typeof renderMessageBox==='function')renderMessageBox()",null),250);}else if(requestCode==42){Toast.makeText(this,"مجوز مخاطبین داده نشد؛ برای نمایش نام‌ها باید اجازه دهید",Toast.LENGTH_LONG).show();}}}
  @Override protected void onNewIntent(Intent i){super.onNewIntent(i);setIntent(i);openKartOnStart=i!=null&&i.getBooleanExtra("open_kart",false);if(w!=null){w.postDelayed(()->w.evaluateJavascript("if(typeof refreshNativePending=== 'function'){refreshNativePending()} if(Android.consumeOpenKart&&Android.consumeOpenKart()&&typeof kart==='function'){kart()}",null),400);}}
  @Override protected void onResume(){super.onResume();activityResumed=true;if(w!=null)w.postDelayed(()->w.evaluateJavascript("if(typeof refreshNativeResolved==='function'){refreshNativeResolved()} if(typeof refreshNativePending=== 'function'){refreshNativePending()} if(typeof processIncomingSmsForRules==='function'){processIncomingSmsForRules()} if(document.body.classList.contains('message-fullscreen')&&typeof refreshMessageBoxFromDevice==='function'){refreshMessageBoxFromDevice()}",null),700);}
  @Override protected void onPause(){activityResumed=false;super.onPause();}
  @Override protected void onDestroy(){try{unregisterReceiver(bankResolvedReceiver);}catch(Exception ignored){}super.onDestroy();}
  public void onBackPressed(){
    if(w!=null){w.evaluateJavascript("document.body.classList.contains('message-fullscreen')?'MESSAGES':(document.body.classList.contains('notes-fullscreen')?'NOTES':'NORMAL')",value->{if("\"MESSAGES\"".equals(value)){w.evaluateJavascript("messageBoxClose()",null);}else if("\"NOTES\"".equals(value)){w.evaluateJavascript("notesClose()",null);}else{moveTaskToBack(true);}});}
    else moveTaskToBack(true);
  }
  class Br {
    @JavascriptInterface public void exitApp(){runOnUiThread(()->{if(Build.VERSION.SDK_INT>=21){finishAffinity();finishAndRemoveTask();}else finish();});}
    @JavascriptInterface public boolean consumeOpenKart(){boolean v=openKartOnStart;openKartOnStart=false;return v;}
    @JavascriptInterface public String pending(){return Store.pendingForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public String getTransactions(){return Store.pendingForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public String takeResolved(){return Store.takeResolvedForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public String getResolved(){return Store.resolvedForUser(MainActivity.this,Store.owner(MainActivity.this)).toString();}
    @JavascriptInterface public void ackResolved(String ids){Store.ackResolvedForUser(MainActivity.this,Store.owner(MainActivity.this),ids);}
    @JavascriptInterface public void done(String id){Store.done(MainActivity.this,id);}
    @JavascriptInterface public String senders(){return Store.senders(MainActivity.this);}
    @JavascriptInterface public void setSenders(String v){Store.sp(MainActivity.this).edit().putString("senders",v==null?"":v).putString("activeUser","guest").apply();}
    @JavascriptInterface public void setSenders(String v,String username){String owner=username==null||username.isEmpty()?"guest":username;Store.assignLegacyOwner(MainActivity.this,owner);Store.sp(MainActivity.this).edit().putString("senders",v==null?"":v).putString("activeUser",owner).apply();}
    @JavascriptInterface public String getS3Keys(){return Store.sp(MainActivity.this).getString("s3keys","[]");}
    @JavascriptInterface public void saveS3Keys(String accessKey,String secretKey){try{org.json.JSONArray a=new org.json.JSONArray().put(accessKey).put(secretKey);Store.sp(MainActivity.this).edit().putString("s3keys",a.toString()).apply();}catch(Exception ignored){}}
    @JavascriptInterface public int scan(){int n=0;try(Cursor c=getContentResolver().query(Uri.parse("content://sms/inbox"),new String[]{"address","body","date"},null,null,"date DESC LIMIT 300")){while(c!=null&&c.moveToNext()){String sender=c.getString(0),body=c.getString(1);long stamp=c.getLong(2);if(Store.match(MainActivity.this,sender)&&Store.add(MainActivity.this,sender,body,stamp)){n++;/* Historical inbox scan is a silent import. Only SmsReceiver may alert for a newly received SMS. */}}}catch(Exception e){android.util.Log.w("SmsScan","Inbox scan failed",e);}return n;}
    @JavascriptInterface public String getInbox(){
      loadContactCache();
      org.json.JSONArray a=new org.json.JSONArray();
      try(Cursor c=getContentResolver().query(Uri.parse("content://sms"),new String[]{"_id","address","body","date","type","thread_id"},"type IN (1,2)",null,"date DESC LIMIT 500")){
        while(c!=null&&c.moveToNext()){
          int type=c.getInt(4);if(type!=1&&type!=2)continue;
          String address=c.getString(1);org.json.JSONObject o=new org.json.JSONObject();
          o.put("id",c.getString(0));o.put("address",address==null?"":address);o.put("body",c.getString(2)==null?"":c.getString(2));o.put("date",c.getLong(3));o.put("type",type);o.put("direction",type==2?"sent":"received");o.put("thread_id",c.getString(5));
          String name=contactName(address);if(!name.isEmpty())o.put("contactName",name);
          a.put(o);
        }
      }catch(Exception ignored){}
      return a.toString();
    }
    private String contactName(String number){
      if(number==null||number.trim().isEmpty())return "";
      if(Build.VERSION.SDK_INT>=23&&checkSelfPermission(Manifest.permission.READ_CONTACTS)!=PackageManager.PERMISSION_GRANTED)return "";
      String key=normalizePhoneForLookup(number);
      synchronized(CONTACT_CACHE){String cached=CONTACT_CACHE.get(key);if(cached!=null)return cached;}
      // Fallback for unusual international formats not present in the bulk cache.
      String name="";
      try(Cursor c=getContentResolver().query(Uri.withAppendedPath(ContactsContract.PhoneLookup.CONTENT_FILTER_URI,Uri.encode(number)),new String[]{ContactsContract.PhoneLookup.DISPLAY_NAME},null,null,null)){
        if(c!=null&&c.moveToFirst())name=c.getString(0)==null?"":c.getString(0);
      }catch(Exception ignored){}
      if(!name.isEmpty()&&!key.isEmpty())synchronized(CONTACT_CACHE){CONTACT_CACHE.put(key,name);}
      return name;
    }
    @JavascriptInterface public int scanInbox(){return scan();}
    @JavascriptInterface public String deleteSms(String id){try{int n=getContentResolver().delete(Uri.parse("content://sms/"+id),null,null);return n>0?"OK":"NO_PERMISSION";}catch(Exception e){return "NO_PERMISSION";}}
    @JavascriptInterface public boolean canDeleteSms(){try{return getPackageName().equals(Telephony.Sms.getDefaultSmsPackage(MainActivity.this));}catch(Exception e){return false;}}
    @JavascriptInterface public void requestContactsPermission(){runOnUiThread(()->{if(Build.VERSION.SDK_INT>=23&&checkSelfPermission(Manifest.permission.READ_CONTACTS)!=PackageManager.PERMISSION_GRANTED){if(Build.VERSION.SDK_INT>=23&&!shouldShowRequestPermissionRationale(Manifest.permission.READ_CONTACTS)){requestPermissions(new String[]{Manifest.permission.READ_CONTACTS},42);}else{requestPermissions(new String[]{Manifest.permission.READ_CONTACTS},42);}}else{synchronized(CONTACT_CACHE){CONTACT_CACHE.clear();CONTACT_CACHE_LOADED=false;}if(w!=null)w.evaluateJavascript("if(typeof refreshMessageBoxFromDevice==='function')refreshMessageBoxFromDevice();else if(typeof renderMessageBox==='function')renderMessageBox()",null);}});} 
    @JavascriptInterface public boolean openPersonalFilePicker(){
      try{runOnUiThread(()->{try{Intent pick=new Intent(Intent.ACTION_OPEN_DOCUMENT);pick.addCategory(Intent.CATEGORY_OPENABLE);pick.setType("*/*");pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true);pick.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);startActivityForResult(pick,PERSONAL_PICKER_REQUEST);}catch(Exception e){String msg=e.getMessage()==null?"انتخاب‌گر فایل باز نشد":e.getMessage();if(w!=null)w.evaluateJavascript("if(typeof personalFilePickerError==='function'){personalFilePickerError("+org.json.JSONObject.quote(msg)+")}",null);}});return true;}catch(Exception e){return false;}
    }
    @JavascriptInterface public boolean shareText(String title,String text){try{runOnUiThread(()->{try{Intent send=new Intent(Intent.ACTION_SEND);send.setType("text/plain");send.putExtra(Intent.EXTRA_SUBJECT,title==null?"یادداشت":title);send.putExtra(Intent.EXTRA_TEXT,text==null?"":text);Intent chooser=Intent.createChooser(send,"اشتراک‌گذاری یادداشت");chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);startActivity(chooser);}catch(Exception e){Toast.makeText(MainActivity.this,"باز کردن پنجره اشتراک‌گذاری ممکن نشد: "+e.getMessage(),Toast.LENGTH_LONG).show();}});return true;}catch(Exception e){return false;}}
    @JavascriptInterface public void shareFiles(String json){runOnUiThread(()->{java.util.ArrayList<Uri> uris=new java.util.ArrayList<>();java.util.ArrayList<String> types=new java.util.ArrayList<>();try{org.json.JSONArray files=new org.json.JSONArray(json==null?"[]":json);if(files.length()==0)throw new Exception("هیچ فایلی انتخاب نشده است");if(files.length()>20)throw new Exception("حداکثر ۲۰ فایل را هم‌زمان انتخاب کنید");File dir=new File(getCacheDir(),"shared_files");if(!dir.exists()&&!dir.mkdirs())throw new Exception("ساخت پوشه موقت ناموفق بود");long total=0;for(int n=0;n<files.length();n++){org.json.JSONObject item=files.getJSONObject(n);String name=item.optString("name","file-"+(n+1));String mime=item.optString("type","application/octet-stream");String data=item.optString("data","");if(data.length()==0)throw new Exception("محتوای فایل «"+name+"» خالی است");byte[] bytes=Base64.decode(data,Base64.DEFAULT);total+=bytes.length;if(total>30L*1024L*1024L)throw new Exception("حجم مجموع فایل‌ها نباید بیشتر از ۳۰ مگابایت باشد");String safe=name.replaceAll("[^\\p{L}\\p{N}._-]","_");if(safe.isEmpty())safe="file-"+(n+1);File out=new File(dir,System.currentTimeMillis()+"_"+n+"_"+safe);try(FileOutputStream fos=new FileOutputStream(out)){fos.write(bytes);fos.flush();}Uri uri=FileProvider.getUriForFile(MainActivity.this,getPackageName()+".fileprovider",out);uris.add(uri);types.add(mime);}
        Intent send;if(uris.size()==1){send=new Intent(Intent.ACTION_SEND);send.setType(types.get(0));send.putExtra(Intent.EXTRA_STREAM,uris.get(0));send.setClipData(ClipData.newUri(getContentResolver(),"فایل",uris.get(0)));}else{send=new Intent(Intent.ACTION_SEND_MULTIPLE);String common=types.get(0);for(String t:types)if(!common.equals(t)){common="*/*";break;}send.setType(common);send.putParcelableArrayListExtra(Intent.EXTRA_STREAM,uris);ClipData clip=ClipData.newUri(getContentResolver(),"فایل‌ها",uris.get(0));for(int i=1;i<uris.size();i++)clip.addItem(new ClipData.Item(uris.get(i)));send.setClipData(clip);}send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);startActivity(Intent.createChooser(send,uris.size()==1?"اشتراک‌گذاری فایل":"اشتراک‌گذاری فایل‌ها"));
      }catch(Exception e){String msg=e.getMessage()==null?"آماده‌سازی فایل برای اشتراک‌گذاری ناموفق بود":e.getMessage();Toast.makeText(MainActivity.this,msg,Toast.LENGTH_LONG).show();}});}
    @JavascriptInterface public String requestSmsSendPermission(){if(Build.VERSION.SDK_INT>=23&&checkSelfPermission(Manifest.permission.SEND_SMS)!=PackageManager.PERMISSION_GRANTED){runOnUiThread(()->requestPermissions(new String[]{Manifest.permission.SEND_SMS},43));return "PERMISSION_REQUIRED";}return "GRANTED";}
    @JavascriptInterface public String sendSms(String number,String body){try{if(number==null||number.trim().isEmpty())return "INVALID_NUMBER";if(body==null||body.trim().isEmpty())return "EMPTY_MESSAGE";if(Build.VERSION.SDK_INT>=23&&checkSelfPermission(Manifest.permission.SEND_SMS)!=PackageManager.PERMISSION_GRANTED)return "PERMISSION_REQUIRED";SmsManager manager=null;try{if(Build.VERSION.SDK_INT>=22){int sub=SubscriptionManager.getDefaultSmsSubscriptionId();if(sub>=0)manager=SmsManager.getSmsManagerForSubscriptionId(sub);}}catch(Exception ignored){}if(manager==null)manager=Build.VERSION.SDK_INT>=31?getSystemService(SmsManager.class):SmsManager.getDefault();if(manager==null)return "SMS_UNAVAILABLE";String requestId=java.util.UUID.randomUUID().toString();java.util.ArrayList<String> parts=manager.divideMessage(body);java.util.ArrayList<PendingIntent> sent=new java.util.ArrayList<>();for(int i=0;i<parts.size();i++){Intent callback=new Intent(MainActivity.this,SmsSentReceiver.class).putExtra("requestId",requestId).putExtra("partIndex",i).putExtra("partCount",parts.size());int flags=PendingIntent.FLAG_UPDATE_CURRENT;if(Build.VERSION.SDK_INT>=23)flags|=PendingIntent.FLAG_IMMUTABLE;sent.add(PendingIntent.getBroadcast(MainActivity.this,requestId.hashCode()+i,callback,flags));}getSharedPreferences("sms_send_results",MODE_PRIVATE).edit().putString(requestId,"PENDING").apply();if(parts.size()>1)manager.sendMultipartTextMessage(number,null,parts,sent,null);else manager.sendTextMessage(number,null,body,sent.get(0),null);return "QUEUED:"+requestId;}catch(SecurityException e){return "PERMISSION_REQUIRED";}catch(Exception e){return "ERROR:"+(e.getMessage()==null?"ارسال پیامک ناموفق بود":e.getMessage());}}
    @JavascriptInterface public String getSmsSendResult(String requestId){if(requestId==null||requestId.isEmpty())return "ERROR:شناسه ارسال نامعتبر است";SharedPreferences p=getSharedPreferences("sms_send_results",MODE_PRIVATE);String value=p.getString(requestId,"PENDING");if(!"PENDING".equals(value))p.edit().remove(requestId).apply();return value;}
    @JavascriptInterface public boolean openSmsThread(String number){try{String n=number==null?"":number.trim();if(n.isEmpty())return false;Intent intent=new Intent(Intent.ACTION_VIEW,Uri.fromParts("sms",n,null));intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);startActivity(intent);return true;}catch(Exception e){return false;}}
    @JavascriptInterface public void openSmsComposer(String number,String body){try{Intent intent=new Intent(Intent.ACTION_SENDTO,Uri.fromParts("smsto",number==null?"":number,null));intent.putExtra("sms_body",body==null?"":body);intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);startActivity(intent);}catch(Exception e){runOnUiThread(()->Toast.makeText(MainActivity.this,"برنامه ارسال پیامک در دسترس نیست",Toast.LENGTH_SHORT).show());}}
    @JavascriptInterface public void scheduleReminder(String id,String title,String body,long when){try{Intent i=new Intent(MainActivity.this,ReminderReceiver.class).putExtra("title",title).putExtra("body",body).putExtra("id",id);PendingIntent pi=PendingIntent.getBroadcast(MainActivity.this,id.hashCode(),i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);AlarmManager am=(AlarmManager)getSystemService(ALARM_SERVICE);if(am!=null)am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,when,pi);}catch(Exception ignored){}}
    @JavascriptInterface public String testNotification(){try{SmsReceiver.test(MainActivity.this);return "OK";}catch(Exception e){return e.getMessage()==null?"ERROR":e.getMessage();}}
    @JavascriptInterface public void simulateSms(String sender,String body){try{if(Store.add(MainActivity.this,sender,body,System.currentTimeMillis())){org.json.JSONArray a=Store.arr(MainActivity.this,"pending");String id=a.length()>0?a.optJSONObject(a.length()-1).optString("id"):"test";SmsReceiver.notifyUser(MainActivity.this,body,sender,id);}}catch(Exception ignored){}}
    @JavascriptInterface public void openNotificationSettings(){try{Intent i=new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName());startActivity(i);}catch(Exception e){startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+getPackageName())));}}
    @JavascriptInterface public boolean canNotify(){NotificationManager n=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);return Build.VERSION.SDK_INT<24||n.areNotificationsEnabled();}
    @JavascriptInterface public String channelStatus(){if(Build.VERSION.SDK_INT<26)return "OK";NotificationManager n=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);NotificationChannel c=n.getNotificationChannel("bank_transactions");return c==null?"OK":(c.getImportance()==NotificationManager.IMPORTANCE_NONE?"SILENT":"OK");}

    @JavascriptInterface public boolean isBluBankInstalled(){try{getPackageManager().getPackageInfo("com.samanpr.blu",0);return true;}catch(Exception e){return false;}}
    @JavascriptInterface public boolean getBluBankCaptureEnabled(){return getSharedPreferences("notification_control",MODE_PRIVATE).getBoolean("blu_capture_enabled",false);}
    @JavascriptInterface public void setBluBankCaptureEnabled(boolean enabled){getSharedPreferences("notification_control",MODE_PRIVATE).edit().putBoolean("blu_capture_enabled",enabled).apply();}
    @JavascriptInterface public boolean hasNotificationListenerAccess(){return NotificationCaptureService.hasAccess(MainActivity.this);}
    @JavascriptInterface public void openNotificationListenerSettings(){try{startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS));}catch(Exception e){startActivity(new Intent(Settings.ACTION_SETTINGS));}}
    @JavascriptInterface public boolean getNotificationControlEnabled(){return getSharedPreferences("notification_control",MODE_PRIVATE).getBoolean("enabled",false);}
    @JavascriptInterface public void setNotificationControlEnabled(boolean enabled){getSharedPreferences("notification_control",MODE_PRIVATE).edit().putBoolean("enabled",enabled).apply();}
    @JavascriptInterface public void setNotificationAppAllowed(String pkg,boolean allowed){if(pkg==null||pkg.isEmpty())return;java.util.Set<String> s=new java.util.HashSet<>(getSharedPreferences("notification_control",MODE_PRIVATE).getStringSet("allowed_packages",java.util.Collections.emptySet()));if(allowed)s.add(pkg);else s.remove(pkg);getSharedPreferences("notification_control",MODE_PRIVATE).edit().putStringSet("allowed_packages",s).apply();}
    @JavascriptInterface public String getNotificationApps(){org.json.JSONArray a=new org.json.JSONArray();try{Intent q=new Intent(Intent.ACTION_MAIN,null);q.addCategory(Intent.CATEGORY_LAUNCHER);java.util.List<ResolveInfo> list=getPackageManager().queryIntentActivities(q,0);java.util.Set<String> allowed=getSharedPreferences("notification_control",MODE_PRIVATE).getStringSet("allowed_packages",java.util.Collections.emptySet());java.util.Set<String> seen=new java.util.HashSet<>();for(ResolveInfo ri:list){if(ri.activityInfo==null)continue;String pkg=ri.activityInfo.packageName;if(pkg.equals(getPackageName())||!seen.add(pkg))continue;String label=String.valueOf(ri.loadLabel(getPackageManager()));a.put(new org.json.JSONObject().put("package",pkg).put("label",label).put("allowed",allowed.contains(pkg)));}}catch(Exception ignored){}return a.toString();}
    @JavascriptInterface public String getCapturedNotifications(){return getSharedPreferences("notification_control",MODE_PRIVATE).getString("captured","[]");}
    @JavascriptInterface public void dismissCapturedNotification(String id){NotificationCaptureService.dismissCaptured(MainActivity.this,id);}
    @JavascriptInterface public void openNotificationApp(String pkg){try{if(pkg==null||pkg.isEmpty())return;Intent i=getPackageManager().getLaunchIntentForPackage(pkg);if(i!=null){i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);startActivity(i);}}catch(Exception ignored){}}
  }
}
