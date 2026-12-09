/* Go & Check - Main application */

const translations = {
  ja: {
    languageLabel: "🌐 言語", appSubtitle: "外出前に忘れ物をチェックしよう",
    loginTagline: "外出前に忘れ物をチェックしよう", loginPrompt: "ログインして始めましょう。", guestMode: "ログインせずに使う",
    streakTitle: "🔥 連続チェック記録", streakSuffix: "日連続達成中！", progressLabel: "今日の進捗度",
    menuTitle: "出発前に持ち物をチェックしよう", addDestination: "＋ 予定を追加", addDestinationTitle: "新しい予定を追加",
    destinationPlaceholder: "例：スーパー、ジム、カフェ", add: "＋ 追加", cancel: "キャンセル",
    addItemPlaceholder: "例：傘", checkComplete: "✅ 全部持った！", back: "← 戻る", homeMenu: "メニューに戻る",
    deleteDestination: "🗑 この予定を削除", confirmDelete: "この予定を削除しますか？",
    checkAll: "✅ いつもの物をまとめてチェック",
    missingBtn: "🤔 何か足りない…", missingTitle: "何が足りない？（タップして選択）", missingDone: "OK", missingBanner: "⚠️ まだ確認できていない物: {items}", confirmMissing: "足りない物があります。このまま完了しますか？",
    checkCompleteManual: "チェック完了",
    opt1D: "持ち物を一つずつチェック", opt2D: "持ち物をまとめて確認", quickHintLine: "今日の持ち物を確認してください", quickDone: "✅ 全部持った！", quickAddItem: "＋ 持ち物を追加",
    gym: "ジム", cafe: "カフェ", restaurant: "レストラン", quickTitle: "⚡ クイックチェック", opt1T: "オプション1：チェック", opt2T: "オプション2：クイックチェック",
    quickHint: "✅ いつもの物はチェック済み。全部あれば下の緑ボタンだけ押してください。",
    completeTitle: "✨ チェック完了！", completeMsg1: "忘れ物・確認忘れはありません。", completeMsg2: "安心して行ってらっしゃい！ 👋",
    insightTitle: "お出かけアドバイス", insightDefault: "✨ 出発前に持ち物と安全確認をチェックしましょう！",
    insightRain: "🌧️ 雨が降りそうです！傘を忘れずに持って行きましょう。",
    safetyTitle: "🔒 外出前の安全確認", keyCheck: "🔑 家の鍵を閉めましたか？", plugCheck: "🔌 コンセント・火の元は大丈夫ですか？",
    settingsTitle: "⚙️ 設定",
    themeTitle: "🎨 テーマ表示", themeDesc: "画面の明るさを切り替えられます。",
    toggleThemeBtn: "🌙 ダークモード切替", themeDark: "現在：ダークモード", themeLight: "現在：ライトモード",
    essentialsTitle: "🎒 新しい予定の基本持ち物", essentialsDesc: "新しい予定を追加したときに自動で入る基本アイテムを設定します。",
    essentialPlaceholder: "例：ハンカチ", resetEssentialsBtn: "初期状態に戻す", noEssentials: "基本持ち物は登録されていません。",
    restoreTitle: "♻️ 削除した予定の復元", restoreDesc: "削除した初期予定（学校・仕事・旅行など）を元に戻します。",
    restoreBtn: "♻️ 削除した予定をすべて復元", noDeletedDestinations: "復元できる削除済みの予定はありません。",
    restoredDestinations: "{count}件の予定を復元しました。",
    syncNowBtn: "☁️ 今すぐクラウド同期", syncDone: "同期が完了しました。", syncGuest: "ログインするとクラウド同期できます。",
    accountTitle: "👤 アカウント", accountDescription: "ログインすると端末間でデータを同期できます。", signOut: "ログアウト",
    notLoggedIn: "ログインしていません。", loggedInAs: "ログイン中: {name}", googleLogin: "Googleでログイン",
    navHome: "ホーム", navSettings: "設定", aboutTitle: "ℹ️ Go & Check について", aboutDescription: "外出前の忘れ物チェックアプリです。",
    alreadyExists: "この予定はすでに存在します。", errorMessage: "エラーが発生しました。", emptyDestination: "予定の名前を入力してください。",
    emptyItem: "アイテム名を入力してください。", installApp: "📲 アプリをインストール",
    school: "学校", work: "仕事", travel: "旅行", key: "鍵", wallet: "財布", idCard: "学生証", laptop: "ノートパソコン",
    smartphone: "スマートフォン", charger: "充電器", bottle: "水筒", workBadge: "社員証", passport: "パスポート",
    clothes: "着替え", medicine: "薬", umbrella: "傘", sunscreen: "日焼け止め", hat: "帽子", warmClothes: "暖かい服",
    w_sunny: ["☀️", "晴れ", "今日は晴れています。忘れ物を確認しましょう！"], w_cloudy: ["☁️", "くもり", "出かける前に天気を確認しましょう。"],
    w_rain: ["🌧️", "雨", "傘を忘れずに持って行きましょう。"], w_cold: ["❄️", "寒い日", "暖かい服を着て出かけましょう。"],
    w_hot: ["☀️", "暑い日", "水筒や日焼け止めを忘れずに。"], w_error: ["🌤️", "天気情報", "天気情報を取得できませんでした。"],
    w_loading: ["🌤️", "おはようございます！", "今日の天気を確認しています..."]
  },
  en: {
    languageLabel: "🌐 Language", appSubtitle: "Check your items before going out",
    loginTagline: "Check your belongings before going out.", loginPrompt: "Please sign in to continue.", guestMode: "Use without signing in",
    streakTitle: "🔥 Daily Streak", streakSuffix: "consecutive days!", progressLabel: "Completed Today",
    menuTitle: "Where are you going today?", addDestination: "＋ Add Destination", addDestinationTitle: "Add New Destination",
    destinationPlaceholder: "Example: Supermarket, Gym, Cafe", add: "＋ Add", cancel: "Cancel",
    addItemPlaceholder: "Example: Umbrella", checkComplete: "✅ I have everything", back: "← Back", homeMenu: "Back to Menu",
    deleteDestination: "🗑 Delete this destination", confirmDelete: "Delete this destination?",
    checkAll: "✅ Check the usual items",
    missingBtn: "🤔 Something's missing", missingTitle: "What is missing? (tap to select)", missingDone: "OK", missingBanner: "⚠️ Still missing: {items}", confirmMissing: "Some items are missing. Finish anyway?",
    checkCompleteManual: "Complete Checklist",
    opt1D: "Check items one by one", opt2D: "Confirm everything at once", quickHintLine: "Check today's items", quickDone: "✅ I have everything", quickAddItem: "＋ Add item",
    gym: "Gym", cafe: "Cafe", restaurant: "Restaurant", quickTitle: "⚡ Quick Check", opt1T: "Option 1: Check", opt2T: "Option 2: Quick Check",
    quickHint: "✅ Usual items are pre-checked. If you have everything, just tap the green button.",
    completeTitle: "✨ Check Completed!", completeMsg1: "You haven't forgotten anything.", completeMsg2: "Have a safe trip! 👋",
    insightTitle: "Departure Tip", insightDefault: "✨ Check your belongings and safety locks before heading out!",
    insightRain: "🌧️ Rain is expected! Remember to take your umbrella.",
    safetyTitle: "🔒 Safety Check", keyCheck: "🔑 Did you lock your door?", plugCheck: "🔌 Did you check plugs and appliances?",
    settingsTitle: "⚙️ Settings",
    themeTitle: "🎨 Theme Mode", themeDesc: "Switch between light and dark appearance.",
    toggleThemeBtn: "🌙 Toggle Dark Mode", themeDark: "Current: Dark Mode", themeLight: "Current: Light Mode",
    essentialsTitle: "🎒 Default Essentials", essentialsDesc: "Items automatically added whenever you create a new destination.",
    essentialPlaceholder: "Example: Handkerchief", resetEssentialsBtn: "Reset to Default", noEssentials: "No default essentials set.",
    restoreTitle: "♻️ Restore Deleted Destinations", restoreDesc: "Restore default destinations (School, Work, Travel, etc.) that were deleted.",
    restoreBtn: "♻️ Restore All Deleted Destinations", noDeletedDestinations: "No deleted destinations to restore.",
    restoredDestinations: "Restored {count} destination(s).",
    syncNowBtn: "☁️ Sync to Cloud Now", syncDone: "Synced to cloud.", syncGuest: "Sign in to enable cloud sync.",
    accountTitle: "👤 Account", accountDescription: "Sign in to sync your data across devices.", signOut: "Sign out",
    notLoggedIn: "Not signed in.", loggedInAs: "Signed in as {name}", googleLogin: "Continue with Google",
    navHome: "Home", navSettings: "Settings", aboutTitle: "ℹ️ About Go & Check", aboutDescription: "Check your belongings before leaving home.",
    alreadyExists: "This destination already exists.", errorMessage: "Something went wrong.", emptyDestination: "Please enter a destination name.",
    emptyItem: "Please enter an item name.", installApp: "📲 Install App",
    school: "School", work: "Work", travel: "Travel", key: "Key", wallet: "Wallet", idCard: "Student ID", laptop: "Laptop",
    smartphone: "Smartphone", charger: "Charger", bottle: "Water Bottle", workBadge: "Work Badge", passport: "Passport",
    clothes: "Clothes", medicine: "Medicine", umbrella: "Umbrella", sunscreen: "Sunscreen", hat: "Hat", warmClothes: "Warm Clothes",
    w_sunny: ["☀️", "Sunny", "Check your belongings before leaving!"], w_cloudy: ["☁️", "Cloudy", "Check the weather before going out."],
    w_rain: ["🌧️", "Rain expected", "Remember to take your umbrella."], w_cold: ["❄️", "Cold today", "Remember to wear warm clothes."],
    w_hot: ["☀️", "Hot today", "Bring water and sunscreen."], w_error: ["🌤️", "Weather", "Unable to load weather information."],
    w_loading: ["🌤️", "Good morning!", "Checking today's weather..."]
  },
  my: {
    languageLabel: "🌐 ဘာသာစကား", appSubtitle: "အပြင်မထွက်ခင် ပစ္စည်းတွေ စစ်ဆေးပါ",
    loginTagline: "အပြင်မထွက်ခင် ပစ္စည်းတွေ စစ်ဆေးပါ။", loginPrompt: "စတင်ရန် ဝင်ရောက်ပါ။", guestMode: "ဝင်ရောက်မှုမလုပ်ဘဲ သုံးမည်",
    streakTitle: "🔥 နေ့စဉ် စစ်ဆေးမှုမှတ်တမ်း", streakSuffix: "ရက်ဆက်တိုက်", progressLabel: "ယနေ့ ပြီးစီးမှု",
    menuTitle: "ဒီနေ့ ဘယ်ကိုသွားမှာလဲ?", addDestination: "＋ နေရာအသစ်ထည့်ရန်", addDestinationTitle: "နေရာအသစ်ထည့်ရန်",
    destinationPlaceholder: "ဥပမာ - စူပါမားကတ်၊ Gym၊ ကဖေး", add: "＋ ထည့်ရန်", cancel: "မလုပ်တော့ပါ",
    addItemPlaceholder: "ဥပမာ - ထီး", checkComplete: "✅ အကုန်ပါပြီ", back: "← နောက်သို့", homeMenu: "ပင်မစာမျက်နှာသို့ ပြန်ရန်",
    deleteDestination: "🗑 ဤနေရာကို ဖျက်ရန်", confirmDelete: "ဤနေရာကို ဖျက်မလား?",
    checkAll: "✅ ပုံမှန်ပစ္စည်းတွေ တစ်ခါတည်းစစ်ရန်",
    missingBtn: "🤔 တစ်ခုခု မပါသေးဘူး", missingTitle: "ဘာမပါသေးလဲ? (နှိပ်ပြီးရွေးပါ)", missingDone: "OK", missingBanner: "⚠️ မပါသေးတာ - {items}", confirmMissing: "မပါသေးတာ ရှိနေတယ်။ ဒီအတိုင်း ပြီးမလား?",
    checkCompleteManual: "စစ်ဆေးမှုပြီးဆုံး",
    opt1D: "ပစ္စည်းတစ်ခုချင်း စစ်ရန်", opt2D: "ပစ္စည်းအားလုံးကို တစ်ခါတည်း စစ်ရန်", quickHintLine: "ဒီနေ့ ယူသွားမယ့် ပစ္စည်းတွေ စစ်ပါ", quickDone: "✅ အကုန်ပါပြီ", quickAddItem: "＋ ပစ္စည်းထည့်ရန်",
    gym: "Gym", cafe: "ကော်ဖီဆိုင်", restaurant: "စားသောက်ဆိုင်", quickTitle: "⚡ အမြန်စစ်ဆေးခြင်း", opt1T: "ရွေးချယ်မှု ၁ - စစ်ဆေးခြင်း", opt2T: "ရွေးချယ်မှု ၂ - အမြန်စစ်ဆေးခြင်း",
    quickHint: "✅ ပုံမှန်ပစ္စည်းတွေ အမှန်ခြစ်ပြီးသား။ အကုန်ပါရင် အစိမ်းရောင်ခလုတ်ကိုပဲ နှိပ်ပါ။",
    completeTitle: "✨ စစ်ဆေးမှုပြီးပါပြီ!", completeMsg1: "မေ့ကျန်ခဲ့တဲ့ပစ္စည်း မရှိတော့ပါဘူး။", completeMsg2: "စိတ်ချလက်ချ သွားလိုက်ပါ။ 👋",
    insightTitle: "ထွက်ခွာခါနီး အကြံပြုချက်", insightDefault: "✨ အပြင်မထွက်ခင် ယူသွားမယ့်ပစ္စည်းနဲ့ အိမ်သော့တွေကို သေချာစစ်ဆေးပါ။",
    insightRain: "🌧️ မိုးရွာနိုင်ပါတယ်။ ထီးယူသွားဖို့ မမေ့ပါနဲ့။",
    safetyTitle: "🔒 အပြင်မထွက်ခင် လုံခြုံရေးစစ်ဆေးမှု", keyCheck: "🔑 အိမ်တံခါးသော့ခတ်ပြီးပြီလား?", plugCheck: "🔌 မီးပလပ်နဲ့ မီးဖိုတွေကို စစ်ဆေးပြီးပြီလား?",
    settingsTitle: "⚙️ ဆက်တင်များ",
    themeTitle: "🎨 Theme အရောင်", themeDesc: "မျက်နှာပြင် အလင်း/အမှောင် ပြောင်းနိုင်ပါသည်။",
    toggleThemeBtn: "🌙 Dark Mode ပြောင်းရန်", themeDark: "လက်ရှိ - Dark Mode", themeLight: "လက်ရှိ - Light Mode",
    essentialsTitle: "🎒 နေရာအသစ်အတွက် ပုံမှန်ပစ္စည်းများ", essentialsDesc: "နေရာအသစ်ထည့်တဲ့အခါ အလိုအလျောက် ပါလာမယ့် အခြေခံပစ္စည်းများကို ပြင်နိုင်ပါသည်။",
    essentialPlaceholder: "ဥပမာ - လက်ကိုင်ပဝါ", resetEssentialsBtn: "မူလအတိုင်း ပြန်ထားရန်", noEssentials: "ပုံမှန်ပစ္စည်း မရှိသေးပါ။",
    restoreTitle: "♻️ ဖျက်လိုက်သော နေရာများ ပြန်ဖော်ရန်", restoreDesc: "ဖျက်ထားတဲ့ မူလနေရာများ (ကျောင်း၊ အလုပ်၊ ခရီး စသည်) ကို ပြန်ဖော်နိုင်ပါသည်။",
    restoreBtn: "♻️ ဖျက်ထားသော နေရာအားလုံး ပြန်ဖော်ရန်", noDeletedDestinations: "ပြန်ဖော်စရာ ဖျက်ထားသောနေရာ မရှိပါ။",
    restoredDestinations: "နေရာ {count} ခုကို ပြန်ဖော်ပြီးပါပြီ။",
    syncNowBtn: "☁️ ယခုပင် Cloud Sync လုပ်ရန်", syncDone: "Cloud Sync ပြီးပါပြီ။", syncGuest: "Cloud Sync သုံးရန် Login ဝင်ပါ။",
    accountTitle: "👤 အကောင့်", accountDescription: "ဝင်ရောက်ထားရင် စက်များအကြား data ကို sync လုပ်နိုင်ပါတယ်။", signOut: "ထွက်ရန်",
    notLoggedIn: "ဝင်ရောက်မထားပါ။", loggedInAs: "ဝင်ထားသူ: {name}", googleLogin: "Google ဖြင့် ဝင်ရန်",
    navHome: "ပင်မ", navSettings: "ဆက်တင်", aboutTitle: "ℹ️ Go & Check အကြောင်း", aboutDescription: "အပြင်မထွက်ခင် ပစ္စည်းတွေကို စစ်ဆေးပေးတဲ့ App ဖြစ်ပါတယ်။",
    alreadyExists: "ဒီနေရာကို ထည့်ထားပြီးသားပါ။", errorMessage: "အမှားတစ်ခု ဖြစ်ပွားခဲ့ပါတယ်။", emptyDestination: "နေရာအမည်ကို ရိုက်ထည့်ပါ။",
    emptyItem: "ပစ္စည်းအမည်ကို ရိုက်ထည့်ပါ။", installApp: "📲 App ထည့်သွင်းရန်",
    school: "ကျောင်း", work: "အလုပ်", travel: "ခရီး", key: "သော့", wallet: "ပိုက်ဆံအိတ်", idCard: "ကျောင်းသားကတ်", laptop: "Laptop",
    smartphone: "ဖုန်း", charger: "အားသွင်းကြိုး", bottle: "ရေဘူး", workBadge: "အလုပ်ကတ်", passport: "နိုင်ငံကူးလက်မှတ်",
    clothes: "အဝတ်အစား", medicine: "ဆေး", umbrella: "ထီး", sunscreen: "နေရောင်ကာခရင်မ်", hat: "ဦးထုပ်", warmClothes: "အနွေးထည်",
    w_sunny: ["☀️", "နေသာ", "အပြင်မထွက်ခင် ပစ္စည်းတွေ စစ်ဆေးပါ။"], w_cloudy: ["☁️", "တိမ်ထူ", "အပြင်မထွက်ခင် ရာသီဥတုကို စစ်ပါ။"],
    w_rain: ["🌧️", "မိုးရွာနိုင်", "ထီးယူသွားဖို့ မမေ့ပါနဲ့။"], w_cold: ["❄️", "အေးသောနေ့", "အနွေးထည်ဝတ်သွားပါ။"],
    w_hot: ["☀️", "ပူသောနေ့", "ရေဘူးနဲ့ နေရောင်ကာပစ္စည်း ယူသွားပါ။"], w_error: ["🌤️", "ရာသီဥတု", "ရာသီဥတုအချက်အလက် မရနိုင်ပါ။"],
    w_loading: ["🌤️", "မင်္ဂလာနံနက်ခင်းပါ!", "ယနေ့ရာသီဥတုကို စစ်နေသည်..."]
  }
};

const $ = id => document.getElementById(id);

let currentLang = localStorage.getItem("appLang") || "ja";
if (!translations[currentLang]) currentLang = "ja";

let currentDestination = null;
let quickDestination = null;
let quickMissing = new Set();
let currentWeather = null;
let swRegistration = null;
let deferredInstallPrompt = null;
let customAudioUrl = null;
let weatherFailed = false;
let weatherExtras = [];

function t(key) {
  return translations[currentLang]?.[key] ?? translations.en[key] ?? key;
}

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

/* ---------- Cloud sync ---------- */

const CLOUD_SYNC_KEYS = [
  "appLang", "checkMode", "themeMode", "defaultEssentials", "destinations", "deletedDestinations",
  "totalCheckSessions", "userStreak", "lastCheckDate", "notificationTime", "notificationEnabled",
  "notificationDestination", "reminderMinutes", "reminders", "destinationLocations"
];

let cloudSyncTimer = null;
let restoringCloudData = false;

async function saveAppDataToCloud() {
  const cloud = window.goCheckCloud;
  if (restoringCloudData || !cloud?.getUser()) return;

  const data = {};
  CLOUD_SYNC_KEYS.forEach(key => {
    const value = localStorage.getItem(key);
    if (value !== null) data[key] = value;
  });

  try {
    await cloud.save(data);
  } catch (error) {
    console.error("Cloud Sync Save Error:", error);
  }
}

function scheduleCloudSync() {
  if (restoringCloudData || !window.goCheckCloud?.getUser()) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(saveAppDataToCloud, 1000);
}

async function restoreAppDataFromCloud() {
  const cloud = window.goCheckCloud;
  if (!cloud?.getUser()) return;

  try {
    const cloudData = await cloud.load();

    if (!cloudData || typeof cloudData !== "object") {
      await saveAppDataToCloud();
      return;
    }

    restoringCloudData = true;
    try {
      CLOUD_SYNC_KEYS.forEach(key => {
        if (Object.prototype.hasOwnProperty.call(cloudData, key)) {
          localStorage.setItem(key, cloudData[key]);
        }
      });
    } finally {
      restoringCloudData = false;
    }

    const saved = localStorage.getItem("appLang");
    if (translations[saved]) {
      currentLang = saved;
      document.documentElement.lang = saved;
    }

    applySavedTheme();
    refreshAll();
  } catch (error) {
    console.error("Cloud Sync Restore Error:", error);
  }
}

function refreshAll() {
  document.documentElement.lang = currentLang;

  if ($("langSelect")) $("langSelect").value = currentLang;
  if ($("headerSubtitle")) $("headerSubtitle").textContent = t("appSubtitle");
  if ($("loginTagline")) $("loginTagline").textContent = t("loginTagline");
  if ($("streakTitle")) $("streakTitle").textContent = t("streakTitle");
  if ($("menuTitle")) $("menuTitle").textContent = t("menuTitle");
  if ($("txtInsightTitle")) $("txtInsightTitle").textContent = t("insightTitle");
  if ($("txtSafetyTitle")) $("txtSafetyTitle").textContent = t("safetyTitle");
  if ($("txtKeyCheck")) $("txtKeyCheck").textContent = t("keyCheck");
  if ($("txtPlugCheck")) $("txtPlugCheck").textContent = t("plugCheck");
  if ($("navHome")) $("navHome").textContent = t("navHome");
  if ($("navSettings")) $("navSettings").textContent = t("navSettings");
  if ($("installBtn")) $("installBtn").textContent = t("installApp");

  updateLanguageUI();
  updateAccountStatus();
  renderDestinations();
  renderEssentialsList();
  updateThemeStatus();

  if (typeof renderStreak === "function") renderStreak();
  if (typeof updateForgetfulnessInsight === "function") updateForgetfulnessInsight();
  if (typeof loadWeather === "function" && currentWeather === null) loadWeather();
}

function updateAccountStatus() {
  const user = window.goCheckCloud?.getUser();
  const status = $("accountStatus");
  if (status) {
    status.textContent = user
      ? t("loggedInAs").replace("{name}", user.displayName || user.email || user.phoneNumber || "User")
      : t("notLoggedIn");
  }
  const out = $("signOutBtn");
  if (out) out.style.display = user ? "inline-block" : "none";
  const headerOut = $("headerLogoutBtn");
  if (headerOut) headerOut.style.display = user ? "inline-block" : "none";
}

window.addEventListener("goCheckAuthChanged", event => {
  if (event.detail?.user) {
    localStorage.setItem("hasLoggedIn", "1");
    currentDestination = null;
    quickDestination = null;
    showView("home");
  } else {
    localStorage.removeItem("hasLoggedIn");
  }

  updateAccountStatus();

  if (event.detail?.user) {
    restoreAppDataFromCloud();
  }
});

/* ---------- Settings: Theme, Essentials, Restore, Sync ---------- */

function applySavedTheme() {
  const mode = localStorage.getItem("themeMode") || "light";
  document.body.classList.toggle("dark-mode", mode === "dark");
  updateThemeStatus();
}

function updateThemeStatus() {
  const isDark = document.body.classList.contains("dark-mode");
  if ($("themeStatus")) {
    $("themeStatus").textContent = isDark ? t("themeDark") : t("themeLight");
  }
}

function toggleThemeMode() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("themeMode", isDark ? "dark" : "light");
  updateThemeStatus();
  scheduleCloudSync();
}

const DEFAULT_ESSENTIALS = ["🔑 Key", "👛 Wallet", "📱 Smartphone"];

function getDefaultEssentials() {
  const saved = readJSON("defaultEssentials", null);
  return Array.isArray(saved) ? saved : [...DEFAULT_ESSENTIALS];
}

function saveDefaultEssentials(list) {
  localStorage.setItem("defaultEssentials", JSON.stringify(list));
  scheduleCloudSync();
  renderEssentialsList();
}

function renderEssentialsList() {
  const container = $("essentialsList");
  if (!container) return;
  container.innerHTML = "";

  const items = getDefaultEssentials();
  if (!items.length) {
    container.textContent = t("noEssentials");
    return;
  }

  items.forEach((item, index) => {
    const tag = document.createElement("span");
    tag.className = "essential-chip";

    const label = document.createElement("span");
    label.textContent = translateItem(item);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "essential-remove-btn";
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => {
      const updated = getDefaultEssentials().filter((_, i) => i !== index);
      saveDefaultEssentials(updated);
    });

    tag.append(label, removeBtn);
    container.appendChild(tag);
  });
}

function addEssentialItem() {
  const input = $("newEssentialInput");
  if (!input) return;
  const value = input.value.trim();
  if (!value) return alert(t("emptyItem"));

  const formatted = /^[^\p{L}\p{N}]/u.test(value) ? value : `📌 ${value}`;
  const updated = [...getDefaultEssentials(), formatted];
  input.value = "";
  saveDefaultEssentials(updated);
}

function resetEssentialsToDefault() {
  saveDefaultEssentials([...DEFAULT_ESSENTIALS]);
}

function restoreDeletedDestinations() {
  const deleted = readJSON("deletedDestinations", []);
  const status = $("restoreStatus");

  if (!deleted.length) {
    if (status) status.textContent = t("noDeletedDestinations");
    return;
  }

  const count = deleted.length;
  localStorage.setItem("deletedDestinations", JSON.stringify([]));
  scheduleCloudSync();
  renderDestinations();

  if (status) {
    status.textContent = t("restoredDestinations").replace("{count}", count);
  }
}

async function syncNowFromSettings() {
  const status = $("syncStatus");
  if (!window.goCheckCloud?.getUser()) {
    if (status) status.textContent = t("syncGuest");
    return;
  }

  await saveAppDataToCloud();
  if (status) status.textContent = t("syncDone");
}

/* ---------- Items & destinations ---------- */

const defaultDestinations = {
  School: ["🔑 Key", "👛 Wallet", "🎓 ID Card", "💻 Laptop", "📱 Smartphone", "🔌 Charger", "💧 Bottle"],
  Work: ["🔑 Key", "👛 Wallet", "📱 Smartphone", "🪪 Work Badge", "💻 Laptop", "🔌 Charger", "💧 Bottle"],
  Travel: ["🔑 Key", "👛 Wallet", "📱 Smartphone", "🪪 Passport", "👕 Clothes", "🔌 Charger", "💊 Medicine"]
};

const itemTranslationKeys = {
  "Key": "key", "鍵": "key", "Wallet": "wallet", "財布": "wallet",
  "ID Card": "idCard", "Student ID": "idCard", "学生証": "idCard",
  "Laptop": "laptop", "ノートパソコン": "laptop", "Smartphone": "smartphone", "スマートフォン": "smartphone",
  "Charger": "charger", "充電器": "charger", "Bottle": "bottle", "Water Bottle": "bottle", "水筒": "bottle",
  "Work Badge": "workBadge", "社員証": "workBadge", "Passport": "passport", "パスポート": "passport",
  "Clothes": "clothes", "着替え": "clothes", "Medicine": "medicine", "薬": "medicine",
  "Umbrella": "umbrella", "傘": "umbrella", "Sunscreen": "sunscreen", "日焼け止め": "sunscreen",
  "Hat": "hat", "帽子": "hat", "Warm Clothes": "warmClothes", "暖かい服": "warmClothes", "上着・暖かい服": "warmClothes"
};

const destinationKeys = {
  school: "school", "学校": "school", work: "work", "仕事": "work", travel: "travel", "旅行": "travel",
  gym: "gym", "ジム": "gym", cafe: "cafe", "カフェ": "cafe", restaurant: "restaurant", "レストラン": "restaurant"
};

function splitItem(item) {
  const m = String(item).match(/^([^\p{L}\p{N}\s]+\s+)?(.*)$/u);
  return { prefix: m?.[1] || "", name: (m?.[2] || "").trim() };
}

function translateItem(item) {
  const { prefix, name } = splitItem(item);
  const key = itemTranslationKeys[name];
  return key ? `${prefix}${t(key)}` : item;
}

function itemId(item) {
  const { name } = splitItem(item);
  return itemTranslationKeys[name] || name;
}

function translateDestination(name) {
  const key = destinationKeys[String(name).trim().toLowerCase()];
  return key ? t(key) : name;
}

function getDestinationIcon(name) {
  const lower = name.toLowerCase();
  if (lower.includes("school") || name.includes("学校")) return "🏫";
  if (lower.includes("work") || name.includes("仕事")) return "💼";
  if (lower.includes("travel") || name.includes("旅行")) return "✈️";
  if (lower.includes("gym") || name.includes("ジム")) return "🏋️";
  if (lower.includes("cafe") || name.includes("カフェ")) return "☕";
  return "📍";
}

function getDestinations() {
  const deleted = readJSON("deletedDestinations", []);
  const all = { ...defaultDestinations, ...readJSON("destinations", {}) };
  deleted.forEach(name => delete all[name]);
  return all;
}

function saveDestinations(destinations) {
  localStorage.setItem("destinations", JSON.stringify(destinations));
  scheduleCloudSync();
}

function renderDestinations() {
  const container = $("destination-list");
  if (!container) return;
  container.innerHTML = "";

  Object.keys(getDestinations()).forEach(name => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "destination-button";
    button.textContent = `${getDestinationIcon(name)} ${translateDestination(name)}`;
    button.addEventListener("click", () => openChecklist(name));
    container.appendChild(button);
  });

  renderQuickDestinations();

  function refreshReminderDestinationOptions() {
    const select = $("newReminderDestination");
    if (!select) return;

    const previous = select.value;
    select.innerHTML = "";

    Object.keys(getDestinations()).forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = `${getDestinationIcon(name)} ${translateDestination(name)}`;
      select.appendChild(option);
    });

    if (previous && getDestinations()[previous]) {
      select.value = previous;
    }
  }

  if (typeof refreshLocationDestinationOptions === "function") refreshLocationDestinationOptions();
  refreshReminderDestinationOptions();
}

function showAddDestination() {
  $("add-destination-form").style.display = "block";
  $("destinationName").focus();
}

function hideAddDestination() {
  $("add-destination-form").style.display = "none";
}

function addDestination() {
  const input = $("destinationName");
  const name = input.value.trim();

  if (!name) return alert(t("emptyDestination"));
  if (getDestinations()[name]) return alert(t("alreadyExists"));

  const destinations = { ...readJSON("destinations", {}), [name]: [...getDefaultEssentials()] };
  const deleted = readJSON("deletedDestinations", []).filter(n => n !== name);

  localStorage.setItem("deletedDestinations", JSON.stringify(deleted));
  saveDestinations(destinations);
  input.value = "";
  hideAddDestination();
  renderDestinations();
}

function deleteCurrentDestination() {
  if (!currentDestination || !confirm(t("confirmDelete"))) return;

  const saved = readJSON("destinations", {});
  delete saved[currentDestination];

  const deleted = readJSON("deletedDestinations", []);
  if (!deleted.includes(currentDestination)) deleted.push(currentDestination);

  localStorage.setItem("deletedDestinations", JSON.stringify(deleted));
  saveDestinations(saved);
  showMainMenu();
}

if (typeof renderQuickDestinations !== "function") {
  function renderQuickDestinations() {}
}
if (typeof refreshLocationDestinationOptions !== "function") {
  function refreshLocationDestinationOptions() {}
}
if (typeof refreshReminderDestinationOptions !== "function") {
  function refreshReminderDestinationOptions() {}
}
if (typeof scheduleReminderChecks !== "function") {
  function scheduleReminderChecks() {}
}

/* ---------- Views ---------- */

const VIEWS = {
  home: "home-page",
  settings: "settings-page",
  checklist: "checklist-screen",
  quick: "quick-check-screen",
  complete: "complete-screen"
};

function showView(name) {
  Object.entries(VIEWS).forEach(([key, id]) => {
    const el = $(id);
    if (el) el.style.display = key === name ? "block" : "none";
  });

  document.querySelectorAll(".nav-button").forEach(b => b.classList.remove("active"));

  if (name === "settings") {
    $("navSettingsButton")?.classList.add("active");
    renderEssentialsList();
    updateThemeStatus();
    updateAccountStatus();
  } else {
    $("navHomeButton")?.classList.add("active");
  }

  window.scrollTo(0, 0);
}

function switchTab(tabName) {
  currentDestination = null;

  if (tabName === "settings") {
    showView("settings");
  } else {
    showView("home");
  }
}

function showMainMenu() {
  switchTab("home");
}

/* ---------- Shared item helpers ---------- */

function addWeatherItem(items) {
  const extra = {
    rain: ["☂️ Umbrella"],
    hot: ["💧 Water Bottle", "🧴 Sunscreen", "🧢 Hat"],
    cold: ["🧥 Warm Clothes"]
  }[currentWeather] || [];

  const result = [...items];
  weatherExtras = [];
  extra.forEach(item => {
    if (!result.some(existing => itemId(existing) === itemId(item))) {
      result.push(item);
      weatherExtras.push(item);
    }
  });
  return result;
}

function isSpecial(item) {
  return weatherExtras.includes(item);
}

function orderedItems(destination) {
  const items = addWeatherItem(getDestinations()[destination] || []);
  const weight = item => (weatherExtras.includes(item) ? 1000 : 0);
  return [...items].sort((a, b) => weight(b) - weight(a));
}

function buildItemRow(item, checked, onChange) {
  const special = isSpecial(item);
  const label = document.createElement("label");
  label.className = special ? "check-item often" : "check-item";

  const box = document.createElement("input");
  box.type = "checkbox";
  box.dataset.item = item;
  box.checked = checked;
  box.addEventListener("change", () => {
    if (navigator.vibrate && navigator.userActivation?.hasBeenActive) {
      navigator.vibrate(40);
    }
    onChange(box, label);
  });

  const text = document.createElement("span");
  text.textContent = (special ? "⚠️ " : "") + translateItem(item);

  label.append(box, text);
  return label;
}

function completeSession(selector, askConfirm) {
  try {
    const pending = document.querySelectorAll(selector + " input[type='checkbox']:not(:checked)").length;
    if (askConfirm && pending && !confirm(t("confirmMissing"))) return;

    const sessions = Number(localStorage.getItem("totalCheckSessions")) || 0;
    localStorage.setItem("totalCheckSessions", String(sessions + 1));

    recordStreak();
    updateForgetfulnessInsight();
    scheduleCloudSync();
    currentDestination = null;
    showView("complete");
  } catch (error) {
    console.error("Completion error:", error);
    alert(t("errorMessage"));
  }
}

/* ---------- Option 1: Check (one by one) ---------- */

function openChecklistMode() {
  currentDestination = null;
  showView("checklist");
  $("checklist-destination-selection").style.display = "block";
  $("actual-checklist-screen").style.display = "none";
  renderDestinations();
}

function openChecklistDestinationSelection() {
  openChecklistMode();
}

function openChecklist(destinationName) {
  showView("checklist");
  $("checklist-destination-selection").style.display = "none";
  $("actual-checklist-screen").style.display = "block";
  currentDestination = destinationName;

  $("checklistTitle").textContent = `${getDestinationIcon(destinationName)} ${translateDestination(destinationName)}`;

  const container = $("custom-items");
  container.innerHTML = "";
  orderedItems(destinationName).forEach(item => {
    container.appendChild(buildItemRow(item, false, () => updateProgress()));
  });
  updateProgress();
}

function updateProgress() {
  const bar = $("progressBar");
  const text = $("progressText");
  if (!bar || !text) return;

  const boxes = document.querySelectorAll("#custom-items input[type='checkbox']");
  const checked = [...boxes].filter(b => b.checked).length;
  const percent = boxes.length ? Math.round((checked / boxes.length) * 100) : 0;

  bar.style.width = `${percent}%`;
  text.textContent = `${percent}% ${t("progressLabel")}`;
}

function checkDone() {
  completeSession("#custom-items", false);
}

/* ---------- Option 2: Quick Check ---------- */

function renderQuickDestinations() {
  const list = $("quick-destination-list");
  if (!list) return;
  list.innerHTML = "";

  Object.keys(getDestinations()).forEach(name => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "destination-button";
    button.textContent = `${getDestinationIcon(name)} ${translateDestination(name)}`;
    button.addEventListener("click", () => openQuickItems(name));
    list.appendChild(button);
  });
}

function openQuickCheck() {
  quickDestination = null;
  showView("quick");
  $("quick-destination-selection").style.display = "block";
  $("quick-items-screen").style.display = "none";
  renderQuickDestinations();
}

function openQuickDestinationSelection() {
  openQuickCheck();
}

function updateQuickBanner() {
  let banner = $("quickBanner");
  if (!banner) {
    banner = document.createElement("p");
    banner.id = "quickBanner";
    banner.className = "missing-banner";
    $("quick-items-list").parentNode.insertBefore(banner, $("quick-items-list"));
  }

  const names = [...quickMissing].map(item => translateItem(item));
  banner.style.display = names.length ? "block" : "none";
  banner.textContent = t("missingBanner").replace("{items}", names.join(", "));
}

function renderQuickItems() {
  const list = $("quick-items-list");
  list.innerHTML = "";

  const items = orderedItems(quickDestination);

  items.forEach(item => {
    const flagged = weatherExtras.includes(item);
    const row = document.createElement("div");
    row.className = "quick-item" + (flagged ? " flagged" : "") + (quickMissing.has(item) ? " missing" : "");
    row.dataset.item = item;
    row.textContent = (flagged ? "⚠️ " : "") + translateItem(item);
    list.appendChild(row);
  });

  ensureQuickButtons();
  updateQuickBanner();
}

function openQuickItems(name) {
  quickDestination = name;
  quickMissing = new Set();
  $("quick-destination-selection").style.display = "none";
  $("quick-items-screen").style.display = "block";
  $("quickDestinationTitle").textContent = `${getDestinationIcon(name)} ${translateDestination(name)}`;
  renderQuickItems();
}

function showQuickAddDestination() {
  const form = $("quick-add-destination-form");
  const input = $("quickDestinationName");
  if (form) form.style.display = "block";
  if (input) input.focus();
}

function hideQuickAddDestination() {
  const form = $("quick-add-destination-form");
  const input = $("quickDestinationName");
  if (input) input.value = "";
  if (form) form.style.display = "none";
}

function addQuickDestination() {
  const input = $("quickDestinationName");
  if (!input) return;

  const name = input.value.trim();
  if (!name) return alert(t("emptyDestination"));
  if (getDestinations()[name]) return alert(t("alreadyExists"));

  const destinations = {
    ...readJSON("destinations", {}),
    [name]: [...getDefaultEssentials()]
  };
  const deleted = readJSON("deletedDestinations", []).filter(n => n !== name);

  localStorage.setItem("deletedDestinations", JSON.stringify(deleted));
  saveDestinations(destinations);
  input.value = "";
  hideQuickAddDestination();
  renderDestinations();
}

function showQuickAddItem() {
  const area = $("quick-add-item-area");
  area.style.display = area.style.display === "none" ? "block" : "none";
  if (area.style.display === "block") $("quickNewItem").focus();
}

function addQuickItem() {
  const input = $("quickNewItem");
  const value = input.value.trim();
  if (!value) return alert(t("emptyItem"));
  if (!quickDestination) return;

  const saved = readJSON("destinations", {});
  const list = saved[quickDestination] || [...(defaultDestinations[quickDestination] || [])];
  list.push(`📌 ${value}`);
  saved[quickDestination] = list;

  saveDestinations(saved);
  input.value = "";
  renderQuickItems();
}

function ensureQuickButtons() {
  let btn = $("quickMissingBtn");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "quickMissingBtn";
    btn.className = "btn-missing";
    btn.addEventListener("click", openQuickMissingModal);
    document.querySelector("#quick-items-screen > .btn-done").insertAdjacentElement("afterend", btn);
  }
  btn.textContent = t("missingBtn");
}

function closeQuickMissingModal() {
  const modal = $("quickMissingModal");
  if (modal) modal.style.display = "none";
}

function openQuickMissingModal() {
  let modal = $("quickMissingModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quickMissingModal";
    modal.className = "modal-overlay";
    modal.innerHTML = '<div class="modal-sheet"><h3 id="quickMissingTitle"></h3><div id="quickMissingChips" class="chips"></div><button type="button" id="quickMissingDone" class="btn-done"></button></div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", e => { if (e.target === modal) closeQuickMissingModal(); });
    $("quickMissingDone").addEventListener("click", closeQuickMissingModal);
  }

  $("quickMissingTitle").textContent = t("missingTitle");
  $("quickMissingDone").textContent = t("missingDone");

  const chips = $("quickMissingChips");
  chips.innerHTML = "";

  orderedItems(quickDestination).forEach(item => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = quickMissing.has(item) ? "chip selected" : "chip";
    chip.textContent = translateItem(item);
    chip.addEventListener("click", () => {
      if (quickMissing.has(item)) quickMissing.delete(item);
      else quickMissing.add(item);
      chip.classList.toggle("selected", quickMissing.has(item));
      if (navigator.vibrate) navigator.vibrate(30);
      renderQuickItems();
    });
    chips.appendChild(chip);
  });

  modal.style.display = "flex";
}

function finishQuickCheck() {
  try {
    if (quickMissing.size && !confirm(t("confirmMissing"))) return;

    const sessions = Number(localStorage.getItem("totalCheckSessions")) || 0;
    localStorage.setItem("totalCheckSessions", String(sessions + 1));

    recordStreak();
    updateForgetfulnessInsight();
    scheduleCloudSync();
    closeQuickMissingModal();
    currentDestination = null;
    showView("complete");
  } catch (error) {
    console.error("Completion error:", error);
    alert(t("errorMessage"));
  }
}

/* ---------- Existing helpers ---------- */

function addItem() {
  const input = $("new-item");
  const value = input.value.trim();

  if (!value) return alert(t("emptyItem"));
  if (!currentDestination) return;

  const saved = readJSON("destinations", {});
  const list = saved[currentDestination] || [...(defaultDestinations[currentDestination] || [])];
  list.push(`📌 ${value}`);
  saved[currentDestination] = list;

  saveDestinations(saved);
  input.value = "";
  openChecklist(currentDestination);
}

function updateForgetfulnessInsight() {
  const el = $("txtInsightDesc");
  if (!el) return;

  if (currentWeather === "rain") {
    el.textContent = t("insightRain");
    return;
  }

  el.textContent = t("insightDefault");
}

function renderStreak() {
  const el = $("streakText");
  if (el) el.textContent = `${localStorage.getItem("userStreak") || "0"} ${t("streakSuffix")}`;
}

function recordStreak() {
  const today = new Date().toDateString();
  const lastDate = localStorage.getItem("lastCheckDate");

  if (lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const previous = Number(localStorage.getItem("userStreak") || 0);
    const streak = lastDate === yesterday.toDateString() ? previous + 1 : 1;

    localStorage.setItem("userStreak", String(streak));
    localStorage.setItem("lastCheckDate", today);
  }
  renderStreak();
}

/* ---------- Safety check (resets daily) ---------- */

function loadSafetyChecks() {
  const saved = readJSON("safetyChecks", {});
  const fresh = saved.date === new Date().toDateString();
  if ($("check-key")) $("check-key").checked = fresh && !!saved.key;
  if ($("check-plug")) $("check-plug").checked = fresh && !!saved.plug;
}

function saveSafetyChecks() {
  localStorage.setItem("safetyChecks", JSON.stringify({
    date: new Date().toDateString(),
    key: $("check-key").checked,
    plug: $("check-plug").checked
  }));
}

function updateAudioLabel() {
  const el = $("audioFileName");
  const file = $("customAudioInput")?.files?.[0];

  if (el) {
    el.textContent = file
      ? t("selectedAudio").replace("{name}", file.name)
      : t("defaultAudio");
  }
}

function setupAudioSettings() {
  const input = $("customAudioInput");
  const volume = $("volumeRange");
  const testButton = $("testSoundBtn");

  if (volume) {
    volume.value = localStorage.getItem("alarmVolume") ?? "1";
    volume.addEventListener("input", () => {
      localStorage.setItem("alarmVolume", volume.value);
      if (typeof alertAudio !== "undefined" && typeof getVolume === "function") {
        alertAudio.volume = getVolume();
      }
    });
  }

  if (input) {
    input.addEventListener("change", () => {
      if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
      const file = input.files?.[0];
      customAudioUrl = file ? URL.createObjectURL(file) : null;
      updateAudioLabel();
    });
  }

  if (testButton && typeof playAlarm === "function") {
    testButton.addEventListener("click", playAlarm);
  }

  updateAudioLabel();
}

/* ---------- Language ---------- */

function updateLanguageUI() {
  const textMap = {
    languageLabel: "languageLabel", appSubtitle: "appSubtitle", loginTagline: "loginTagline",
    streakTitle: "streakTitle", menuTitle: "menuTitle", checklistDestinationTitle: "menuTitle",
    destinationBackBtn: "back", completeTitle: "completeTitle",
    completeMsg1: "completeMsg1", completeMsg2: "completeMsg2", addDestinationTitle: "addDestinationTitle",
    addDestinationBtn: "addDestination", addDestinationSubmit: "add", cancelDestinationBtn: "cancel",
    addItemBtn: "add", checkCompleteBtn: "checkCompleteManual", checklistBackBtn: "back", completeBackBtn: "homeMenu",
    deleteDestinationBtn: "deleteDestination", txtSettingsTitle: "settingsTitle",
    txtThemeTitle: "themeTitle", txtThemeDesc: "themeDesc", toggleThemeBtn: "toggleThemeBtn",
    txtEssentialsTitle: "essentialsTitle", txtEssentialsDesc: "essentialsDesc",
    addEssentialBtn: "add", resetEssentialsBtn: "resetEssentialsBtn",
    txtRestoreTitle: "restoreTitle", txtRestoreDesc: "restoreDesc", restoreDestinationsBtn: "restoreBtn",
    manualSyncBtn: "syncNowBtn",
    accountTitle: "accountTitle", accountDescription: "accountDescription", signOutBtn: "signOut", headerLogoutBtn: "signOut",
    navHome: "navHome", navSettings: "navSettings", txtSafetyTitle: "safetyTitle", txtKeyCheck: "keyCheck",
    txtPlugCheck: "plugCheck", txtInsightTitle: "insightTitle", aboutTitle: "aboutTitle", aboutDescription: "aboutDescription"
  };

  Object.entries(textMap).forEach(([id, key]) => {
    const el = $(id);
    if (el) el.textContent = t(key);
  });

  [
    [".check-mode-card-1 small", "opt1D"], [".check-mode-card-2 small", "opt2D"],
    ["#quick-items-screen > .hint-text", "quickHintLine"], ["#quick-items-screen > .btn-done", "quickDone"],
    ["#quick-items-screen > .btn-secondary", "quickAddItem"], [".check-mode-card-1 strong", "opt1T"], [".check-mode-card-2 strong", "opt2T"],
    ["#quick-check-screen > h2", "quickTitle"], ["#quick-destination-selection > h3", "menuTitle"],
    ["#quick-destination-selection > .add-destination-btn", "addDestination"], ["#quick-destination-selection > .back-btn", "back"],
    ["#quick-add-item-area .btn-done", "add"], ["#quick-items-screen > .back-btn", "back"]
  ].forEach(([selector, key]) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = t(key);
  });

  if ($("quickNewItem")) $("quickNewItem").placeholder = t("addItemPlaceholder");
  if ($("destinationName")) $("destinationName").placeholder = t("destinationPlaceholder");
  if ($("new-item")) $("new-item").placeholder = t("addItemPlaceholder");
  if ($("newEssentialInput")) $("newEssentialInput").placeholder = t("essentialPlaceholder");
  if ($("langSelect")) $("langSelect").value = currentLang;
  if ($("installBtn")) $("installBtn").textContent = t("installApp");

  const loginMessage = $("loginMessage");
  if (loginMessage && !loginMessage.dataset.custom) loginMessage.textContent = t("loginPrompt");

  window.goCheckLabels = { googleLogin: t("googleLogin") };
  const loginBtn = $("loginGoogleBtn");
  if (loginBtn && !loginBtn.disabled) loginBtn.textContent = t("googleLogin");

  updateThemeStatus();
  renderEssentialsList();
  updateAudioLabel();
  updateAccountStatus();
  renderStreak();
  updateProgress();

  if (currentDestination) {
    $("checklistTitle").textContent = `${getDestinationIcon(currentDestination)} ${translateDestination(currentDestination)}`;
  }
  if (!localStorage.getItem("notificationEnabled") && $("notificationStatus")) {
    $("notificationStatus").textContent = t("notificationInitial");
  }
}

function changeLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem("appLang", lang);
  document.documentElement.lang = lang;
  scheduleCloudSync();
  refreshAll();
  if (currentDestination) openChecklist(currentDestination);
  if (quickDestination && $("quick-items-screen")?.style.display === "block") renderQuickItems();
}

/* ---------- Weather ---------- */

function showWeather(type) {
  const entry = t(`w_${type}`);
  if (!Array.isArray(entry)) return;
  $("weatherIcon").textContent = entry[0];
  $("weatherTitle").textContent = entry[1];
  $("weatherMessage").textContent = entry[2];
}

function loadWeather() {
  if (!navigator.geolocation) { weatherFailed = true; return showWeather("error"); }

  navigator.geolocation.getCurrentPosition(async position => {
    try {
      const { latitude, longitude } = position.coords;
      const url = "https://api.open-meteo.com/v1/forecast" +
        `?latitude=${latitude}&longitude=${longitude}` +
        "&current=temperature_2m,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto";

      const response = await fetch(url);
      if (!response.ok) throw new Error("Weather request failed");
      const data = await response.json();

      const temp = data.current.temperature_2m;
      const code = data.current.weather_code;
      const rainChance = data.daily?.precipitation_probability_max?.[0] || 0;

      if (code >= 51 || rainChance >= 40) currentWeather = "rain";
      else if (temp >= 28) currentWeather = "hot";
      else if (temp <= 8) currentWeather = "cold";
      else if (code === 0 || code === 1) currentWeather = "sunny";
      else currentWeather = "cloudy";

      showWeather(currentWeather);
      updateForgetfulnessInsight();
    } catch (error) {
      console.error("Weather error:", error);
      currentWeather = null;
      weatherFailed = true;
      showWeather("error");
    }
  }, () => {
    currentWeather = null;
    weatherFailed = true;
    showWeather("error");
  }, { timeout: 10000, maximumAge: 300000 });
}

/* ---------- PWA ---------- */

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    swRegistration = await navigator.serviceWorker.register("./service-worker.js");
  } catch (error) {
    console.error("Service Worker registration error:", error);
  }
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if ($("installBtn")) $("installBtn").style.display = "block";
});

/* ---------- Init ---------- */

const togglePasswordBtn = $("togglePasswordBtn");
const authPasswordInput = $("authPassword");

togglePasswordBtn?.addEventListener("click", () => {
  if (!authPasswordInput) return;
  const isHidden = authPasswordInput.type === "password";
  authPasswordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "🙈" : "👁️";
});

document.addEventListener("DOMContentLoaded", async () => {
  document.documentElement.lang = currentLang;
  applySavedTheme();

  $("addDestinationBtn")?.addEventListener("click", showAddDestination);
  $("addDestinationSubmit")?.addEventListener("click", addDestination);
  $("cancelDestinationBtn")?.addEventListener("click", hideAddDestination);

  document.addEventListener("click", (e) => {
    const button = e.target.closest("#quick-destination-selection .add-destination-btn");
    if (!button) return;
    e.preventDefault();
    showQuickAddDestination();
  });

  $("langSelect")?.addEventListener("change", e => changeLanguage(e.target.value));
  $("check-key")?.addEventListener("change", saveSafetyChecks);
  $("check-plug")?.addEventListener("change", saveSafetyChecks);
  $("deleteDestinationBtn")?.addEventListener("click", deleteCurrentDestination);

  $("signOutBtn")?.addEventListener("click", () => window.goCheckCloud?.signOut());
  $("headerLogoutBtn")?.addEventListener("click", () => window.goCheckCloud?.signOut());

  $("installBtn")?.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("installBtn").style.display = "none";
  });

  setupAudioSettings();
  loadSafetyChecks();
  showView("home");
  refreshAll();

  const params = new URLSearchParams(location.search);
  const reminderDestination = params.get("reminderDestination");
  if (reminderDestination && typeof openReminderDestination === "function") {
    setTimeout(() => {
      openReminderDestination(reminderDestination);
    }, 1500);
  }

  if (window.goCheckCloud?.getUser()) restoreAppDataFromCloud();

  setTimeout(() => {
    if (!window.goCheckCloud?.isReady() && localStorage.getItem("hasLoggedIn") === "1" && $("login-screen")) {
      $("login-screen").style.display = "none";
    }
  }, 5000);

  await registerServiceWorker();
  loadWeather();
  if (typeof scheduleReminderChecks === "function") scheduleReminderChecks();
  if (typeof startLocationWatch === "function") startLocationWatch();
});