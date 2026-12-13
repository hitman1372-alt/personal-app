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
      String body=e.getValue().toString();if(Store.add(c,e.getKey(),body,ms[0].getTimestampMillis())){org.json.JSONArray rows=Store.arr(c,"pending");String id=rows.length()>0?rows.optJSONObject(rows.length()-1).optString("id"):Integer.toHexString((e.getKey()+"|"+body).hashCode());notifyUser(c,body,e.getKey(),id);}
    }
  }
  static void notifyUser(Context c,String body,String sender,String id){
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
