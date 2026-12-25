package io.github.pocketfx.studio;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.widget.RemoteViews;
import org.json.JSONObject;
import java.util.HashMap;
import java.util.Map;

public class MoodWidgetProvider extends AppWidgetProvider {

    private static final String PREFS_NAME = "CapacitorStorage";
    private static final String KEY_THEME = "pocketfx_theme_color";
    private static final String KEY_STREAK = "pocketfx_streak_state";

    private static final Map<String, String> THEME_HEX = new HashMap<String, String>() {{
        put("obsidian", "#0A0A0C");
        put("sky", "#0277BD");
        put("cobalt", "#2F45C9");
        put("crimson", "#C81E1E");
        put("tangerine", "#C2410C");
        put("forest", "#15803D");
        put("violet", "#6D28D9");
        put("magenta", "#BE185D");
    }};

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String themeId = prefs.getString(KEY_THEME, "obsidian");
        String streakJson = prefs.getString(KEY_STREAK, null);

        int days = 1;
        if (streakJson != null) {
            try {
                JSONObject obj = new JSONObject(streakJson);
                days = Math.max(1, obj.optInt("currentDays", 1));
            } catch (Exception ignored) {}
        }

        String bgHex = THEME_HEX.containsKey(themeId) ? THEME_HEX.get(themeId) : "#0A0A0C";
        int bgColor = Color.parseColor(bgHex);

        for (int appWidgetId : appWidgetIds) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_mood);
            views.setInt(R.id.widget_root, "setBackgroundColor", bgColor);
            views.setTextViewText(R.id.widget_theme_label, themeId.toUpperCase() + " • COLOR OF THE DAY");
            views.setTextViewText(R.id.widget_streak_value, days + (days == 1 ? " DAY" : " DAYS"));

            Intent intent = new Intent(context, MainActivity.class);
            PendingIntent pendingIntent = PendingIntent.getActivity(
                context,
                0,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            views.setOnClickPendingIntent(R.id.widget_root, pendingIntent);
            appWidgetManager.updateAppWidget(appWidgetId, views);
        }
    }
}
