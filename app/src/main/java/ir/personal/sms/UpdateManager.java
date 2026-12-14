package ir.personal.sms;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;
import org.json.JSONObject;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

public class UpdateManager {
  private static final String TAG="UpdateManager";
  private static final String PREFS_NAME="AppUpdatePrefs";
  private static final String KEY_VERSION_CODE="versionCode";
  private static final String VERSION_URL="https://hitman1372-alt.github.io/personal-app/version.json";
  private static final String HTML_URL="https://hitman1372-alt.github.io/personal-app/app.html";
  private final Context context; private final SharedPreferences prefs;
  public UpdateManager(Context c){context=c.getApplicationContext();prefs=c.getSharedPreferences(PREFS_NAME,Context.MODE_PRIVATE);}

  public void checkForUpdates(Runnable onUpdated){
    new Thread(()->{
      try{
        JSONObject info=fetchVersionInfo();
        if(info==null)return;
        String htmlUrl=info.optString("htmlUrl",HTML_URL);if(htmlUrl.isEmpty())htmlUrl=HTML_URL;
        byte[] remote=downloadBytes(htmlUrl);
        if(remote==null||remote.length<5000)throw new IOException("HTML update is empty or too small");
        File current=getHtmlFile();byte[] local=current.exists()?readAll(current):new byte[0];
        boolean changed=!sha256(remote).equals(sha256(local));
        int remoteVersion=info.optInt("versionCode",getCurrentVersion());
        if(changed){File tmp=new File(context.getFilesDir(),"app.html.tmp");try(FileOutputStream out=new FileOutputStream(tmp)){out.write(remote);out.getFD().sync();}File backup=new File(context.getFilesDir(),"app.html.bak");if(backup.exists())backup.delete();if(current.exists()&&!current.renameTo(backup))throw new IOException("Cannot back up previous HTML");if(!tmp.renameTo(current)){if(backup.exists())backup.renameTo(current);throw new IOException("Cannot activate downloaded HTML");}if(backup.exists())backup.delete();}
        prefs.edit().putInt(KEY_VERSION_CODE,remoteVersion).apply();
        if(changed&&onUpdated!=null)onUpdated.run();
        Log.i(TAG,"Update check complete. changed="+changed+", version="+remoteVersion);
      }catch(Exception e){Log.e(TAG,"Automatic web update failed; keeping current app",e);}
    }).start();
  }
  private JSONObject fetchVersionInfo() throws Exception {
    byte[] data=downloadBytes(VERSION_URL);if(data==null)return null;return new JSONObject(new String(data,java.nio.charset.StandardCharsets.UTF_8));
  }
  private byte[] downloadBytes(String address) throws Exception {
    HttpURLConnection c=null;
    try{URL u=new URL(address+(address.contains("?")?"&":"?")+"_="+System.currentTimeMillis());c=(HttpURLConnection)u.openConnection();c.setRequestMethod("GET");c.setConnectTimeout(15000);c.setReadTimeout(30000);c.setUseCaches(false);c.setRequestProperty("Cache-Control","no-cache, no-store");c.setRequestProperty("Pragma","no-cache");int code=c.getResponseCode();if(code!=200)throw new IOException("HTTP "+code+" for "+address);try(InputStream in=c.getInputStream();ByteArrayOutputStream out=new ByteArrayOutputStream()){byte[] b=new byte[8192];int n;while((n=in.read(b))!=-1)out.write(b,0,n);return out.toByteArray();}}
    finally{if(c!=null)c.disconnect();}
  }
  private byte[] readAll(File f)throws IOException{try(InputStream in=new FileInputStream(f);ByteArrayOutputStream out=new ByteArrayOutputStream()){byte[] b=new byte[8192];int n;while((n=in.read(b))!=-1)out.write(b,0,n);return out.toByteArray();}}
  private String sha256(byte[] b)throws Exception{byte[] h=MessageDigest.getInstance("SHA-256").digest(b);StringBuilder s=new StringBuilder();for(byte x:h)s.append(String.format(java.util.Locale.US,"%02x",x));return s.toString();}
  public File getHtmlFile(){return new File(context.getFilesDir(),"app.html");}
  public boolean hasLocalUpdate(){return getHtmlFile().exists()&&getHtmlFile().length()>5000;}
  public int getCurrentVersion(){return prefs.getInt(KEY_VERSION_CODE,31);}
}
