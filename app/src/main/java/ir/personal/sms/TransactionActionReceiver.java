package ir.personal.sms;
import android.content.*;
import android.app.*;
import android.os.Bundle;
import android.app.RemoteInput;

public class TransactionActionReceiver extends BroadcastReceiver {
  public void onReceive(Context c,Intent i){
    String id=i.getStringExtra("id"),decision=i.getStringExtra("decision");if(id==null||decision==null)return;
    String note="";Bundle results=RemoteInput.getResultsFromIntent(i);if(results!=null){CharSequence v=results.getCharSequence("note");if(v!=null)note=v.toString();}
    Store.resolve(c,id,decision,note);c.sendBroadcast(new Intent("ir.personal.sms.BANK_RESOLVED"));NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm!=null)nm.cancel(id.hashCode());
  }
}
