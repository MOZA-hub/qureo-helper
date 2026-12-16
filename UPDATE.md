# التحديث الذاتي للتطبيق (com.moza.kireo)

`version.json` هو الملف اللي التطبيق بيقراه عشان يعرف إن فيه نسخة جديدة.
التطبيق بيقراه من: https://moza-hub.github.io/qureo-helper/version.json

## شكل الملف

```json
{
  "versionCode": 15,
  "versionName": "1.1.4",
  "apkUrl": "https://github.com/MOZA-hub/qureo-helper/releases/download/vTAG/FILE.apk",
  "sha256": "sha256 of that exact apk file",
  "notes": "سطر قصير يظهر في رسالة التحديث"
}
```

## خطوات إصدار نسخة جديدة

1. زوّد `versionCode` و`versionName` في `app/build.gradle` (لازم `versionCode` يزيد كل مرة).
2. ابني الـAPK بنفس مفتاح التوقيع (alias `moza`, keystore `kireo/moza-kireo-release.jks` في MOZA-hub/moza-plans-app-keys). لو المفتاح اتغير، الأندرويد هيرفض التحديث.
3. اعمل GitHub Release جديد بالتاج `vX.Y.Z` وارفع الـAPK كـasset.
4. حدّث `version.json`: `versionCode`, `versionName`, `apkUrl`, و`sha256` بتاع الملف المرفوع بالظبط (`sha256sum`).
5. اعمل commit وpush على `main`، واستنى GitHub Pages يحدّث (حوالي دقيقة).

## إزاي التطبيق بيعمل التحديث

- بيقرا `version.json` لما يفتح (مرة كل 3 ساعات على الأكثر) ولو `versionCode` أكبر من المثبّت بيسأل الطالب.
- بينزّل الـAPK في `files/update/`، بيتأكد من `sha256` ومن إن الحزمة والتوقيع بتوعنا، وبعدين بيفتح مثبّت أندرويد بـFileProvider.
- لو مفيش نت أو السيرفر وقع، مفيش أي رسالة ومفيش تعطيل لفتح التطبيق.
- التثبيت نفسه بيحتاج موافقة الطالب مرة واحدة على شاشة أندرويد (تثبيت التطبيق فوق القديم)، وده سلوك النظام.
