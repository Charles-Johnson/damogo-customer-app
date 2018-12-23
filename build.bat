@ECHO OFF
echo "Starting build..."
node build.js %*

cd android
if "%1" == "release" (
	call gradlew assembleRelease
) else (
	call gradlew installDebug
)
cd ..
