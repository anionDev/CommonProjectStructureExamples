# Hints

## Requirements

The following tools are required to build this codeunit:

- `docfx`
- `git`
- `python`
- `reportgenerator`
- `scriptcollection`

All gradle-tasks (build, linting, testcases, bill-of-materials) require the android-sdk and therefore run on an android-task-runner (SCTaskRunnerAndroid). The runner has to be configured using the environment-variables `Runner_Android_URL`, `Runner_Android_Username` and `Runner_Android_Password` (see `.ScriptCollection/ProductInformation.xml`).

`Other/CommonTasks.py` (which also maintains the translations) runs locally and does not need the android-task-runner.

The gradle-version is pinned by the gradle-wrapper (`JavaApp/gradle/wrapper/gradle-wrapper.properties`), the java-version by `JavaApp/gradle/gradle-daemon-jvm.properties` (java 21) and the versions of the plugins and dependencies in `JavaApp/build.gradle`.

A productive build additionally requires the environment-variables `Android_Signing_Keystore`, `Android_Signing_StorePassword`, `Android_Signing_KeyAlias` and `Android_Signing_KeyPassword` (the upload-key, see "Signing" in the [ReadMe.md](../../../ReadMe.md) of the codeunit). They are deliberately not declared in `.ScriptCollection/ProductInformation.xml`, because then every build would require them.

## IDE

The recommended IDE for this codeunit is [Android Studio](https://developer.android.com/studio) (open the folder `JavaApp/JavaApp`).
