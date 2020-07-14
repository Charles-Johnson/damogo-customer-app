import {StoreType} from '../damogo-models/utils'

const lang: {
  [l in SupportedLanguage]: {[k in SimpleKey]: string} & {
    unitOptions: {[u in UnitOptions]: string}
  } & {[k in ArrayKey]: string[]} & {filterOption: {[t in StoreType]: string}}
} = {
  en: {
    whatsappSharer: 'WhatsApp Sharer to arrange pick up',
    free: 'FREE',
    regionPickerTitle: 'Please, choose your region',
    indonesiaRegion: 'Indonesia',
    koreaRegion: 'South Korea',
    linkSNSFacebook: 'https://www.facebook.com/damogoindonesia/',
    linkSNSInstagram: 'https://instagram.com/damogo_id',
    linkWAMe: 'https://wa.me/6281317561379',
    // General
    alertCancel: 'Cancel',
    alertDiscard: 'Discard',
    alertSave: 'SAVE',
    alertSubmit: 'SUBMIT',
    alertDelete: 'DELETE',
    alertClose: 'CLOSE',
    alertLogin: 'LOGIN',
    alertOk: 'OK',
    timePM: 'PM',
    timeAM: 'AM',
    dateFormat: '{{0}} {{1}}, {{2}}',
    timeFormat: '{{0}}:{{1}} {{2}}',
    currencyFormat: '{{0}}{{1}}',
    koreanWon: '₩',
    indonesianRupiah: 'Rp ',
    backToQuit: 'Press back one more time to exit the app',
    alertLoginToContinueTitle: 'Login to Continue',
    alertLoginToContinueText: 'You’ll have to login to use this function.',
    alertServerErrorTitle: 'Sorry!',
    alertServerErrorText:
      'We’re experiencing temporary difficulty with our servers. Please try again, later!',
    alertBadLinkingTitle: 'Link',
    alertBadLinkingText: '{{0}}',
    alertLocationOffTitle: 'Location is off',
    alertLocationOffText: 'Please turn on location on your device',
    alertLocationPermissionTitle: 'Location Permission',
    alertLocationPermissionText:
      'Please grant location permission and try again',
    // Splash
    logoTagLine: 'Create taste, not waste.',
    // Login
    signInText: 'Sign in with your current account',
    emailLoginEmail: 'Email',
    emailLoginPassword: 'Password',
    placeholderFullName: 'Full Name',
    placeholderPhone: 'ex. ',
    placeholderPhoneVerification: 'Verification Code',
    placeholderEmail: 'damogo@co.kr',
    emailLoginPasswordPlaceholder: 'Enter at least 8 characters',
    placeholderConfirm: 'Confirm Password',
    placeholderAgreements: 'Agreements',
    passwordHint: '* minimum 8 characters',
    signupCreateTitle: 'Create new account',
    signupAgreeTerms: 'I have read and agree to the Terms and Conditions.',
    signupAgreePrivacy: 'I have read and agree to the Privacy Policy.',
    signupCheckTitle: 'Check',
    signupCheckText: 'can not be empty.',
    signupCheckFullNameTitle: 'Check Full Name',
    signupCheckPhoneTitle: 'Check Phone',
    signupCheckEmailTitle: 'Check Email',
    signupCheckPasswordTitle: 'Check Password',
    signupCheckAgreementsTitle: 'Check Agreements',
    signupPasswordLength: 'Password must be at least 8 characters long.',
    signupPasswordMismatch: 'Passwords do not match!',
    signupPasswordLess: 'Password must have at least 8 characters!',
    signupMustAgree:
      'You must agree to the Terms & Conditions and the Privacy Policy to create an account.',
    signupSuccessTitle: 'SUCCESS',
    signupSuccessText:
      'Your account has been created. Please go back and use your email and password to login!',
    signupFailureTitle: 'ERROR',
    signupFailureText:
      'There was a problem creating your account. Please try again.',
    forgotPassword: 'Forgot password?',
    buttonSignin: 'SIGN IN',
    buttonCreateAccount: 'CREATE ACCOUNT',
    disclaimer1: 'By creating your DamoGO account, you agree',
    disclaimer2a: 'to our',
    termsAndConditions: 'Terms of Use',
    disclaimer2b: 'and',
    disclaimer2c: 'TRANSLATE ME',
    privacyPolicy: 'Privacy Policy',
    phoneLoginAgreement:
      'By creating your DamoGO account, you agree to our _Terms of Use=terms_ and _Privacy Policy=privacy_',
    signupWith: 'Sign up with',
    phoneLoginSendOTP: 'Confirm',
    phoneLoginResendOTP: 'Resend',
    verifyPhonePlease: 'Please verify your phone number',
    wrongPhoneNumber: 'Please make sure your phone number is correct!',
    viewWithoutLogin: 'View offers without logging in',
    alertSessionErrorTitle: 'Session Problem',
    alertSessionErrorText:
      'Looks like a problem with your session or login. Please login, again',
    alertAlreadyRegisteredTitle: 'Already Registered?',
    alertAlreadyRegisteredText:
      'Please request DamoGO team for approving your account. \n For Debug: {{0}}',
    alertBadLoginTitle: 'Wrong password or account name!',
    alertBadLoginText: 'Please try again or contact customer support.',
    alertLoginErrorTitle: 'Problem logging in!',
    alertLoginErrorText: 'Check your internet connection and please try again.',
    emailLoginHeader: 'Email Login',
    emailLoginDescription: 'Please enter your credentials',
    phoneLoginHeader: 'Shall we rescue\nsome food?',
    phoneLoginOption: '',
    phoneLoginDescription: 'Then you should sign up.',
    phoneLoginCountryPlaceholder: 'Search country by name or dial code',
    loginTitle: '',
    loginWithFacebookTitle: '',
    loginWithGoogleTitle: '',
    or: '',
    // Forgot Password
    alertEmptyEmail: 'Please fill in your email address!',
    alertContactUs: 'Having troubles? Contact us at cs@damogo.co.kr!',
    contactUs: 'Contact Us',
    alertSentEmail: 'Email sent!',
    alertSentEmailText: 'Please check your mail inbox!',
    alertErrorEmail: 'Oh snap! There was an error:( Try again!',
    // Homescreen
    damogoPlusDescription:
      'Bagikan makanan gratis dan barang bukan makanan dengan tetanggamu. Jadilah penerima, atau tangan kedua!',
    damogoDescription:
      'Selamatkan kelezatan makanan dari restoran, toko roti, kelontong, dan lainnya! Hemat hingga 90%.',
    // Carousel
    slideOneTitle: '',
    slideOneText: '',
    slideTwoTitle: '',
    slideTwoText: '',
    slideThreeTitle: '',
    slideThreeText: '',
    slideDone: 'Done',
    HomeScreenTitle: 'TRANSLATE ME',
    HomeScreenSubTitle: 'TRANSLATE ME',
    // SlideDrawer
    drawerItemOffersTabs: 'Offers',
    drawerItemProfile: 'Profile',
    drawerItemSettings: 'Settings',
    drawerItemCustomerSupport: 'Customer Support',
    drawerItemHowToUse: 'How To Use',
    drawerItemFaq: 'FAQ',
    drawerItemTermsConditions: 'Terms & Conditions',
    drawerItemSignOut: 'Sign Out',
    drawerItemSignUp: 'Sign Up',
    drawerItemAbout: 'About DamoGO',
    drawerItemPrivacy: 'Privacy Policy',
    drawerItemShare: 'Share Me!',
    shareAppMessage:
      'Hey check out this amazing app to buy half-priced food AND reduce food waste! \n{{0}}',
    drawerGuestName: 'Guest',
    drawerGuestEmail: 'Sign in or create account!',
    drawerSNSTitle: 'Find us also on...',
    drawerBetaMessage:
      'We’re working on making some necessary changes. You can continue to use our app to purchase food but please bear with us as we will have a better experience for you soon!',
    // Offer Details
    offerDetailsHeader: 'Offer Details',
    offerQty: 'Qty:',
    selectQty: 'Select Quantity',
    alertOrderErrorTitle: 'Sorry',
    alertInsufficientItemsText:
      'There are not enuogh items to fulfill your order. Please check your quantity and try again.',
    buttonBuy: 'BUY',
    buttonBuyTitle: 'Buy with',
    buttonBuyDomestic: 'KOREAN CARD',
    buttonBuyForeign: 'FOREIGN CARD',
    buttonReserve: 'RESERVE',
    reserveConfirmationTitle: 'Confirm Payment',
    reserveConfirmation:
      'By clicking "OK", you MUST pay for the item at the store',
    offerReservedTitle: 'RESERVED',
    offerTotalTitle: 'Total',
    offerBoughtTitle: 'BOUGHT!',
    offerBoughtText:
      'Make sure to pick up your item within the store’s pick up time. Click on the blue button on the right and show the QR code to the store.',
    offerReservedText:
      'Make sure to message the Sharer to arrange pickup via the WhatsApp button above.',
    offerPickedUpTitle: 'REDEEMED',
    offerPickedUpText: 'This item was redeemed {{0}}.',
    offerSoldOutTitle: 'SOLD OUT!',
    offerPickupPrefix: 'Pick up',
    offerQtyAndPrice: 'Total: {{0}}x {{1}} = {{2}}',
    alertBuyButtonTitle: 'Confirm purchase?',
    alertBuyButtonText:
      'Are you sure you want to purchase? You MUST pay for item in store when you go pick up.',
    alertBuyProblemTitle: 'Problem with Payment',
    alertBuyProblemText:
      'There was an unexpected problem processing your payment. Please try again.',
    // Profile
    placeholderName: 'Name',
    buttonSaveProfile: 'SAVE PROFILE',
    alertChangesMadeTitle: 'Save changes?',
    alertChangesMadeText:
      'Changes were made. Are you sure you want to go back?',
    alertProfileSavedTitle: 'Profile Saved',
    alertProfileSavedText: 'Your data has been successfully saved!',
    alertNoChangesTitle: 'No Changes',
    alertNoChangesText: 'No changes made.',
    // DGUploadedImage
    popupTitleSelectImage: 'Select Image',
    // Sign Out
    signOutConfirmTitle: 'Sign Out?',
    signOutConfirmText: 'Are you sure you would like to sign out?',
    signOutOK: 'SIGN OUT',
    // Store and Offers
    headerSearchPlaceholder: 'Search by store name or food item',
    storePickup: 'Pick up',
    storeOpenHours: 'Open',
    storeOffers: 'Offers',
    storeDistance: 'km',
    storePickupUntil: 'Pick up until',
    itemsAvailable: 'available',
    neighborhoodPickerPlaceholder: 'Getting neighborhoods...',
    overlaySoldOut: 'SOLD OUT',
    overlayNoOffers: 'NO OFFERS',
    emptyOffersList:
      'There are no available stores with the filters you are currently using.',
    storeNoOffersList:
      'No current offers - follow this store to receive immediate notifications on new items!',
    follow: 'Follow',
    following: 'Following',
    donateGoods: 'Donate Your Home Goods to Our Healthcare Heroes',
    addToCart: 'Add to cart',
    cartBuyNow: 'Buy now',
    removeFromCart: 'Remove from Cart',
    original: 'Original',
    salePrice: 'Sale Price',
    offerQtyTotalPrice: 'Total',
    offerDetailOriginal: 'Original',
    offerDetailDiscount: 'Discount',
    storeCart: 'Store Cart',
    totalPrice: 'Total Price',
    orderSummary: 'Order summary',
    addMoreItems: 'Add more items',
    itemsBelowAreSoldOut: 'Items below are sold out',
    subtotal: 'Subtotal',
    adminFee: 'Admin Fee',
    receiptCode: 'Receipt code',
    productLimitWarning: 'Only {{0}} {{1}}are available', //no space in {{1}}are is intentional
    quantity: 'Quantity',
    // AllReceipts
    allReceiptsHeader: 'All Receipts',
    itemsSold: 'Sold',
    purchasedDate: 'Purchase date',
    reservedDate: 'Reserved date',
    allReceiptsNoItemsText:
      'You have no purchases. Once you make a purchase, your receipts will show here.',
    notLoggedInReceiptsTitle: 'Login',
    notLoggedInReceiptsText: 'Log in to view your receipts!',
    // QRModal
    qrModalTitle: 'Scan QR Code',
    qrModalText:
      'Show the QR code below to a store employee to redeem your item.',
    // RatingModal
    ratingModalTitle: 'Rating',
    ratingModalText: 'How would you rate your experience with this store?',
    // Filter Modal
    filterModalTitle: 'FILTERS',
    fliterModalPickupTimes: 'Pick up time',
    filterModalShowOnly: 'Show only',
    filterModalShowFavoritesOnly: 'Show favorites only',
    filterModalShowOnlyAvailable: 'Only show stores with available items',
    filterModalShowClosestToMe: 'Closest to me',
    filterModalShowNeighborhood: 'By neighborhood',
    filterOption: {
      REST: 'RESTAURANT',
      GROC: 'GROCERY',
      COFF: 'COFFEE',
      BAKE: 'BAKERY',
      SHAR: 'SHARER',
      FARM: 'FARM'
    },
    buttonReset: 'RESET',
    buttonConfirm: 'CONFIRM',
    // Notification Modal
    notificationModalTitle: 'Pick up notification',
    notificationModalText:
      'Select a time to receive a pickup notification reminder',
    // Notification Permission modal
    permissionModalTitle:
      'For best user experience DamoGo needs to activate these features',
    permissionModalLocation:
      'Turn on location to view nearest stores with discounted food',
    permissionModalNotifications:
      'Get real time notifications when stores upload new discounted food',
    permissionModalLater: 'You also can adjust this later',
    permissionModalButton: 'Save',
    // All Favorites
    allFavoritesHeader: 'Favorites',
    allFavoritesNoItemsText:
      'Add your favorite stores by clicking on the heart on their profile! Choose to receive notifications when they upload new items!',
    notLoggedInFavoritesTitle: 'Login',
    notLoggedInFavoritesText: 'Log in to add your favorite stores here!',
    customSettingTabLabel: 'Custom Setting',
    nearestStoreTabLabel: 'Nearest Store',
    // Notifications
    notificationsPickedupTitle: 'Thank you!',
    // notificationsPickedupText: "Thanks for picking up your order! Would you like to leave a review for the store?",
    notificationsPickedupText: 'Thanks for picking up your order!',
    notificationsPickedupButton: 'REVIEW',
    notificationsCancelledTitle: 'Sorry!',
    notificationsCancelledText:
      'Sorry, but your order had to be cancelled by the store.',
    notificationsCancelledButton: 'REVIEW',
    notificationsNewOfferTitle: 'New Offers!',
    notificationsNewOfferText: '{{0}} has uploaded new offers!',
    notificationsNewOfferButton: 'OPEN STORE',
    // Settings
    settingsLanguageTitle: 'LANGUAGE',
    settingsBadPasswordTitle: 'Password Error',
    settingsBadPasswordText:
      'There was a problem changing your password. Please check your new password and try again.',
    // settingsLanguageText: "Change language to (requires restart.): ",
    settingsLanguageText: 'Change language to:',
    settingsNotificationsTitle: 'NOTIFICATIONS',
    settingsNotificationsEnable: 'Enable notifications for new store offers',
    settingsNotificationsMute: 'Mute notification sounds.',
    // settingsDefaultPickupTitle: "DEFAULT PICKUP TIMES",
    settingsChangePasswordTitle: 'CHANGE PASSWORD',
    settingsChangePasswordText: 'Passwords must be at least 6 characters',
    settingsChangePasswordOld: 'Old Password',
    settingsChangePasswordNew: 'New Password',
    settingsChangePasswordConfirm: 'Confirm New Password',
    settingsChangePasswordButton: 'SAVE PASSWORD',
    //FAQ
    faqQuestion: [
      'Who is DamoGO?',
      'Is the unsold food safe to eat?',
      'How does it work?',
      'What do I do when I go pick up my purchase?',
      'What do I get as a meal or food item?',
      'Can I cancel my order?',
      'I don’t want to see options that are already sold out for the day.',
      'Can someone else pick up my order?'
    ],
    faqAnswer: [
      'Restaurants, grocery stores, convenience stores, bakeries, coffee shops, and other food retailers throw away perfectly good food just because it was not sold at the end of the day. Our app is a solution to this ridiculous problem. Fight food waste and help the planet all while saving money on great tasting food from your local stores',
      'Yes! This is perfectly good, fresh food you see everyday in restaurants and food stores. The food gets thrown out just because it didn’t get sold by closing time. It would’ve had a negative impact on the environment had you not rescued it!',
      'When a DamoGO restaurant or food retail store partner has a surplus item for the day, they upload it to the DamoGO app at a minimum 50% discount off the regular price for you to find and purchase. You can search by location or you can follow your favorite stores to get instant notifications when delicious food is available. All you have to do is purchase the food and go to the store at the specified time frame and show them your receipt on the app. Grab your discounted food and all there is left to do is to enjoy it and know you’re helping the environment by rescuing the perfectly good food from going in the trash!',
      'After you make your purchase on the DamoGO app, you’ll see a transaction receipt in the shopping cart icon (bottom right of app). Show the store the QR code on the receipt and the store will scan it and the receipt will then be marked as “redeemed”. Take your food and go enjoy it knowing that you’re helping the planet by preventing the perfectly good food from being wasted!',
      'Meals and food items vary depending on the store. Some stores may have regular menu items you can select to purchase when available. Some may have delicious off-menu items that they’ve made based on the excess ingredients they have at the end of the day. Some may be a “meal” that can be whatever menu items they have as surplus at the end of the day (read the store profile to see what items you may get as a “meal”). In any of these purchases, they will always be a minimum 50% off the regular price!',
      'You can cancel your order and receive a refund as long as it is within 20 minutes after you’ve made the purchase. Contact DamoGO customer service for any cancellations. There are no cancellations or refunds 20 minutes after payment has been made on the app.',
      'If you want the DamoGO app to only show stores that have items available for purchase, you can go to the filter in the offer list or map sections and choose to only show stores that currently have items available.',
      'Yes. Just take a screenshot of your receipt and send it to the person you want to pick up your order. Instruct them to show the receipt to the store at pickup. When the QR code is scanned, your receipt on your app will automatically be marked “redeemed”.'
    ],
    aboutDamogo:
      '⅓ of all food in the world gets thrown away. It’s an alarming statistic that should not be happening when so many people around the world are starving. \n\nDamoGO is an app that helps put a dent in the problem. We help you to find delicious food at a huge discount before the stores throw their unsold food away. The icing on the cake is that you are helping the environment by reducing food waste! \n\nThis is a true case of a win-win situation. You save heaps on delicious food. Stores make extra money on food that would have actually COST them money to throw away. Our planet and environment win by reduced greenhouse gases from rotting food waste.',
    aboutDamogoLegalInfo:
      '(주)다모고 대표자: HWANG SOO LYNN\n사업자등록번호: 880-87-01177\n통신판매업신고번호: 2018-서울강남-04431\n주소: 서울특별시 강남구 영동대로 513, 2층 A100호(삼성동, 코엑스)\n입금계좌: 389801-01-199016(KB Bank)\n전화번호: 010-2528-4281\n이메일: lin@damogo.co.kr',
    howToUse1: '1. DISCOVER DISCOUNTED FOOD NEARBY',
    howToUseAnswer1:
      'Receive instant push notifications for available discounted food from your favorite stores or browse stores nearby by location.',
    howToUse2: '2. PURCHASE',
    howToUseAnswer2:
      'Make purchases right on our app, go to the store during their pickup time, and show them your QR code receipt.',
    howToUse3: '3. WIN-WIN FOR EVERYONE',
    howToUseAnswer3:
      'You save up to 80% on delicious food, businesses earn extra revenue, and we all help to reduce food waste and save the planet!',
    // Units.
    unitOptions: {
      // orders: "Order(s)",
      grams: 'Grams',
      small: 'Small',
      medium: 'Medium',
      large: 'Large',
      regular: 'Regular',
      ml: 'mL',
      pieces: 'Piece(s)',
      cups: 'Cup(s)',
      bottles: 'Bottle(s)',
      packs: 'Pack(s)',
      boxes: 'Box(es)',
      sets: 'Set(s)',
      portions: 'Portion(s)',
      bunches: 'Bunch(es)',
      cake: 'Cake(s)',
      sandwiches: 'Sandwhich(es)',
      custom: 'Custom'
    },
    // Customer Support
    customerSupportText:
      'For any assistance, please don’t hesitate to contact us at:',
    reminderAlertTitle: 'DamoGO Reminder!',
    reminderAlertText: 'Please pick up your DamoGO order!',
    // CodePush Update Dialog
    updateDescriptionPrefix: ' Changes: ',
    updateMandatoryContinueButtonLabel: 'Continue',
    updateMandatoryUpdateMessage:
      'An update is available that must be installed.',
    updateOptionalIgnoreButtonLabel: 'Ignore',
    updateOptionalInstallButtonLabel: 'Install',
    updateOptionalUpdateMessage:
      'An update is available. Would you like to install it?',
    updateTitle: 'Update available!',
    // Get Directions
    toastMessageInstall: 'Please install {{0}} to use this feature!',
    toastMessageAndroid: 'Please install a map application to get directions!',
    actionSheetCancel: 'Cancel',
    actionSheetKakaoMap: 'KakaoMap',
    actionSheetNaverMap: 'NAVER Map',
    actionSheetTMap: 'T Map',
    actionSheetGoogleMap: 'Google Maps',
    // Time
    Today: 'Today',
    Tomorrow: 'Tomorrow',
    dayOfTheWeek: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    now: 'Now',
    timeIntervalSeparator: ' - ',
    //Sign up
    signUpHeader: 'Sign Up',
    signUpDescription:
      'You can place orders and follow stores after signing up',
    signUpNamePlaceholder: 'John Smith',
    signupButtonText: 'Sign up and log in',
    signUpCheckFullName: 'Name can not be empty',
    signUpCheckEmail: 'Please enter a valid email',
    discoverTab: 'Discover',
    listTab: 'List',
    mapTab: 'Map',
    likeTab: 'Favorites',
    purchaseTab: 'Receipts',
    moreTitle: 'More',
    searchPlaceholder: 'Search by restaurant or food name',
    updateForIndonesianPayment:
      'Payments can now be made directly in the app. Please update to the latest version in {{0}} to continue.',
    getForFree: 'GET FOR FREE',
    waitingForPaymentConfirmation: 'Waiting for payment confirmation'
  },
  ko: {
    whatsappSharer: '픽업은 WhatsApp으로 문의하세요',
    free: '무료',
    regionPickerTitle: '지역을 선택해주세요',
    indonesiaRegion: '인도네시아',
    koreaRegion: '대한민국',
    linkSNSFacebook: 'https://www.facebook.com/damogoKR/',
    linkSNSInstagram: 'https://instagram.com/damogo_kr',
    linkWAMe: 'https://wa.me/6281317561379',
    // General
    alertCancel: '취소',
    alertDiscard: '삭제',
    alertSave: '저장',
    alertSubmit: '등록',
    alertDelete: '삭제',
    alertClose: '닫기',
    alertLogin: '로그인',
    alertOk: '확인',
    timePM: '오후',
    timeAM: '오전',
    dateFormat: '{{0}} {{1}}일 {{2}}년',
    timeFormat: '{{2}} {{0}}:{{1}}',
    currencyFormat: '{{1}}{{0}}',
    koreanWon: '원',
    indonesianRupiah: 'Rp ',
    backToQuit: '한 번 더 누르면 앱이 종료됩니다',
    // currencySymbolPrefix: "",
    // currencySymbolPostfix: "₩",
    // currencySymbol: "원",
    alertLoginToContinueTitle: '로그인하기',
    alertLoginToContinueText: '로그인이 필요해요.',
    alertServerErrorTitle: '죄송해요!',
    alertServerErrorText:
      '서버에 일시적인 문제가 있어요. 잠시 후 다시 시도해 주세요!',
    alertBadLinkingTitle: 'Link',
    alertBadLinkingText: '{{0}}',
    alertLocationOffTitle: '위치 기능 꺼짐',
    alertLocationOffText: '핸드폰의 위치 기능을 켜주세요',
    alertLocationPermissionTitle: '위치 접근 권한',
    alertLocationPermissionText: '위치 접근 권한을 허용 후 다시 시도해주세요',
    alertNoChangesTitle: '변경이 없습니다',
    alertNoChangesText: '변경하지 않았습니다',
    // Splash
    logoTagLine: 'Create taste, not waste.',
    // Login
    signInText: '기존 계정으로 로그인하기',
    emailLoginEmail: '이메일',
    emailLoginPassword: '비밀번호',
    placeholderFullName: '이름',
    placeholderPhone: 'TRANSLATE ME',
    placeholderPhoneVerification: '휴대폰본인인증 발생',
    placeholderEmail: 'damogo@co.kr',
    emailLoginPasswordPlaceholder: '영문+숫자 8자리 비밀번호 입력',
    placeholderConfirm: '비밀번호 확인',
    placeholderAgreements: '이용약관',
    passwordHint: '* 8글자 이상으로 입력해주세요',
    signupCreateTitle: '회원가입하기',
    signupAgreeTerms: '(필수)회원가입 시 다모고 이용약관에 동의합니다.',
    signupAgreePrivacy: '(필수)회원가입 시 개인 정보 처리방침에 동의합니다.',
    signupCheckTitle: '확인',
    signupCheckText: '비워둘 수 없어요',
    signupCheckFullNameTitle: '이름 확인',
    signupCheckPhoneTitle: '핸드폰 번호 확인',
    signupCheckEmailTitle: '이메일 확인',
    signupCheckPasswordTitle: '비밀번호 확인',
    signupCheckAgreementsTitle: '이용약관 확인',
    signupPasswordLength: '최소 8글자 이상으로만 가능해요',
    signupPasswordMismatch: '입력하신 비밀번호가 일치하지 않습니다!!',
    signupMustAgree:
      '이용약관 및 개인 정보 보호 처리방침 동의하고 회원가입하기.',
    signupSuccessTitle: '회원가입 완료',
    signupSuccessText:
      '계정이 생성되었어요. 이제 이메일 및 비밀번호를 사용하여 로그인이 가능해요!',
    signupFailureTitle: '오류 발생',
    signupFailureText: '계정을 생성하는데 문제가 생겼어요. 다시 시도해주세요.',
    signupPasswordLess: '비밀번호는 최소 8자여야 합니다',
    forgotPassword: '비밀번호를 잊으셨나요?',
    buttonSignin: '로그인',
    buttonCreateAccount: '회원가입',
    disclaimer1: 'DamoGO 계정을 생성하고',
    disclaimer2a: '우리의',
    termsAndConditions: '이용약관',
    disclaimer2b: '및',
    disclaimer2c: '동의합니다',
    privacyPolicy: '개인 정보 처리 방침을',
    phoneLoginAgreement:
      '회원가입 시 _다모고의 서비스 이용약관=terms_ 및 _개인정보 처리방침=privacy_에 동의하는 것으로 간주합니다.',
    signupWith: '다른 가입 방법으로:',
    phoneLoginSendOTP: '인증번호 요청',
    phoneLoginResendOTP: '다시 요청',
    verifyPhonePlease: '전화 번호를 확인',
    wrongPhoneNumber: '정확한 전화번호를 입력해주세요!',
    viewWithoutLogin: '둘러보기',
    alertSessionErrorTitle: '문제가 발생했어요',
    alertSessionErrorText: '로그인 서버에 문제가 있어요. 다시 시도해주세요.',
    alertAlreadyRegisteredTitle: '신규 가입을 신청하셨나요?',
    alertAlreadyRegisteredText:
      'DamoGO에 가입 승인을 요청해주세요. \n For Debug: {{0}}',
    alertBadLoginTitle: '아이디 혹은 비밀번호가 틀렸어요!',
    alertBadLoginText: '다시 시도하거나 고객 지원팀에 문의해주세요',
    alertLoginErrorTitle: '로그인 실패!',
    alertLoginErrorText: '인터넷 연결 상태 확인 후 다시 시도해주세요',
    emailLoginHeader: '이메일로 로그인',
    emailLoginDescription: '로그인이 필요합니다.',
    phoneLoginHeader: '음식을 구하러\n가볼까요?',
    phoneLoginOption: '',
    phoneLoginDescription: '회원가입이 필요합니다.',
    phoneLoginCountryPlaceholder: '국가명 또는 국가코드로 검색하기',
    loginTitle: '',
    loginWithFacebookTitle: '',
    loginWithGoogleTitle: '',
    or: '',
    // Fogot Password
    alertEmptyEmail: '벅스 안에 이메일을 등록하십시오!',
    alertContactUs:
      '문제를 발생했나요? cs@damogo.co.kr으로 저희 팀에 연락하세요!',
    contactUs: '메일 보내기',
    alertSentEmail: '이메일이 발송되었습니다!',
    alertSentEmailText: '메일 받은 편지함을 확인하세요!',
    alertErrorEmail: '앗 죄송합니다 :( 다시 한 번 시도해주세요!',
    // Homescreen
    damogoPlusDescription:
      'Bagikan makanan gratis danbarang bukan makanan dengantetanggamu. Jadilah penerima,atau tangan kedua!',
    damogoDescription:
      'Selamatkan kelezatan makanan dari restoran, toko roti, kelontong, dan lainnya! Hemat hingga 90%.',
    // Carousel
    slideOneTitle: '',
    slideOneText: '',
    slideTwoTitle: '',
    slideTwoText: '',
    slideThreeTitle: '',
    slideThreeText: '',
    slideDone: '완료',
    HomeScreenTitle: 'TRANSLATE ME',
    HomeScreenSubTitle: 'TRANSLATE ME',
    // SlideDrawer
    drawerItemOffersTabs: '구매 가능',
    drawerItemProfile: '프로필',
    drawerItemSettings: '설정',
    drawerItemCustomerSupport: '고객지원팀',
    drawerItemHowToUse: '사용 방법',
    drawerItemFaq: 'FAQ',
    drawerItemTermsConditions: '이용약관',
    drawerItemSignOut: '로그아웃',
    drawerItemSignUp: '가입하기',
    drawerItemAbout: 'About DamoGO',
    drawerItemPrivacy: '개인정보 처리방침',
    drawerItemShare: '친구에게 공유하기',
    shareAppMessage:
      '반값습니다! 저희와 함께 음식 구조대가 되어주세요! \n{{0}}',
    drawerGuestName: '둘러보기',
    drawerGuestEmail: '로그인하거나 신규 가입해주세요!',
    drawerSNSTitle: '팔로우하러 가기:',
    drawerBetaMessage:
      '음식 구조대 다모고팀은 서비스 안정화를 위해 업데이트를 진행하고 있습니다. 물론, 업데이트 기간에도 다모고 앱은 사용 가능합니다. 오늘도 저희와 함께해줘서 고맙습니다. 그럼 내일 또 만나요!',
    // Offer Details
    offerDetailsHeader: '제품 설명',
    offerQty: '수량:',
    selectQty: '수량 선택',
    alertOrderErrorTitle: '죄송해요',
    alertInsufficientItemsText:
      '매장에 재고가 부족해요. 수량을 확인 후 다시 주문해주세요',
    buttonBuy: '구매',
    buttonBuyTitle: '결제방법',
    buttonBuyDomestic: '국내카드',
    buttonBuyForeign: '해외카드',
    buttonReserve: 'RESERVE',
    reserveConfirmationTitle: '결제 확인',
    reserveConfirmation:
      '확인을 클릭하시면 반드시 음식점에서 결제를 하셔야 합니다.',
    offerReservedTitle: 'RESERVED',
    offerTotalTitle: '총 금액',
    offerBoughtTitle: '구매 완료!',
    offerBoughtText:
      '구매 완료! 반드시, 정해진 시간 내에 제품을 픽업해주세요. 매장 방문 시 우측 파란색 버튼을 클릭하여 QR 코드를 보여주세요.',
    offerReservedText:
      'Make sure to message the Sharer to arrange pickup via the WhatsApp button above.',
    offerPickedUpTitle: '픽업 완료',
    offerPickedUpText: '이 제품을 픽업했습니다 {{0}}.',
    offerSoldOutTitle: '재고 없음!',
    offerPickupPrefix: '픽업',
    offerQtyAndPrice: '총 금액: {{0}}x {{1}} = {{2}}',
    alertBuyButtonTitle: '메뉴를 구매하시겠어요?',
    alertBuyButtonText:
      '확인 버튼 클릭 시 구매가 완료됩니다. 매장에서 현장 결제 후 픽업할 수 있어요.',
    alertBuyProblemTitle: '결제 시스템 오류',
    alertBuyProblemText:
      '예상치 못한 문제로 결제를 완료하지 못했어요. 다시 시도해주세요.',
    // Profile
    placeholderName: '이름',
    buttonSaveProfile: '프로필 저장',
    alertChangesMadeTitle: '변경 내용을 저장하기',
    alertChangesMadeText: '변경완료. 홈으로 돌아가시겠어요?',
    alertProfileSavedTitle: '프로필 저장',
    alertProfileSavedText: '데이터가 성공적으로 저장됐어요!',
    // DGUploadedImage
    popupTitleSelectImage: '이미지 검색하기',
    // Sign Out
    signOutConfirmTitle: '로그아웃?',
    signOutConfirmText: '로그아웃 하시겠어요?',
    signOutOK: '로그아웃 완료',
    // Store and Offers
    headerSearchPlaceholder: '매장명 또는 식품별로 검색하기',
    storePickup: '픽업',
    storeOpenHours: '영업',
    storeOffers: '구매 가능',
    storeDistance: 'km',
    storePickupUntil: '픽업 시간 설정',
    itemsAvailable: '개 구매 가능',
    neighborhoodPickerPlaceholder: '지역(다모고동)으로 검색하기',
    overlaySoldOut: '품절',
    overlayNoOffers: '재고가 없어요',
    emptyOffersList: '현재 사용중인 필터가있는 상점이 없습니다.',
    storeNoOffersList:
      '모든 메뉴 품절 - 이 매장을 팔로우하면 새로운 메뉴가 등록되는 즉시 알림을 받을 수 있어요!',
    follow: '알림 신청',
    following: '알림 끄기',
    donateGoods: 'Donate Your Home Goods to Our Healthcare Heroes',
    addToCart: '',
    cartBuyNow: '',
    removeFromCart: '',
    original: '',
    salePrice: '할인 금액',
    offerQtyTotalPrice: 'Total',
    offerDetailOriginal: '기존가격',
    offerDetailDiscount: '할인율',
    storeCart: '',
    totalPrice: '',
    orderSummary: '',
    addMoreItems: '',
    itemsBelowAreSoldOut: '',
    subtotal: '',
    adminFee: '',
    receiptCode: '',
    productLimitWarning: 'Only {{0}} {{1}}are available', //no space in {{1}}are is intentional
    quantity: '수량',
    discoverTab: '둘러보기',
    listTab: '매장목록',
    mapTab: '지도',
    likeTab: '즐겨찾기',
    purchaseTab: '구매',
    moreTitle: '더보기',
    searchPlaceholder: '식당, 음식명으로 검색하기',
    // AllReceipts
    allReceiptsHeader: '모든 영수증 표시하기',
    itemsSold: '재고 없음',
    purchasedDate: '구매 일자',
    reservedDate: '주문 일자',
    allReceiptsNoItemsText:
      '현재 구매 내역이 없어요. 구매했던 매장(영수증)을 확인할 수 있어요.',
    notLoggedInReceiptsTitle: '로그인이',
    notLoggedInReceiptsText: '영수증을 확인하려면 로그인이 필요해요!',
    // QRModal
    qrModalTitle: 'QR코드 스캔하기',
    qrModalText: '아래 QR 코드를 매장 직원에게 보여주고 상품을 교환해주세요',
    // RatingModal
    ratingModalTitle: '평가',
    ratingModalText: '이 매장은 어땠나요?',
    // Filter Modal
    filterModalTitle: '필터',
    fliterModalPickupTimes: '픽업 시간',
    filterModalShowOnly: '표시',
    filterModalShowFavoritesOnly: '내가 좋아하는 매장만 표시하기',
    filterModalShowOnlyAvailable: '구매 가능한 매장만 표시하기',
    filterModalShowClosestToMe: '현 위치에서 가까운 매장',
    filterModalShowNeighborhood: '주변에 있는 모든 매장',
    filterOption: {
      REST: '레스토랑',
      GROC: '식료품점',
      COFF: '카페',
      BAKE: '베이커리',
      SHAR: '쉐어인',
      FARM: 'TRANSLATE ME'
    },
    buttonReset: '재설정',
    buttonConfirm: '확인',
    // Notification Modal
    notificationModalTitle: '픽업 알림',
    notificationModalText: '픽업하기 전 미리 알림을 받을 시간 선택하세요.',
    // Notification Permission modal
    permissionModalTitle: '위치 정보 허용',
    permissionModalLocation:
      '내 주변에 있는 매장의 새로운 할인 메뉴 등록시 알림받기',
    permissionModalNotifications:
      '실시간으로 매장의 새로운 할인 메뉴 등록시 알림받기',
    permissionModalLater: '다음에도 변경이 가능해요',
    permissionModalButton: '저장하기',
    // All Favorites
    allFavoritesHeader: '즐겨찾기',
    allFavoritesNoItemsText:
      '프로필의 하트를 클릭하여 가장 좋아하는 상점을 추가하세요. 매장에서 새로운 메뉴가 등록되는 즉시 알림을 받을 수 있어요!',
    notLoggedInFavoritesTitle: '로그인이',
    notLoggedInFavoritesText: '좋아하는 매장을 추가하려면 로그인이 필요해요!',
    customSettingTabLabel: '맞춤 설정',
    nearestStoreTabLabel: '가까운 매장',
    // Notifications
    notificationsPickedupTitle: '감사해요!',
    // notificationsPickedupText: "주문해주셔서 감사해요! 이 매장은 어땠나요?",
    notificationsPickedupText: '주문해주셔서 감사해요!',
    notificationsPickedupButton: '리뷰',
    notificationsCancelledTitle: '죄송해요',
    notificationsCancelledText: '현재, 매장 사정상 주문이 취소 됐어요.',
    notificationsCancelledButton: '주문 취소 확인',
    notificationsNewOfferTitle: '새로운 메뉴 알림!',
    notificationsNewOfferText: '{{0}} 내가 좋아하는 매장의 메뉴가 등록됐어요!',
    notificationsNewOfferButton: '매장 확인하기',
    // Settings
    settingsLanguageTitle: '언어',
    settingsBadPasswordTitle: '비밀번호 오류',
    settingsBadPasswordText:
      '변경한 비밀번호에 문제가 있어요. 확인 후 다시 시도해주세요.',
    // settingsLanguageText: "언어를 다음으로 변경하기 (앱이 다시 시작될 수 있어요.): ",
    settingsLanguageText: '언어 변경하기:',
    settingsNotificationsTitle: '알림',
    settingsNotificationsEnable: '고객에게 구매 알림 받기',
    settingsNotificationsMute: '알림 끄기.',
    // settingsDefaultPickupTitle: "기본 픽업 가능 시간",
    settingsChangePasswordTitle: '비밀번호 변경하기',
    settingsChangePasswordText: '최소 6글자 이상으로만 가능해요',
    settingsChangePasswordOld: '현재 비밀번호',
    settingsChangePasswordNew: '새로운 비밀번호를 입력하세요',
    settingsChangePasswordConfirm: '새로운 비밀번호 확인',
    settingsChangePasswordButton: '비밀번호 저장하기',
    // FAQ
    faqQuestion: [
      '‘다모고’란?',
      '안전한 제품들이 맞나요?',
      '어떤 방식으로 운영되나요?',
      '구매 후 픽업은 어떻게 하나요?',
      '사용자가 얻을 수 있는 식품을 뭔가요?',
      '주문 취소가 가능한가요?',
      '구매 가능한 메뉴만 볼 수 있나요?',
      '타인이 제품을 픽업할 수 있나요?',
      '타인이 제품을 픽업할 수 있나요?'
    ],
    faqAnswer: [
      '음식을 판매하는 매장(식당, 식료품점, 편의점, 빵집, 커피숍, 식품 소매점 기타 등등)에서는 당일에 소진되지 못했다는 이유만으로 종종 멀쩡한 상태의 음식을 폐기합니다. 다모고는 이 문제를 해결할 수 있는 서비스입니다. 맛있는 음식을 할인받고, 먹어서 없애는 순간부터 환경보호는 시작됩니다.',
      '물론입니다. 앱을 통해 판매되는 제품들은 모두 신선한 상태입니다. 당일 마감 직전까지 소진되지 못했다는 이유만으로 폐기될 위기에 처했을뿐입니다.',
      '매장(레스토랑, 일반 음식점, 식료품점 등)에서 당일에 소진되지 못한 신선한 재고(메뉴)를 다모고 앱에 최소 50% 할인된 가격으로 업로드합니다. 검색(지역/메뉴/매장명)하거나, 좋아하는 매장을 설정해두면 해당 매장에서 새로운 음식이 추가되는 즉시 알림을 받을 수 있습니다. 고객은 구매 후 매장에 방문하여 영수증(QR코드 화면)을 제시합니다. 맛있는 음식을 할인받고, 식사를 즐기세요. 신선한 음식을 구하는 동시에 이미 환경을 보호하고 있게됩니다.',
      '구매 후 쇼핑 카트 아이콘(앱 화면 우측 하단)에 거래 영수증이 보여집니다. 방문 픽업 시 영수증(QR코드)을 직원에게 보여줍니다. QR코드 스캔 후 영수증은 “사용완료”로 표시됩니다.',
      '기존 판매 메뉴 / 신선한 식재료들로 만들어진 간단한 한 끼 식사 메뉴 / “구매 가능”(매장별 프로필 확인 필요)들이 있습니다. 물론, 모든 메뉴는 최소 50% 할인된 가격으로 만나볼 수 있습니다.',
      '구매 후 20분 이내에는 취소 및 환불이 가능합니다. 취소 및 환불 시 DamoGO 고객서비스팀에 문의 부탁 드립니다. 단, 결제 후 20분 이후에는 취소 및 환불 모두 불가합니다.',
      '매장 목록 혹은 지도 탭의 필터로 이동합니다. 이후, 구매 가능 품목(매장)만 볼 수 있게 설정을 변경합니다.',
      '가능합니다. 영수증(QR코드) 화면 스크린샷을 상대방에게 전달합니다. 이후, 방문 픽업 시 영수증(QR코드)을 직원에게 보여줍니다. QR코드 스캔 후 영수증(구매자)은 “사용완료”로 표시됩니다.'
    ],
    aboutDamogo:
      '통계에 따르면 전세계 음식물의 1/3은 버려진다고 해요 세계 곳곳, 먹을것이 없어 굶어 죽어가는 많은 사람들 이 있는 가운데 이런 낭비는 절대 있어서는 안되죠. \n\nDamoGO는 이러한 문제에 조금이나마 도움이 될 수 있는 어플리케이션입니다. DamoGO는 음식물 낭비를 줄일 수 있게 하죠. 매장의 미판매분의 음식은 당일에 판매되지 않았다는 이유만으로 영업이 끝나는 시점에 신 선하고 온전한채로 버려지게 됩니다. 소비자들은 어플리케이션을 통해 이런 음식들을 저렴하게 구입할 수 있 고, 이는 음식 폐기물을줄여 지구를 보호할 수 있습니다. \n\n이것은 윈-윈 시츄에이션입니다. 소비자는 맛있는 음식을 저렴하게 구입할수 있어서 좋고, 매장은 그만큼의 추 가 매출 올리며, 음식을 버리는데 드는 비용마저 절약할 수 있어서 좋죠. 그렇지만 더 중요하게는, 음식물을 썩 힐때 나오는 온실가스를 줄여 우리 모두가 지구 환경을 보존하는일에 동참할 수 있게 되요.',
    aboutDamogoLegalInfo:
      '(주)다모고 대표자: HWANG SOO LYNN\n사업자등록번호: 880-87-01177\n통신판매업신고번호: 2018-서울강남-04431\n주소: 서울특별시 강남구 영동대로 513, 2층 A100호(삼성동, 코엑스)\n입금계좌: 389801-01-199016(KB Bank)\n전화번호: 010-2528-4281\n이메일: lin@damogo.co.kr',
    howToUse1: '1) 내 주변 할인 메뉴 찾기',
    howToUseAnswer1:
      '메뉴 혹은 매장명을 검색해주세요.(설정을 통해 주변 매장 혹은 모든 메장의 신메뉴 알림 받기도 가능해요)',
    howToUse2: '2) 구매하기',
    howToUseAnswer2:
      '마음에 드는 상품을 바로 구매하고, 매장에 방문 후 픽업하면 끝이에요!\n(매장 방문 후 QR 코드를 보여주세요)',
    howToUse3: '3) 모두에게 윈-윈',
    howToUseAnswer3:
      '신선하고 맛있는 음식을 80%까지 할인된 가격으로 저렴하게 구매할 수 있고, 매장은 매일 신선한 음식을 사용하면서도 추가 매출을 통한 수입을 얻을 수 있어요.\n다모고는, 사용하는 것만으로도 음식물 쓰레기를 줄이고 지구를 보호할 수 있는 ‘윈-윈 서비스’에요.',
    // Units.
    unitOptions: {
      // orders: "수량 설정",
      grams: '그램(g)',
      small: '스몰(Small)',
      medium: '미디움(Medium)',
      large: '라지(Large)',
      regular: '보통',
      ml: '밀리리터(ml)',
      pieces: '조각',
      cups: '잔',
      bottles: '병',
      packs: '팩',
      boxes: '상자',
      sets: '세트',
      portions: '인분',
      bunches: '다발',
      cake: '케익',
      sandwiches: '샌드위치',
      custom: '직접입력'
    },
    // Customer Support
    customerSupportText: '도움이 필요하시면 아래로 연락 부탁드려요:',
    reminderAlertTitle: '잊지 마세요!',
    reminderAlertText: '주문하신 메뉴를 픽업할 시간이에요!',
    // CodePush Update Dialog
    updateDescriptionPrefix: ' 업데이트 내용: ',
    updateMandatoryContinueButtonLabel: '계속하기',
    updateMandatoryUpdateMessage: '새로운 버전 업데이트 후 사용 가능해요.',
    updateOptionalIgnoreButtonLabel: '다음에 설치',
    updateOptionalInstallButtonLabel: '지금 설치',
    updateOptionalUpdateMessage:
      '새로운 버전 업데이트가 가능해요, 지금 설치할까요?',
    updateTitle: '새로운 버전 설치가능!',
    // Get Directions
    toastMessageInstall: '길찾기를 이용하시려면 {{0}} 앱이 필요해요!',
    toastMessageAndroid: '길찾기를 이용하시려면 지도 앱을 설치해주세요!',
    actionSheetCancel: '취소',
    actionSheetKakaoMap: '카카오맵',
    actionSheetNaverMap: '네이버 지도',
    actionSheetTMap: '티맵',
    actionSheetGoogleMap: 'Google 지도',
    // Time
    Today: '오늘',
    Tomorrow: '내일',
    dayOfTheWeek: ['일', '월', '화', '수', '목', '금', '토'],
    now: '현재',
    timeIntervalSeparator: '~',
    //Sign up
    signUpHeader: '회원가입',
    signUpDescription: '회원가입 후 다모고의 서비스를 이용하세요.',
    signUpNamePlaceholder: '홍길동',
    signupButtonText: '회원 가입 및 로그인',
    signUpCheckFullName: '성명이 비면 안 됩니다',
    signUpCheckEmail: '유효한 이메일 주소를 입력하십시오',
    getForFree: '무료로 받기',
    updateForIndonesianPayment:
      '최신버전으로 직접 구매 가능합니다. {{0}}로 업데이트하세요.',
    waitingForPaymentConfirmation: '구매 확인 대기 중'
  },
  id: {
    whatsappSharer: 'Chat WhatsApp untuk mengambil item',
    free: 'GRATIS',
    regionPickerTitle: 'Pilih negara kamu dong!',
    indonesiaRegion: 'Indonesia',
    koreaRegion: 'Korea Selatan',
    linkSNSFacebook: 'https://www.facebook.com/damogoindonesia/',
    linkSNSInstagram: 'https://instagram.com/damogo_id',
    linkWAMe: 'https://wa.me/6281317561379',
    // General
    alertCancel: 'Batal',
    alertDiscard: 'Hapus',
    alertSave: 'SIMPAN',
    alertSubmit: 'SUBMIT',
    alertDelete: 'HAPUS',
    alertClose: 'TUTUP',
    alertLogin: 'LOGIN',
    alertOk: 'OK',
    timePM: 'PM',
    timeAM: 'AM',
    dateFormat: '{{0}} {{1}}, {{2}}',
    timeFormat: '{{0}}:{{1}} {{2}}',
    currencyFormat: '{{0}}{{1}}',
    koreanWon: '₩',
    indonesianRupiah: 'Rp ',
    backToQuit: 'Klik sekali lagi deh  untuk menutup aplikasi',
    alertLoginToContinueTitle: 'Login dulu buat lanjut',
    alertLoginToContinueText: 'Login dulu  untuk menggunakan fitur ini.',
    alertServerErrorTitle: 'Maaf!',
    alertServerErrorText:
      'Yah, ada kesalahan teknis di server kami. Coba yaa bentar lagi!',
    alertBadLinkingTitle: 'Link',
    alertBadLinkingText: '{{0}}',
    alertLocationOffTitle: 'Fitur lokasi mati ya?',
    alertLocationOffText: 'Tolong aktifkan fitur lokasi di hape kamu deh',
    alertLocationPermissionTitle: 'Izin menggunakan lokasi',
    alertLocationPermissionText:
      'Tolong izinkan kami menggunakan fitur lokasi dan coba lagi !',
    // Splash
    logoTagLine: 'Create taste, not waste.',
    // Login
    signInText: 'Masuk dengan akun kamu',
    emailLoginEmail: 'Email',
    emailLoginPassword: 'Kata sandi',
    placeholderFullName: 'Nama lengkap',
    placeholderPhone: 'ex. ',
    placeholderPhoneVerification: 'Kode verifikasi',
    placeholderEmail: 'damogo@co.kr',
    emailLoginPasswordPlaceholder: 'Masukkan minimum 8 karakter ya',
    placeholderConfirm: 'Konfirmasi kata sandi',
    placeholderAgreements: 'Persetujuan',
    passwordHint: '* minimum 8 karakter',
    signupCreateTitle: 'Buat akun baru',
    signupAgreeTerms:
      'Saya telah membaca dan setuju terhadap Kebijakan Penggunaan yang berlaku.',
    signupAgreePrivacy:
      'Saya telah membaca dan setuju terhadap Kebijakan Privasi.',
    signupCheckTitle: 'Cek deh!',
    signupCheckText: 'ga bisa kosong :( .',
    signupCheckFullNameTitle: 'Cek nama lengkap kamu',
    signupCheckPhoneTitle: 'Cek nomor hape',
    signupCheckEmailTitle: 'Cek email',
    signupCheckPasswordTitle: 'Cek kata sandi',
    signupCheckAgreementsTitle: 'Cek dokumen persetujuan',
    signupPasswordLength: 'Kata sandi yang diinput minimum 8 karakter .',
    signupPasswordMismatch: 'Yah kata sandinya ga sama ☹',
    signupPasswordLess: 'Kata sandi minimum 8 karakter !',
    signupMustAgree:
      'Kamu harus setuju terhadap Kebijakan Penggunaan dan Kebijakan Privasi untuk membuka akun baru.',
    signupSuccessTitle: 'SUKSES',
    signupSuccessText:
      'Akun kamu sukses dibuat. Kembali ke menu utama dan masuk menggunakan email dan kata sandi ya!',
    signupFailureTitle: 'YAH ERROR ☹',
    signupFailureText: 'Kayaknya ada error deh ☹. Coba lagi ya .',
    forgotPassword: 'Lupa kata sandi?',
    buttonSignin: 'MASUK',
    buttonCreateAccount: 'BUAT AKUN BARU',
    disclaimer1: 'Dengan membuat akun baru di DamoGO, kamu menyetujui',
    disclaimer2a: 'terhadap',
    termsAndConditions: 'Kebijakan Penggunaan',
    disclaimer2b: 'dan',
    disclaimer2c: 'TRANSLATE ME',
    privacyPolicy: 'Kebijakan Privasi kami',
    phoneLoginAgreement:
      'Dengan membuat akun baru di DamoGO,\n kamu menyetujui terhadap _Kebijakan penggunaan=terms_ dan _Kebijakan Privasi kami=privacy_',
    signupWith: 'Daftar dengan',
    phoneLoginSendOTP: 'Konfirmasi',
    phoneLoginResendOTP: 'Kirim ulang',
    verifyPhonePlease: 'Verifikasi dulu nomor hape kamu ya',
    wrongPhoneNumber: 'Pastikan nomor hape yang kamu masukkan benar deh!',
    viewWithoutLogin: 'Masuk tanpa daftar',
    alertSessionErrorTitle: 'Terjadi kesalahan ☹',
    alertSessionErrorText:
      'Ada masalah dengan sesi kamu deh. Tolong coba masuk lagi ya',
    alertAlreadyRegisteredTitle: 'Sudah mendaftar?',
    alertAlreadyRegisteredText:
      'Tolong hubungi segera tim DamoGO untuk memverifikasi akun kamu ya. \n For Debug: {{0}}',
    alertBadLoginTitle: 'Salah kata sandi atau ID yang kamu masukin ☹',
    alertBadLoginText: 'Coba lagi  atau langsung kontak tim CS kami ya.',
    alertLoginErrorTitle: 'Yah, sedih, ada kesalahan saat masuk ☹',
    alertLoginErrorText: 'Cek koneksi internet dan coba lagi.',
    emailLoginHeader: 'Masuk dengan email',
    emailLoginDescription: 'Masukkan detail email kamu',
    phoneLoginHeader: 'Mau rescue apa kamu \nhari ini?',
    phoneLoginOption: 'Nomor handphone',
    phoneLoginDescription:
      '_Daftar=bold_ dulu yuk sebagai _#rekandamogo=bold=color_',
    phoneLoginCountryPlaceholder:
      'Cari negara berdasarkan nama atau kode nomor',
    loginTitle: 'Masuk',
    loginWithFacebookTitle: 'Masuk dengan Facebook',
    loginWithGoogleTitle: 'Masuk dengan Google',
    or: 'Atau',
    // Fogot Password
    alertEmptyEmail: 'Masukkan alamat email kamu ya!',
    alertContactUs:
      'Ada masalah ya ? Cus hubungi kita langsung di cs@damogo.co.kr!',
    contactUs: 'Kontak kami',
    alertSentEmail: 'Email berhasil terkirim!',
    alertSentEmailText: 'Cek inbox email kamu ya!',
    alertErrorEmail: 'Yaaah,, error  :( Coba lagi yuk!',
    // Homescreen
    damogoPlusDescription:
      'Bagikan makanan gratis danbarang bukan makanan dengantetanggamu. Jadilah penerima,atau tangan kedua!',
    damogoDescription:
      'Selamatkan kelezatan makanan dari restoran, toko roti, kelontong, dan lainnya! Hemat hingga 90%.',
    // Carousel
    slideOneTitle: 'There is so much love \ninside our community!',
    slideOneText:
      'Kami percaya banyak orang baik di sekitar kita. \nYuk, tularkan _#semangatberbagi=color_ \nbersama DamoGO.',
    slideTwoTitle: 'Temukan restoran \nfavoritmu!',
    slideTwoText:
      'Pilih makanan di restoran yang kamu suka, \ndan pick up di jam yang telah ditentukan.',
    slideThreeTitle: 'Terhubung langsung dengan orang-orang di sekitarmu!',
    slideThreeText:
      'Punya barang bekas? makanan yang berlebih? \nBagi atau jual deh melalui aplikasi kami.',
    slideDone: 'Selesai',
    HomeScreenTitle: 'Mulai rescue!',
    HomeScreenSubTitle: 'Pilihlah salah satu layanan yang terdapat di DamoGO',
    // SlideDrawer
    drawerItemOffersTabs: 'Offers',
    drawerItemProfile: 'Profil',
    drawerItemSettings: 'Pengaturan',
    drawerItemCustomerSupport: 'Customer Support',
    drawerItemHowToUse: 'Panduan menggunakan app?',
    drawerItemFaq: 'FAQ',
    drawerItemTermsConditions: 'Kebijakan Penggunaan',
    drawerItemSignOut: 'Keluar',
    drawerItemSignUp: 'Daftar',
    drawerItemAbout: 'Tentang DamoGO',
    drawerItemPrivacy: 'Kebijakan Privasi',
    drawerItemShare: 'Bagi kita ke temen kamu!',
    shareAppMessage:
      'Eh sob coba deh cek app ini untuk berbagi ke sesama DAN reduce food waste bareng-bareng! \n{{0}}',
    drawerGuestName: 'Guest',
    drawerGuestEmail: 'Masuk atau buat akun baru !',
    drawerSNSTitle: 'Temui kami disini \njuga :',
    drawerBetaMessage:
      'Kami terus berusaha untuk update kinerja app ini . Kamu bisa terus menggunakan app untuk rescue makanan tapi sabar ya, kita lagi nyiapin surprise manteb buat kamu kok!',
    // Offer Details
    offerDetailsHeader: 'Detail item',
    offerQty: 'Qty:',
    selectQty: 'Pilih Kuantitas',
    alertOrderErrorTitle: 'Coba lagi ',
    alertInsufficientItemsText:
      'Itemnya tidak cukup untuk memenuhi order. Cek kuantitas dan coba lagi ya .',
    buttonBuy: 'BELI',
    buttonBuyTitle: 'Beli dengan',
    buttonBuyDomestic: 'KARTU KOREA',
    buttonBuyForeign: 'KARTU INTERNASIONAL',
    buttonReserve: 'RESERVE',
    reserveConfirmationTitle: 'Konfirmasi pembayaran',
    reserveConfirmation:
      'Dengan mengklik "OK", kamu HARUS datang dan mengambil barang di gerai',
    offerReservedTitle: 'RESERVED',
    offerTotalTitle: 'Total Harga',
    offerBoughtTitle: 'TERBELI!',
    offerBoughtText:
      'Pastikan kamu mengambil item di restoran sesuai jam pickup yaa. Klik ikon biru di samping dan tunjukkan untuk scan QR yak!.',
    offerReservedText:
      'Untuk pengambilan item, chat langsung ya melalui WhatsApp dengan klik tombol di atas.',
    offerPickedUpTitle: 'REDEEMED',
    offerPickedUpText: 'Item ini sudah di redeemed {{0}}.',
    offerSoldOutTitle: 'SOLD OUT!',
    offerPickupPrefix: 'Pick up',
    offerQtyAndPrice: 'Total: {{0}}x {{1}} = {{2}}',
    alertBuyButtonTitle: 'Konfirmasi pembelian?',
    alertBuyButtonText:
      'Kamu yakin untuk membeli? Jangan LUPA bayar di tempat dulu ya sewaktu pick up.',
    alertBuyProblemTitle: 'Yah ada masalah dengan pembayaran ☹ hiks',
    alertBuyProblemText:
      'Ada masalah saat memproses pembayaran kamu deh. Tolong coba lagi yaa.',
    // Profile
    placeholderName: 'Nama',
    buttonSaveProfile: 'SIMPAN PROFIL',
    alertChangesMadeTitle: 'Simpan perubahan?',
    alertChangesMadeText:
      'Perubahan berhasil. kamu yakin ingin kembali ke menu sebelumnya?',
    alertProfileSavedTitle: 'Profil tersimpan',
    alertProfileSavedText: 'Data kamu sudah berhasil tersimpan!',
    alertNoChangesTitle: 'Tidak ada perubahan',
    alertNoChangesText: 'Tidak ada yang diubah :/.',
    // DGUploadedImage
    popupTitleSelectImage: 'Pilih foto',
    // Sign Out
    signOutConfirmTitle: 'Keluar?',
    signOutConfirmText: 'kamu yakin ingin keluar?',
    signOutOK: 'KELUAR',
    // Store and Offers
    headerSearchPlaceholder:
      'Cari berdasarkan nama restoran atau jenis makanan',
    storePickup: 'Pick up',
    storeOpenHours: 'Jam buka',
    storeOffers: 'Offers',
    storeDistance: 'km',
    storePickupUntil: 'Pick up sampai pukul',
    itemsAvailable: 'tersedia',
    neighborhoodPickerPlaceholder: 'Proses mencari di sekitar kamu...',
    overlaySoldOut: 'SOLD OUT',
    overlayNoOffers: 'TIDAK ADA OFFER',
    emptyOffersList:
      'Tidak ada restoran tersedia dengan filter yang kamu set deh huhu ☹.',
    storeNoOffersList:
      'Tidak ada offer tersedia – yu follow restoran ini aja, jaga-jaga pas mereka upload item baru!',
    follow: 'Follow',
    following: 'Following',
    donateGoods: 'Berbagi Bersama Untuk Pejuang Kesehatan',
    addToCart: '',
    cartBuyNow: '',
    removeFromCart: '',
    original: '',
    salePrice: 'Harga Diskon',
    offerQtyTotalPrice: 'Total Harga',
    offerDetailOriginal: 'Original',
    offerDetailDiscount: 'Diskon',
    storeCart: '',
    totalPrice: 'Total harga',
    orderSummary: 'Rangkuman pesanan',
    addMoreItems: 'Tambah persanan',
    itemsBelowAreSoldOut: '',
    subtotal: '',
    adminFee: '',
    receiptCode: '',
    productLimitWarning: 'Only {{0}} {{1}}are available', //no space in {{1}}are is intentional
    quantity: 'Kuantitas',
    // AllReceipts
    allReceiptsHeader: 'Semua histori pembayaran',
    itemsSold: 'Terjual',
    purchasedDate: 'Tanggal Penjualan',
    reservedDate: 'Tanggal pemesanan',
    allReceiptsNoItemsText:
      'Tidak ada penjualan tercatat . Saat melakukan pembelian, nota pembayaran kamu akan muncul disini.',
    notLoggedInReceiptsTitle: 'Masuk',
    notLoggedInReceiptsText: 'Masuk dulu untuk melihat nota pembayaran!',
    // QRModal
    qrModalTitle: 'Scan kode QR',
    qrModalText:
      'Tunjukkan kode QR di bawah ini kepada pemilik gerai untuk mengambil itemnya ya.',
    // RatingModal
    ratingModalTitle: 'Rating',
    ratingModalText:
      'Gimana pengalaman kamu dengan gerai ini? Tolong di rate ya',
    // Filter Modal
    filterModalTitle: 'FILTER',
    fliterModalPickupTimes: 'Waktu untuk pick up',
    filterModalShowOnly: 'TRANSLATE ME',
    filterModalShowFavoritesOnly: 'Lihat gerai favorit',
    filterModalShowOnlyAvailable: 'Lihat gerai yang menyediakan item',
    filterModalShowClosestToMe: 'Lihat gerai terdekat',
    filterModalShowNeighborhood: 'Cari berdasar alamat',
    filterOption: {
      REST: 'RESTORAN',
      GROC: 'SWALAYAN',
      COFF: 'KAFE',
      BAKE: 'TOKO ROTI',
      SHAR: 'SHARER',
      FARM: 'TRANSLATE ME'
    },
    buttonReset: 'ATUR ULANG',
    buttonConfirm: 'KONFIRMASI',
    // Notification Modal
    notificationModalTitle: 'Notifikasi pick up',
    notificationModalText: 'Set waktu untuk mendapatkan notifikasi pick up',
    // Notification Permission modal
    permissionModalTitle:
      'Biar DamoGO makin manteb, kita butuh aktifin fitur ini',
    permissionModalLocation:
      'Nyalakan lokasi biar kamu tau kalau ada makanan enak yang muncul tiba-tiba',
    permissionModalNotifications:
      'Dapatkan notifikasi realtime saat restoran upload item baru!',
    permissionModalLater: 'Bisa dirubah nanti juga kok !',
    permissionModalButton: 'Simpan',
    // All Favorites
    allFavoritesHeader: 'Favorit',
    allFavoritesNoItemsText:
      'Tambahkan sebagai gerai favorit kamu dengan klik tombol hati di profil mereka deh! Dapatkan notifikasi langsung sewaktu mereka upload item baru!',
    notLoggedInFavoritesTitle: 'Masuk',
    notLoggedInFavoritesText: 'Masuk untuk menambah restoran favorit disini!',
    customSettingTabLabel: 'Pengaturan Custom',
    nearestStoreTabLabel: 'Gerai terdekat',
    // Notifications
    notificationsPickedupTitle: 'Makasih !',
    // notificationsPickedupText: "Ecieh yang habis ambil pesanannya! Mau meninggalkan review untuk pemilik item?",
    notificationsPickedupText: 'Makasih sudah ambil pemesanannya !',
    notificationsPickedupButton: 'REVIEW',
    notificationsCancelledTitle: 'Yah, maaf !',
    notificationsCancelledText:
      'Mohon maaf, tapi order kamu sudah di cancel oleh pemilik gerai.',
    notificationsCancelledButton: 'REVIEW',
    notificationsNewOfferTitle: 'Offer baru!',
    notificationsNewOfferText: '{{0}} baru aja upload item baru nih!',
    notificationsNewOfferButton: 'CEK TOKO',
    // Settings
    settingsLanguageTitle: 'BAHASA',
    settingsBadPasswordTitle: 'Error kata sandi',
    settingsBadPasswordText:
      'Ada masalah nih saat mengganti passwordnya. Tolong cek kata sandi kamu terus coba lagi ya!',
    // settingsLanguageText: "Habis ganti bahasa nih butuh restart ulang: ",
    settingsLanguageText: 'Ganti bahasa ke:',
    settingsNotificationsTitle: 'NOTIFIKASI',
    settingsNotificationsEnable:
      'Nyalakan notifikasi untuk mendapatkan pemberitahuan item baru',
    settingsNotificationsMute: 'Matikan pemberitahuan notifikasi.',
    // settingsDefaultPickupTitle: "DEFAULT JAM PICKUP",
    settingsChangePasswordTitle: 'GANTI KATA SANDI',
    settingsChangePasswordText: 'Kata sandi minimum 6 karakter',
    settingsChangePasswordOld: 'Kata sandi lama',
    settingsChangePasswordNew: 'Kata sandi baru',
    settingsChangePasswordConfirm: 'Konfirmasi kata sandi baru',
    settingsChangePasswordButton: 'SIMPAN KATA SANDI',
    //FAQ
    faqQuestion: [
      'Apa sih DamoGO itu?',
      'Apakah makanan belum laku aman dikonsumsi?',
      'Bagaimana cara kerjanya?',
      'Sewaktu pick up saya harus bagaimana?',
      'Apa sih yang bisa saya dapatkan?',
      'Dapatkah saya membatalkan order?',
      ' Saya tidak ingin melihat opsi yang sudah terjual habis untuk hari itu?',
      'Bisa ga orang lain ambil order saya?'
    ],
    faqAnswer: [
      'Restoran, toko kelontong, swalayan, toko roti, kedai kopi, dan pengecer makanan lainnya membuang makanan yang sangat baik hanya karena tidak dijual pada akhir hari, alias belum laku. Aplikasi kami adalah solusi untuk masalah bego ini. Perangi limbah makanan dan bantu bumi ini sekaligus menghemat uang untuk mencicipi makanan lezat dari toko-toko lokal terdekat dari Anda',
      'Banget! Ini makanan segar yang sering Anda lihat setiap hari di restoran dan toko makanan. Makanan dibuang hanya karena belum laku atau kebanyakan stock. Itu akan memiliki dampak negatif terhadap lingkungan. Makanya yuk rescue makanan bareng-bareng!',
      'Ketika restoran DamoGO atau mitra kami memiliki item surplus untuk hari itu, mereka mengunggahnya ke aplikasi merchant DamoGO dengan diskon rata-rata 50% dari harga reguler untuk Anda temukan dan beli. Anda dapat mencari berdasarkan lokasi atau mengikuti toko favorit Anda untuk mendapatkan notifikasi instan saat makanan lezat tersedia. Nah, yang harus Anda lakukan adalah membeli makanan dan pergi ke toko pada jangka waktu yang ditentukan dan menunjukkan kwitansi Anda pada aplikasi. Saat itu juga Anda sudah membantu lingkungan dengan menyelamatkan makanan yang sangat baik agar tidak dibuang ke tempat sampah!',
      'Setelah Anda melakukan pembelian di aplikasi DamoGO, Anda akan melihat tanda terima transaksi di ikon keranjang belanja (kanan bawah aplikasi). Perlihatkan toko kode QR pada tanda terima dan toko akan memindai dan tanda terima kemudian akan ditandai sebagai "redeemed". Ambillah makanan Anda dan Anda sudah membantu planet ini dengan mencegah makanan yang sangat baik tidak terbuang sia-sia! Gampang kan?',
      'Makanan sangat bervariasi tergantung pada toko. Beberapa toko mungkin memiliki item menu biasa yang dapat Anda pilih untuk dibeli bila tersedia. Beberapa mungkin memiliki item lezat di luar menu yang mereka buat berdasarkan kelebihan bahan yang mereka miliki di akhir hari. Beberapa mungkin merupakan "makanan" yang bisa menjadi item menu apa pun yang mereka miliki karena belum laku di akhir hari (baca profil toko untuk melihat item apa yang mungkin Anda dapatkan sebagai "makanan"). Dalam setiap pembelian ini, mereka akan selalu mendapat potongan harga rata-rata 50% dari harga reguler! ',
      'Pembatalan bisa dilakukan dalam waktu 20 menit setelah pembelian. Kontak aja Customer Service kami untuk mendapatkan bantuan ya!.',
      'Jika Anda ingin aplikasi DamoGO hanya menampilkan toko yang memiliki barang yang tersedia untuk dibeli, nah Anda dapat pergi ke filter dalam menu “offer” atau “map” dan memilih untuk hanya menampilkan toko yang saat ini memiliki barang yang tersedia.',
      'Banget dong. Cukup ambil screenshot layar tanda terima Anda dan kirimkan ke orang yang ingin ambil pesanan Anda. Instruksikan mereka untuk menunjukkan tanda terima ke toko saat pengambilan. Ketika kode QR dipindai, tanda terima pada aplikasi Anda akan secara otomatis ditandai "redeemed". Simpel sob.'
    ],
    aboutDamogo:
      '⅓ dari semua makanan di dunia akan dibuang. Ini adalah statistik yang mengkhawatirkan yang seharusnya tidak terjadi ketika begitu banyak orang di dunia kelaparan. \n\nDamoGO adalah aplikasi yang membantu mengurangi masalah. Kami membantu Anda menemukan makanan lezat dengan diskon sangaat murah sebelum toko membuang makanan yang tidak terjual. The best part adalah bahwa Anda membantu lingkungan dengan mengurangi jumlah makanan yang terbuang! \n\nIni adalah kasus dengan situasi win-win, semua menang. Anda menghemat banyak makanan lezat. Nah para toko ini menghasilkan uang tambahan untuk makanan yang seringkali dibuang. Planet dan lingkungan kita menang dengan mengurangi gas rumah kaca dari sisa makanan yang membusuk.',
    aboutDamogoLegalInfo:
      'PT Solusi Cerdas Nusantara COO: MUHAMMAD FARRAS\n Alamat: Block 71, Indonesia\n Nomor telpon: 0813-1756-1379\n Email: cs@damogo.co.kr',
    howToUse1: '1. CARI DEH MAKANAN MANTEB DI SEKITAR KAMU',
    howToUseAnswer1:
      'Terima pemberitahuan instan untuk makanan diskon yang tersedia dari toko favorit Anda atau jelajahi toko terdekat dengan lokasi.',
    howToUse2: '2. TANPA FAFIFU, BELI LANGSUNG DI APP',
    howToUseAnswer2:
      'Lakukan pembelian tepat di aplikasi kami, pergi ke toko selama waktu pickup, dan tunjukkan pada mereka tanda terima kode QR Anda.',
    howToUse3: '3. WIN-WIN BUAT SEMUA PIHAK',
    howToUseAnswer3:
      ' Anda menghemat hingga 80% pada makanan lezat, pemilik bisnis mendapatkan penghasilan tambahan, dan kita semua membantu mengurangi limbah makanan dan menyelamatkan planet ini! There is no planet B dude!',
    // Units.
    unitOptions: {
      // orders: "Satuan",
      grams: 'Gram',
      small: 'Kecil',
      medium: 'Medium',
      large: 'Besar',
      regular: 'Reguler',
      ml: 'mL',
      pieces: 'Jumlah(s)',
      cups: 'Gelas(s)',
      bottles: 'Botol(s)',
      packs: 'Pack(s)',
      boxes: 'Boks(es)',
      sets: 'Set(s)',
      portions: 'Porsi(s)',
      bunches: 'Helai(es)',
      cake: 'Kue(s)',
      sandwiches: 'Roti(es)',
      custom: 'Tulis sendiri'
    },
    // Customer Support
    customerSupportText:
      'Untuk mendapatkan bantuan, langsung saja hubungi tim kami di:',
    reminderAlertTitle: 'Pemberitahuan dari DamoGO!',
    reminderAlertText: 'Jangan lupa ambil pemesanannya ',
    // CodePush Update Dialog
    updateDescriptionPrefix: ' Changes: ',
    updateMandatoryContinueButtonLabel: 'Lanjutkan',
    updateMandatoryUpdateMessage: 'Ada update baru yang harus di install nih.',
    updateOptionalIgnoreButtonLabel: 'Abaikan',
    updateOptionalInstallButtonLabel: 'Install',
    updateOptionalUpdateMessage: 'Ada update baru nih. Install aja yuk ?',
    updateTitle: 'Ada update manteb nih!',
    // Get Directions
    toastMessageInstall:
      'Tolong install {{0}} fitur ini untuk melanjutkan akses!',
    toastMessageAndroid: 'Tolong install aplikasi Google Map untuk akses Map !',
    actionSheetCancel: 'Batal',
    actionSheetKakaoMap: 'KakaoMap',
    actionSheetNaverMap: 'NAVER Map',
    actionSheetTMap: 'T Map',
    actionSheetGoogleMap: 'Google Maps',
    // Time
    Today: 'Hari ini',
    Tomorrow: 'Besuk',
    dayOfTheWeek: [
      'Minggu',
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat',
      'Sabtu'
    ],
    now: 'Sekarang',
    timeIntervalSeparator: ' - ',
    //Sign up
    signUpHeader: 'Daftar',
    signUpDescription:
      'Kamu bisa mulai memesan dan follow toko yang kamu suka setelah daftar akun baru ya',
    signUpNamePlaceholder: 'Kim Bambang',
    signupButtonText: 'Daftar dan masuk ke app',
    signUpCheckFullName: 'Nama ga bisa kosong ☹',
    signUpCheckEmail: 'Tolong masukkan email yang valid ',
    discoverTab: 'Discover',
    listTab: 'List',
    mapTab: 'Peta',
    likeTab: 'Favorit',
    purchaseTab: 'Histori',
    moreTitle: 'Lainnya',
    searchPlaceholder: 'Cari berdasar nama restoran atau item',
    getForFree: 'Dapatkan Secara Gratis',
    updateForIndonesianPayment:
      'Sistem pembayaran saat ini sudah tersedia dalam app! Mohon untuk update versi terbaru di {{0}}.',
    waitingForPaymentConfirmation: 'Menunggu konfirmasi pembayaran'
  }
}

export default lang
export type SimpleKey =
  | 'koreanWon'
  | 'indonesianRupiah'
  | 'timeIntervalSeparator'
  | 'now'
  | 'Today'
  | 'Tomorrow'
  | 'emailLoginDescription'
  | 'emailLoginHeader'
  | 'emailLoginEmail'
  | 'emailLoginPassword'
  | 'phoneLoginHeader'
  | 'phoneLoginOption'
  | 'phoneLoginDescription'
  | 'phoneLoginCountryPlaceholder'
  | 'loginTitle'
  | 'loginWithFacebookTitle'
  | 'loginWithGoogleTitle'
  | 'or'
  | 'signUpHeader'
  | 'signUpDescription'
  | 'signUpNamePlaceholder'
  | 'signupButtonText'
  | 'signUpCheckFullName'
  | 'signUpCheckEmail'
  | 'phoneLoginResendOTP'
  | 'regionPickerTitle'
  | 'indonesiaRegion'
  | 'koreaRegion'
  | 'linkSNSFacebook'
  | 'linkSNSInstagram'
  | 'linkWAMe'
  | 'alertCancel'
  | 'alertDiscard'
  | 'alertSave'
  | 'alertSubmit'
  | 'alertDelete'
  | 'alertClose'
  | 'alertLogin'
  | 'alertOk'
  | 'timePM'
  | 'timeAM'
  | 'dateFormat'
  | 'timeFormat'
  | 'currencyFormat'
  | 'backToQuit'
  | 'alertLoginToContinueTitle'
  | 'alertLoginToContinueText'
  | 'alertServerErrorTitle'
  | 'alertServerErrorText'
  | 'alertBadLinkingTitle'
  | 'alertBadLinkingText'
  | 'alertLocationOffTitle'
  | 'alertLocationOffText'
  | 'alertLocationPermissionTitle'
  | 'alertLocationPermissionText'
  | 'logoTagLine'
  | 'signInText'
  | 'placeholderFullName'
  | 'placeholderPhone'
  | 'placeholderPhoneVerification'
  | 'placeholderEmail'
  | 'emailLoginPasswordPlaceholder'
  | 'placeholderConfirm'
  | 'placeholderAgreements'
  | 'passwordHint'
  | 'signupCreateTitle'
  | 'signupAgreeTerms'
  | 'signupAgreePrivacy'
  | 'signupCheckTitle'
  | 'signupCheckText'
  | 'signupCheckFullNameTitle'
  | 'signupCheckPhoneTitle'
  | 'signupCheckEmailTitle'
  | 'signupCheckPasswordTitle'
  | 'signupCheckAgreementsTitle'
  | 'signupPasswordLength'
  | 'signupPasswordMismatch'
  | 'signupPasswordLess'
  | 'signupMustAgree'
  | 'signupSuccessTitle'
  | 'signupSuccessText'
  | 'signupFailureTitle'
  | 'signupFailureText'
  | 'forgotPassword'
  | 'buttonSignin'
  | 'buttonCreateAccount'
  | 'disclaimer1'
  | 'disclaimer2a'
  | 'termsAndConditions'
  | 'disclaimer2b'
  | 'disclaimer2c'
  | 'privacyPolicy'
  | 'phoneLoginAgreement'
  | 'signupWith'
  | 'phoneLoginSendOTP'
  | 'verifyPhonePlease'
  | 'wrongPhoneNumber'
  | 'viewWithoutLogin'
  | 'alertSessionErrorTitle'
  | 'alertSessionErrorText'
  | 'alertAlreadyRegisteredTitle'
  | 'alertAlreadyRegisteredText'
  | 'alertBadLoginTitle'
  | 'alertBadLoginText'
  | 'alertLoginErrorTitle'
  | 'alertLoginErrorText'
  | 'alertEmptyEmail'
  | 'alertContactUs'
  | 'contactUs'
  | 'alertSentEmail'
  | 'alertSentEmailText'
  | 'alertErrorEmail'
  | 'slideOneTitle'
  | 'slideOneText'
  | 'slideTwoTitle'
  | 'slideTwoText'
  | 'slideThreeTitle'
  | 'slideThreeText'
  | 'slideDone'
  | 'HomeScreenTitle'
  | 'HomeScreenSubTitle'
  | 'drawerItemOffersTabs'
  | 'drawerItemProfile'
  | 'drawerItemSettings'
  | 'drawerItemCustomerSupport'
  | 'drawerItemHowToUse'
  | 'drawerItemFaq'
  | 'drawerItemTermsConditions'
  | 'drawerItemSignOut'
  | 'drawerItemSignUp'
  | 'drawerItemAbout'
  | 'drawerItemPrivacy'
  | 'drawerItemShare'
  | 'shareAppMessage'
  | 'drawerGuestName'
  | 'drawerGuestEmail'
  | 'drawerSNSTitle'
  | 'drawerBetaMessage'
  | 'damogoPlusDescription'
  | 'damogoDescription'
  | 'offerDetailsHeader'
  | 'offerQty'
  | 'selectQty'
  | 'alertOrderErrorTitle'
  | 'alertInsufficientItemsText'
  | 'buttonBuy'
  | 'buttonBuyTitle'
  | 'buttonBuyDomestic'
  | 'buttonBuyForeign'
  | 'buttonReserve'
  | 'reserveConfirmationTitle'
  | 'reserveConfirmation'
  | 'offerReservedTitle'
  | 'offerTotalTitle'
  | 'offerBoughtTitle'
  | 'offerBoughtText'
  | 'offerReservedText'
  | 'offerPickedUpTitle'
  | 'offerPickedUpText'
  | 'offerSoldOutTitle'
  | 'offerPickupPrefix'
  | 'offerQtyAndPrice'
  | 'alertBuyButtonTitle'
  | 'alertBuyButtonText'
  | 'alertBuyProblemTitle'
  | 'alertBuyProblemText'
  | 'placeholderName'
  | 'buttonSaveProfile'
  | 'alertChangesMadeTitle'
  | 'alertChangesMadeText'
  | 'alertProfileSavedTitle'
  | 'alertProfileSavedText'
  | 'alertNoChangesTitle'
  | 'alertNoChangesText'
  | 'popupTitleSelectImage'
  | 'signOutConfirmTitle'
  | 'signOutConfirmText'
  | 'signOutOK'
  | 'headerSearchPlaceholder'
  | 'storePickup'
  | 'storeOpenHours'
  | 'storeOffers'
  | 'storeDistance'
  | 'storePickupUntil'
  | 'itemsAvailable'
  | 'neighborhoodPickerPlaceholder'
  | 'overlaySoldOut'
  | 'overlayNoOffers'
  | 'emptyOffersList'
  | 'storeNoOffersList'
  | 'follow'
  | 'following'
  | 'donateGoods'
  | 'addToCart'
  | 'cartBuyNow'
  | 'removeFromCart'
  | 'original'
  | 'salePrice'
  | 'offerQtyTotalPrice'
  | 'offerDetailOriginal'
  | 'offerDetailDiscount'
  | 'storeCart'
  | 'totalPrice'
  | 'orderSummary'
  | 'addMoreItems'
  | 'itemsBelowAreSoldOut'
  | 'subtotal'
  | 'adminFee'
  | 'receiptCode'
  | 'productLimitWarning'
  | 'quantity'
  | 'discoverTab'
  | 'listTab'
  | 'mapTab'
  | 'likeTab'
  | 'purchaseTab'
  | 'moreTitle'
  | 'searchPlaceholder'
  | 'allReceiptsHeader'
  | 'itemsSold'
  | 'purchasedDate'
  | 'reservedDate'
  | 'allReceiptsNoItemsText'
  | 'notLoggedInReceiptsTitle'
  | 'notLoggedInReceiptsText'
  | 'qrModalTitle'
  | 'qrModalText'
  | 'ratingModalTitle'
  | 'ratingModalText'
  | 'filterModalTitle'
  | 'fliterModalPickupTimes'
  | 'filterModalShowOnly'
  | 'filterModalShowFavoritesOnly'
  | 'filterModalShowOnlyAvailable'
  | 'filterModalShowClosestToMe'
  | 'filterModalShowNeighborhood'
  | 'buttonReset'
  | 'buttonConfirm'
  | 'notificationModalTitle'
  | 'notificationModalText'
  | 'permissionModalTitle'
  | 'permissionModalLocation'
  | 'permissionModalNotifications'
  | 'permissionModalLater'
  | 'permissionModalButton'
  | 'allFavoritesHeader'
  | 'allFavoritesNoItemsText'
  | 'notLoggedInFavoritesTitle'
  | 'notLoggedInFavoritesText'
  | 'customSettingTabLabel'
  | 'nearestStoreTabLabel'
  | 'notificationsPickedupTitle'
  | 'notificationsPickedupText'
  | 'notificationsPickedupButton'
  | 'notificationsCancelledTitle'
  | 'notificationsCancelledText'
  | 'notificationsCancelledButton'
  | 'notificationsNewOfferTitle'
  | 'notificationsNewOfferText'
  | 'notificationsNewOfferButton'
  | 'settingsLanguageTitle'
  | 'settingsBadPasswordTitle'
  | 'settingsBadPasswordText'
  | 'settingsLanguageText'
  | 'settingsNotificationsTitle'
  | 'settingsNotificationsEnable'
  | 'settingsNotificationsMute'
  | 'settingsChangePasswordTitle'
  | 'settingsChangePasswordText'
  | 'settingsChangePasswordOld'
  | 'settingsChangePasswordNew'
  | 'settingsChangePasswordConfirm'
  | 'settingsChangePasswordButton'
  | 'aboutDamogo'
  | 'aboutDamogoLegalInfo'
  | 'howToUse1'
  | 'howToUseAnswer1'
  | 'howToUse2'
  | 'howToUseAnswer2'
  | 'howToUse3'
  | 'howToUseAnswer3'
  | 'customerSupportText'
  | 'reminderAlertTitle'
  | 'reminderAlertText'
  | 'updateDescriptionPrefix'
  | 'updateMandatoryContinueButtonLabel'
  | 'updateMandatoryUpdateMessage'
  | 'updateOptionalIgnoreButtonLabel'
  | 'updateOptionalInstallButtonLabel'
  | 'updateOptionalUpdateMessage'
  | 'updateTitle'
  | 'toastMessageInstall'
  | 'toastMessageAndroid'
  | 'actionSheetCancel'
  | 'actionSheetKakaoMap'
  | 'actionSheetNaverMap'
  | 'actionSheetTMap'
  | 'actionSheetGoogleMap'
  | 'free'
  | 'whatsappSharer'
  | 'updateForIndonesianPayment'
  | 'getForFree'
  | 'waitingForPaymentConfirmation'

export type ArrayKey = 'dayOfTheWeek' | 'faqQuestion' | 'faqAnswer'
export type UnitOptions =
  | 'grams'
  | 'small'
  | 'medium'
  | 'large'
  | 'regular'
  | 'ml'
  | 'pieces'
  | 'cups'
  | 'bottles'
  | 'packs'
  | 'boxes'
  | 'sets'
  | 'portions'
  | 'bunches'
  | 'cake'
  | 'sandwiches'
  | 'custom'
export type SupportedLanguage = 'ko' | 'en' | 'id'
