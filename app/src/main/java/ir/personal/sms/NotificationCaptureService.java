package ir.personal.sms;

import android.app.Notification;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import android.content.Context;
import android.provider.Settings;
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
    android.content.SharedPreferences p=getSharedPreferences(PREF,MODE_PRIVATE);
    if(!p.getBoolean("enabled",false))return;
    Set<String> allowed=p.getStringSet("allowed_packages",java.util.Collections.emptySet());
    if(allowed.contains(sbn.getPackageName()))return;
    try{
      Notification n=sbn.getNotification();if(n==null)return;
      if((n.flags&Notification.FLAG_ONGOING_EVENT)!=0)return;
      CharSequence title=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_TITLE);
      CharSequence text=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_BIG_TEXT);
      if(TextUtils.isEmpty(text)&&n.extras!=null)text=n.extras.getCharSequence(Notification.EXTRA_TEXT);
      CharSequence sub=n.extras==null?null:n.extras.getCharSequence(Notification.EXTRA_SUB_TEXT);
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
