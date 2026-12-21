package ir.personal.sms;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.telephony.SmsManager;

public class SmsSentReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context context, Intent intent) {
    String id=intent==null?"":intent.getStringExtra("requestId");
    if(id==null||id.isEmpty())return;
    int count=intent.getIntExtra("partCount",1);
    SharedPreferences p=context.getSharedPreferences("sms_send_results",Context.MODE_PRIVATE);
    String key="parts_"+id,errKey="error_"+id;
    int done=p.getInt(key,0)+1;
    String error=p.getString(errKey,"");
    int code=getResultCode();
    if(code!=android.app.Activity.RESULT_OK&&error.isEmpty()){
      error=code==SmsManager.RESULT_ERROR_NO_SERVICE?"شبکه تلفن همراه در دسترس نیست":code==SmsManager.RESULT_ERROR_RADIO_OFF?"رادیوی تلفن خاموش است":code==SmsManager.RESULT_ERROR_NULL_PDU?"اطلاعات پیامک نامعتبر است":code==SmsManager.RESULT_ERROR_LIMIT_EXCEEDED?"محدودیت ارسال پیامک اپراتور یا دستگاه اعمال شده است":"ارسال پیامک توسط اندروید ناموفق شد (کد "+code+")";
    }
    SharedPreferences.Editor e=p.edit().putInt(key,done);if(!error.isEmpty())e.putString(errKey,error);
    if(done>=count){e.putString(id,error.isEmpty()?"OK":"ERROR:"+error).remove(key).remove(errKey);}
    e.apply();
  }
}
