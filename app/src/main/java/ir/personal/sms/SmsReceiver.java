package ir.personal.sms;
import android.app.*;
import android.content.*;
import android.provider.Telephony;
import android.telephony.SmsMessage;
import java.util.*;

public class SmsReceiver extends BroadcastReceiver {
  public void onReceive(Context c,Intent i){
    SmsMessage[] ms=Telephony.Sms.Intents.getMessagesFromIntent(i);
    if(ms==null||ms.length==0)return;
    Map<String,StringBuilder> by=new LinkedHashMap<>();
    for(SmsMessage m:ms){String a=m.getOriginatingAddress();if(a==null)continue;
      if(!by.containsKey(a))by.put(a,new StringBuilder());by.get(a).append(m.getMessageBody());}
    for(Map.Entry<String,StringBuilder> e:by.entrySet()){
      if(!Store.match(c,e.getKey()))continue;
      if(Store.add(c,e.getValue().toString(),System.currentTimeMillis()))notifyUser(c);
    }
  }
  static void notifyUser(Context c){
    NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);
    nm.createNotificationChannel(new NotificationChannel("x","خرج جدید",NotificationManager.IMPORTANCE_HIGH));
    PendingIntent pi=PendingIntent.getActivity(c,0,new Intent(c,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_SINGLE_TOP),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    nm.notify(1,new Notification.Builder(c,"x").setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle("یک خرج جدید ثبت شد").setContentText("بابت چی بود؟ برای انتخاب بزنید").setContentIntent(pi).setAutoCancel(true).build());
  }
}
