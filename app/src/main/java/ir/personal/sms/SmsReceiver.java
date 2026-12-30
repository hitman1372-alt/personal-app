package ir.personal.sms;
import android.app.*;
import android.content.*;
import android.os.Build;
import android.app.RemoteInput;
import android.telephony.SmsMessage;
import android.provider.Telephony;
import java.util.*;

public class SmsReceiver extends BroadcastReceiver {
  public void onReceive(Context c,Intent i){
    SmsMessage[] ms=Telephony.Sms.Intents.getMessagesFromIntent(i);if(ms==null||ms.length==0)return;
    Map<String,StringBuilder> by=new LinkedHashMap<>();
    for(SmsMessage m:ms){String a=m.getOriginatingAddress();if(a==null)continue;if(!by.containsKey(a))by.put(a,new StringBuilder());by.get(a).append(m.getMessageBody());}
    for(Map.Entry<String,StringBuilder> e:by.entrySet())if(Store.match(c,e.getKey())){
      String body=e.getValue().toString();long stamp=ms[0].getTimestampMillis();String unique=Integer.toHexString((e.getKey()+"|"+body+"|"+stamp).hashCode());
      // Only claim a notification after parsing has created a new financial row.
      if(Store.add(c,e.getKey(),body,stamp)){
        org.json.JSONArray rows=Store.arr(c,"pending");String id=rows.length()>0?rows.optJSONObject(rows.length()-1).optString("id"):unique;notifyUser(c,body,e.getKey(),id);
      }
    }
  }
  private static boolean claimNotification(Context c,String id){
    android.content.SharedPreferences p=c.getSharedPreferences("sms_notification_seen",0);String key="n_"+id;
    if(p.getBoolean(key,false))return false;p.edit().putBoolean(key,true).apply();return true;
  }
  private static void notifyMessage(Context c,String body,String sender,String id){
    NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm==null)return;
    String channel="bank_transactions";
    if(Build.VERSION.SDK_INT>=26)nm.createNotificationChannel(new NotificationChannel(channel,"پیامک‌های بانکی و قبوض",NotificationManager.IMPORTANCE_HIGH));
    Intent open=new Intent(c,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_SINGLE_TOP);
    PendingIntent content=PendingIntent.getActivity(c,id.hashCode(),open,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,channel):new Notification.Builder(c).setPriority(Notification.PRIORITY_HIGH);
    b.setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle("پیامک بانکی یا قبض جدید").setContentText("پیام از "+sender+" دریافت شد.").setStyle(new Notification.BigTextStyle().bigText(body)).setContentIntent(content).setAutoCancel(true);
    nm.notify(id.hashCode(),b.build());
  }
  static void notifyUser(Context c,String body,String sender,String id){
    if(id==null||id.trim().isEmpty())return;
    // A transaction can be discovered by the SMS receiver, inbox scan and app resume.
    // Persist the claim so the same transaction is not posted again after a restart.
    if(!claimNotification(c,id))return;
    NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm==null)return;
    String channel="bank_transactions";
    if(Build.VERSION.SDK_INT>=26)nm.createNotificationChannel(new NotificationChannel(channel,"پیامک‌های بانکی",NotificationManager.IMPORTANCE_HIGH));
    android.content.Intent open=new android.content.Intent(c,MainActivity.class).addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK|android.content.Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("open_kart",true);
    PendingIntent content=PendingIntent.getActivity(c,id.hashCode(),open,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,channel):new Notification.Builder(c).setPriority(Notification.PRIORITY_HIGH);
    b.setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle("تراکنش بانکی جدید")
      .setContentText("برداشت یا واریز دریافت شد؛ نوع تراکنش را مشخص کنید.")
      .setStyle(new Notification.BigTextStyle().bigText(body)).setContentIntent(content).setAutoCancel(true);
    addAction(c,b,id,"expense","خرج بود");addAction(c,b,id,"income","درآمد بود");addAction(c,b,id,"ignore","نادیده گرفتن");
    nm.notify(id.hashCode(),b.build());
  }
  private static void addAction(Context c,Notification.Builder b,String id,String decision,String label){
    Intent action=new Intent(c,TransactionActionReceiver.class).putExtra("id",id).putExtra("decision",decision);
    PendingIntent pi=PendingIntent.getBroadcast(c,(id+decision).hashCode(),action,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_MUTABLE);
    RemoteInput note=new RemoteInput.Builder("note").setLabel("توضیح اختیاری").build();
    Notification.Action.Builder ab=new Notification.Action.Builder(android.R.drawable.ic_menu_send,label,pi).addRemoteInput(note);
    b.addAction(ab.build());
  }
  static void test(Context c){
    NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm==null)return;
    String channel="app_test";
    if(Build.VERSION.SDK_INT>=26)nm.createNotificationChannel(new NotificationChannel(channel,"آزمایش اعلان برنامه",NotificationManager.IMPORTANCE_HIGH));
    Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,channel):new Notification.Builder(c).setPriority(Notification.PRIORITY_HIGH);
    b.setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle("اعلان آزمایشی برنامه").setContentText("اعلان عمومی برنامه با موفقیت آزمایش شد.").setAutoCancel(true);
    nm.notify(71023,b.build());
  }
}
