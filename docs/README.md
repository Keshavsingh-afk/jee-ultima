# PrepBuddy Focus (Android)

Native companion app for PrepBuddy. It does what a web page cannot:

* Blocks distracting apps during a focus session (anything not on your allowed list, except phone, launcher, keyboard and system UI).
* Counts study time only while PrepBuddy or an allowed app is in front.
* Blocks screenshots, screen recording and the recent-apps preview of the app (FLAG_SECURE).
* Shows which apps you used today (Usage Access).
* Social apps such as WhatsApp and Instagram can never be put on the allowed list. YouTube can.

## Build the APK (no Android Studio needed)
1. Create a free GitHub account and a new repository.
2. Upload everything in this folder (keep the `.github` folder).
3. Open the repository's **Actions** tab, run **Build APK**, then download the `PrepBuddyFocus-debug-apk` artifact.
4. Unzip it and install the `.apk` on your phone (allow installs from your browser or file manager).

## Or build with Android Studio
File > Open > select this folder, wait for Gradle sync, then Run.

## First run
1. Open the app, tap **Open settings** and switch on **PrepBuddy Focus blocker** under Accessibility.
   Android 13 and newer: if the switch is greyed out, open Settings > Apps > PrepBuddy Focus > three dots > **Allow restricted settings**, then try again.
2. Go to **Apps** and tick the apps you want to allow (for example YouTube).
3. Go to **Focus** and tap a subject to start.

## Limits
* You can switch the blocker off in Settings. Nothing here can stop that without device-admin or parental-control tools.
* iOS is not supported. Apple only allows app blocking through Screen Time with special approval.
* This project could not be compiled where it was written, so expect to fix a small build error or two. Send the error text back and it can be fixed.
