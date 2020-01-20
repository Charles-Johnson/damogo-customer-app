package com.damogocust;

import android.app.Application;

import com.facebook.react.ReactApplication;
import com.reactnativecommunity.asyncstorage.AsyncStoragePackage;
// import com.dieam.reactnativepushnotification.ReactNativePushNotificationPackage;  // For react-native-push-notification.
import com.microsoft.appcenter.reactnative.crashes.AppCenterReactNativeCrashesPackage;
import com.microsoft.appcenter.reactnative.analytics.AppCenterReactNativeAnalyticsPackage;
import com.microsoft.appcenter.reactnative.appcenter.AppCenterReactNativePackage;
import com.microsoft.codepush.react.CodePush;  // For react-native-code-push.
import com.airbnb.android.react.maps.MapsPackage;
import com.imagepicker.ImagePickerPackage;
import io.invertase.firebase.RNFirebasePackage;  // For react-native-firebase. (Core)
import io.invertase.firebase.auth.RNFirebaseAuthPackage;  // For react-native-firebase. (Auth)
import io.invertase.firebase.messaging.RNFirebaseMessagingPackage;  // For react-native-firebase. (Cloud Messaging)
import io.invertase.firebase.notifications.RNFirebaseNotificationsPackage;  // For react-native-firebase. (Notifications)
import com.reactnativecommunity.webview.RNCWebViewPackage;  // For react-native-webview.
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.shell.MainReactPackage;
import com.facebook.soloader.SoLoader;
import com.horcrux.svg.SvgPackage;

import java.util.Arrays;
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
      return Arrays.<ReactPackage>asList(
          new MainReactPackage(),
            new AsyncStoragePackage(),
            new AppCenterReactNativeCrashesPackage(MainApplication.this, getResources().getString(R.string.appCenterCrashes_whenToSendCrashes)),
            new AppCenterReactNativeAnalyticsPackage(MainApplication.this, getResources().getString(R.string.appCenterAnalytics_whenToEnableAnalytics)),
            new AppCenterReactNativePackage(MainApplication.this),
            new CodePush("brV7hbqG6cSBV4K1sOvvldF80jy9r1WAGfHVGN", getApplicationContext(), BuildConfig.DEBUG),  // Production
            // new CodePush("14FqS8Ew3uPgSlbg18lhyAGj3F4uSk0GzHNGE", getApplicationContext(), BuildConfig.DEBUG),  // Staging
            // new CodePush(getResources().getString(R.string.reactNativeCodePush_androidDeploymentKey), getApplicationContext(), BuildConfig.DEBUG),
            new MapsPackage(),  // For react-native-maps.
            new ImagePickerPackage(),  // For react-native-image-picker.
            new RNFirebasePackage(),  // For react-native-firebase. (Core)
            new RNFirebaseAuthPackage(),  // For react-native-firebase. (Auth)
            new RNFirebaseMessagingPackage(),  // For react-native-firebase. (Cloud Messaging)
            new RNFirebaseNotificationsPackage(),  // For react-native-firebase. (Notifications)
            // new ReactNativePushNotificationPackage(),  // For react-native-push-notification.
            new RNCWebViewPackage(),  // For react-native-webview.
            new SvgPackage(),
            new CustomWebViewPackage()
      );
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
  }
}
