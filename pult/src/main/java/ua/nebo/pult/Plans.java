package ua.nebo.pult;

import android.content.Context;

import org.json.JSONArray;
import org.json.JSONObject;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * «Розклад»: commands the tablet runs by itself at a set time, even without internet.
 * Each plan: {name, time "HH:mm", days "1111100" (Mon..Sun), date "" or "yyyy-MM-dd" (once), actions, on, last}.
 * The service asks {@link #due} every few seconds; a plan fires once per day, up to 10 minutes late
 * (e.g. if the tablet was busy or just restarted), never twice.
 */
final class Plans {
    private Plans() {}

    private static final String KEY = "plans";
    private static final int LATE_MIN = 10;
    private static final String[] DAY = {"пн", "вт", "ср", "чт", "пт", "сб", "нд"};

    static synchronized JSONArray all(Context c) {
        try { return new JSONArray(Journal.prefs(c).getString(KEY, "[]")); } catch (Exception e) { return new JSONArray(); }
    }

    static String json(Context c) { return all(c).toString(); }

    private static void save(Context c, JSONArray a) { Journal.prefs(c).edit().putString(KEY, a.toString()).apply(); }

    /** "07:05" → 425, or -1. */
    static int minutes(String t) {
        if (t == null) return -1;
        String[] p = t.trim().replace('.', ':').split(":");
        if (p.length != 2) return -1;
        try {
            int h = Integer.parseInt(p[0].trim()), m = Integer.parseInt(p[1].trim());
            if (h < 0 || h > 23 || m < 0 || m > 59) return -1;
            return h * 60 + m;
        } catch (NumberFormatException e) { return -1; }
    }

    /** Accepts "щодня", "будні", "вихідні", "1-5", "1,3,5", "пн,ср", "1111100" or a JSON array of 1..7. Null if not understood. */
    static String days(Object d) {
        if (d == null || JSONObject.NULL.equals(d)) return "1111111";
        boolean[] on = new boolean[7];
        if (d instanceof JSONArray) {
            JSONArray a = (JSONArray) d;
            for (int i = 0; i < a.length(); i++) { int n = a.optInt(i, 0); if (n >= 1 && n <= 7) on[n - 1] = true; }
            return bits(on);
        }
        String s = String.valueOf(d).trim().toLowerCase(Locale.ROOT);
        if (s.isEmpty() || s.equals("daily") || s.equals("щодня") || s.equals("всі") || s.equals("every")) return "1111111";
        if (s.equals("weekdays") || s.equals("будні") || s.equals("робочі")) return "1111100";
        if (s.equals("weekend") || s.equals("вихідні")) return "0000011";
        if (s.matches("[01]{7}")) return s;
        for (String part : s.split("[,; ]+")) {
            if (part.isEmpty()) continue;
            String[] r = part.split("-");
            int a = day(r[0]), b = r.length > 1 ? day(r[1]) : a;
            if (a < 1 || b < 1) return null;
            for (int i = a; ; i = i % 7 + 1) { on[i - 1] = true; if (i == b) break; }
        }
        return bits(on);
    }

    private static int day(String s) {
        s = s.trim();
        for (int i = 0; i < 7; i++) if (s.startsWith(DAY[i])) return i + 1;
        String[] en = {"mo", "tu", "we", "th", "fr", "sa", "su"};
        for (int i = 0; i < 7; i++) if (s.startsWith(en[i])) return i + 1;
        try { int n = Integer.parseInt(s); return n >= 1 && n <= 7 ? n : -1; } catch (NumberFormatException e) { return -1; }
    }

    private static String bits(boolean[] on) {
        StringBuilder b = new StringBuilder();
        for (boolean x : on) b.append(x ? '1' : '0');
        return b.indexOf("1") < 0 ? null : b.toString();
    }

    static String describe(String days, String date) {
        if (date != null && !date.isEmpty()) return "один раз " + date;
        if ("1111111".equals(days)) return "щодня";
        if ("1111100".equals(days)) return "у будні";
        if ("0000011".equals(days)) return "у вихідні";
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < 7; i++) if (days.charAt(i) == '1') b.append(b.length() > 0 ? ", " : "").append(DAY[i]);
        return b.toString();
    }

    private static int find(JSONArray a, String name) {
        for (int i = 0; i < a.length(); i++) {
            JSONObject p = a.optJSONObject(i);
            if (p != null && p.optString("name").equalsIgnoreCase(name.trim())) return i;
        }
        return -1;
    }

    /** Adds a plan or replaces the one with the same name. Returns a journal line. */
    static synchronized String put(Context c, JSONObject a) {
        try {
            int m = minutes(a.optString("time"));
            if (m < 0) return "✗ розклад: не зрозумів час «" + a.optString("time") + "» (потрібно, наприклад, 07:30)";
            JSONArray src = a.optJSONArray("actions");
            JSONArray acts = new JSONArray();
            if (src != null) for (int i = 0; i < src.length(); i++) {
                JSONObject x = src.optJSONObject(i);
                if (x == null) continue;
                String d = x.optString("do");
                if (d.equals("schedule") || d.equals("unschedule")) continue; // no plans inside plans
                acts.put(x);
            }
            if (acts.length() == 0) return "✗ розклад: не сказано, що робити";
            String days = days(a.opt("days"));
            if (days == null) return "✗ розклад: не зрозумів дні «" + a.opt("days") + "»";
            String date = a.optString("date", "").trim();
            if (!date.isEmpty()) {
                try { LocalDate.parse(date); } catch (Exception e) { return "✗ розклад: дивна дата «" + date + "»"; }
            }
            String time = String.format(Locale.ROOT, "%02d:%02d", m / 60, m % 60);
            String name = a.optString("name", "").trim();
            if (name.isEmpty()) name = time;
            if (name.length() > 40) name = name.substring(0, 40);

            JSONObject p = new JSONObject();
            p.put("name", name);
            p.put("time", time);
            p.put("days", days);
            p.put("date", date);
            p.put("actions", acts);
            p.put("on", true);
            p.put("created", System.currentTimeMillis());
            // if today's time has already passed, the first run is the next matching day — not right now
            LocalDateTime now = LocalDateTime.now();
            if (now.getHour() * 60 + now.getMinute() >= m) p.put("last", now.toLocalDate().toString());

            JSONArray all = all(c);
            int at = find(all, name);
            boolean replaced = at >= 0;
            if (replaced) all.put(at, p); else all.put(p);
            sort(all);
            save(c, all);
            return "✓ " + (replaced ? "оновив" : "додав") + " у розклад «" + name + "»: " + describe(days, date)
                    + " о " + time + " (" + acts.length() + " " + plural(acts.length()) + ")";
        } catch (Exception e) {
            return "✗ розклад: " + e.getMessage();
        }
    }

    private static String plural(int n) {
        int t = n % 10, h = n % 100;
        if (t == 1 && h != 11) return "дія";
        if (t >= 2 && t <= 4 && (h < 12 || h > 14)) return "дії";
        return "дій";
    }

    private static void sort(JSONArray a) throws Exception {
        List<JSONObject> l = new ArrayList<>();
        for (int i = 0; i < a.length(); i++) if (a.optJSONObject(i) != null) l.add(a.getJSONObject(i));
        l.sort((x, y) -> Integer.compare(minutes(x.optString("time")), minutes(y.optString("time"))));
        for (int i = 0; i < l.size(); i++) a.put(i, l.get(i));
    }

    /** Removes one plan by name, or all of them for "*" / "все". */
    static synchronized String remove(Context c, String name) {
        String n = name == null ? "" : name.trim();
        if (n.isEmpty() || n.equals("*") || n.equalsIgnoreCase("все") || n.equalsIgnoreCase("all")) {
            int k = all(c).length();
            save(c, new JSONArray());
            return k == 0 ? "· розклад і так порожній" : "✓ очистив розклад (" + k + ")";
        }
        JSONArray a = all(c);
        int at = find(a, n);
        if (at < 0) return "✗ у розкладі немає «" + n + "»";
        a.remove(at);
        save(c, a);
        return "✓ прибрав із розкладу «" + n + "»";
    }

    /** Pauses or resumes a plan; returns the new state. */
    static synchronized boolean toggle(Context c, String name) {
        JSONArray a = all(c);
        int at = find(a, name);
        if (at < 0) return false;
        try {
            JSONObject p = a.getJSONObject(at);
            boolean on = !p.optBoolean("on", true);
            p.put("on", on);
            if (on) {
                LocalDateTime now = LocalDateTime.now();
                if (now.getHour() * 60 + now.getMinute() >= minutes(p.optString("time"))) p.put("last", now.toLocalDate().toString());
            }
            save(c, a);
            return on;
        } catch (Exception e) { return false; }
    }

    static synchronized JSONObject get(Context c, String name) {
        JSONArray a = all(c);
        int at = find(a, name);
        return at < 0 ? null : a.optJSONObject(at);
    }

    /** Plans whose time has come; each is marked done for today (one-time plans switch off). */
    static synchronized List<JSONObject> due(Context c) {
        List<JSONObject> out = new ArrayList<>();
        JSONArray a = all(c);
        if (a.length() == 0) return out;
        LocalDateTime now = LocalDateTime.now();
        int nm = now.getHour() * 60 + now.getMinute();
        String today = now.toLocalDate().toString();
        int dow = now.getDayOfWeek().getValue(); // 1 = Monday
        boolean changed = false;
        for (int i = 0; i < a.length(); i++) {
            JSONObject p = a.optJSONObject(i);
            if (p == null || !p.optBoolean("on", true) || today.equals(p.optString("last"))) continue;
            String date = p.optString("date", "");
            if (!date.isEmpty()) { if (!date.equals(today)) continue; }
            else {
                String d = p.optString("days", "1111111");
                if (d.length() != 7 || d.charAt(dow - 1) != '1') continue;
            }
            int m = minutes(p.optString("time"));
            if (m < 0 || nm < m || nm - m > LATE_MIN) continue;
            try {
                p.put("last", today);
                if (!date.isEmpty()) p.put("on", false);
            } catch (Exception ignored) {}
            changed = true;
            out.add(p);
        }
        if (changed) save(c, a);
        return out;
    }
}
