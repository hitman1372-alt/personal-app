package ir.personal.sms;

import android.app.Notification;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import android.content.Context;
import android.provider.Settings;
import android.provider.Telephony;
import android.text.TextUtils;
import android.util.Log;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.HashSet;
import java.util.Set;

public class NotificationCaptureService extends NotificationListenerService {
  private static final String PREF="notification_control";
  public static boolean hasAccess(Context c){
    try{String enabled=Settings.Secure.getString(c.getContentResolver(),"enabled_notification_listeners");return enabled!=null&&enabled.contains(c.getPackageName()+"/"+NotificationCaptureService.class.getName());}catch(Exception e){return false;}
  }
  @Override public void onNotificationPosted(StatusBarNotification sbn){
    if(sbn==null||sbn.getPackageName()==null||sbn.getPackageName().equals(getPackageName()))return;
    String packageName=sbn.getPackageName();
    android.content.SharedPreferences p=getSharedPreferences(PREF,MODE_PRIVATE);
    // Bluebank is handled separately from SMS filtering. Its original Android
    // notification is deliberately left visible in the notification shade.
    if("com.samanpr.blu".equals(packageName)){
      if(!p.getBoolean("blu_capture_enabled",false))return;
      try{
        Notification n=sbn.getNotification();if(n==null)return;
        CharSequence title=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_TITLE);
        CharSequence text=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_BIG_TEXT);
        if(TextUtils.isEmpty(text)&&n.extras!=null)text=n.extras.getCharSequence(Notification.EXTRA_TEXT);
        CharSequence sub=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_SUB_TEXT);
        String body=(title==null?"":title.toString())+"\n"+(text==null?"":text.toString())+(sub==null?"":"\n"+sub.toString());
        long posted=sbn.getPostTime();
        String label="بلوبانک";
        String id=sbn.getKey()==null?(packageName+"-"+posted):sbn.getKey();
        synchronized(NotificationCaptureService.class){
          JSONArray processed;try{processed=new JSONArray(p.getString("blu_processed_keys","[]"));}catch(Exception e){processed=new JSONArray();}
          boolean alreadyProcessed=false;for(int i=0;i<processed.length();i++)if(id.equals(processed.optString(i)))alreadyProcessed=true;
          if(!alreadyProcessed){
            // Store only once per Android notification key, even if the app reposts or updates it.
            boolean stored=Store.add(this,"بلوبانک",body,posted);
            if(stored){
              JSONArray rows=Store.pendingForUser(this,Store.owner(this));
              JSONObject tx=rows.optJSONObject(rows.length()-1);
              if(tx!=null)SmsReceiver.notifyUser(this,body,"بلوبانک",tx.optString("id"));
              JSONArray nextProcessed=new JSONArray();nextProcessed.put(id);for(int i=0;i<processed.length()&&i<999;i++)nextProcessed.put(processed.get(i));p.edit().putString("blu_processed_keys",nextProcessed.toString()).apply();
            }
          }
          JSONArray old;try{old=new JSONArray(p.getString("captured","[]"));}catch(Exception e){old=new JSONArray();}
          boolean exists=false;for(int i=0;i<old.length();i++){JSONObject item=old.optJSONObject(i);if(item!=null&&id.equals(item.optString("id")))exists=true;}
          if(!exists){JSONArray next=new JSONArray();next.put(new JSONObject().put("id",id).put("package",packageName).put("app",label).put("title",title==null?"بلوبانک":title.toString()).put("text",text==null?(sub==null?"":sub.toString()):text.toString()).put("time",posted));for(int i=0;i<old.length()&&i<199;i++)next.put(old.get(i));p.edit().putString("captured",next.toString()).apply();}
        }
      }catch(Exception e){Log.w("NotificationCapture","Could not capture Bluebank notification",e);}
      return;
    }
    // Existing SMS filtering remains limited to the current default SMS app.
    String defaultSmsPackage=null;
    try{defaultSmsPackage=Telephony.Sms.getDefaultSmsPackage(this);}catch(Exception ignored){}
    if(defaultSmsPackage==null||!defaultSmsPackage.equals(packageName))return;
    if(!p.getBoolean("enabled",false))return;
    try{
      Notification n=sbn.getNotification();if(n==null)return;
      if((n.flags&Notification.FLAG_ONGOING_EVENT)!=0)return;
      CharSequence title=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_TITLE);
      CharSequence text=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_BIG_TEXT);
      if(TextUtils.isEmpty(text)&&n.extras!=null)text=n.extras.getCharSequence(Notification.EXTRA_TEXT);
      CharSequence sub=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_SUB_TEXT);
      // Capture only notifications whose displayed sender exactly matches a configured
      // bank/bill sender. Personal and advertising SMS stay in the Samsung Messages app.
      String senderTitle=title==null?"":title.toString();
      String senderSub=sub==null?"":sub.toString();
      if(!Store.match(this,senderTitle)&&!Store.match(this,senderSub)){
        // With notification filtering enabled, suppress non-bank SMS notifications
        // from the default messaging app. The SMS itself remains in that app's inbox.
        cancelNotification(sbn.getKey());
        return;
      }
      String label=sbn.getPackageName();try{label=String.valueOf(getPackageManager().getApplicationLabel(getPackageManager().getApplicationInfo(sbn.getPackageName(),0)));}catch(Exception ignored){}
      String id=sbn.getKey()==null?(sbn.getPackageName()+"-"+sbn.getPostTime()):sbn.getKey();
      synchronized(NotificationCaptureService.class){
        JSONArray old;try{old=new JSONArray(p.getString("captured","[]"));}catch(Exception e){old=new JSONArray();}
        boolean exists=false;for(int i=0;i<old.length();i++)if(id.equals(old.optJSONObject(i)==null?"":old.optJSONObject(i).optString("id")))exists=true;
        if(!exists){JSONArray next=new JSONArray();next.put(new JSONObject().put("id",id).put("package",sbn.getPackageName()).put("app",label).put("title",title==null?"":title.toString()).put("text",text==null?(sub==null?"":sub.toString()):text.toString()).put("time",sbn.getPostTime()));for(int i=0;i<old.length()&&i<199;i++)next.put(old.get(i));p.edit().putString("captured",next.toString()).apply();}
      }
      cancelNotification(sbn.getKey());
    }catch(Exception e){Log.w("NotificationCapture", "Could not capture notification",e);}
  }
  public static void dismissCaptured(Context c,String id){synchronized(NotificationCaptureService.class){android.content.SharedPreferences p=c.getSharedPreferences(PREF,Context.MODE_PRIVATE);JSONArray old;try{old=new JSONArray(p.getString("captured","[]"));}catch(Exception e){old=new JSONArray();}JSONArray next=new JSONArray();for(int i=0;i<old.length();i++){JSONObject o=old.optJSONObject(i);if(o!=null&&!id.equals(o.optString("id")))next.put(o);}p.edit().putString("captured",next.toString()).apply();}}
}
