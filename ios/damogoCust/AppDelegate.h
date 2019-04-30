/**
 * Copyright (c) 2015-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

#import <UIKit/UIKit.h>
@import UserNotifications;  // For react-native-firebase

@interface AppDelegate : UIResponder <UIApplicationDelegate, UNUserNotificationCenterDelegate>  // Last parameter for react-native-firebase

@property (nonatomic, strong) UIWindow *window;

@end
