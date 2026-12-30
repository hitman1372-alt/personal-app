package ir.personal.sms;

import android.content.Context;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

class Store {
  static SharedPreferences sp(Context c){return c.getSharedPreferences("d",0);}
  static String senders(Context c){return sp(c).getString("senders","ResalatBank");}
  static String owner(Context c){return sp(c).getString("activeUser","guest");}
  static synchronized void assignLegacyOwner(Context c,String user){for(String key:new String[]{"pending","resolved"}){JSONArray src=arr(c,key),out=new JSONArray();for(int i=0;i<src.length();i++){JSONObject o=src.optJSONObject(i);if(o!=null){if(!o.has("owner"))try{o.put("owner",user);}catch(Exception ignored){}out.put(o);}}put(c,key,out);}}
  static boolean isMarketingBody(String body){String t=ascii(body==null?"":body).toLowerCase();return Pattern.compile("تخفیف|کد\\s*تخفیف|فروشگاه|قیمت|پیشنهاد\\s*ویژه|خرید\\s*اول\\s*ماه|خرید\\s*آنلاین|لینک\\s*خرید|تماس\\s*با|ارسال\\s*عدد|جشنواره|قرعه\\s*کشی|شارژ\\s*هدیه|فروش\\s*ویژه|اسنپ|snapp|xgo\\.ir|https?://",Pattern.CASE_INSENSITIVE).matcher(t).find();}
  static boolean isValidPending(JSONObject o){if(o==null)return false;String body=o.optString("body",o.optString("description",""));if(body.trim().isEmpty()||isMarketingBody(body))return false;String t=ascii(body);boolean action=Pattern.compile("برداشت|واریز|واریزی|بستانکار|بدهکار|خرید\\s+(?:با\\s+)?کارت|پرداخت\\s+از\\s+حساب|کسر\\s*از\\s*حساب|انتقال\\s*وجه|تراکنش\\s*(?:موفق|ناموفق)|withdraw|deposit|credit|debit",Pattern.CASE_INSENSITIVE).matcher(t).find();boolean signed=Pattern.compile("(?m)^\\s*[+-]\\s*[0-9][0-9,٬.]{2,}").matcher(t).find();boolean balance=Pattern.compile("مانده\\s*[:：]?\\s*[0-9]").matcher(t).find();boolean amount=Pattern.compile("(?:مبلغ|برداشت|واریز|واریزی|amount)[^0-9]{0,55}[0-9][0-9,٬.]{2,}",Pattern.CASE_INSENSITIVE).matcher(t).find()||signed;String type=o.optString("type",o.optString("decision",""));return amount&&(action||(signed&&balance))&&(type.isEmpty()||type.equals("inc")||type.equals("exp")||type.equals("income")||type.equals("expense")||type.equals("e")||type.equals("i"));}
  static synchronized JSONArray pendingForUser(Context c,String user){migrateLegacyAmounts(c);JSONArray src=arr(c,"pending"),out=new JSONArray(),keep=new JSONArray();boolean changed=false;for(int i=0;i<src.length();i++){JSONObject o=src.optJSONObject(i);if(o==null)continue;if(!isValidPending(o)){changed=true;continue;}keep.put(o);if(user.equals(o.optString("owner","guest")))out.put(o);}if(changed)put(c,"pending",keep);return out;}
  static synchronized JSONArray resolvedForUser(Context c,String user){migrateLegacyAmounts(c);JSONArray src=arr(c,"resolved"),out=new JSONArray();for(int i=0;i<src.length();i++){JSONObject o=src.optJSONObject(i);if(o!=null&&user.equals(o.optString("owner","guest")))out.put(o);}return out;}
  static synchronized void ackResolvedForUser(Context c,String user,String idsJson){java.util.HashSet<String> ids=new java.util.HashSet<>();try{JSONArray a=new JSONArray(idsJson==null?"[]":idsJson);for(int i=0;i<a.length();i++)ids.add(a.optString(i));}catch(Exception ignored){}if(ids.isEmpty())return;JSONArray src=arr(c,"resolved"),keep=new JSONArray();for(int i=0;i<src.length();i++){JSONObject o=src.optJSONObject(i);if(o==null)continue;if(!(user.equals(o.optString("owner","guest"))&&ids.contains(o.optString("id"))))keep.put(o);}put(c,"resolved",keep);}
  static synchronized JSONArray takeResolvedForUser(Context c,String user){migrateLegacyAmounts(c);JSONArray src=arr(c,"resolved"),out=new JSONArray(),keep=new JSONArray();for(int i=0;i<src.length();i++){JSONObject o=src.optJSONObject(i);if(o==null)continue;if(user.equals(o.optString("owner","guest")))out.put(o);else keep.put(o);}put(c,"resolved",keep);return out;}
  static String norm(String s){return s==null?"":s.toLowerCase().replace(" ","").replace("‌","").trim();}
  static boolean match(Context c,String from){
    if(from==null)return false;
    String src=norm(from);
    String srcDigits=ascii(src).replaceAll("[^0-9]","");
    // Keep the known Resalat sender labels enabled even when a profile refresh
    // temporarily replaces the user's configured sender list with an empty list.
    for(String raw:new String[]{"ResalatBank","Resalat","بانک رسالت"}){
      if(src.equals(norm(raw)))return true;
    }
    if(src.contains("resalat")||src.contains(norm("رسالت")))return true;
    for(String raw:senders(c).split("[,،;؛\\n]+")){
      String token=norm(raw);
      if(token.isEmpty())continue;
      String tokenDigits=ascii(token).replaceAll("[^0-9]","");
      // Match configured sender IDs exactly. Avoid short substring matches such as
      // "bank", "fund" or a few digits classifying unrelated personal/advertising SMS.
      if(src.equals(token))return true;
      if(tokenDigits.length()>=6 && srcDigits.length()>=6 && srcDigits.equals(tokenDigits))return true;
    }
    return false;
  }
  static JSONArray arr(Context c,String k){try{return new JSONArray(sp(c).getString(k,"[]"));}catch(Exception e){return new JSONArray();}}
  static void put(Context c,String k,JSONArray a){sp(c).edit().putString(k,a.toString()).apply();}
  static long rawAmountFromBody(String body){
    String text=ascii(body==null?"":body);
    String[] patterns={"(?:مبلغ(?:\\s*تراکنش)?|amount)[^\\d]{0,35}([\\d][\\d,٬.]{2,})","(?:برداشت|واریز|واریزی|خرید|پرداخت|withdraw|deposit|debit|credit)[^\\d]{0,100}?([\\d][\\d,٬.]{2,})"};
    for(String rx:patterns){Matcher m=Pattern.compile(rx,Pattern.CASE_INSENSITIVE).matcher(text);if(m.find()){long n=num(m.group(1).replace(".",""));if(n>0)return n;}}
    return 0;
  }
  // Pending/resolved rows created by older versions may still contain raw rial amounts.
  // Older code already converted rows whose SMS body explicitly said rial; preserve those
  // and convert legacy rows without an amount-unit marker exactly once.
  static synchronized void migrateLegacyAmounts(Context c){
    for(String key:new String[]{"pending","resolved"}){
      JSONArray src=arr(c,key);boolean changed=false;
      for(int i=0;i<src.length();i++){
        JSONObject o=src.optJSONObject(i);if(o==null||o.has("amountUnit"))continue;
        long amt=o.optLong("amt",0);String body=o.optString("body","");
        boolean oldExplicitRial=Pattern.compile("ریال|ريال|rial",Pattern.CASE_INSENSITIVE).matcher(body).find();
        if(amt>0){
          boolean needsConversion=!oldExplicitRial;
          if(oldExplicitRial){long raw=rawAmountFromBody(body);needsConversion=raw>0&&Math.abs(amt-raw)<=Math.max(1,raw/1000);}
          if(needsConversion)try{o.put("amt",Math.max(1,Math.round(amt/10.0)));}catch(Exception ignored){}
        }
        try{o.put("amountUnit","toman");changed=true;}catch(Exception ignored){}
      }
      if(changed)put(c,key,src);
    }
  }
  static synchronized void rememberSeenEvent(Context c,JSONObject event){
    if(event==null)return;
    try{JSONArray old=arr(c,"seenEvents"),next=new JSONArray();next.put(new JSONObject().put("sender",event.optString("sender","")).put("body",event.optString("body","")).put("ts",event.optLong("ts",0)).put("owner",event.optString("owner","guest")));for(int i=0;i<old.length()&&i<499;i++)next.put(old.get(i));put(c,"seenEvents",next);}catch(Exception ignored){}
  }
  static synchronized void done(Context c,String id){
    JSONArray a=arr(c,"pending"),n=new JSONArray();
    for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&id.equals(o.optString("id")))rememberSeenEvent(c,o);else if(o!=null)n.put(o);}
    put(c,"pending",n);JSONArray seen=arr(c,"seen");seen.put(id);put(c,"seen",seen);
  }
  static synchronized void resolve(Context c,String id,String decision,String note){
    JSONArray pending=arr(c,"pending"),resolved=arr(c,"resolved"),keep=new JSONArray();JSONObject found=null;
    for(int i=0;i<pending.length();i++){JSONObject o=pending.optJSONObject(i);if(o!=null&&id.equals(o.optString("id")))found=o;else if(o!=null)keep.put(o);}
    put(c,"pending",keep);
    if(found!=null){try{rememberSeenEvent(c,found);JSONArray seen=arr(c,"seen");seen.put(id);put(c,"seen",seen);found.put("decision",decision).put("note",note==null?"":note).put("resolvedAt",System.currentTimeMillis());resolved.put(found);put(c,"resolved",resolved);}catch(Exception ignored){}}
  }
  static synchronized JSONArray takeResolved(Context c){JSONArray a=arr(c,"resolved");put(c,"resolved",new JSONArray());return a;}
  static String ascii(String s){if(s==null)return "";StringBuilder b=new StringBuilder();for(char ch:s.toCharArray()){if(ch>='۰'&&ch<='۹')b.append((char)('0'+ch-'۰'));else if(ch>='٠'&&ch<='٩')b.append((char)('0'+ch-'٠'));else b.append(ch);}return b.toString();}
  static long num(String s){try{return Long.parseLong(ascii(s).replace(",","").replace("،","").replace("٬","").replace(" ","").trim());}catch(Exception e){return 0;}}
  static synchronized boolean add(Context c,String sender,String body,long ts){
    if(body==null)return false;
    String text=ascii(body);
    // Reject promotional / marketing SMS even when they mention prices, purchases,
    // discounts or a configured bank sender ID. These are not account movements.
    if(isMarketingBody(text))return false;
    // Require a recognizable account/card transaction marker, not merely a price
    // and a generic word such as "خرید" or "پرداخت".
    boolean exp=Pattern.compile("برداشت(?:\\s+از)?(?:\\s+حساب)?|کسر\\s+از\\s+حساب|خرید\\s+(?:با\\s+)?کارت|پرداخت\\s+از\\s+حساب|تراکنش\\s+(?:موفق|ناموفق)|withdraw|debit",Pattern.CASE_INSENSITIVE).matcher(text).find();
    boolean inc=Pattern.compile("واریز(?:\\s+به)?(?:\\s+حساب)?|واریزی|بستانکار|deposit|credit",Pattern.CASE_INSENSITIVE).matcher(text).find();
    Matcher signed=Pattern.compile("(?m)^\\s*([+-])\\s*([\\d,٬.]+)\\s*$").matcher(text);
    long amt=0;
    if(signed.find()){exp=signed.group(1).equals("-");inc=!exp;amt=num(signed.group(2).replace(".",""));}
    if(amt<=0){
      String[] patterns={"(?:مبلغ(?:\\s*تراکنش)?|amount)[^\\d]{0,35}([\\d][\\d,٬.]{2,})","(?:برداشت|واریز|واریزی|خرید|پرداخت|withdraw|deposit|debit|credit)[^\\d]{0,100}?([\\d][\\d,٬.]{2,})"};
      for(String rx:patterns){Matcher m=Pattern.compile(rx,Pattern.CASE_INSENSITIVE).matcher(text);if(m.find()){amt=num(m.group(1).replace(".",""));if(amt>0)break;}}
    }
    if(amt<=0||(!exp&&!inc))return false;
    // All amounts arriving through the configured bank-SMS receiver are rial.
    amt=Math.max(1,Math.round(amt/10.0));
    Matcher d=Pattern.compile("(\\d{2}/\\d{2})[_\\s]+(\\d{2}:\\d{2})").matcher(text);String dt=d.find()?d.group(1)+" "+d.group(2):"";
    // Deduplicate the same bank event arriving through SMS broadcast, inbox scan,
    // and a bank-app notification. Their timestamps can differ by a few seconds.
    String normalizedBody=text.toLowerCase().replaceAll("\\s+","").trim();
    String normalizedSender=norm(sender);
    for(String k:new String[]{"pending","resolved","seenEvents"}){
      JSONArray rows=arr(c,k);
      for(int i=0;i<rows.length();i++){
        JSONObject old=rows.optJSONObject(i);if(old==null)continue;
        String oldBody=ascii(old.optString("body","")).toLowerCase().replaceAll("\\s+","").trim();
        String oldSender=norm(old.optString("sender",""));
        long oldTs=old.optLong("ts",0);
        if(normalizedBody.equals(oldBody)&&normalizedSender.equals(oldSender)&&oldTs>0&&Math.abs(oldTs-ts)<=120000L)return false;
      }
    }
    String id=Integer.toHexString((sender+"|"+text).hashCode())+"_"+ts;
    for(String k:new String[]{"pending","seen","resolved"}){JSONArray a=arr(c,k);for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&id.equals(o.optString("id")))return false;if(id.equals(a.optString(i)))return false;}}
    try{JSONObject o=new JSONObject().put("id",id).put("amt",amt).put("amountUnit","toman").put("bal",-1).put("dt",dt).put("ts",ts).put("type",exp?"exp":"inc").put("sender",sender==null?"":sender).put("body",body).put("owner",owner(c));JSONArray p=arr(c,"pending");p.put(o);put(c,"pending",p);return true;}catch(Exception e){return false;}
  }
}
