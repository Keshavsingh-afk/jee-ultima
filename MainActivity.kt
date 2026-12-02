package com.prepbuddy.focus

import android.app.AppOpsManager
import android.app.usage.UsageStatsManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Process
import android.provider.Settings
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Tab
import androidx.compose.material3.TabRow
import androidx.compose.material3.Text
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import java.util.Calendar

private val BG = Color(0xFF0D0F17)
private val CARD = Color(0xFF151826)
private val TXT = Color(0xFFF3F4FA)
private val MUTED = Color(0xFF9AA0B8)
private val VIOLET = Color(0xFF8B7CF8)
private val SUBJ = listOf(
    "Physics" to Color(0xFFEF7676),
    "Chemistry" to Color(0xFFA07BE0),
    "Maths" to Color(0xFF3FBFAE)
)

// Put the link of your PrepBuddy web app here.
const val WEB_URL = "https://claude.ai/artifact/BjArtJ22qvUuRjszzDhc8H"

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Blocks screenshots, screen recording and the recent-apps preview of this app.
        window.setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE)
        setContent {
            MaterialTheme(
                colorScheme = darkColorScheme(primary = VIOLET, background = BG, surface = CARD, onBackground = TXT, onSurface = TXT)
            ) {
                Surface(color = BG, modifier = Modifier.fillMaxSize()) { App() }
            }
        }
    }
}

fun fmt(sec: Long): String = "%d:%02d:%02d".format(sec / 3600, (sec % 3600) / 60, sec % 60)

fun a11yOn(ctx: Context): Boolean {
    val v = Settings.Secure.getString(ctx.contentResolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES) ?: return false
    val id = ComponentName(ctx, FocusService::class.java).flattenToString()
    val alt = ctx.packageName + "/" + FocusService::class.java.name
    return v.split(':').any { it.equals(id, true) || it.equals(alt, true) }
}

fun hasUsage(ctx: Context): Boolean {
    val a = ctx.getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager
    return a.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), ctx.packageName) == AppOpsManager.MODE_ALLOWED
}

fun topApps(ctx: Context): List<Pair<String, Long>> {
    val u = ctx.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
    val cal = Calendar.getInstance()
    cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0)
    val m = u.queryAndAggregateUsageStats(cal.timeInMillis, System.currentTimeMillis())
    val pm = ctx.packageManager
    return m.values
        .filter { it.totalTimeInForeground > 60_000L }
        .sortedByDescending { it.totalTimeInForeground }
        .take(8)
        .map {
            val l = runCatching { pm.getApplicationLabel(pm.getApplicationInfo(it.packageName, 0)).toString() }.getOrDefault(it.packageName)
            l to it.totalTimeInForeground / 1000L
        }
}

@Composable
fun App() {
    val ctx = LocalContext.current
    var tab by remember { mutableIntStateOf(0) }
    var tick by remember { mutableIntStateOf(0) }
    LaunchedEffect(Unit) {
        while (true) { delay(1000L); tick++ }
    }
    val t = tick
    val on = remember(t) { a11yOn(ctx) }
    Column(Modifier.fillMaxSize().systemBarsPadding()) {
        Text("PrepBuddy Focus", fontSize = 24.sp, fontWeight = FontWeight.ExtraBold, modifier = Modifier.padding(16.dp, 16.dp, 16.dp, 4.dp))
        TabRow(selectedTabIndex = tab, containerColor = BG) {
            listOf("Focus", "Apps", "Stats").forEachIndexed { i, n ->
                Tab(selected = tab == i, onClick = { tab = i }, text = { Text(n) })
            }
        }
        when (tab) {
            0 -> FocusTab(ctx, on, t)
            1 -> AppsTab(ctx)
            else -> StatsTab(ctx, t)
        }
    }
}

@Composable
fun FocusTab(ctx: Context, on: Boolean, @Suppress("UNUSED_PARAMETER") t: Int) {
    val cur = Store.subject(ctx)
    val today = Store.today()
    Column(Modifier.padding(16.dp).verticalScroll(rememberScrollState())) {
        if (!on) {
            Card(colors = CardDefaults.cardColors(containerColor = Color(0xFF3A1F2B))) {
                Column(Modifier.padding(16.dp)) {
                    Text("Turn on app blocking", fontWeight = FontWeight.Bold)
                    Text("Open Accessibility settings, find \"PrepBuddy Focus blocker\" and switch it on. Without it the timer cannot run and apps are not blocked.", fontSize = 13.sp)
                    Spacer(Modifier.height(8.dp))
                    Button(onClick = {
                        ctx.startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                    }) { Text("Open settings") }
                }
            }
            Spacer(Modifier.height(12.dp))
        }
        Text(fmt(Store.total(ctx, today)), fontSize = 64.sp, fontWeight = FontWeight.ExtraBold, modifier = Modifier.align(Alignment.CenterHorizontally))
        Text(
            if (cur != null) "Studying $cur · blocked ${Store.blocks(ctx)} times today" else "Pick a subject to start",
            color = MUTED, modifier = Modifier.align(Alignment.CenterHorizontally)
        )
        Spacer(Modifier.height(16.dp))
        SUBJ.forEach { (name, color) ->
            Row(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp))
                    .background(if (cur == name) color.copy(alpha = 0.18f) else CARD)
                    .clickable {
                        if (cur == name) Store.setSubject(ctx, null) else if (on) Store.setSubject(ctx, name)
                    }.padding(12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(Modifier.size(48.dp).clip(CircleShape).background(color), contentAlignment = Alignment.Center) {
                    Text(if (cur == name) "\u275A\u275A" else "\u25B6", color = Color.White)
                }
                Spacer(Modifier.width(14.dp))
                Text(name, fontSize = 20.sp, modifier = Modifier.weight(1f))
                Text(fmt(Store.seconds(ctx, today, name)), fontSize = 18.sp)
            }
            Spacer(Modifier.height(8.dp))
        }
        Spacer(Modifier.height(8.dp))
        Text("While a session runs only PrepBuddy, your allowed apps, the phone and the keyboard work. Screenshots and screen recording of this app are disabled.", color = MUTED, fontSize = 13.sp)
        Spacer(Modifier.height(12.dp))
        OutlinedButton(onClick = {
            ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(WEB_URL)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        }, modifier = Modifier.fillMaxWidth()) { Text("Open PrepBuddy web app") }
    }
}

@Composable
fun AppsTab(ctx: Context) {
    val pm = ctx.packageManager
    val apps = remember {
        pm.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)
            .map { it.activityInfo.packageName to it.loadLabel(pm).toString() }
            .filter { it.first != ctx.packageName }
            .distinctBy { it.first }
            .sortedBy { it.second.lowercase() }
    }
    var allowed by remember { mutableStateOf(Store.allowed(ctx)) }
    LazyColumn(Modifier.padding(horizontal = 16.dp)) {
        item {
            Text("Apps I allow while studying", fontWeight = FontWeight.Bold, fontSize = 18.sp, modifier = Modifier.padding(top = 16.dp))
            Text("Everything not ticked is blocked during a focus session. Social apps can never be allowed.", color = MUTED, fontSize = 13.sp, modifier = Modifier.padding(bottom = 8.dp))
        }
        items(apps) { (pkg, label) ->
            val never = pkg in Store.NEVER
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Checkbox(
                    checked = pkg in allowed,
                    enabled = !never,
                    onCheckedChange = { c ->
                        allowed = if (c) allowed + pkg else allowed - pkg
                        Store.setAllowed(ctx, allowed)
                    }
                )
                Column {
                    Text(label)
                    if (never) Text("Social app, always blocked while studying", fontSize = 12.sp, color = Color(0xFFEF7676))
                }
            }
        }
    }
}

@Composable
fun StatsTab(ctx: Context, @Suppress("UNUSED_PARAMETER") t: Int) {
    Column(Modifier.padding(16.dp).verticalScroll(rememberScrollState())) {
        Text("This week", fontWeight = FontWeight.Bold, fontSize = 18.sp)
        SUBJ.forEach { (name, color) ->
            val s = (0..6).sumOf { Store.seconds(ctx, Store.dayStr(it), name) }
            Row(Modifier.fillMaxWidth().padding(vertical = 6.dp)) {
                Text(name, color = color, modifier = Modifier.weight(1f))
                Text(fmt(s))
            }
        }
        Spacer(Modifier.height(20.dp))
        Text("Apps you used today", fontWeight = FontWeight.Bold, fontSize = 18.sp)
        if (!hasUsage(ctx)) {
            Text("Allow usage access to see which apps eat your time.", color = MUTED, fontSize = 13.sp)
            Spacer(Modifier.height(8.dp))
            Button(onClick = {
                ctx.startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            }) { Text("Allow usage access") }
        } else {
            topApps(ctx).forEach { (n, sec) ->
                Row(Modifier.fillMaxWidth().padding(vertical = 6.dp)) {
                    Text(n, modifier = Modifier.weight(1f))
                    Text(fmt(sec))
                }
            }
        }
    }
}
