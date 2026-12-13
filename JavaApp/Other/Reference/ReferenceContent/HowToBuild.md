# How to build

This codeunit contains one single-module gradle-project, which is located in `JavaApp` and which contains its testcases in its own `src/test`-folder.

The codeunit is buildable by using the command `scbuildcodeunits` to build the entire product which includes this codeunit.

The build produces:

- `Other/Artifacts/BuildResult_AAB/JavaApp.aab`: the app-bundle (which is what is uploaded to a store).
- `Other/Artifacts/BuildResult_APK/JavaApp_v<version>.apk`: the apk (which can be installed directly on a device).
