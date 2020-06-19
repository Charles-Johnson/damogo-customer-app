#import "Midtrans.h"
#import <React/RCTLog.h>

@implementation Midtrans

- (dispatch_queue_t)methodQueue
{
    return dispatch_get_main_queue();
}

RCT_EXPORT_MODULE()

RCT_REMAP_METHOD(startFlow,
                  : (nonnull NSDictionary *) config
                  : (nonnull NSArray *) items
                  : (nonnull NSString *) receiptCode
                  : (nonnull NSNumber *) totalAmount
                  : (nonnull NSArray *) enabledPayments
                 startFlowWithResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    NSMutableArray *itemitems = [[NSMutableArray alloc] init];
    for (NSDictionary *ele in items) {
        MidtransItemDetail *tmp =
        [[MidtransItemDetail alloc] initWithItemID:[ele valueForKey:@"id"]
                                              name:[ele valueForKey:@"name"]
                                             price:[ele valueForKey:@"price"]
                                          quantity:[ele valueForKey:@"quantity"]];
        [itemitems addObject:tmp];
    }
    [CONFIG setClientKey:[config valueForKey:@"clientKey"]
          environment:MidtransServerEnvironmentSandbox
    merchantServerURL:[config valueForKey:@"merchantBaseUrl"]];
    
    MidtransAddress *shippingAddress = [MidtransAddress addressWithFirstName:@""
                                                                    lastName:@""
                                                                       phone:@""
                                                                     address:@""
                                                                        city:@""
                                                                  postalCode:@""
                                                                 countryCode:@""];
    
    MidtransAddress *billingAddress = [MidtransAddress addressWithFirstName:@""
                                                                    lastName:@""
                                                                       phone:@""
                                                                     address:@""
                                                                        city:@""
                                                                  postalCode:@""
                                                                 countryCode:@""];
    MidtransTransactionDetails *transactionDetail =
    [[MidtransTransactionDetails alloc] initWithOrderID:receiptCode
                                        andGrossAmount:totalAmount];
    MidtransCustomerDetails *customerDetail =
    [[MidtransCustomerDetails alloc] initWithFirstName:@""
                                              lastName:@""
                                                 email:@""
                                                 phone:@""
                                       shippingAddress:shippingAddress
                                        billingAddress:billingAddress];
    RCTLogInfo(@"about to request transaction");
    [[MidtransMerchantClient shared]
        requestTransactionTokenWithTransactionDetails:transactionDetail
        itemDetails:itemitems
        customerDetails:customerDetail
        completion:^(MidtransTransactionTokenResponse * _Nullable token, NSError *_Nullable error) {
            RCTLogInfo(@"Completed transaction request");
            if (token) {
                UIViewController *ctrl = [[[[UIApplication sharedApplication] delegate] window] rootViewController];

                MidtransUIPaymentViewController *vc = [[MidtransUIPaymentViewController alloc] initWithToken:token];

                [ctrl presentViewController:vc animated:NO completion:nil];
                //set the delegate
                vc.paymentDelegate = self;

                resolve(@"success");
            }
            else {
                reject(error.domain, error.localizedDescription, error);
            }
        }];
}

#pragma mark - MidtransUIPaymentViewControllerDelegate

- (void)paymentViewController:(MidtransUIPaymentViewController *)viewController paymentSuccess:(MidtransTransactionResult *)result{
    RCTLogInfo(@"%@", result);
}

- (void)paymentViewController:(MidtransUIPaymentViewController *)viewController paymentFailed:(NSError *)error {
    RCTLogInfo(@"%@", error);
}

- (void)paymentViewController:(MidtransUIPaymentViewController *)viewController paymentPending:(MidtransTransactionResult *)result {
    RCTLogInfo(@"%@", result);
}

- (void)paymentViewController_paymentCanceled:(MidtransUIPaymentViewController *)viewController {
    RCTLogInfo(@"Cancel Transaction");
}

@end
