#import "Midtrans.h"
#import <React/RCTLog.h>

@implementation Midtrans

- (dispatch_queue_t)methodQueue
{
    return dispatch_get_main_queue();
}

+ (BOOL)requiresMainQueueSetup
{
    return YES;
}

RCT_EXPORT_MODULE()

RCT_REMAP_METHOD(startFlow,
                  : (nonnull NSDictionary *) config
                  : (nonnull NSArray *) items
                  : (nonnull NSString *) receiptCode
                  : (nonnull NSNumber *) totalAmount
                  : (nonnull NSArray *) enabledPayments
                  : (NSDictionary *) profile
                 startFlowWithResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    self->resolve = resolve;
    NSMutableArray *itemitems = [[NSMutableArray alloc] init];
    for (NSDictionary *ele in items) {
        MidtransItemDetail *tmp =
        [[MidtransItemDetail alloc] initWithItemID:[ele valueForKey:@"id"]
                                              name:[ele valueForKey:@"name"]
                                             price:[ele valueForKey:@"price"]
                                          quantity:[ele valueForKey:@"quantity"]];
        [itemitems addObject:tmp];
    }
    CONFIG.customPaymentChannels = enabledPayments;
    [CONFIG setClientKey:[config valueForKey:@"clientKey"]
          environment:MidtransServerEnvironmentProduction
    merchantServerURL:[config valueForKey:@"merchantBaseUrl"]];
    
    NSString * name = [NSNull null] == [profile objectForKey:@"name"] ? @"" : [profile objectForKey:@"name"];
    NSString * phone = [NSNull null] == [profile objectForKey:@"phone"] ? @"" : [profile objectForKey:@"phone"];
    NSString * email = [NSNull null] == [profile objectForKey:@"email"] ? @"" : [profile objectForKey:@"email"];
    
    MidtransAddress *shippingAddress = [MidtransAddress addressWithFirstName:name
                                                                    lastName:name
                                                                       phone:phone
                                                                     address:@""
                                                                        city:@""
                                                                  postalCode:@""
                                                                 countryCode:@""];
    
    MidtransAddress *billingAddress = [MidtransAddress addressWithFirstName:name
                                                                    lastName:name
                                                                       phone:phone
                                                                     address:@""
                                                                        city:@""
                                                                  postalCode:@""
                                                                 countryCode:@""];
    MidtransTransactionDetails *transactionDetail =
    [[MidtransTransactionDetails alloc] initWithOrderID:receiptCode
                                        andGrossAmount:totalAmount];
    MidtransCustomerDetails *customerDetail =
    [[MidtransCustomerDetails alloc] initWithFirstName:name
                                              lastName:name
                                                 email:email
                                                 phone:phone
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
            }
            else {
                reject(error.domain, error.localizedDescription, error);
            }
        }];
}

#pragma mark - MidtransUIPaymentViewControllerDelegate

- (void)paymentViewController:(MidtransUIPaymentViewController *)viewController paymentSuccess:(MidtransTransactionResult *)result{
    self->resolve(@"success");
}

- (void)paymentViewController:(MidtransUIPaymentViewController *)viewController paymentFailed:(NSError *)error {
    self->resolve(@"failed");
}

- (void)paymentViewController:(MidtransUIPaymentViewController *)viewController paymentPending:(MidtransTransactionResult *)result {
    self->resolve(@"pending");
}

- (void)paymentViewController_paymentCanceled:(MidtransUIPaymentViewController *)viewController {
    self->resolve(@"canceled");
}

@end
