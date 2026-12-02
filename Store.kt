package com.prepbuddy.focus

import android.content.Context
import android.content.SharedPreferences
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

object Store {
    val SUBJECTS = listOf("Physics", "Chemistry", "Maths")

    // Social and entertainment apps that can never be put on the allowed list.
    val NEVER = setOf(
        "com.whatsapp", "com.whatsapp.w4b", "com.instagram.android", "com.snapchat.android",
        "com.facebook.katana", "com.facebook.orca", "org.telegram.messenger", "com.twitter.android",
        "com.zhiliaoapp.musically", "com.discord", "com.reddit.frontpage", "com.netflix.mediaclient",
        "com.pinterest", "com.google.android.apps.youtube.music.never"
    )

    private fun sp(c: Context): SharedPreferences = c.getSharedPreferences("pb", Context.MODE_PRIVATE)
    private val fmt = SimpleDateFormat("yyyy-MM-dd", Locale.US)

    fun today(): String = fmt.format(Date())
    fun dayStr(back: Int): String {
        val cal = Calendar.getInstance()
        cal.add(Calendar.DAY_OF_YEAR, -back)
        return fmt.format(cal.time)
    }

    fun subject(c: Context): String? = sp(c).getString("subject", null)
    fun setSubject(c: Context, s: String?) {
        val e = sp(c).edit()
        if (s == null) e.remove("subject") else e.putString("subject", s)
        e.apply()
    }

    fun allowed(c: Context): Set<String> = sp(c).getStringSet("allowed", emptySet()) ?: emptySet()
    fun setAllowed(c: Context, s: Set<String>) {
        sp(c).edit().putStringSet("allowed", HashSet(s.filter { it !in NEVER })).apply()
    }

    fun seconds(c: Context, day: String, subj: String): Long = sp(c).getLong("t:$day:$subj", 0L)
    fun total(c: Context, day: String): Long = SUBJECTS.sumOf { seconds(c, day, it) }
    fun add(c: Context, subj: String, n: Long) {
        val k = "t:${today()}:$subj"
        sp(c).edit().putLong(k, sp(c).getLong(k, 0L) + n).apply()
    }

    fun blocks(c: Context): Int = sp(c).getInt("b:${today()}", 0)
    fun addBlock(c: Context) {
        sp(c).edit().putInt("b:${today()}", blocks(c) + 1).apply()
    }
}
