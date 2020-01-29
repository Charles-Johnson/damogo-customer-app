package com.damogocust;

import android.app.Application;
import android.content.Context;
import com.facebook.react.PackageList;

import com.facebook.react.ReactApplication;
// import com.dieam.reactnativepushnotification.ReactNativePushNotificationPackage;  // For react-native-push-notification.
import com.microsoft.appcenter.reactnative.crashes.AppCenterReactNativeCrashesPackage;
import com.microsoft.appcenter.reactnative.analytics.AppCenterReactNativeAnalyticsPackage;
import com.microsoft.appcenter.reactnative.appcenter.AppCenterReactNativePackage;
import com.microsoft.codepush.react.CodePush;  // For react-native-code-push.
import com.imagepicker.ImagePickerPackage;  // For react-native-firebase. (Core)
import io.invertase.firebase.auth.RNFirebaseAuthPackage;  // For react-native-firebase. (Auth)
import io.invertase.firebase.messaging.RNFirebaseMessagingPackage;  // For react-native-firebase. (Cloud Messaging)
import io.invertase.firebase.notifications.RNFirebaseNotificationsPackage;  // For react-native-firebase. (Notifications)  // For react-native-webview.
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.shell.MainReactPackage;
import com.facebook.soloader.SoLoader;

import java.lang.reflect.InvocationTargetException;
import java.util.List;

public class MainApplication extends Application implements ReactApplication {

  private final ReactNativeHost mReactNativeHost = new ReactNativeHost(this) {

        @Override
        protected String getJSBundleFile() {
          return CodePush.getJSBundleFile();  // For react-native-code-push
        }
    
    @Override
    public boolean getUseDeveloperSupport() {
      return BuildConfig.DEBUG;
    }

    @Override
    protected List<ReactPackage> getPackages() {
      // return Arrays.<ReactPackage>asList(
      //     new MainReactPackage(),
      //       new AsyncStoragePackage(),
      //       new AppCenterReactNativeCrashesPackage(MainApplication.this, getResources().getString(R.string.appCenterCrashes_whenToSendCrashes)),
      //       new AppCenterReactNativeAnalyticsPackage(MainApplication.this, getResources().getString(R.string.appCenterAnalytics_whenToEnableAnalytics)),
      //       new AppCenterReactNativePackage(MainApplication.this),
      //       new CodePush("brV7hbqG6cSBV4K1sOvvldF80jy9r1WAGfHVGN", getApplicationContext(), BuildConfig.DEBUG),  // Production
      //       // new CodePush("14FqS8Ew3uPgSlbg18lhyAGj3F4uSk0GzHNGE", getApplicationContext(), BuildConfig.DEBUG),  // Staging
      //       // new CodePush(getResources().getString(R.string.reactNativeCodePush_androidDeploymentKey), getApplicationContext(), BuildConfig.DEBUG),
      //       new MapsPackage(),  // For react-native-maps.
      //       new ImagePickerPackage(),  // For react-native-image-picker.
      //       new RNFirebasePackage(),  // For react-native-firebase. (Core)
      //       new RNFirebaseAuthPackage(),  // For react-native-firebase. (Auth)
      //       new RNFirebaseMessagingPackage(),  // For react-native-firebase. (Cloud Messaging)
      //       new RNFirebaseNotificationsPackage(),  // For react-native-firebase. (Notifications)
      //       // new ReactNativePushNotificationPackage(),  // For react-native-push-notification.
      //       new RNCWebViewPackage(),  // For react-native-webview.
      //       new SvgPackage(),
      //       new CustomWebViewPackage()
      // );
      @SuppressWarnings("UnnecessaryLocalVariable")
          List<ReactPackage> packages = new PackageList(this).getPackages();
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // packages.add(new MainReactPackage());
          // packages.add(new MainReactPackage());
          return packages;
    }

    @Override
    protected String getJSMainModuleName() {
      return "index";
    }
  };

  @Override
  public ReactNativeHost getReactNativeHost() {
    return mReactNativeHost;
  }

  @Override
  public void onCreate() {
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ false);
    initializeFlipper(this); // Remove this line if you don't want Flipper enabled
  }

  /**
   * Loads Flipper in React Native templates.
   *
   * @param context
   */
  private static void initializeFlipper(Context context) {
    if (BuildConfig.DEBUG) {
      try {
        /*
         We use reflection here to pick up the class that initializes Flipper,
        since Flipper library is not available in release mode
        */
        Class<?> aClass = Class.forName("com.facebook.flipper.ReactNativeFlipper");
        aClass.getMethod("initializeFlipper", Context.class).invoke(null, context);
      } catch (ClassNotFoundException e) {
        e.printStackTrace();
      } catch (NoSuchMethodException e) {
        e.printStackTrace();
      } catch (IllegalAccessException e) {
        e.printStackTrace();
      } catch (InvocationTargetException e) {
        e.printStackTrace();
      }
    }
  }
}
