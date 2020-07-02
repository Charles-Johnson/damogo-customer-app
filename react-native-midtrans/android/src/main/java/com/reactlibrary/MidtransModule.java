package com.reactlibrary;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.ReadableArray;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import com.midtrans.sdk.corekit.callback.TransactionFinishedCallback;
import com.midtrans.sdk.corekit.core.MidtransSDK;
import com.midtrans.sdk.corekit.core.TransactionRequest;
import com.midtrans.sdk.corekit.core.themes.CustomColorTheme;
import com.midtrans.sdk.corekit.models.ItemDetails;
import com.midtrans.sdk.corekit.models.snap.TransactionResult;
import com.midtrans.sdk.uikit.SdkUIFlowBuilder;


public class MidtransModule extends ReactContextBaseJavaModule {

  private String clientKey = null;
  private String merchantBaseUrl = null;

  private TransactionFinishedCallback transactionFinishedCallback;

  MidtransModule(ReactApplicationContext context) {
    super(context);
  }
  
  @Override
  public String getName() {
    return "Midtrans";
  }

  @Override
  public Map<String, Object> getConstants() {
    final Map<String, Object> constants = new HashMap<>();

    constants.put("TRANSACTION_SUCCESS", "success");
    constants.put("TRANSACTION_PENDING", "pending");
    constants.put("TRANSACTION_INVALID", "invalid");
    constants.put("TRANSACTION_FAILED", "failed");
    constants.put("TRANSACTION_CANCELED", "cancelled");
    
    return constants;
  }
  
  @ReactMethod
  public void startFlow(ReadableMap connectionMap, ReadableArray itemsArray, String transactionId, Double totalAmount, ReadableArray enabledPayments, ReadableMap profile, Promise promise) {
    this.clientKey = connectionMap.getString("clientKey");
    this.merchantBaseUrl = connectionMap.getString("merchantBaseUrl");
    this.setTransactionFinishedCallback(promise);

    TransactionRequest request = this.createTransactionRequest(totalAmount, transactionId, itemsArray, enabledPayments);

    MidtransSDK sdk = this.initializeMidtransSdk();
    sdk.setTransactionRequest(request);
    sdk.startPaymentUiFlow(getCurrentActivity());
  }

  public void setTransactionFinishedCallback(final Promise promise) {
    this.transactionFinishedCallback = new TransactionFinishedCallback() {
      @Override
      public void onTransactionFinished(TransactionResult result) {
        String status = "";

        if(result.isTransactionCanceled()){
          status = "canceled";
        } else {
          status = result.getStatus();
        }

        promise.resolve(status);
      }
    };
  }

  private MidtransSDK initializeMidtransSdk() {
    return SdkUIFlowBuilder.init()
      .setClientKey(this.clientKey)
      .setContext(getReactApplicationContext())
      .setTransactionFinishedCallback(this.transactionFinishedCallback)
      .setMerchantBaseUrl(this.merchantBaseUrl)
      .enableLog(true)
      .setColorTheme(new CustomColorTheme("#7BCAEF", "#006DB6", "#0093D7"))
      .buildSDK();
  }

  private TransactionRequest createTransactionRequest(Double totalAmount, String transactionId, ReadableArray array, ReadableArray enabledPayments) {
    TransactionRequest request = new TransactionRequest(transactionId, totalAmount);

    ArrayList<ItemDetails> itemDetails = new ArrayList<>();

    for (int i = 0; i < array.size(); i++) {
      itemDetails.add(this.itemDetailsFromMap(array.getMap(i)));
    }

    request.setItemDetails(itemDetails);

    ArrayList<String> paymentsToEnable = new ArrayList<>();

    for (int i = 0; i < enabledPayments.size(); i++) {
      paymentsToEnable.add(enabledPayments.getString(i));
    }

    request.setEnabledPayments(paymentsToEnable);

    return request;
  }

  private ItemDetails itemDetailsFromMap(ReadableMap map) {
    return new ItemDetails(
      map.getString("id"),
      map.getDouble("price"),
      map.getInt("quantity"),
      map.getString("name")
    );
  }
}
