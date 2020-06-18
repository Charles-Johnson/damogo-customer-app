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
    // TODO: Implement some actually useful functionality
    resolve(@"invalid");
}

@end
