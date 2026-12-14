package ir.personal.sms;
import android.app.*;
import android.content.*;
import android.os.Build;

public class ReminderReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context c,Intent i){
    String title=i.getStringExtra("title"),body=i.getStringExtra("body"),id=i.getStringExtra("id");
    NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm==null)return;
    String channel="reminders";if(Build.VERSION.SDK_INT>=26)nm.createNotificationChannel(new NotificationChannel(channel,"یادآوری‌ها",NotificationManager.IMPORTANCE_HIGH));
    Intent open=new Intent(c,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_SINGLE_TOP);
    PendingIntent pi=PendingIntent.getActivity(c,(id==null?body:id).hashCode(),open,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
    Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,channel):new Notification.Builder(c).setPriority(Notification.PRIORITY_HIGH);
    b.setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle(title==null?"یادآوری":title).setContentText(body==null?"":body).setAutoCancel(true).setContentIntent(pi);
    nm.notify((id==null?body:id).hashCode(),b.build());
  }
}
