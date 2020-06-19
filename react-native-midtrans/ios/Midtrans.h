#import <React/RCTBridgeModule.h>
#import <MidtransKit/MidtransKit.h>

@interface Midtrans : UIViewController <RCTBridgeModule, MidtransUIPaymentViewControllerDelegate> {
    RCTPromiseResolveBlock resolve;
}

@end
