package com.damogocust;

import android.os.Build;
import android.view.ViewGroup.LayoutParams;
import android.webkit.ConsoleMessage;
import android.webkit.GeolocationPermissions;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.CookieManager;

import com.facebook.react.common.build.ReactBuildConfig;
import com.facebook.react.module.annotations.ReactModule;
import com.facebook.react.uimanager.ThemedReactContext;

import com.reactnativecommunity.webview.WebViewConfig;
import com.reactnativecommunity.webview.RNCWebViewManager;

// For shouldOverrrideUrlLoading
import android.util.Log;
import android.net.Uri;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import java.net.URISyntaxException;

@ReactModule(name = CustomWebViewManager.REACT_CLASS)
public class CustomWebViewManager extends RNCWebViewManager {
  /* This name must match what we're referring to in JS */
  protected static final String REACT_CLASS = "RCTCustomWebView";

  protected static class CustomWebViewClient extends RNCWebViewClient {
    @Override
    public boolean shouldOverrideUrlLoading(WebView view, String url) {
      Log.d(REACT_CLASS, "shouldOverrideUrlLoading: url: " + url);
      // if (url.startsWith("intent://")) {
      //     try {
      //         Context context = view.getContext();
      //         Intent intent = Intent.parseUri(url, Intent.URI_INTENT_SCHEME);

      //         if (intent != null) {
      //             view.stopLoading();

      //             PackageManager packageManager = context.getPackageManager();
      //             ResolveInfo info = packageManager.resolveActivity(intent, PackageManager.MATCH_DEFAULT_ONLY);
      //             if (info != null) {
      //                 context.startActivity(intent);
      //             } else {
      //                 String fallbackUrl = intent.getStringExtra("browser_fallback_url");
      //                 view.loadUrl(fallbackUrl);

      //                 // or call external broswer
      // //                    Intent browserIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(fallbackUrl));
      // //                    context.startActivity(browserIntent);
      //             }

      //             return true;
      //         }
      //     } catch (URISyntaxException e) {
      //         // if (GeneralData.DEBUG) {
      //         //     Log.e(TAG, "Can't resolve intent://", e);
      //         // }
      //         throw new RuntimeException("Can't resolve intent://", e);
      //     }
      // }
      //   return true;//do nothing in other cases

      if (url.startsWith("http")) return false; // Open web links as usual
      // if (url.startsWith("http")) {
      //   url = url.replace(":8442", "");
      //   Log.d(REACT_CLASS, "shouldOverrideUrlLoading: Trying port removal: " + url);
      //   return super.shouldOverrideUrlLoading(view, url);
      // }

      // Try to find browse activity to handle uri
      Uri parsedUri = Uri.parse(url);

      // PackageManager packageManager = getActivity().getPackageManager();
      Context context = view.getContext();
      PackageManager packageManager = context.getPackageManager();

      Intent browseIntent = new Intent(Intent.ACTION_VIEW).setData(parsedUri);
      if (browseIntent.resolveActivity(packageManager) != null) {
          // getActivity().startActivity(browseIntent);
          Log.d(REACT_CLASS, "shouldOverrideUrlLoading: Trying Intent.setData: " + url);
          context.startActivity(browseIntent);
          return true;
      }

      // If activity still not found, try to parse intent://
      if (url.startsWith("intent:")) {
          try {
              Intent intent = Intent.parseUri(url, Intent.URI_INTENT_SCHEME);
              // if (intent.resolveActivity(getActivity().getPackageManager()) != null) {
              if (intent.resolveActivity(packageManager) != null) {
                  // getActivity().startActivity(intent);
                  Log.d(REACT_CLASS, "shouldOverrideUrlLoading: Trying Intent.parseUri: " + url);
                  context.startActivity(intent);
                  return true;
              }

              // Still nothing? Try to find fallback url
              String fallbackUrl = intent.getStringExtra("browser_fallback_url");
              if (fallbackUrl != null) {
                  Log.d(REACT_CLASS, "shouldOverrideUrlLoading: Trying fallbackUrl: " + url);
                  view.loadUrl(fallbackUrl);
                  return true;
              }

              // Still nothing? Invite to install
              Intent marketIntent = new Intent(Intent.ACTION_VIEW).setData(Uri.parse("market://details?id=" + intent.getPackage()));
              if (marketIntent.resolveActivity(packageManager) != null) {
                  // getActivity().startActivity(marketIntent);
                  Log.d(REACT_CLASS, "shouldOverrideUrlLoading: Can't find Activity, sending to Play Store: " + url);
                  context.startActivity(marketIntent);
                  return true;
              }
          } catch (URISyntaxException e) {
              //not an intent uri
              Log.e(REACT_CLASS, "shouldOverrideUrlLoading: Can't resolve intent:" + url, e);
          }
      }

      //return true;//do nothing in other cases
      return super.shouldOverrideUrlLoading(view, url);  // Pass the info to the RNCWebViewClient, for whatever else.
    }
  }

  protected static class CustomWebView extends RNCWebView {
    public CustomWebView(ThemedReactContext reactContext) {
      super(reactContext);
    }
  }

  @Override
  protected RNCWebView createRNCWebViewInstance(ThemedReactContext reactContext) {
    return new CustomWebView(reactContext);
  }

  @Override
  public String getName() {
    return REACT_CLASS;
  }

  @Override
  protected void addEventEmitters(ThemedReactContext reactContext, WebView view) {
    view.setWebViewClient(new CustomWebViewClient());
  }
}