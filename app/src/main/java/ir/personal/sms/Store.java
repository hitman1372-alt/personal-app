package ir.personal.sms;
import android.content.*;
import org.json.*;
import java.util.regex.*;

class Store {
  static SharedPreferences sp(Context c){return c.getSharedPreferences("d",0);}
  static String senders(Context c){return sp(c).getString("senders","ResalatBank");}
  static boolean match(Context c,String from){
    if(from==null)return false; from=from.toLowerCase();
    for(String s:senders(c).split("[,،\\s]+")) if(!s.isEmpty()&&from.contains(s.toLowerCase()))return true;
    return false;
  }
  static JSONArray arr(Context c,String k){try{return new JSONArray(sp(c).getString(k,"[]"));}catch(Exception e){return new JSONArray();}}
  static void put(Context c,String k,JSONArray a){sp(c).edit().putString(k,a.toString()).apply();}
  static synchronized void done(Context c,String id){
    JSONArray a=arr(c,"pending"),n=new JSONArray();
    for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&!id.equals(o.optString("id")))n.put(o);}
    put(c,"pending",n);JSONArray s=arr(c,"seen");s.put(id);put(c,"seen",s);}
  static synchronized void resolve(Context c,String id,String decision,String note){
    JSONArray pending=arr(c,"pending"), resolved=arr(c,"resolved"), keep=new JSONArray();
    JSONObject found=null;
    for(int i=0;i<pending.length();i++){
      JSONObject o=pending.optJSONObject(i);
      if(o!=null && id.equals(o.optString("id"))) found=o; else if(o!=null) keep.put(o);
    }
    put(c,"pending",keep);
    if(found!=null){
      try { found.put("decision",decision).put("note",note==null?"":note).put("resolvedAt",System.currentTimeMillis()); resolved.put(found); put(c,"resolved",resolved); }
      catch(Exception ignored){}
    }
  }
  static long num(String s){try{return Long.parseLong(s.replace(",","").replace("٬","").trim());}catch(Exception e){return 0;}}
  // returns true if added
  static synchronized boolean add(Context c,String body,long ts){
    Matcher m=Pattern.compile("(?m)^\\s*([+-])\\s*([\\d,٬]+)\\s*$").matcher(body);
    if(!m.find())return false;
    boolean exp=m.group(1).equals("-"); long amt=num(m.group(2));
    if(amt<=0)return false;
    Matcher b=Pattern.compile("مانده:?\\s*([\\d,٬]+)").matcher(body);
    long bal=b.find()?num(b.group(1)):-1;
    Matcher d=Pattern.compile("(\\d{2}/\\d{2})[_\\s]+(\\d{2}:\\d{2})").matcher(body);
    String dt=d.find()?d.group(1)+" "+d.group(2):"";
    String id=body.hashCode()+"_"+dt;
    for(String k:new String[]{"pending","seen"}){JSONArray a=arr(c,k);for(int i=0;i<a.length();i++)if(id.equals(a.optString(i))||id.equals(a.optJSONObject(i)==null?"":a.optJSONObject(i).optString("id")))return false;}
    try{
      JSONObject o=new JSONObject().put("id",id).put("amt",amt).put("bal",bal).put("dt",dt).put("ts",ts).put("type",exp?"exp":"inc");
      JSONArray p=arr(c,"pending");p.put(o);put(c,"pending",p);
      return exp;
    }catch(Exception e){return false;}
  }
}
