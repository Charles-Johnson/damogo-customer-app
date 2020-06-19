#import "Midtrans.h"

@implementation Midtrans

RCT_EXPORT_MODULE()

RCT_REMAP_METHOD(startFlow,
                  : (nonnull NSDictionary *) config
                  : (nonnull NSArray *) items
                  : (nonnull NSString *) receiptCode
                  : (nonnull NSInteger *) totalAmount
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
    resolve(@"invalid");
}

@end
