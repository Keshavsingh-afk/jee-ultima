package com.prepbuddy.focus

import android.accessibilityservice.AccessibilityService
import android.content.Context
import android.content.Intent
import android.os.Handler
import android.os.Looper
import android.telecom.TelecomManager
import android.view.accessibility.AccessibilityEvent
import android.view.inputmethod.InputMethodManager

/**
 * Watches which app is in front. While a focus session is running:
 *  - study time only counts while PrepBuddy or an allowed app is in front,
 *  - any other app (except phone, launcher, keyboard and system UI) is sent away
 *    and the block screen is shown.
 */
class FocusService : AccessibilityService() {
    private val handler = Handler(Looper.getMainLooper())
    private var current: String? = null
    private var system: Set<String> = emptySet()
    private var lastBlock = 0L

    private val tick = object : Runnable {
        override fun run() {
            val s = Store.subject(this@FocusService)
            if (s != null && isStudy(current)) Store.add(this@FocusService, s, 1L)
            handler.postDelayed(this, 1000L)
        }
    }

    override fun onServiceConnected() {
        system = systemApps()
        handler.removeCallbacks(tick)
        handler.post(tick)
    }

    override fun onInterrupt() {}

    override fun onDestroy() {
        handler.removeCallbacks(tick)
        super.onDestroy()
    }

    override fun onAccessibilityEvent(e: AccessibilityEvent?) {
        if (e == null || e.eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return
        val pkg = e.packageName?.toString() ?: return
        current = pkg
        if (Store.subject(this) == null) return
        if (isStudy(pkg) || pkg in system) return
        val now = System.currentTimeMillis()
        if (now - lastBlock < 800L) return
        lastBlock = now
        Store.addBlock(this)
        performGlobalAction(GLOBAL_ACTION_HOME)
        startActivity(
            Intent(this, BlockActivity::class.java)
                .putExtra("pkg", pkg)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
        )
    }

    private fun isStudy(p: String?): Boolean = p != null && (p == packageName || p in Store.allowed(this))

    private fun systemApps(): Set<String> {
        val s = mutableSetOf("android", "com.android.systemui", "com.google.android.permissioncontroller", "com.android.permissioncontroller", packageName)
        runCatching {
            val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
            packageManager.resolveActivity(home, 0)?.activityInfo?.packageName?.let { s.add(it) }
        }
        runCatching {
            (getSystemService(Context.INPUT_METHOD_SERVICE) as InputMethodManager).enabledInputMethodList.forEach { s.add(it.packageName) }
        }
        runCatching {
            (getSystemService(Context.TELECOM_SERVICE) as TelecomManager).defaultDialerPackage?.let { s.add(it) }
        }
        return s
    }
}
