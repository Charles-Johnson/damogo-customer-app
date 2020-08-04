import {StoreType} from '../damogo-models/utils'

const enSimpleTranslations: {[k in SimpleKey]: string} = {
  whatsappSharer: 'WhatsApp Sharer to arrange pick up',
  free: 'FREE',
  regionPickerTitle: 'Please choose your region',
  indonesiaRegion: 'Indonesia',
  koreaRegion: 'South Korea',
  linkSNSFacebook: 'https://www.facebook.com/damogoindonesia/',
  linkSNSInstagram: 'https://instagram.com/damogo_id',
  linkWAMe: 'https://wa.me/6281317561379',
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
  alertLoginToContinueTitle: 'Login to Continue',
  alertLoginToContinueText: 'You’ll have to login to use this function.',
  alertServerErrorTitle: 'Sorry!',
  alertServerErrorText:
    'We’re experiencing temporary difficulty with our servers. Please try again later!',
  alertBadLinkingTitle: 'Link',
  alertBadLinkingText: '{{0}}',
  emailLoginEmail: 'Email',
  emailLoginPassword: 'Password',
  placeholderFullName: 'Full Name',
  placeholderPhone: 'ex. ',
  placeholderPhoneVerification: 'Verification Code',
  placeholderEmail: 'damogo@co.kr',
  emailLoginPasswordPlaceholder: 'Enter at least 8 characters',
  signupAgreeTerms: 'I have read and agree to the Terms and Conditions.',
  signupAgreePrivacy: 'I have read and agree to the Privacy Policy.',
  signupCheckTitle: 'Check',
  signupCheckPasswordTitle: 'Check Password',
  signupCheckAgreementsTitle: 'Check Agreements',
  signupPasswordLength: 'Password must be at least 8 characters long.',
  signupPasswordMismatch: 'Passwords do not match!',
  signupMustAgree:
    'You must agree to the Terms & Conditions and the Privacy Policy to create an account.',
  signupFailureTitle: 'ERROR',
  signupFailureText:
    'There was a problem creating your account. Please try again.',
  forgotPassword: 'Forgot password?',
  buttonSignin: 'SIGN IN',
  buttonCreateAccount: 'CREATE ACCOUNT',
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
    'Looks like a problem with your session or login. Please login again',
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
  phoneLoginDescription: 'Then you should sign up.',
  phoneLoginCountryPlaceholder: 'Search country by name or dial code',
  alertEmptyEmail: 'Please fill in your email address!',
  alertContactUs: 'Having troubles? Contact us at cs@damogo.co.kr!',
  contactUs: 'Contact Us',
  alertSentEmail: 'Email sent!',
  alertSentEmailText: 'Please check your email inbox!',
  alertErrorEmail: 'Oh snap! There was an error:( Try again!',
  damogoPlusDescription:
    'Share food and non-food items with people around you for free. Feel free to share or take!',
  damogoDescription:
    'Enjoy delicious food from restaurants, bakeries, grocery stores, and farms at up to 90% off!',
  slideOneTitle: "There's so much love in our community!",
  slideOneText:
    'We create trust with your neighbors. \nSpread the spirit of _#sharing=color_ \nwith DamoGO!',
  slideTwoTitle: 'Discover your favorite restaurants!',
  slideTwoText:
    "Rescue food at restaurants you like, \nand pick it up during the store's pickup time.",
  slideThreeTitle: 'Connect directly with \nneighbors around you!',
  slideThreeText:
    'Do you have used goods or extra food? \nShare or sell them on our app.',
  slideDone: 'Done',
  drawerItemProfile: 'Profile',
  drawerItemSettings: 'Settings',
  drawerItemCustomerSupport: 'Customer Support',
  drawerItemHowToUse: 'How To Use',
  drawerItemFaq: 'FAQ',
  drawerItemTermsConditions: 'Terms & Conditions',
  drawerItemSignOut: 'Sign Out',
  drawerItemAbout: 'About DamoGO',
  drawerItemShare: 'Share Me!',
  shareAppMessage:
    'Hey check out this amazing app to buy half-priced food AND reduce food waste! \n{{0}}',
  drawerGuestName: 'Guest',
  drawerGuestEmail: 'Sign in or create account!',
  drawerSNSTitle: 'Find us also on...',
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
  alertBuyProblemTitle: 'Problem with Payment',
  alertBuyProblemText:
    'There was an unexpected problem processing your payment. Please try again.',
  placeholderName: 'Name',
  buttonSaveProfile: 'SAVE PROFILE',
  alertChangesMadeTitle: 'Save changes?',
  alertChangesMadeText: 'Changes were made. Are you sure you want to go back?',
  alertProfileSavedTitle: 'Profile Saved',
  alertProfileSavedText: 'Your data has been successfully saved!',
  alertNoChangesTitle: 'No Changes',
  alertNoChangesText: 'No changes made.',
  popupTitleSelectImage: 'Select Image',
  signOutConfirmTitle: 'Sign Out?',
  signOutConfirmText: 'Are you sure you would like to sign out?',
  signOutOK: 'SIGN OUT',
  storePickup: 'Pick up',
  storeOffers: 'Offers',
  storeDistance: 'km',
  itemsAvailable: 'available',
  overlaySoldOut: 'SOLD OUT',
  emptyOffersList:
    'There are no available stores with the filters you are currently using.',
  storeNoOffersList:
    'No current offers - follow this store to receive immediate notifications on new items!',
  follow: 'Follow',
  following: 'Following',
  donateGoods: 'Our response during this pandemic',
  allReceiptsHeader: 'All Receipts',
  purchasedDate: 'Purchase date',
  reservedDate: 'Reserved date',
  allReceiptsNoItemsText:
    'You have no purchases. Once you make a purchase, your receipts will show here.',
  notLoggedInReceiptsText: 'Log in to view your receipts!',
  qrModalTitle: 'Scan QR Code',
  qrModalText:
    'Show the QR code below to a store employee to redeem your item.',
  ratingModalTitle: 'Rating',
  ratingModalText: 'How would you rate your experience with this store?',
  filterModalTitle: 'Filters',
  filterModalShowOnly: 'Show only',
  filterModalShowOnlyAvailable: 'Only show stores with available items',
  filterModalShowClosestToMe: 'Closest to me',
  buttonReset: 'RESET',
  buttonConfirm: 'CONFIRM',
  notificationModalTitle: 'Pick up notification',
  notificationModalText:
    'Select a time to receive a pickup notification reminder',
  permissionModalTitle:
    'For best user experience DamoGO needs to activate these features',
  permissionModalLocation:
    'Turn on location to view nearest stores with discounted food',
  permissionModalNotifications:
    'Get real time notifications when stores upload new discounted food',
  permissionModalLater: 'You also can adjust this later',
  permissionModalButton: 'Save',
  allFavoritesNoItemsText:
    'Add your favorite stores by clicking on the heart on their profile! Choose to receive notifications when they upload new items!',
  notLoggedInFavoritesText: 'Log in to add your favorite stores here!',
  customSettingTabLabel: 'Custom Setting',
  nearestStoreTabLabel: 'Nearest Store',
  notificationsPickedupTitle: 'Thank you!',
  notificationsPickedupText: 'Thanks for picking up your order!',
  notificationsReviewButton: 'REVIEW',
  notificationsCancelledText:
    'Sorry, but your order had to be cancelled by the store.',
  notificationsNewOfferTitle: 'New Offers!',
  notificationsNewOfferText: '{{0}} has uploaded new offers!',
  notificationsNewOfferButton: 'OPEN STORE',
  settingsNotificationsTitle: 'NOTIFICATIONS',
  settingsNotificationsEnable: 'Enable notifications for new store offers',
  settingsDeleteUser: 'Delete account',
  aboutDamogo:
    '⅓ of all food in the world gets thrown away. It’s an alarming statistic that should not be happening when so many people around the world are starving. \n\nDamoGO is an app that helps put a dent in the problem. We help you to find delicious food at a huge discount before the stores throw their unsold food away. In addition, you can buy surplus and imperfect food from farms and pick them up at your nearest DamoGO pickup point. The icing on the cake is that you are helping the environment by reducing food waste! \n\nThis is a true case of a win-win situation. You save heaps on delicious food. Stores make extra money on food that would have actually COST them money to throw away. Our planet and environment win by reduced greenhouse gases from rotting food waste.',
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
  customerSupportText:
    'For any assistance, please don’t hesitate to contact us at:',
  reminderAlertTitle: 'DamoGO Reminder!',
  reminderAlertText: 'Please pick up your DamoGO order!',
  updateDescriptionPrefix: ' Changes: ',
  updateMandatoryContinueButtonLabel: 'Continue',
  updateMandatoryUpdateMessage:
    'An update is available that must be installed.',
  updateOptionalIgnoreButtonLabel: 'Ignore',
  updateOptionalInstallButtonLabel: 'Install',
  updateOptionalUpdateMessage:
    'An update is available. Would you like to install it?',
  updateTitle: 'Update available!',
  toastMessageInstall: 'Please install {{0}} to use this feature!',
  actionSheetKakaoMap: 'KakaoMap',
  actionSheetNaverMap: 'NAVER Map',
  actionSheetTMap: 'T Map',
  actionSheetGoogleMap: 'Google Maps',
  Today: 'Today',
  Tomorrow: 'Tomorrow',
  now: 'Now',
  timeIntervalSeparator: ' - ',
  signUpHeader: 'Sign Up',
  signUpDescription: 'You can place orders and follow stores after signing up',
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
  phoneLoginOption: 'Enter mobile number',
  loginTitle: 'Submit',
  loginWithFacebookTitle: 'Login with Facebook',
  loginWithGoogleTitle: 'Login with Google',
  or: 'Or',
  HomeScreenTitle: "Let's Start Rescuing!",
  HomeScreenSubTitle: 'Choose our services below',
  HomeScreenForum: 'DamoGO Forum',
  HomeScreenNews: 'DamoGO News',
  getForFree: 'GET FOR FREE',
  waitingForPaymentConfirmation: 'Waiting for payment confirmation',
  locationTitle: 'Current location',
  currentAddress: '',
  selectCategory: 'Select a category',
  backTitle: 'Back',
  categoryFood: 'Food',
  categoryNonFood: 'Non-food',
  damogoForum: 'DamoGO Forum',
  damogoNews: 'DamoGO News',
  categoryCosmetics: 'Cosmetics',
  categoryElectronics: 'Electronics',
  categoryFurniture: 'Furniture',
  categoryEducation: 'Books/Magazines',
  selectedCosmetics: 'Cosmetics',
  selectedElectronics: 'Electronics',
  selectedBooks: 'Book',
  sortByNewest: 'Newest',
  sortByNearest: 'Closest',
  sortByCheapest: 'Lowest price',
  sortByFavorites: 'Favorites',
  maxLocationDistance: 'Max location distance',
  buttonApply: 'Apply',
  sortByTitle: 'Sort by',
  viewStyle: 'Browse view',
  priceTitle: 'Price',
  posts: '',
  followers: 'Followers',
  editProfile: 'Edit profile',
  selectLanguage: 'Select language',
  shareDamogo: 'Share DamoGO',
  help: 'Help',
  security: '',
  aboutUs: 'About us',
  deleteAccount: 'Delete account',
  deleteAccountWarning:
    'If you delete your DamoGO account, all data and history stored in the system will be permanently deleted.',
  deleteAccountConfirmation: 'Are you sure you want to delete your account?',
  profileNamePlaceholder: 'Change name',
  categoryCommunity: 'Community',
  likes: 'likes',
  comments: 'comments',
  createPostHeader: 'Create post',
  createPostPlaceholder: 'What are you thinking?',
  addPhoto: 'Add photo',
  takePhoto: 'Take photo',
  notificationsHeader: 'Notifications',
  forumHeader: 'Forum',
  setLocationHeader: 'Set location distance',
  searchLocationPlaceholder: 'Search your address or location',
  locateMeButton: 'Find my current location',
  selectArea: '',
  searchAreaPlaceholder: '',
  addAreaButton: '',
  shareItemOfType: 'Choose items to share:',
  foodItemDetailsHeader: 'Food details',
  uploadPhotoText: 'You must upload a photo',
  addButton: 'Add',
  uploadPhotoNote: '*Must upload at least 1 photo',
  foodName: 'Food title',
  foodDescription: 'Ex) I cooked too much food',
  foodPickupTimePlaceholder: 'Ex) Today at 3pm',
  pricePlaceholder: 'Enter price (Rp)',
  freeItem: 'Free',
  postButton: 'Post',
  foodPostConfirmationText: 'Your food is now live on DamoGO',
  nonFoodItemDetailsHeader: 'Item details',
  itemName: 'Item title',
  categoryTitle: 'Category',
  categoryHobbiesAndSports: 'Hobbies and Sports',
  categoryClothes: 'Clothes',
  categoryAutomotive: 'Automobiles',
  categoryToy: 'Toys',
  itemDescription: 'Description',
  itemPickupTime: 'Pick up time',
  itemPickupTimePlaceholder: '',
  itemPostConfirmationText: 'Your items are now live on DamoGO',
  pickupItemTime: '',
  pickupItemLocation: '',
  followButton: '',
  viewProfileButton: '',
  reviewsTitle: '',
  viewAllButton: '',
  reportPostButton: '',
  chatButton: '',
  chatInputPlaceholder: '',
  markAsSoldButton: '',
  buyersListText: '',
  continueButton: '',
  rateTitle: '',
  successConfirmationTitle: '',
  rateBuyerText: '',
  feedbackQuestion: '',
  feedbackCODFriendly: '',
  feedbackFastResponse: '',
  feedbackOnTime: '',
  commentText: '',
  commentPlaceholder: '',
  laterButton: '',
  offersPostedCount: '',
  closedOffersPostedCount: '',
  offersPostedList: '',
  closedOffersPostedList: '',
  seeReviewsButton: '',
  allTitle: '',
  reviewsFromBuyers: '',
  reviewsFromSellers: '',
  chatHeader: '',
  buyersListMessages: '',
  sellersListMessages: '',
  markAsSoldText: '',
  markSoldConfirmationText: '',
  yesButton: '',
  reportHeader: '',
  reportQuestionText: '',
  reportInappropriatePosts: '',
  reportSuspiciousBehavior: '',
  reportProblemsMeeting: '',
  reportOtherPlaceholder: '',
  reportButton: '',
  reportConfirmationMessage: '',
  usersOffersTitle: '',
  usersOrdersTitle: '',
  savedOrdersList: '',
  addToCart: 'Add to cart',
  removeFromCart: 'Remove from Cart',
  original: 'Original',
  salePrice: 'Sale Price',
  offerDetailDiscount: 'Discount',
  storeCart: 'Store Cart',
  totalPrice: 'Total Price',
  orderSummary: 'Order summary',
  addMoreItems: 'Add more items',
  itemsBelowAreSoldOut: 'Items below are sold out',
  subtotal: 'Subtotal',
  adminFee: 'Admin Fee',
  minimumOrder: 'Minimum order is {{0}}',
  productLimitWarning: 'Only {{0}} {{1}}are available',
  quantity: 'Quantity',
  branchStoresTitle: '',
  categoryRestaurant: '',
  categoryCafe: '',
  categoryHotel: '',
  recentlyAddedStoresTitle: '',
  navigationOrders: '',
  categoryWholesaler: '',
  categoryBakery: '',
  categoryStreetVendor: '',
  categoryVegetablesFruits: '',
  categoryFishery: '',
  searchHeaderPlaceholder: '',
  exploreRestaurantsSearchPlaceholder: '',
  promotionsTitle: '',
  recommendedRestaurantsTitle: '',
  sortByVariety: '',
  sortByRating: '',
  selectedBranchTitle: '',
  foodSafetyButton: '',
  todaysMenuTitle: '',
  menuItemsCount: '',
  storeInformationText: '',
  goToCartButton: '',
  ordersCount: '',
  totalText: '',
  addToCartButton: '',
  messageStoreButton: '',
  foodSafetyTitle: '',
  foodSafetyText: '',
  storeInformationTitle: '',
  cartTitle: '',
  addAnotherOrderTitle: '',
  shippingMethodTitle: '',
  byMotorcycle: '',
  changeButton: '',
  paymentMethodTitle: '',
  byCash: '',
  byCreditCard: '',
  byOVOCash: '',
  messageButton: '',
  selectShippingMethod: '',
  bySelfPickup: '',
  byBicycle: '',
  byCar: '',
  deliveredByTitle: '',
  orderStatusTitle: '',
  statusBeingOrdered: '',
  statusOnTheWay: '',
  statusArrived: '',
  orderNoteTitle: '',
  motocycleShippingCost: '',
  paymentMethodText: '',
  orderReceivedText: '',
  orderReceivedSwipe: '',
  feedbackFriendly: '',
  pickupInstructionsNote1: '',
  remindMeButton: '',
  seeMapButton: '',
  cancelOrderButton: '',
  pickupInstructionsNote2: '',
  remainingPickupTime: '',
  confirmationSwipe: '',
  pickupInstructionsNote3: '',
  feedbackFriendlyStaff: '',
  feedbackGoodProduct: '',
  feedbackFixedPrices: '',
  submitButton: '',
  orderListTitle: '',
  seeOrderNote: '',
  historyTitle: '',
  seeMyReview: '',
  storeMapTitle: '',
  searchStorePlaceholder: '',
  callOutTitle: '',
  storesFoundListTitle: '',
  selectVisibleStores: '',
  notificationsDelete: '',
  arrayOfMonths: '',
  timeAgo: '',
  isSelling: '',
  postedTimeAgo: '',
  pickupBeforeTime: '',
  memberSinceTime: '',
  hoursTitle: '',
  daysTitle: '',
  cartBuyNow: 'Buy now',
  receiptCode: 'Receipt code',
  numberOfBranches: '',
  storeOpenHours: '',
  branchesNearbyCount: '',
  availableItemCount: '',
  notLoggedInTitle: 'Login',
  updateAppPrompt: 'Please update app to continue.',
  newVersionAvailable: 'A new version is available.',
  updateText: 'Update',
  skipText: 'Skip'
}
const koreanSimpleTranslations: {[k in SimpleKey]: string} = {
  whatsappSharer: '픽업은 WhatsApp으로 문의하세요',
  free: '무료',
  regionPickerTitle: '지역을 선택해주세요',
  indonesiaRegion: '인도네시아',
  koreaRegion: '대한민국',
  linkSNSFacebook: 'https://www.facebook.com/damogoKR/',
  linkSNSInstagram: 'https://instagram.com/damogo_kr',
  linkWAMe: 'https://wa.me/6281317561379',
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
  alertLoginToContinueTitle: '로그인하기',
  alertLoginToContinueText: '로그인이 필요해요.',
  alertServerErrorTitle: '죄송해요!',
  alertServerErrorText:
    '서버에 일시적인 문제가 있어요. 잠시 후 다시 시도해 주세요!',
  alertBadLinkingTitle: 'Link',
  alertBadLinkingText: '{{0}}',
  emailLoginEmail: '이메일',
  emailLoginPassword: '비밀번호',
  placeholderFullName: '이름',
  placeholderPhone: '예)',
  placeholderPhoneVerification: '휴대폰본인인증 발생',
  placeholderEmail: 'damogo@co.kr',
  emailLoginPasswordPlaceholder: '8글자 이상으로 입력해주세요.',
  signupAgreeTerms: '(필수)회원가입 시 다모고 이용약관에 동의합니다.',
  signupAgreePrivacy: '(필수)회원가입 시 개인 정보 처리방침에 동의합니다.',
  signupCheckTitle: '확인',
  signupCheckPasswordTitle: '비밀번호 확인',
  signupCheckAgreementsTitle: '이용약관 확인',
  signupPasswordLength: '최소 8글자 이상으로만 가능해요',
  signupPasswordMismatch: '입력하신 비밀번호가 일치하지 않습니다!!',
  signupMustAgree:
    '이용약관 및 개인 정보 보호 처리방침에 동의하셔야 회원가입을 진행할 수 있습니다.',
  signupFailureTitle: '오류 발생',
  signupFailureText: '계정을 생성하는데 문제가 생겼어요. 다시 시도해주세요.',
  forgotPassword: '비밀번호를 잊으셨나요?',
  buttonSignin: '로그인',
  buttonCreateAccount: '회원가입',
  privacyPolicy: '개인 정보 처리 방침을',
  phoneLoginAgreement:
    '회원가입 시 _다모고의 서비스 이용약관=terms_ 및 _개인정보 처리방침=privacy_에 동의하는 것으로 간주합니다.',
  signupWith: '다른 가입 방법으로:',
  phoneLoginSendOTP: '인증번호 요청',
  phoneLoginResendOTP: '다시 요청',
  verifyPhonePlease: '전화번호를 확인',
  wrongPhoneNumber: '정확한 전화번호를 입력해주세요!',
  viewWithoutLogin: '둘러보기',
  alertSessionErrorTitle: '문제가 발생했어요',
  alertSessionErrorText: '로그인 서버에 문제가 있어요. 다시 시도해주세요.',
  alertAlreadyRegisteredTitle: '신규 가입을 신청하셨나요?',
  alertAlreadyRegisteredText:
    'DamoGO에 가입 승인을 요청해주세요. \n For Debug: {{0}}',
  alertBadLoginTitle: '아이디 혹은 비밀번호가 틀렸어요!',
  alertBadLoginText: '다시 시도하거나 고객 지원팀에 문의해주세요.',
  alertLoginErrorTitle: '로그인 실패!',
  alertLoginErrorText: '인터넷 연결 상태 확인 후 다시 시도해주세요.',
  emailLoginHeader: '이메일로 로그인',
  emailLoginDescription: '로그인이 필요합니다.',
  phoneLoginHeader: '음식을 구하러\n가볼까요?',
  phoneLoginDescription: '회원가입이 필요합니다.',
  phoneLoginCountryPlaceholder: '국가명 또는 국가코드로 검색하기',
  alertEmptyEmail: '박스 안에 이메일을 입력해주세요!',
  alertContactUs:
    '문제를 발생했나요? cs@damogo.co.kr으로 저희 팀에 연락하세요!',
  contactUs: '메일 보내기',
  alertSentEmail: '이메일이 발송되었습니다!',
  alertSentEmailText: '메일 받은 편지함을 확인하세요!',
  alertErrorEmail: '앗 죄송합니다 :( 다시 한 번 시도해주세요!',
  damogoPlusDescription:
    '음식 및 비음식 품목들을 여러분 주변 사람들과 무료로 공유해보세요! 기부만 해도 되고 받기만 해도 된답니다!',
  damogoDescription:
    '음식점, 베이커리, 식료품점, 농장의 음식을 최대 90% 할인된 가격으로 즐겨보세요!',
  slideOneTitle: '우리 커뮤니티에는 \n사랑이 넘칩니다.',
  slideOneText:
    '우리는 여러분 이웃과의 신뢰를 만들어냅니다. \n #나눔=color_정신을 다모고와 함께 \n퍼뜨려보세요.',
  slideTwoTitle: '최애 음식점을 \n발굴해보세요!',
  slideTwoText:
    '여러분이 좋아하는 식당에서 음식을 구조하고 \n식당의 픽업 시간에 맞게 음식을 픽업해보세요',
  slideThreeTitle: '주변 이웃과 바로 \n소통해보세요',
  slideThreeText:
    '사용한 물건이나 여분의 음식이 있나요? \n우리 앱에서 공유하거나 판매해보세요',
  slideDone: '완료',
  drawerItemProfile: '프로필',
  drawerItemSettings: '설정',
  drawerItemCustomerSupport: '고객지원팀',
  drawerItemHowToUse: '사용 방법',
  drawerItemFaq: 'FAQ',
  drawerItemTermsConditions: '이용약관',
  drawerItemSignOut: '로그아웃',
  drawerItemAbout: 'About DamoGO',
  drawerItemShare: '친구에게 공유하기',
  shareAppMessage: '반값습니다! 저희와 함께 음식 구조대가 되어주세요! \n{{0}}',
  drawerGuestName: '둘러보기',
  drawerGuestEmail: '로그인하거나 신규 가입해주세요!',
  drawerSNSTitle: '팔로우하러 가기:',
  offerQty: '수량:',
  selectQty: '수량 선택',
  alertOrderErrorTitle: '죄송해요',
  alertInsufficientItemsText:
    '매장에 재고가 부족해요. 수량을 확인 후 다시 주문해주세요.',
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
  alertBuyProblemTitle: '결제 시스템 오류',
  alertBuyProblemText:
    '예상치 못한 문제로 결제를 완료하지 못했어요. 다시 시도해주세요.',
  placeholderName: '이름',
  buttonSaveProfile: '프로필 저장',
  alertChangesMadeTitle: '변경 내용을 저장하기',
  alertChangesMadeText: '변경완료. 홈으로 돌아가시겠어요?',
  alertProfileSavedTitle: '프로필 저장',
  alertProfileSavedText: '데이터가 성공적으로 저장됐어요!',
  alertNoChangesTitle: '변경내역이 없습니다',
  alertNoChangesText: '변경하지 않았습니다',
  popupTitleSelectImage: '이미지 검색하기',
  signOutConfirmTitle: '로그아웃?',
  signOutConfirmText: '로그아웃 하시겠어요?',
  signOutOK: '로그아웃 완료',
  storePickup: '픽업',
  storeOffers: '구매 가능',
  storeDistance: 'km',
  itemsAvailable: '개 구매 가능',
  overlaySoldOut: '품절',
  emptyOffersList: '현재 사용중인 필터에 해당하는 상점이 없습니다.',
  storeNoOffersList:
    '모든 메뉴 품절 - 이 매장을 팔로우하면 새로운 메뉴가 등록되는 즉시 알림을 받을 수 있어요!',
  follow: '알림 신청',
  following: '알림 끄기',
  donateGoods: '코로나에 대한 우리의 응답',
  allReceiptsHeader: '모든 영수증 표시하기',
  purchasedDate: '구매 일자',
  reservedDate: '주문 일자',
  allReceiptsNoItemsText:
    '현재 구매 내역이 없어요. 구매했던 매장(영수증)을 확인할 수 있어요.',
  notLoggedInReceiptsText: '영수증을 확인하려면 로그인이 필요해요!',
  qrModalTitle: 'QR코드 스캔하기',
  qrModalText: '아래 QR 코드를 매장 직원에게 보여주고 상품을 교환해주세요.',
  ratingModalTitle: '평가',
  ratingModalText: '이 매장은 어땠나요?',
  filterModalTitle: '필터',
  filterModalShowOnly: '표시',
  filterModalShowOnlyAvailable: '구매 가능한 매장만 표시하기',
  filterModalShowClosestToMe: '현 위치에서 가까운 매장',
  buttonReset: '재설정',
  buttonConfirm: '확인',
  notificationModalTitle: '픽업 알림',
  notificationModalText: '픽업하기 전 미리 알림을 받을 시간 선택하세요.',
  permissionModalTitle: '위치 정보 허용',
  permissionModalLocation:
    '내 주변에 있는 매장의 새로운 할인 메뉴 등록시 알림받기',
  permissionModalNotifications:
    '실시간으로 매장의 새로운 할인 메뉴 등록시 알림받기',
  permissionModalLater: '다음에도 변경이 가능해요',
  permissionModalButton: '저장하기',
  allFavoritesNoItemsText:
    '프로필의 하트를 클릭하여 가장 좋아하는 상점을 추가하세요. 매장에서 새로운 메뉴가 등록되는 즉시 알림을 받을 수 있어요!',
  notLoggedInFavoritesText: '좋아하는 매장을 추가하려면 로그인이 필요해요!',
  customSettingTabLabel: '맞춤 설정',
  nearestStoreTabLabel: '가까운 매장',
  notificationsPickedupTitle: '감사해요!',
  notificationsPickedupText: '주문해주셔서 감사해요!',
  notificationsReviewButton: '리뷰',
  notificationsCancelledText: '현재, 매장 사정상 주문이 취소 됐어요.',
  notificationsNewOfferTitle: '새로운 메뉴 알림!',
  notificationsNewOfferText: '{{0}} 내가 좋아하는 매장의 메뉴가 등록됐어요!',
  notificationsNewOfferButton: '매장 확인하기',
  settingsNotificationsTitle: '알림',
  settingsNotificationsEnable: '고객에게 구매 알림 받기',
  settingsDeleteUser: '회원 탈퇴',
  aboutDamogo:
    '통계에 따르면 전 세계 음식물의 1/3은 버려진다고 해요. 세계 곳곳, 먹을 것이 없어 굶어 죽어가는 많은 사람들이 있는 가운데 이런 낭비는 절대 있어서는 안 되죠. \n\nDamoGO는 이러한 문제를 해결하기 위한 어플리케이션입니다. DamoGO는 음식물 낭비를 줄일 수 있게 하죠. 매장의 미판매분의 음식은 당일에 판매되지 않았다는 이유만으로 영업이 끝나는 시점에 신선하고 온전한 채로 버려지게 됩니다. 소비자들은 어플리케이션을 통해 이런 음식들을 저렴하게 구조할 수 있고, 이는 음식 폐기물을 줄여 지구를 보호할 수 있습니다. \n\n이것은 윈-윈 시츄에이션입니다. 소비자는 맛있는 음식을 저렴하게 구입할 수 있어서 좋고, 매장은 그만큼의 추가 매출을 올리며, 음식을 버리는데 드는 비용마저 절약할 수 있어서 좋죠. 더 중요한 것은, 음식물이 부패할 때 발생하는 온실가스를 줄여 우리 모두가 지구와 환경을 보존하는 일에 동참할 수 있게 돼요.',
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
  customerSupportText: '도움이 필요하시면 아래로 연락 부탁드려요:',
  reminderAlertTitle: '잊지 마세요!',
  reminderAlertText: '주문하신 메뉴를 픽업할 시간이에요!',
  updateDescriptionPrefix: ' 업데이트 내용: ',
  updateMandatoryContinueButtonLabel: '계속하기',
  updateMandatoryUpdateMessage: '새로운 버전 업데이트 후 사용 가능해요.',
  updateOptionalIgnoreButtonLabel: '다음에 설치',
  updateOptionalInstallButtonLabel: '지금 설치',
  updateOptionalUpdateMessage:
    '새로운 버전 업데이트가 가능해요, 지금 설치할까요?',
  updateTitle: '새로운 버전 설치 가능!',
  toastMessageInstall: '길찾기를 이용하시려면 {{0}} 앱이 필요해요!',
  actionSheetKakaoMap: '카카오맵',
  actionSheetNaverMap: '네이버 지도',
  actionSheetTMap: '티맵',
  actionSheetGoogleMap: 'Google 지도',
  Today: '오늘',
  Tomorrow: '내일',
  now: '현재',
  timeIntervalSeparator: '~',
  signUpHeader: '회원가입',
  signUpDescription: '회원가입 후 다모고의 서비스를 이용하세요.',
  signUpNamePlaceholder: '홍길동',
  signupButtonText: '회원 가입 및 로그인',
  signUpCheckFullName: '성명란은 반드시 채워주세요',
  signUpCheckEmail: '유효한 이메일 주소를 입력하세요',
  discoverTab: '둘러보기',
  listTab: '매장목록',
  mapTab: '지도',
  likeTab: '즐겨찾기',
  purchaseTab: '구매',
  moreTitle: '더보기',
  searchPlaceholder: '식당, 음식명으로 검색하기',
  phoneLoginOption: '핸드폰 번호를 입력해주세요',
  loginTitle: '인증 완료',
  loginWithFacebookTitle: '페이스북으로 로그인하기',
  loginWithGoogleTitle: '구글로 로그인하기',
  or: '또는',
  HomeScreenTitle: '구조 시작하기!',
  HomeScreenSubTitle: '서비스를 선택해주세요',
  HomeScreenForum: '다모고 커뮤니티',
  HomeScreenNews: '다모고 뉴스',
  getForFree: '무료로 받기',
  waitingForPaymentConfirmation: '구매 확인 대기 중',
  locationTitle: '',
  currentAddress: '',
  selectCategory: '',
  backTitle: '',
  categoryFood: '',
  categoryNonFood: '',
  damogoForum: '다모고 커뮤니티',
  damogoNews: '다모고 소식',
  categoryCosmetics: '',
  categoryElectronics: '',
  categoryFurniture: '',
  categoryEducation: '',
  selectedCosmetics: '',
  selectedElectronics: '',
  selectedBooks: '',
  sortByNewest: '',
  sortByNearest: '',
  sortByCheapest: '',
  sortByFavorites: '',
  maxLocationDistance: '',
  buttonApply: '',
  sortByTitle: '',
  viewStyle: '',
  priceTitle: '',
  posts: '',
  followers: '',
  editProfile: '',
  selectLanguage: '',
  shareDamogo: '',
  help: '',
  security: '',
  aboutUs: '',
  deleteAccount: '',
  deleteAccountWarning: '',
  deleteAccountConfirmation: '',
  profileNamePlaceholder: '',
  categoryCommunity: '',
  likes: '',
  comments: '',
  createPostHeader: '',
  createPostPlaceholder: '',
  addPhoto: '',
  takePhoto: '',
  notificationsHeader: '',
  forumHeader: '',
  setLocationHeader: '',
  searchLocationPlaceholder: '',
  locateMeButton: '',
  selectArea: '',
  searchAreaPlaceholder: '',
  addAreaButton: '',
  shareItemOfType: '',
  foodItemDetailsHeader: '',
  uploadPhotoText: '',
  addButton: '',
  uploadPhotoNote: '',
  foodName: '',
  foodDescription: '',
  foodPickupTimePlaceholder: '',
  pricePlaceholder: '',
  freeItem: '',
  postButton: '',
  foodPostConfirmationText: '',
  nonFoodItemDetailsHeader: '',
  itemName: '',
  categoryTitle: '',
  categoryHobbiesAndSports: '',
  categoryClothes: '',
  categoryAutomotive: '',
  categoryToy: '',
  itemDescription: '',
  itemPickupTime: '',
  itemPickupTimePlaceholder: '',
  itemPostConfirmationText: '',
  pickupItemTime: '',
  pickupItemLocation: '',
  followButton: '',
  viewProfileButton: '',
  reviewsTitle: '',
  viewAllButton: '',
  reportPostButton: '',
  chatButton: '',
  chatInputPlaceholder: '',
  markAsSoldButton: '',
  buyersListText: '',
  continueButton: '',
  rateTitle: '',
  successConfirmationTitle: '',
  rateBuyerText: '',
  feedbackQuestion: '',
  feedbackCODFriendly: '',
  feedbackFastResponse: '',
  feedbackOnTime: '',
  commentText: '',
  commentPlaceholder: '',
  laterButton: '',
  offersPostedCount: '',
  closedOffersPostedCount: '',
  offersPostedList: '',
  closedOffersPostedList: '',
  seeReviewsButton: '',
  allTitle: '',
  reviewsFromBuyers: '',
  reviewsFromSellers: '',
  chatHeader: '',
  buyersListMessages: '',
  sellersListMessages: '',
  markAsSoldText: '',
  markSoldConfirmationText: '',
  yesButton: '',
  reportHeader: '',
  reportQuestionText: '',
  reportInappropriatePosts: '',
  reportSuspiciousBehavior: '',
  reportProblemsMeeting: '',
  reportOtherPlaceholder: '',
  reportButton: '',
  reportConfirmationMessage: '',
  usersOffersTitle: '',
  usersOrdersTitle: '',
  savedOrdersList: '',
  addToCart: '장바구니에 담기',
  removeFromCart: '장바구니에서 빼기',
  original: '할인 전 가격',
  salePrice: '할인 금액',
  offerDetailDiscount: '할인율',
  storeCart: '장바구니',
  totalPrice: '총 결제금액',
  orderSummary: '주문내역 요약',
  addMoreItems: '메뉴 추가하기',
  itemsBelowAreSoldOut: '품절된 상품입니다',
  subtotal: '총 주문금액',
  adminFee: '서비스 요금',
  minimumOrder: '최소주문금액은 {{0}}입니다',
  productLimitWarning: 'Only {{0}} {{1}}are available',
  quantity: '수량',
  branchStoresTitle: '',
  categoryRestaurant: '',
  categoryCafe: '',
  categoryHotel: '',
  recentlyAddedStoresTitle: '',
  navigationOrders: '',
  categoryWholesaler: '',
  categoryBakery: '',
  categoryStreetVendor: '',
  categoryVegetablesFruits: '',
  categoryFishery: '',
  searchHeaderPlaceholder: '',
  exploreRestaurantsSearchPlaceholder: '',
  promotionsTitle: '',
  recommendedRestaurantsTitle: '',
  sortByVariety: '',
  sortByRating: '',
  selectedBranchTitle: '',
  foodSafetyButton: '',
  todaysMenuTitle: '',
  menuItemsCount: '',
  storeInformationText: '',
  goToCartButton: '',
  ordersCount: '',
  totalText: '',
  addToCartButton: '',
  messageStoreButton: '',
  foodSafetyTitle: '',
  foodSafetyText: '',
  storeInformationTitle: '',
  cartTitle: '',
  addAnotherOrderTitle: '',
  shippingMethodTitle: '',
  byMotorcycle: '',
  changeButton: '',
  paymentMethodTitle: '',
  byCash: '',
  byCreditCard: '',
  byOVOCash: '',
  messageButton: '',
  selectShippingMethod: '',
  bySelfPickup: '',
  byBicycle: '',
  byCar: '',
  deliveredByTitle: '',
  orderStatusTitle: '',
  statusBeingOrdered: '',
  statusOnTheWay: '',
  statusArrived: '',
  orderNoteTitle: '',
  motocycleShippingCost: '',
  paymentMethodText: '',
  orderReceivedText: '',
  orderReceivedSwipe: '',
  feedbackFriendly: '',
  pickupInstructionsNote1: '',
  remindMeButton: '',
  seeMapButton: '',
  cancelOrderButton: '',
  pickupInstructionsNote2: '',
  remainingPickupTime: '',
  confirmationSwipe: '',
  pickupInstructionsNote3: '',
  feedbackFriendlyStaff: '',
  feedbackGoodProduct: '',
  feedbackFixedPrices: '',
  submitButton: '',
  orderListTitle: '',
  seeOrderNote: '',
  historyTitle: '',
  seeMyReview: '',
  storeMapTitle: '',
  searchStorePlaceholder: '',
  callOutTitle: '',
  storesFoundListTitle: '',
  selectVisibleStores: '',
  notificationsDelete: '',
  arrayOfMonths: '',
  timeAgo: '',
  isSelling: '',
  postedTimeAgo: '',
  pickupBeforeTime: '',
  memberSinceTime: '',
  hoursTitle: '',
  daysTitle: '',
  cartBuyNow: '바로 구매',
  receiptCode: '영수증 번호',
  numberOfBranches: '',
  storeOpenHours: '',
  branchesNearbyCount: '',
  availableItemCount: '',
  notLoggedInTitle: '로그인',
  updateAppPrompt: '계속 이용하려면 업데이트를 해주세요.',
  newVersionAvailable: '새로운 버전이 업데이트 되었습니다.',
  updateText: '업데이트',
  skipText: '건너뛰기'
}

const indonesianSimpleTranslations: {[k in SimpleKey]: string} = {
  whatsappSharer: 'Chat via WhatsApp untuk mengambil item',
  free: 'GRATIS',
  regionPickerTitle: 'Pilih negara kamu dong!',
  indonesiaRegion: 'Indonesia',
  koreaRegion: 'Korea Selatan',
  linkSNSFacebook: 'https://www.facebook.com/damogoindonesia/',
  linkSNSInstagram: 'https://instagram.com/damogo_id',
  linkWAMe: 'https://wa.me/6281317561379',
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
  alertLoginToContinueTitle: 'Login dulu buat lanjut',
  alertLoginToContinueText: 'Login dulu  untuk menggunakan fitur ini.',
  alertServerErrorTitle: 'Maaf!',
  alertServerErrorText:
    'Yah, ada kesalahan teknis di server kami. Coba yaa bentar lagi!',
  alertBadLinkingTitle: 'Link',
  alertBadLinkingText: '{{0}}',
  emailLoginEmail: 'Email',
  emailLoginPassword: 'Kata sandi',
  placeholderFullName: 'Nama lengkap',
  placeholderPhone: 'ex. ',
  placeholderPhoneVerification: 'Kode verifikasi',
  placeholderEmail: 'damogo@co.kr',
  emailLoginPasswordPlaceholder: 'Masukkan minimum 8 karakter ya',
  signupAgreeTerms:
    'Saya telah membaca dan setuju terhadap Kebijakan Penggunaan yang berlaku.',
  signupAgreePrivacy:
    'Saya telah membaca dan setuju terhadap Kebijakan Privasi.',
  signupCheckTitle: 'Cek deh!',
  signupCheckPasswordTitle: 'Cek kata sandi',
  signupCheckAgreementsTitle: 'Cek dokumen persetujuan',
  signupPasswordLength: 'Kata sandi yang diinput minimum 8 karakter .',
  signupPasswordMismatch: 'Yah kata sandinya ga sama ☹',
  signupMustAgree:
    'Kamu harus setuju terhadap Kebijakan Penggunaan dan Kebijakan Privasi untuk membuka akun baru.',
  signupFailureTitle: 'YAH ERROR ☹',
  signupFailureText: 'Kayaknya ada error deh ☹. Coba lagi ya .',
  forgotPassword: 'Lupa kata sandi?',
  buttonSignin: 'MASUK',
  buttonCreateAccount: 'BUAT AKUN BARU',
  privacyPolicy: 'Kebijakan Privasi kami',
  phoneLoginAgreement:
    'Dengan membuat akun baru di DamoGO, kamu menyetujui terhadap _Kebijakan penggunaan=terms_ dan _Kebijakan Privasi kami=privacy_',
  signupWith: 'Daftar dengan',
  phoneLoginSendOTP: 'Konfirmasi',
  phoneLoginResendOTP: 'Kirim ulang',
  verifyPhonePlease: 'Verifikasi dulu nomor hape kamu ya',
  wrongPhoneNumber: 'Pastikan nomor hape yang kamu masukkan benar deh!',
  viewWithoutLogin: 'Lihat dulu tanpa daftar',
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
  phoneLoginHeader: 'Mau rescue\napa kamu \nhari ini?',
  phoneLoginDescription:
    '_Daftar=bold_ dulu yuk sebagai _#rekandamogo=bold=color_',
  phoneLoginCountryPlaceholder: 'Cari negara berdasarkan nama atau kode nomor',
  alertEmptyEmail: 'Masukkan alamat email kamu ya!',
  alertContactUs:
    'Ada masalah ya ? Cus hubungi kita langsung di cs@damogo.co.kr!',
  contactUs: 'Kontak kami',
  alertSentEmail: 'Email berhasil terkirim!',
  alertSentEmailText: 'Cek inbox email kamu ya!',
  alertErrorEmail: 'Yaaah,, error  :( Coba lagi yuk!',
  damogoPlusDescription:
    'Punya barang ga terpakai numpuk di gudang atau kamar kamu? Daripada kamu buang, mending dibagi atau dijual lagi yuk!',
  damogoDescription:
    'Makan hemat dan murah dari restoran, toko roti, kelontong, dan hotel dengan diskon hingga 90%! Wih serbu cuy!',
  slideOneTitle: "There's so much love \nin our community!",
  slideOneText:
    'Kami percaya banyak orang baik di sekitar kita. \nYuk, tularkan _#semangatberbagi=color_ \nbersama DamoGO.',
  slideTwoTitle: 'Temukan restoran \nfavoritmu!',
  slideTwoText:
    'Pilih makanan di restoran yang kamu suka, \ndan pick up di jam yang telah ditentukan.',
  slideThreeTitle: 'Terhubung langsung dengan \norang-orang di sekitarmu!',
  slideThreeText:
    'Punya barang bekas? makanan yang berlebih? \nBagi atau jual deh melalui aplikasi kami.',
  slideDone: 'Selesai',
  drawerItemProfile: 'Profil',
  drawerItemSettings: 'Pengaturan',
  drawerItemCustomerSupport: 'Customer Support',
  drawerItemHowToUse: 'Panduan menggunakan app?',
  drawerItemFaq: 'FAQ',
  drawerItemTermsConditions: 'Kebijakan Penggunaan',
  drawerItemSignOut: 'Keluar',
  drawerItemAbout: 'Tentang DamoGO',
  drawerItemShare: 'Bagi kita ke temen kamu!',
  shareAppMessage:
    'Eh sob coba deh cek app ini untuk berbagi ke sesama DAN reduce food waste bareng-bareng! \n{{0}}',
  drawerGuestName: 'Guest',
  drawerGuestEmail: 'Masuk atau buat akun baru !',
  drawerSNSTitle: 'Temui kami disini \njuga :',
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
  alertBuyProblemTitle: 'Yah ada masalah dengan pembayaran ☹ hiks',
  alertBuyProblemText:
    'Ada masalah saat memproses pembayaran kamu deh. Tolong coba lagi yaa.',
  placeholderName: 'Nama',
  buttonSaveProfile: 'SIMPAN PROFIL',
  alertChangesMadeTitle: 'Simpan perubahan?',
  alertChangesMadeText:
    'Perubahan berhasil. kamu yakin ingin kembali ke menu sebelumnya?',
  alertProfileSavedTitle: 'Profil tersimpan',
  alertProfileSavedText: 'Data kamu sudah berhasil tersimpan!',
  alertNoChangesTitle: 'Tidak ada perubahan',
  alertNoChangesText: 'Tidak ada yang diubah :/.',
  popupTitleSelectImage: 'Pilih foto',
  signOutConfirmTitle: 'Keluar?',
  signOutConfirmText: 'kamu yakin ingin keluar?',
  signOutOK: 'KELUAR',
  storePickup: 'Pick up',
  storeOffers: 'Offers',
  storeDistance: 'km',
  itemsAvailable: 'tersedia',
  overlaySoldOut: 'SOLD OUT',
  emptyOffersList:
    'Tidak ada restoran tersedia dengan filter yang kamu set deh huhu ☹.',
  storeNoOffersList:
    'Tidak ada offer tersedia – yu follow restoran ini aja, jaga-jaga pas mereka upload item baru!',
  follow: 'Follow',
  following: 'Mengikuti',
  donateGoods: 'Respons kami terhadap pandemi Corona',
  allReceiptsHeader: 'Semua histori pembayaran',
  purchasedDate: 'Tanggal Penjualan',
  reservedDate: 'Tanggal pemesanan',
  allReceiptsNoItemsText:
    'Tidak ada penjualan tercatat . Saat melakukan pembelian, nota pembayaran kamu akan muncul disini.',
  notLoggedInReceiptsText: 'Masuk dulu untuk melihat nota pembayaran!',
  qrModalTitle: 'Scan kode QR',
  qrModalText:
    'Tunjukkan kode QR di bawah ini kepada pemilik gerai untuk mengambil itemnya ya.',
  ratingModalTitle: 'Rating',
  ratingModalText: 'Gimana pengalaman kamu dengan gerai ini? Tolong di rate ya',
  filterModalTitle: 'Filter',
  filterModalShowOnly: 'Hanya perlihatkan',
  filterModalShowOnlyAvailable: 'Lihat gerai yang menyediakan item',
  filterModalShowClosestToMe: 'Lihat gerai terdekat',
  buttonReset: 'ATUR ULANG',
  buttonConfirm: 'KONFIRMASI',
  notificationModalTitle: 'Notifikasi pick up',
  notificationModalText: 'Set waktu untuk mendapatkan notifikasi pick up',
  permissionModalTitle:
    'Biar DamoGO makin manteb, kita butuh aktifin fitur ini',
  permissionModalLocation:
    'Nyalakan lokasi biar kamu tau kalau ada makanan enak yang muncul tiba-tiba',
  permissionModalNotifications:
    'Dapatkan notifikasi realtime saat restoran upload item baru!',
  permissionModalLater: 'Bisa dirubah nanti juga kok !',
  permissionModalButton: 'Simpan',
  allFavoritesNoItemsText:
    'Tambahkan sebagai gerai favorit kamu dengan klik tombol hati di profil mereka deh! Dapatkan notifikasi langsung sewaktu mereka upload item baru!',
  notLoggedInFavoritesText: 'Masuk untuk menambah restoran favorit disini!',
  customSettingTabLabel: 'Pengaturan Custom',
  nearestStoreTabLabel: 'Gerai terdekat',
  notificationsPickedupTitle: 'Makasih !',
  notificationsPickedupText: 'Makasih sudah ambil pemesanannya !',
  notificationsReviewButton: 'REVIEW',
  notificationsCancelledText:
    'Mohon maaf, tapi order kamu sudah di cancel oleh pemilik gerai.',
  notificationsNewOfferTitle: 'Offer baru!',
  notificationsNewOfferText: '{{0}} baru aja upload item baru nih!',
  notificationsNewOfferButton: 'CEK TOKO',
  settingsNotificationsTitle: 'NOTIFIKASI',
  settingsNotificationsEnable:
    'Nyalakan notifikasi untuk mendapatkan pemberitahuan item baru',
  settingsDeleteUser: 'Hapus akun',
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
  customerSupportText:
    'Untuk mendapatkan bantuan, langsung saja hubungi tim kami di:',
  reminderAlertTitle: 'Pemberitahuan dari DamoGO!',
  reminderAlertText: 'Jangan lupa ambil pemesanannya ',
  updateDescriptionPrefix: ' Changes: ',
  updateMandatoryContinueButtonLabel: 'Lanjutkan',
  updateMandatoryUpdateMessage: 'Ada update baru yang harus di install nih.',
  updateOptionalIgnoreButtonLabel: 'Abaikan',
  updateOptionalInstallButtonLabel: 'Install',
  updateOptionalUpdateMessage:
    'Update baru berhasil ditemukan. Install aja yuk!',
  updateTitle: 'Ada update manteb nih!',
  toastMessageInstall:
    'Tolong install {{0}} fitur ini untuk melanjutkan akses!',
  actionSheetKakaoMap: 'KakaoMap',
  actionSheetNaverMap: 'NAVER Map',
  actionSheetTMap: 'T Map',
  actionSheetGoogleMap: 'Google Maps',
  Today: 'Hari ini',
  Tomorrow: 'Besok',
  now: 'Sekarang',
  timeIntervalSeparator: ' - ',
  signUpHeader: 'Daftar',
  signUpDescription:
    'Kamu bisa mulai memesan dan follow toko yang kamu suka setelah daftar akun baru ya',
  signUpNamePlaceholder: 'Kim Bambang',
  signupButtonText: 'Daftar dan masuk ke app',
  signUpCheckFullName: 'Nama ga bisa kosong ☹',
  signUpCheckEmail: 'Tolong masukkan email yang valid ',
  discoverTab: 'Jelajahi',
  listTab: 'List',
  mapTab: 'Peta',
  likeTab: 'Favorit',
  purchaseTab: 'Histori',
  moreTitle: 'Lainnya',
  searchPlaceholder: 'Cari berdasar nama restoran atau item',
  phoneLoginOption: 'Nomor handphone',
  loginTitle: 'Masuk',
  loginWithFacebookTitle: 'Masuk dengan Facebook',
  loginWithGoogleTitle: 'Masuk dengan Google',
  or: 'Atau',
  HomeScreenTitle: 'Yuk mulai rescue!',
  HomeScreenSubTitle: 'Pilih salah satu layanan yang terdapat di DamoGO',
  HomeScreenForum: 'Forum DamoGO',
  HomeScreenNews: 'Berita DamoGO',
  getForFree: 'Dapatkan Secara Gratis',
  waitingForPaymentConfirmation: 'Menunggu konfirmasi pembayaran',
  locationTitle: 'Lokasi saat ini',
  currentAddress: 'Kec. Mertoyudan, Magelang',
  selectCategory: 'Pilih kategori',
  backTitle: 'Kembali',
  categoryFood: 'Makanan',
  categoryNonFood: 'Bukan Makanan',
  damogoForum: 'Forum DamoGO',
  damogoNews: 'Berita DamoGO',
  categoryCosmetics: 'Kosmetik',
  categoryElectronics: 'Elektronik',
  categoryFurniture: 'Furnitur',
  categoryEducation: 'Buku/Majalah',
  selectedCosmetics: 'Select Cosmetic',
  selectedElectronics: 'Pilihan elektronik',
  selectedBooks: 'Buku',
  sortByNewest: 'Terbaru',
  sortByNearest: 'Terdekat',
  sortByCheapest: 'Termurah',
  sortByFavorites: 'Terfavorit',
  maxLocationDistance: 'Maksimal jarak lokasi',
  buttonApply: 'Terapkan',
  sortByTitle: 'Urutkan berdasarkan',
  viewStyle: 'Gaya pencarian',
  priceTitle: 'Harga',
  posts: 'Postingan',
  followers: 'Pengikut',
  editProfile: 'Edit Profil',
  selectLanguage: 'Pilihan bahasa',
  shareDamogo: 'Bagikan tentang DamoGO',
  help: 'Bantuan',
  security: 'Keamanan',
  aboutUs: 'Tentang kami',
  deleteAccount: 'Hapus akun',
  deleteAccountWarning:
    'Jika anda menghapus akun DamoGO anda, makasemua data dan riwayat yang tersimpan pada sistemakan terhapus secara permanen.',
  deleteAccountConfirmation: 'Apakah anda yakin akan menghapus akun?',
  profileNamePlaceholder: 'Ubah nama anda',
  categoryCommunity: 'Komunitas',
  likes: 'suka',
  comments: 'komentar',
  createPostHeader: 'Buat Postingan',
  createPostPlaceholder: 'Apa yang kamu pikirkan?',
  addPhoto: 'Tambahkan foto',
  takePhoto: 'Ambil foto',
  notificationsHeader: 'Notifikasi',
  forumHeader: 'Forum',
  setLocationHeader: 'Atur Jarak Lokasi',
  searchLocationPlaceholder: 'Cari alamat atau lokasi anda',
  locateMeButton: 'Lokasi saya saat ini',
  selectArea: 'Pilih area {{0}} kamu',
  searchAreaPlaceholder: 'Cari nama batas lokasi',
  addAreaButton: 'Tambah area',
  shareItemOfType: 'Pilih jenis barang apa yang akan dibagi:',
  foodItemDetailsHeader: 'Detail Makanan',
  uploadPhotoText: 'Kamu harus mengunggah foto',
  addButton: 'Tambah',
  uploadPhotoNote: '* Wajib posting minimal 1 foto',
  foodName: 'Judul makanan',
  foodDescription: 'Contoh: Saya memasak dengan porsi banyak',
  foodPickupTimePlaceholder: 'Contoh: Hari ini jam 3 sore',
  pricePlaceholder: 'Masukkan harga (Rp)',
  freeItem: 'Gratis',
  postButton: 'POSTING',
  foodPostConfirmationText: 'Makanan anda sudah tayang \ndi DamoGO',
  nonFoodItemDetailsHeader: 'Detail Barang',
  itemName: 'Judul barang',
  categoryTitle: 'Kategori',
  categoryHobbiesAndSports: 'Hobi & \nOlahraga',
  categoryClothes: 'Pakaian',
  categoryAutomotive: 'Otomotif',
  categoryToy: 'Mainan',
  itemDescription: 'Deskripsi',
  itemPickupTime: 'Waktu penjemputan',
  itemPickupTimePlaceholder: 'Contoh: Diambil sebelum tanggal dan jam',
  itemPostConfirmationText: 'Barang anda sudah tayang \ndi DamoGO',
  pickupItemTime: 'Waktu pengambilan',
  pickupItemLocation: 'Lokasi penjual',
  followButton: 'Ikuti',
  viewProfileButton: 'Lihat Profil',
  reviewsTitle: 'Ulasan',
  viewAllButton: 'Lihat semua',
  reportPostButton: 'Laporkan postingan Ini',
  chatButton: 'Mengobrol',
  chatInputPlaceholder: 'Ketik Pesan...',
  markAsSoldButton: 'Tandai telah terjual',
  buyersListText: 'Siapa yang membeli barang anda?',
  continueButton: 'LANJUT',
  rateTitle: 'Beri Ulasan',
  successConfirmationTitle: 'Sukses diterima',
  rateBuyerText: 'Beri rating pada',
  feedbackQuestion: 'Apa saja yang kamu sukai?',
  feedbackCODFriendly: 'COD Ramah',
  feedbackFastResponse: 'Respon cepat',
  feedbackOnTime: 'Tepat Waktu',
  commentText: 'Beri komentar',
  commentPlaceholder: 'Ketikkan komentar disini...',
  laterButton: 'Beri nanti',
  offersPostedCount: 'Diposting',
  closedOffersPostedCount: 'Diberikan/Terjual',
  offersPostedList: 'Daftar barang',
  closedOffersPostedList: 'Sudah diambil',
  seeReviewsButton: 'Lihat ulasan',
  allTitle: 'Semua',
  reviewsFromBuyers: 'Dari Pembeli',
  reviewsFromSellers: 'Dari Penjual',
  chatHeader: 'Obrolan',
  buyersListMessages: 'Pembeli',
  sellersListMessages: 'Penjual',
  markAsSoldText: 'Tandai diambil',
  markSoldConfirmationText:
    'Apakah anda sudah bertemu dengan\nPembeli ini dan barang anda sudah\nditerima oleh Pembeli ini?',
  yesButton: 'Ya',
  reportHeader: 'Pelaporan',
  reportQuestionText: 'Mengapa anda ingin melaporkan pengguna ini?',
  reportInappropriatePosts: 'Postingan yang tidak pantas',
  reportSuspiciousBehavior: 'Perilaku mencurigakan',
  reportProblemsMeeting: 'Bermasalah ketika bertemu',
  reportOtherPlaceholder: 'Ketikkan disini ...',
  reportButton: 'Laporkan',
  reportConfirmationMessage: 'Laporan anda sudah \nkami terima',
  usersOffersTitle: 'Barangmu',
  usersOrdersTitle: 'Pesananmu',
  savedOrdersList: 'Disimpan',
  addToCart: '+ Keranjang',
  removeFromCart: 'Hapus dari keranjang',
  original: 'Original',
  salePrice: 'Harga Diskon',
  offerDetailDiscount: 'Diskon',
  storeCart: 'Keranjang Pemesanan',
  totalPrice: 'Total Pembayaran',
  orderSummary: 'Detail pemesanan',
  addMoreItems: 'Tambah pesanan',
  itemsBelowAreSoldOut: 'Item di bawah ini sudah sold out',
  subtotal: 'Jumlah',
  adminFee: 'Biaya admin',
  minimumOrder: 'Order minimum {{0}}',
  productLimitWarning: 'Only {{0}} {{1}}are available',
  quantity: 'Kuantitas',
  branchStoresTitle: 'Cabang Toko',
  categoryRestaurant: 'Restoran',
  categoryCafe: 'Cafe',
  categoryHotel: 'Hotel',
  recentlyAddedStoresTitle: 'Baru aja bergabung nih!',
  navigationOrders: 'Pesanan',
  categoryWholesaler: 'Grosir',
  categoryBakery: 'Toko Roti',
  categoryStreetVendor: 'Kaki Lima',
  categoryVegetablesFruits: 'Buah Sayur',
  categoryFishery: 'Perikanan',
  searchHeaderPlaceholder: 'Hari ini mau makan apa?',
  exploreRestaurantsSearchPlaceholder: 'Restoran apa yang kamu cari?',
  promotionsTitle: 'Promo termurah!',
  recommendedRestaurantsTitle: 'Rekomendasi restoran',
  sortByVariety: 'Menu terbanyak',
  sortByRating: 'Rating tertinggi',
  selectedBranchTitle: 'Pilih cabang toko',
  foodSafetyButton: 'Keamanan makanan',
  todaysMenuTitle: 'Menu hari ini',
  menuItemsCount: '{{0}} Menu',
  storeInformationText: 'Informasi Toko',
  goToCartButton: 'Lihat keranjang',
  ordersCount: '{{0}} Pesanan',
  totalText: 'Total',
  addToCartButton: 'Pesan langsung',
  messageStoreButton: 'Taruh dalam keranjang',
  foodSafetyTitle: 'Informasi Keamanan Makanan',
  foodSafetyText:
    "[ 'Makanan harus dimakan atau didinginkan segera', 'Makanan harus didinginkan pada suhu 4 derajat \nCelcius atau lebih rendah', 'Panaskan kembali makanan hingga di atas 75 derajat \nCelcius sebelum memakannya', 'Panaskan kembali sup, saus, gravies, kari sampai mendidih', 'Makanan harus dimakan atau didinginkan segera', 'Makanan harus didinginkan pada suhu 4 derajat \nCelcius atau lebih rendah', 'Panaskan kembali makanan hingga di atas 75 derajat \nCelcius sebelum memakannya', 'Panaskan kembali sup, saus, gravies, kari sampai mendidih' ]",
  storeInformationTitle: 'Informasi',
  cartTitle: 'Keranjang',
  addAnotherOrderTitle: 'Tambah pesanan',
  shippingMethodTitle: 'Metode pengiriman',
  byMotorcycle: 'Sepeda motor',
  changeButton: 'Ganti',
  paymentMethodTitle: 'Metode pembayaran',
  byCash: 'Tunai',
  byCreditCard: 'Kartu kredit',
  byOVOCash: 'OVO Cash',
  messageButton: 'Pesan',
  selectShippingMethod: 'Pilih metode pengiriman',
  bySelfPickup: 'Ambil sendiri',
  byBicycle: 'Sepeda',
  byCar: 'Mobil',
  deliveredByTitle: 'Diantar oleh',
  orderStatusTitle: 'Status pesanan',
  statusBeingOrdered: 'Sedang \ndipesan',
  statusOnTheWay: 'Dalam \nperjalanan',
  statusArrived: 'Sampai \ntujuan',
  orderNoteTitle: 'Nota pesanan',
  motocycleShippingCost: 'Ongkir sepeda motor',
  paymentMethodText: 'Pembayaran',
  orderReceivedText:
    'Jika anda sudah menerima barang, harap konfirmasi pesanan Anda',
  orderReceivedSwipe: 'Swipe kanan untuk Konfirmasi',
  feedbackFriendly: 'Ramah',
  pickupInstructionsNote1:
    'Tunjukkan nota pembayaran ini setelah sampai ke gerai sewaktu pick up ya!',
  remindMeButton: 'Ingatkan saya',
  seeMapButton: 'Lihat Peta',
  cancelOrderButton: 'BATALKAN PESANAN',
  pickupInstructionsNote2: 'Ambil di toko dan konfirmasi pesanan Anda',
  remainingPickupTime: 'Sisa waktu penjemputan',
  confirmationSwipe: 'Swipe kanan untuk \nKonfirmasi',
  pickupInstructionsNote3: 'Hanya staf toko yang dapat mengonfirmasi',
  feedbackFriendlyStaff: 'Staf Ramah',
  feedbackGoodProduct: 'Produk bagus',
  feedbackFixedPrices: 'Harga Pas',
  submitButton: 'Kirim',
  orderListTitle: 'Daftar Pesanan',
  seeOrderNote: 'Lihat Nota',
  historyTitle: 'Riwayat',
  seeMyReview: 'Lihat ulasan saya',
  storeMapTitle: 'Peta Toko',
  searchStorePlaceholder: 'Cari alamat atau lokasi',
  callOutTitle: 'Toko Ganda',
  storesFoundListTitle: 'Toko yang ditemukan',
  selectVisibleStores: 'Pilih toko apa saja yang terlihat',
  notificationsDelete: 'Bersihkan',
  arrayOfMonths:
    '[Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember]',
  timeAgo: '{{0}} {{1}} yang lalu',
  isSelling: '{{0}} menjual',
  postedTimeAgo: 'Ditambahkan {{0}} jam yang lalu',
  pickupBeforeTime: 'Hari ini sebelum jam {{0}} sore',
  memberSinceTime: 'Anggota sejak {{0}}{{1}}{{2}}',
  hoursTitle: 'jam',
  daysTitle: 'hari',
  cartBuyNow: 'Beli Langsung',
  receiptCode: 'Nota pembayaran',
  numberOfBranches: '{{0}} Toko',
  storeOpenHours: 'Sekarang - {{0}}',
  branchesNearbyCount: '{{0}} cabang didekatmu',
  availableItemCount: '{{0}} tersedia',
  notLoggedInTitle: 'Login',
  updateAppPrompt: 'Update dulu yuk appnya :)',
  newVersionAvailable: 'Versi baru telah tersedia',
  updateText: 'Update',
  skipText: 'Lewati'
}
const lang: {
  [l in SupportedLanguage]: {[k in SimpleKey]: string} & {
    unitOptions: {[u in UnitOptions]: string}
  } & {[k in ArrayKey]: string[]} & {filterOption: {[t in StoreType]: string}}
} = {
  en: {
    ...enSimpleTranslations,
    filterOption: {
      REST: 'RESTAURANT',
      GROC: 'GROCERY',
      COFF: 'COFFEE',
      BAKE: 'BAKERY',
      SHAR: 'SHARER',
      FARM: 'FARM'
    },
    unitOptions: {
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
    dayOfTheWeek: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    now: 'Now',
    timeIntervalSeparator: ' - ',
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
    phoneLoginOption: 'Enter mobile number',
    loginTitle: 'Submit',
    loginWithFacebookTitle: 'Login with Facebook',
    loginWithGoogleTitle: 'Login with Google',
    or: 'Or',
    HomeScreenTitle: "Let's Start Rescuing!",
    HomeScreenSubTitle: 'Choose our services below',
    HomeScreenForum: 'DamoGO Forum',
    HomeScreenNews: 'DamoGO News',
    getForFree: 'GET FOR FREE',
    updateForIndonesianPayment: '',
    waitingForPaymentConfirmation: 'Waiting for payment confirmation',
    // DamogoPlus
    damogoPlusMapTitle: 'Atur Jarak Lokasi',
    locateMe: 'Lokasi saya saat ini',
    currentLocation: 'Lokasi saat ini',
    locationTitle: '',
    currentAddress: '',
    selectCategory: '',
    backTitle: '',
    categoryFood: '',
    categoryNonFood: '',
    damogoForum: 'DamoGO Forum',
    damogoNews: 'DamoGO News',
    categoryCosmetics: '',
    categoryElectronics: '',
    categoryFurniture: '',
    categoryEducation: '',
    selectedCosmetics: 'Select Cosmetic',
    selectedElectronics: '',
    selectedBooks: 'Book',
    sortByNewest: '',
    sortByNearest: '',
    sortByCheapest: '',
    sortByFavorites: '',
    maxLocationDistance: '',
    buttonApply: '',
    sortByTitle: '',
    viewStyle: '',
    priceTitle: '',
    posts: '',
    followers: '',
    editProfile: '',
    selectLanguage: '',
    shareDamogo: '',
    help: '',
    security: '',
    aboutUs: '',
    deleteAccount: '',
    deleteAccountWarning: '',
    deleteAccountConfirmation: '',
    profileNamePlaceholder: '',
    categoryCommunity: '',
    likes: '',
    comments: '',
    createPostHeader: '',
    createPostPlaceholder: '',
    addPhoto: '',
    takePhoto: '',
    notificationsHeader: '',
    forumHeader: 'Forum',
    setLocationHeader: '',
    searchLocationPlaceholder: '',
    locateMeButton: '',
    selectArea: '',
    searchAreaPlaceholder: '',
    addAreaButton: '',
    shareItemOfType: '',
    foodItemDetailsHeader: '',
    uploadPhotoText: '',
    addButton: '',
    uploadPhotoNote: '',
    foodName: '',
    foodDescription: '',
    foodPickupTimePlaceholder: '',
    pricePlaceholder: '',
    freeItem: '',
    postButton: '',
    foodPostConfirmationText: '',
    nonFoodItemDetailsHeader: '',
    itemName: '',
    categoryTitle: '',
    categoryHobbiesAndSports: '',
    categoryClothes: '',
    categoryAutomotive: '',
    categoryToy: '',
    itemDescription: '',
    itemPickupTime: '',
    itemPickupTimePlaceholder: '',
    itemPostConfirmationText: '',
    pickupItemTime: '',
    pickupItemLocation: '',
    followButton: '',
    viewProfileButton: '',
    reviewsTitle: '',
    viewAllButton: '',
    reportPostButton: '',
    chatButton: '',
    chatInputPlaceholder: '',
    markAsSoldButton: '',
    buyersListText: '',
    continueButton: '',
    rateTitle: '',
    successConfirmationTitle: '',
    rateBuyerText: '',
    feedbackQuestion: '',
    feedbackCODFriendly: '',
    feedbackFastResponse: '',
    feedbackOnTime: '',
    commentText: '',
    commentPlaceholder: '',
    laterButton: '',
    offersPostedCount: '',
    closedOffersPostedCount: '',
    offersPostedList: '',
    closedOffersPostedList: '',
    seeReviewsButton: '',
    allTitle: '',
    reviewsFromBuyers: '',
    reviewsFromSellers: '',
    chatHeader: '',
    buyersListMessages: '',
    sellersListMessages: '',
    markAsSoldText: '',
    markSoldConfirmationText: '',
    yesButton: '',
    reportHeader: '',
    reportQuestionText: '',
    reportInappropriatePosts: '',
    reportSuspiciousBehavior: '',
    reportProblemsMeeting: '',
    reportOtherPlaceholder: '',
    reportButton: '',
    reportConfirmationMessage: '',
    usersOffersTitle: '',
    usersOrdersTitle: '',
    savedOrdersList: '',
    addToCart: 'Add to cart',
    removeFromCart: 'Remove from Cart',
    original: 'Original',
    salePrice: 'Sale Price',
    offerDetailDiscount: 'Discount',
    storeCart: 'Store Cart',
    totalPrice: 'Total Price',
    orderSummary: 'Order summary',
    addMoreItems: 'Add more items',
    itemsBelowAreSoldOut: 'Items below are sold out',
    subtotal: 'Subtotal',
    adminFee: 'Admin Fee',
    productLimitWarning: 'Only {{0}} {{1}}are available',
    quantity: 'Quantity',
    branchStoresTitle: '',
    categoryRestaurant: '',
    categoryCafe: '',
    categoryHotel: '',
    recentlyAddedStoresTitle: '',
    navigationOrders: '',
    categoryWholesaler: '',
    categoryBakery: '',
    categoryStreetVendor: '',
    categoryVegetablesFruits: '',
    categoryFishery: '',
    searchHeaderPlaceholder: '',
    exploreRestaurantsSearchPlaceholder: '',
    promotionsTitle: '',
    recommendedRestaurantsTitle: '',
    sortByVariety: '',
    sortByRating: '',
    selectedBranchTitle: '',
    foodSafetyButton: '',
    todaysMenuTitle: '',
    menuItemsCount: '',
    storeInformationText: '',
    goToCartButton: '',
    ordersCount: '',
    totalText: '',
    addToCartButton: '',
    messageStoreButton: '',
    foodSafetyTitle: '',
    foodSafetyText: '',
    storeInformationTitle: '',
    cartTitle: '',
    addAnotherOrderTitle: '',
    shippingMethodTitle: '',
    byMotorcycle: '',
    changeButton: '',
    paymentMethodTitle: '',
    byCash: '',
    byCreditCard: '',
    byOVOCash: '',
    messageButton: '',
    selectShippingMethod: '',
    bySelfPickup: '',
    byBicycle: '',
    byCar: '',
    deliveredByTitle: '',
    orderStatusTitle: '',
    statusBeingOrdered: '',
    statusOnTheWay: '',
    statusArrived: '',
    orderNoteTitle: '',
    motocycleShippingCost: '',
    paymentMethodText: '',
    orderReceivedText: '',
    orderReceivedSwipe: '',
    feedbackFriendly: '',
    pickupInstructionsNote1: '',
    remindMeButton: '',
    seeMapButton: '',
    cancelOrderButton: '',
    pickupInstructionsNote2: '',
    remainingPickupTime: '',
    confirmationSwipe: '',
    pickupInstructionsNote3: '',
    feedbackFriendlyStaff: '',
    feedbackGoodProduct: '',
    feedbackFixedPrices: '',
    submitButton: '',
    orderListTitle: '',
    seeOrderNote: '',
    historyTitle: '',
    seeMyReview: '',
    storeMapTitle: '',
    searchStorePlaceholder: '',
    callOutTitle: '',
    storesFoundListTitle: '',
    selectVisibleStores: '',
    notificationsDelete: '',
    arrayOfMonths: '',
    timeAgo: '',
    isSelling: '',
    postedTimeAgo: '',
    pickupBeforeTime: '',
    memberSinceTime: '',
    hoursTitle: '',
    daysTitle: '',
    cartBuyNow: 'Buy now',
    receiptCode: 'Receipt code',
    numberOfBranches: '',
    storeOpenHours: '',
    branchesNearbyCount: '',
    availableItemCount: '',
    notLoggedInTitle: 'Login',
    priceLabels: ['Rp0', 'Rp100 rb', 'Rp500 rb', 'Rp10 jt', 'Rp 100 jt'],
    distanceLabels: ['500m', '1km', '3km', '5km', '10km'],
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
    ]
  },
  ko: {
    ...koreanSimpleTranslations,
    filterOption: {
      REST: '레스토랑',
      GROC: '식료품점',
      COFF: '카페',
      BAKE: '베이커리',
      SHAR: '쉐어인',
      FARM: '농장'
    },
    unitOptions: {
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
    dayOfTheWeek: ['일', '월', '화', '수', '목', '금', '토'],
    now: '현재',
    timeIntervalSeparator: '~',
    signUpHeader: '회원가입',
    signUpDescription: '회원가입 후 다모고의 서비스를 이용하세요.',
    signUpNamePlaceholder: '홍길동',
    signupButtonText: '회원 가입 및 로그인',
    signUpCheckFullName: '성명이 비면 안 됩니다',
    signUpCheckEmail: '유효한 이메일 주소를 입력하십시오',
    discoverTab: '둘러보기',
    listTab: '매장목록',
    mapTab: '지도',
    likeTab: '즐겨찾기',
    purchaseTab: '구매',
    moreTitle: '더보기',
    searchPlaceholder: '식당, 음식명으로 검색하기',
    phoneLoginOption: '핸드폰 번호를 입력해주세요',
    loginTitle: '인증 완료',
    loginWithFacebookTitle: '페이스북으로 로그인하기',
    loginWithGoogleTitle: '구글로 로그인하기',
    or: '또는',
    HomeScreenTitle: '구조 시작하기!',
    HomeScreenSubTitle: '서비스를 선택해주세요',
    HomeScreenForum: '다모고 커뮤니티',
    HomeScreenNews: '다모고 뉴스',
    getForFree: '무료로 받기',
    updateForIndonesianPayment:
      '최신버전으로 직접 구매 가능합니다. {{0}}로 업데이트하세요.',
    // DamogoPlus
    damogoPlusMapTitle: 'Atur Jarak Lokasi',
    locateMe: 'Lokasi saya saat ini',
    currentLocation: 'Lokasi saat ini',
    waitingForPaymentConfirmation: '구매 확인 대기 중',
    locationTitle: '',
    currentAddress: '',
    selectCategory: '',
    backTitle: '',
    categoryFood: '',
    categoryNonFood: '',
    damogoForum: '다모고 커뮤니티',
    damogoNews: '다모고 소식',
    categoryCosmetics: '',
    categoryElectronics: '',
    categoryFurniture: '',
    categoryEducation: '',
    selectedCosmetics: '',
    selectedElectronics: '',
    selectedBooks: '',
    sortByNewest: '',
    sortByNearest: '',
    sortByCheapest: '',
    sortByFavorites: '',
    maxLocationDistance: '',
    buttonApply: '',
    sortByTitle: '',
    viewStyle: '',
    priceTitle: '',
    posts: '',
    followers: '',
    editProfile: '',
    selectLanguage: '',
    shareDamogo: '',
    help: '',
    security: '',
    aboutUs: '',
    deleteAccount: '',
    deleteAccountWarning: '',
    deleteAccountConfirmation: '',
    profileNamePlaceholder: '',
    categoryCommunity: '',
    likes: '',
    comments: '',
    createPostHeader: '',
    createPostPlaceholder: '',
    addPhoto: '',
    takePhoto: '',
    notificationsHeader: '',
    forumHeader: '',
    setLocationHeader: '',
    searchLocationPlaceholder: '',
    locateMeButton: '',
    selectArea: '',
    searchAreaPlaceholder: '',
    addAreaButton: '',
    shareItemOfType: '',
    foodItemDetailsHeader: '',
    uploadPhotoText: '',
    addButton: '',
    uploadPhotoNote: '',
    foodName: '',
    foodDescription: '',
    foodPickupTimePlaceholder: '',
    pricePlaceholder: '',
    freeItem: '',
    postButton: '',
    foodPostConfirmationText: '',
    nonFoodItemDetailsHeader: '',
    itemName: '',
    categoryTitle: '',
    categoryHobbiesAndSports: '',
    categoryClothes: '',
    categoryAutomotive: '',
    categoryToy: '',
    itemDescription: '',
    itemPickupTime: '',
    itemPickupTimePlaceholder: '',
    itemPostConfirmationText: '',
    pickupItemTime: '',
    pickupItemLocation: '',
    followButton: '',
    viewProfileButton: '',
    reviewsTitle: '',
    viewAllButton: '',
    reportPostButton: '',
    chatButton: '',
    chatInputPlaceholder: '',
    markAsSoldButton: '',
    buyersListText: '',
    continueButton: '',
    rateTitle: '',
    successConfirmationTitle: '',
    rateBuyerText: '',
    feedbackQuestion: '',
    feedbackCODFriendly: '',
    feedbackFastResponse: '',
    feedbackOnTime: '',
    commentText: '',
    commentPlaceholder: '',
    laterButton: '',
    offersPostedCount: '',
    closedOffersPostedCount: '',
    offersPostedList: '',
    closedOffersPostedList: '',
    seeReviewsButton: '',
    allTitle: '',
    reviewsFromBuyers: '',
    reviewsFromSellers: '',
    chatHeader: '',
    buyersListMessages: '',
    sellersListMessages: '',
    markAsSoldText: '',
    markSoldConfirmationText: '',
    yesButton: '',
    reportHeader: '',
    reportQuestionText: '',
    reportInappropriatePosts: '',
    reportSuspiciousBehavior: '',
    reportProblemsMeeting: '',
    reportOtherPlaceholder: '',
    reportButton: '',
    reportConfirmationMessage: '',
    usersOffersTitle: '',
    usersOrdersTitle: '',
    savedOrdersList: '',
    addToCart: '장바구니에 담기',
    removeFromCart: '장바구니에서 빼기',
    original: '할인 전 가격',
    salePrice: '할인 금액',
    offerDetailDiscount: '할인율',
    storeCart: '장바구니',
    totalPrice: '총 결제금액',
    orderSummary: '주문내역 요약',
    addMoreItems: '메뉴 추가하기',
    itemsBelowAreSoldOut: '품절된 상품입니다',
    subtotal: '총 주문금액',
    adminFee: '서비스 요금',
    productLimitWarning: 'Only {{0}} {{1}}are available',
    quantity: '수량',
    branchStoresTitle: '',
    categoryRestaurant: '',
    categoryCafe: '',
    categoryHotel: '',
    recentlyAddedStoresTitle: '',
    navigationOrders: '',
    categoryWholesaler: '',
    categoryBakery: '',
    categoryStreetVendor: '',
    categoryVegetablesFruits: '',
    categoryFishery: '',
    searchHeaderPlaceholder: '',
    exploreRestaurantsSearchPlaceholder: '',
    promotionsTitle: '',
    recommendedRestaurantsTitle: '',
    sortByVariety: '',
    sortByRating: '',
    selectedBranchTitle: '',
    foodSafetyButton: '',
    todaysMenuTitle: '',
    menuItemsCount: '',
    storeInformationText: '',
    goToCartButton: '',
    ordersCount: '',
    totalText: '',
    addToCartButton: '',
    messageStoreButton: '',
    foodSafetyTitle: '',
    foodSafetyText: '',
    storeInformationTitle: '',
    cartTitle: '',
    addAnotherOrderTitle: '',
    shippingMethodTitle: '',
    byMotorcycle: '',
    changeButton: '',
    paymentMethodTitle: '',
    byCash: '',
    byCreditCard: '',
    byOVOCash: '',
    messageButton: '',
    selectShippingMethod: '',
    bySelfPickup: '',
    byBicycle: '',
    byCar: '',
    deliveredByTitle: '',
    orderStatusTitle: '',
    statusBeingOrdered: '',
    statusOnTheWay: '',
    statusArrived: '',
    orderNoteTitle: '',
    motocycleShippingCost: '',
    paymentMethodText: '',
    orderReceivedText: '',
    orderReceivedSwipe: '',
    feedbackFriendly: '',
    pickupInstructionsNote1: '',
    remindMeButton: '',
    seeMapButton: '',
    cancelOrderButton: '',
    pickupInstructionsNote2: '',
    remainingPickupTime: '',
    confirmationSwipe: '',
    pickupInstructionsNote3: '',
    feedbackFriendlyStaff: '',
    feedbackGoodProduct: '',
    feedbackFixedPrices: '',
    submitButton: '',
    orderListTitle: '',
    seeOrderNote: '',
    historyTitle: '',
    seeMyReview: '',
    storeMapTitle: '',
    searchStorePlaceholder: '',
    callOutTitle: '',
    storesFoundListTitle: '',
    selectVisibleStores: '',
    notificationsDelete: '',
    arrayOfMonths: '',
    timeAgo: '',
    isSelling: '',
    postedTimeAgo: '',
    pickupBeforeTime: '',
    memberSinceTime: '',
    hoursTitle: '',
    daysTitle: '',
    cartBuyNow: '바로 구매',
    receiptCode: '영수증 번호',
    numberOfBranches: '',
    storeOpenHours: '',
    branchesNearbyCount: '',
    availableItemCount: '',
    notLoggedInTitle: '로그인',
    priceLabels: ['Rp0', 'Rp100 rb', 'Rp500 rb', 'Rp10 jt', 'Rp 100 jt'],
    distanceLabels: ['500m', '1km', '3km', '5km', '10km'],
    faqQuestion: [
      '‘다모고’란?',
      '안전한 제품들이 맞나요?',
      '어떤 방식으로 운영되나요?',
      '구매 후 픽업은 어떻게 하나요?',
      '사용자가 얻을 수 있는 식품을 뭔가요?',
      '주문 취소가 가능한가요?',
      '구매 가능한 메뉴만 볼 수 있나요?',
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
    ]
  },
  id: {
    ...indonesianSimpleTranslations,
    filterOption: {
      REST: 'RESTORAN',
      GROC: 'SWALAYAN',
      COFF: 'KAFE',
      BAKE: 'TOKO ROTI',
      SHAR: 'SHARER',
      FARM: 'FARM'
    },
    unitOptions: {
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
    signUpHeader: 'Daftar',
    signUpDescription:
      'Kamu bisa mulai memesan dan follow toko yang kamu suka setelah daftar akun baru ya',
    signUpNamePlaceholder: 'Kim Bambang',
    signupButtonText: 'Daftar dan masuk ke app',
    signUpCheckFullName: 'Nama ga bisa kosong ☹',
    signUpCheckEmail: 'Tolong masukkan email yang valid ',
    discoverTab: 'Jelajahi',
    listTab: 'List',
    mapTab: 'Peta',
    likeTab: 'Favorit',
    purchaseTab: 'Histori',
    moreTitle: 'Lainnya',
    searchPlaceholder: 'Cari berdasar nama restoran atau item',
    phoneLoginOption: 'Nomor handphone',
    loginTitle: 'Masuk',
    loginWithFacebookTitle: 'Masuk dengan Facebook',
    loginWithGoogleTitle: 'Masuk dengan Google',
    or: 'Atau',
    HomeScreenTitle: 'Yuk mulai rescue!',
    HomeScreenSubTitle: 'Pilih salah satu layanan yang terdapat di DamoGO',
    HomeScreenForum: 'Forum DamoGO',
    HomeScreenNews: 'Berita DamoGO',
    getForFree: 'Dapatkan Secara Gratis',
    updateForIndonesianPayment: '',
    locateMe: 'Lokasi saya saat ini',
    currentLocation: 'Lokasi saat ini',
    waitingForPaymentConfirmation: 'Menunggu konfirmasi pembayaran',
    locationTitle: 'Lokasi saat ini',
    currentAddress: 'Kec. Mertoyudan, Magelang',
    selectCategory: 'Pilih kategori',
    backTitle: 'Kembali',
    categoryFood: 'Makanan',
    categoryNonFood: 'Bukan Makanan',
    damogoForum: 'Forum DamoGO',
    damogoNews: 'Berita DamoGO',
    categoryCosmetics: 'Kosmetik',
    categoryElectronics: 'Elektronik',
    categoryFurniture: 'Furnitur',
    categoryEducation: 'Buku/Majalah',
    selectedCosmetics: 'Select Cosmetic',
    selectedElectronics: 'Pilihan elektronik',
    selectedBooks: 'Buku',
    sortByNewest: 'Terbaru',
    sortByNearest: 'Terdekat',
    sortByCheapest: 'Termurah',
    sortByFavorites: 'Terfavorit',
    maxLocationDistance: 'Maksimal jarak lokasi',
    buttonApply: 'Terapkan',
    sortByTitle: 'Urutkan berdasarkan',
    viewStyle: 'Gaya pencarian',
    priceTitle: 'Harga',
    posts: 'Postingan',
    followers: 'Pengikut',
    editProfile: 'Edit Profil',
    selectLanguage: 'Pilihan bahasa',
    shareDamogo: 'Bagikan tentang DamoGO',
    help: 'Bantuan',
    security: 'Keamanan',
    aboutUs: 'Tentang kami',
    deleteAccount: 'Hapus akun',
    deleteAccountWarning:
      'Jika anda menghapus akun DamoGO anda, maka\u2028semua data dan riwayat yang tersimpan pada sistem\u2028akan terhapus secara permanen.',
    deleteAccountConfirmation: 'Apakah anda yakin akan menghapus akun?',
    profileNamePlaceholder: 'Ubah nama anda',
    categoryCommunity: 'Komunitas',
    likes: 'suka',
    comments: 'komentar',
    createPostHeader: 'Buat Postingan',
    createPostPlaceholder: 'Apa yang kamu pikirkan?',
    addPhoto: 'Tambahkan foto',
    takePhoto: 'Ambil foto',
    notificationsHeader: 'Notifikasi',
    forumHeader: 'Forum',
    setLocationHeader: 'Atur Jarak Lokasi',
    searchLocationPlaceholder: 'Cari alamat atau lokasi anda',
    locateMeButton: 'Lokasi saya saat ini',
    selectArea: 'Pilih area {{0}} kamu',
    searchAreaPlaceholder: 'Cari nama batas lokasi',
    addAreaButton: 'Tambah area',
    shareItemOfType: 'Pilih jenis barang apa yang akan dibagi:',
    foodItemDetailsHeader: 'Detail Makanan',
    uploadPhotoText: 'Kamu harus mengunggah foto',
    addButton: 'Tambah',
    uploadPhotoNote: '* Wajib posting minimal 1 foto',
    foodName: 'Judul makanan',
    foodDescription: 'Contoh: Saya memasak dengan porsi banyak',
    foodPickupTimePlaceholder: 'Contoh: Hari ini jam 3 sore',
    pricePlaceholder: 'Masukkan harga (Rp)',
    freeItem: 'Gratis',
    postButton: 'POSTING',
    foodPostConfirmationText: 'Makanan anda sudah tayang \ndi DamoGO',
    nonFoodItemDetailsHeader: 'Detail Barang',
    itemName: 'Judul barang',
    categoryTitle: 'Kategori',
    categoryHobbiesAndSports: 'Hobi & \nOlahraga',
    categoryClothes: 'Pakaian',
    categoryAutomotive: 'Otomotif',
    categoryToy: 'Mainan',
    itemDescription: 'Deskripsi',
    itemPickupTime: 'Waktu penjemputan',
    itemPickupTimePlaceholder: 'Contoh: Diambil sebelum tanggal dan jam',
    itemPostConfirmationText: 'Barang anda sudah tayang \ndi DamoGO',
    pickupItemTime: 'Waktu pengambilan',
    pickupItemLocation: 'Lokasi penjual',
    followButton: 'Ikuti',
    viewProfileButton: 'Lihat Profil',
    reviewsTitle: 'Ulasan',
    viewAllButton: 'Lihat semua',
    reportPostButton: 'Laporkan postingan Ini',
    chatButton: 'Mengobrol',
    chatInputPlaceholder: 'Ketik Pesan...',
    markAsSoldButton: 'Tandai telah terjual',
    buyersListText: 'Siapa yang membeli barang anda?',
    continueButton: 'LANJUT',
    rateTitle: 'Beri Ulasan',
    successConfirmationTitle: 'Sukses diterima',
    rateBuyerText: 'Beri rating pada',
    feedbackQuestion: 'Apa saja yang kamu sukai?',
    feedbackCODFriendly: 'COD Ramah',
    feedbackFastResponse: 'Respon cepat',
    feedbackOnTime: 'Tepat Waktu',
    commentText: 'Beri komentar',
    commentPlaceholder: 'Ketikkan komentar disini...',
    laterButton: 'Beri nanti',
    offersPostedCount: 'Diposting',
    closedOffersPostedCount: 'Diberikan/Terjual',
    offersPostedList: 'Daftar barang',
    closedOffersPostedList: 'Sudah diambil',
    seeReviewsButton: 'Lihat ulasan',
    allTitle: 'Semua',
    reviewsFromBuyers: 'Dari Pembeli',
    reviewsFromSellers: 'Dari Penjual',
    chatHeader: 'Obrolan',
    buyersListMessages: 'Pembeli',
    sellersListMessages: 'Penjual',
    markAsSoldText: 'Tandai diambil',
    markSoldConfirmationText:
      'Apakah anda sudah bertemu dengan\nPembeli ini dan barang anda sudah\nditerima oleh Pembeli ini?',
    yesButton: 'Ya',
    reportHeader: 'Pelaporan',
    reportQuestionText: 'Mengapa anda ingin melaporkan pengguna ini?',
    reportInappropriatePosts: 'Postingan yang tidak pantas',
    reportSuspiciousBehavior: 'Perilaku mencurigakan',
    reportProblemsMeeting: 'Bermasalah ketika bertemu',
    reportOtherPlaceholder: 'Ketikkan disini ...',
    reportButton: 'Laporkan',
    reportConfirmationMessage: 'Laporan anda sudah \nkami terima',
    usersOffersTitle: 'Barangmu',
    usersOrdersTitle: 'Pesananmu',
    savedOrdersList: 'Disimpan',
    addToCart: '+ Keranjang',
    removeFromCart: 'Hapus dari keranjang',
    original: 'Original',
    salePrice: 'Harga Diskon',
    offerDetailDiscount: 'Diskon',
    storeCart: 'Keranjang Pemesanan',
    totalPrice: 'Total Pembayaran',
    orderSummary: 'Detail pemesanan',
    addMoreItems: 'Tambah pesanan',
    itemsBelowAreSoldOut: 'Item di bawah ini sudah sold out',
    subtotal: 'Jumlah',
    adminFee: 'Biaya admin',
    productLimitWarning: 'Only {{0}} {{1}}are available',
    quantity: 'Kuantitas',
    branchStoresTitle: 'Cabang Toko',
    categoryRestaurant: 'Restoran',
    categoryCafe: 'Cafe',
    categoryHotel: 'Hotel',
    recentlyAddedStoresTitle: 'Baru aja bergabung nih!',
    navigationOrders: 'Pesanan',
    categoryWholesaler: 'Grosir',
    categoryBakery: 'Toko Roti',
    categoryStreetVendor: 'Kaki Lima',
    categoryVegetablesFruits: 'Buah Sayur',
    categoryFishery: 'Perikanan',
    searchHeaderPlaceholder: 'Hari ini mau makan apa?',
    exploreRestaurantsSearchPlaceholder: 'Restoran apa yang kamu cari?',
    promotionsTitle: 'Promo termurah!',
    recommendedRestaurantsTitle: 'Rekomendasi restoran',
    sortByVariety: 'Menu terbanyak',
    sortByRating: 'Rating tertinggi',
    selectedBranchTitle: 'Pilih cabang toko',
    foodSafetyButton: 'Keamanan makanan',
    todaysMenuTitle: 'Menu hari ini',
    menuItemsCount: '{{0}} Menu',
    storeInformationText: 'Informasi Toko',
    goToCartButton: 'Lihat keranjang',
    ordersCount: '{{0}} Pesanan',
    totalText: 'Total',
    addToCartButton: 'Pesan langsung',
    messageStoreButton: 'Taruh dalam keranjang',
    foodSafetyTitle: 'Informasi Keamanan Makanan',
    foodSafetyText:
      "[ 'Makanan harus dimakan atau didinginkan segera', 'Makanan harus didinginkan pada suhu 4 derajat \nCelcius atau lebih rendah', 'Panaskan kembali makanan hingga di atas 75 derajat \nCelcius sebelum memakannya', 'Panaskan kembali sup, saus, gravies, kari sampai mendidih', 'Makanan harus dimakan atau didinginkan segera', 'Makanan harus didinginkan pada suhu 4 derajat \nCelcius atau lebih rendah', 'Panaskan kembali makanan hingga di atas 75 derajat \nCelcius sebelum memakannya', 'Panaskan kembali sup, saus, gravies, kari sampai mendidih' ]",
    storeInformationTitle: 'Informasi',
    cartTitle: 'Keranjang',
    addAnotherOrderTitle: 'Tambah pesanan',
    shippingMethodTitle: 'Metode pengiriman',
    byMotorcycle: 'Sepeda motor',
    changeButton: 'Ganti',
    paymentMethodTitle: 'Metode pembayaran',
    byCash: 'Tunai',
    byCreditCard: 'Kartu kredit',
    byOVOCash: 'OVO Cash',
    messageButton: 'Pesan',
    selectShippingMethod: 'Pilih metode pengiriman',
    bySelfPickup: 'Ambil sendiri',
    byBicycle: 'Sepeda',
    byCar: 'Mobil',
    deliveredByTitle: 'Diantar oleh',
    orderStatusTitle: 'Status pesanan',
    statusBeingOrdered: 'Sedang \ndipesan',
    statusOnTheWay: 'Dalam \nperjalanan',
    statusArrived: 'Sampai \ntujuan',
    orderNoteTitle: 'Nota pesanan',
    motocycleShippingCost: 'Ongkir sepeda motor',
    paymentMethodText: 'Pembayaran',
    orderReceivedText:
      'Jika anda sudah menerima barang, harap konfirmasi pesanan Anda',
    orderReceivedSwipe: 'Swipe kanan untuk Konfirmasi',
    feedbackFriendly: 'Ramah',
    pickupInstructionsNote1:
      'Tunjukkan nota pembayaran ini setelah sampai ke gerai sewaktu pick up ya!',
    remindMeButton: 'Ingatkan saya',
    seeMapButton: 'Lihat Peta',
    cancelOrderButton: 'BATALKAN PESANAN',
    pickupInstructionsNote2: 'Ambil di toko dan konfirmasi pesanan Anda',
    remainingPickupTime: 'Sisa waktu penjemputan',
    confirmationSwipe: 'Swipe kanan untuk \nKonfirmasi',
    pickupInstructionsNote3: 'Hanya staf toko yang dapat mengonfirmasi',
    feedbackFriendlyStaff: 'Staf Ramah',
    feedbackGoodProduct: 'Produk bagus',
    feedbackFixedPrices: 'Harga Pas',
    submitButton: 'Kirim',
    orderListTitle: 'Daftar Pesanan',
    seeOrderNote: 'Lihat Nota',
    historyTitle: 'Riwayat',
    seeMyReview: 'Lihat ulasan saya',
    storeMapTitle: 'Peta Toko',
    searchStorePlaceholder: 'Cari alamat atau lokasi',
    callOutTitle: 'Toko Ganda',
    storesFoundListTitle: 'Toko yang ditemukan',
    selectVisibleStores: 'Pilih toko apa saja yang terlihat',
    notificationsDelete: 'Bersihkan',
    arrayOfMonths:
      '[Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember]',
    timeAgo: '{{0}} {{1}} yang lalu',
    isSelling: '{{0}} menjual',
    postedTimeAgo: 'Ditambahkan {{0}} jam yang lalu',
    pickupBeforeTime: 'Hari ini sebelum jam {{0}} sore',
    memberSinceTime: 'Anggota sejak {{0}}{{1}}{{2}}',
    hoursTitle: 'jam',
    daysTitle: 'hari',
    cartBuyNow: 'Beli Langsung',
    receiptCode: 'Nota pembayaran',
    numberOfBranches: '{{0}} Toko',
    storeOpenHours: 'Sekarang - {{0}}',
    branchesNearbyCount: '{{0}} cabang didekatmu',
    availableItemCount: '{{0}} tersedia',
    notLoggedInTitle: 'Login',
    damogoPlusMapTitle: 'Atur Jarak Lokasi',
    priceLabels: ['Rp0', 'Rp100 rb', 'Rp500 rb', 'Rp10 jt', 'Rp 100 jt'],
    distanceLabels: ['500m', '1km', '3km', '5km', '10km'],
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
    ]
  }
}

export default lang
export type SimpleKey =
  | 'whatsappSharer'
  | 'free'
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
  | 'koreanWon'
  | 'indonesianRupiah'
  | 'alertLoginToContinueTitle'
  | 'alertLoginToContinueText'
  | 'alertServerErrorTitle'
  | 'alertServerErrorText'
  | 'alertBadLinkingTitle'
  | 'alertBadLinkingText'
  | 'emailLoginEmail'
  | 'emailLoginPassword'
  | 'placeholderFullName'
  | 'placeholderPhone'
  | 'placeholderPhoneVerification'
  | 'placeholderEmail'
  | 'emailLoginPasswordPlaceholder'
  | 'signupAgreeTerms'
  | 'signupAgreePrivacy'
  | 'signupCheckTitle'
  | 'signupCheckPasswordTitle'
  | 'signupCheckAgreementsTitle'
  | 'signupPasswordLength'
  | 'signupPasswordMismatch'
  | 'signupMustAgree'
  | 'signupFailureTitle'
  | 'signupFailureText'
  | 'forgotPassword'
  | 'buttonSignin'
  | 'buttonCreateAccount'
  | 'privacyPolicy'
  | 'phoneLoginAgreement'
  | 'signupWith'
  | 'phoneLoginSendOTP'
  | 'phoneLoginResendOTP'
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
  | 'emailLoginHeader'
  | 'emailLoginDescription'
  | 'phoneLoginHeader'
  | 'phoneLoginDescription'
  | 'phoneLoginCountryPlaceholder'
  | 'alertEmptyEmail'
  | 'alertContactUs'
  | 'contactUs'
  | 'alertSentEmail'
  | 'alertSentEmailText'
  | 'alertErrorEmail'
  | 'damogoPlusDescription'
  | 'damogoDescription'
  | 'slideOneTitle'
  | 'slideOneText'
  | 'slideTwoTitle'
  | 'slideTwoText'
  | 'slideThreeTitle'
  | 'slideThreeText'
  | 'slideDone'
  | 'drawerItemProfile'
  | 'drawerItemSettings'
  | 'drawerItemCustomerSupport'
  | 'drawerItemHowToUse'
  | 'drawerItemFaq'
  | 'drawerItemTermsConditions'
  | 'drawerItemSignOut'
  | 'drawerItemAbout'
  | 'drawerItemShare'
  | 'shareAppMessage'
  | 'drawerGuestName'
  | 'drawerGuestEmail'
  | 'drawerSNSTitle'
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
  | 'storePickup'
  | 'storeOffers'
  | 'storeDistance'
  | 'itemsAvailable'
  | 'overlaySoldOut'
  | 'emptyOffersList'
  | 'storeNoOffersList'
  | 'follow'
  | 'following'
  | 'donateGoods'
  | 'allReceiptsHeader'
  | 'purchasedDate'
  | 'reservedDate'
  | 'allReceiptsNoItemsText'
  | 'notLoggedInReceiptsText'
  | 'qrModalTitle'
  | 'qrModalText'
  | 'ratingModalTitle'
  | 'ratingModalText'
  | 'filterModalTitle'
  | 'filterModalShowOnly'
  | 'filterModalShowOnlyAvailable'
  | 'filterModalShowClosestToMe'
  | 'buttonReset'
  | 'buttonConfirm'
  | 'notificationModalTitle'
  | 'notificationModalText'
  | 'permissionModalTitle'
  | 'permissionModalLocation'
  | 'permissionModalNotifications'
  | 'permissionModalLater'
  | 'permissionModalButton'
  | 'allFavoritesNoItemsText'
  | 'notLoggedInFavoritesText'
  | 'customSettingTabLabel'
  | 'nearestStoreTabLabel'
  | 'notificationsPickedupTitle'
  | 'notificationsPickedupText'
  | 'notificationsReviewButton'
  | 'notificationsCancelledText'
  | 'notificationsNewOfferTitle'
  | 'notificationsNewOfferText'
  | 'notificationsNewOfferButton'
  | 'settingsNotificationsTitle'
  | 'settingsNotificationsEnable'
  | 'settingsDeleteUser'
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
  | 'actionSheetKakaoMap'
  | 'actionSheetNaverMap'
  | 'actionSheetTMap'
  | 'actionSheetGoogleMap'
  | 'Today'
  | 'Tomorrow'
  | 'now'
  | 'timeIntervalSeparator'
  | 'signUpHeader'
  | 'signUpDescription'
  | 'signUpNamePlaceholder'
  | 'signupButtonText'
  | 'signUpCheckFullName'
  | 'signUpCheckEmail'
  | 'discoverTab'
  | 'listTab'
  | 'mapTab'
  | 'likeTab'
  | 'purchaseTab'
  | 'moreTitle'
  | 'searchPlaceholder'
  | 'phoneLoginOption'
  | 'loginTitle'
  | 'loginWithFacebookTitle'
  | 'loginWithGoogleTitle'
  | 'or'
  | 'HomeScreenTitle'
  | 'HomeScreenSubTitle'
  | 'HomeScreenForum'
  | 'HomeScreenNews'
  | 'getForFree'
  | 'updateForIndonesianPayment'
  | 'waitingForPaymentConfirmation'
  | 'damogoPlusMapTitle'
  | 'locateMe'
  | 'currentLocation'
  | 'locationTitle'
  | 'currentAddress'
  | 'selectCategory'
  | 'backTitle'
  | 'categoryFood'
  | 'categoryNonFood'
  | 'damogoForum'
  | 'damogoNews'
  | 'categoryCosmetics'
  | 'categoryElectronics'
  | 'categoryFurniture'
  | 'categoryEducation'
  | 'selectedCosmetics'
  | 'selectedElectronics'
  | 'selectedBooks'
  | 'sortByNewest'
  | 'sortByNearest'
  | 'sortByCheapest'
  | 'sortByFavorites'
  | 'maxLocationDistance'
  | 'buttonApply'
  | 'sortByTitle'
  | 'viewStyle'
  | 'priceTitle'
  | 'posts'
  | 'followers'
  | 'editProfile'
  | 'selectLanguage'
  | 'shareDamogo'
  | 'help'
  | 'security'
  | 'aboutUs'
  | 'deleteAccount'
  | 'deleteAccountWarning'
  | 'deleteAccountConfirmation'
  | 'profileNamePlaceholder'
  | 'categoryCommunity'
  | 'likes'
  | 'comments'
  | 'createPostHeader'
  | 'createPostPlaceholder'
  | 'addPhoto'
  | 'takePhoto'
  | 'notificationsHeader'
  | 'forumHeader'
  | 'setLocationHeader'
  | 'searchLocationPlaceholder'
  | 'locateMeButton'
  | 'selectArea'
  | 'searchAreaPlaceholder'
  | 'addAreaButton'
  | 'shareItemOfType'
  | 'foodItemDetailsHeader'
  | 'uploadPhotoText'
  | 'addButton'
  | 'uploadPhotoNote'
  | 'foodName'
  | 'foodDescription'
  | 'foodPickupTimePlaceholder'
  | 'pricePlaceholder'
  | 'freeItem'
  | 'postButton'
  | 'foodPostConfirmationText'
  | 'nonFoodItemDetailsHeader'
  | 'itemName'
  | 'categoryTitle'
  | 'categoryHobbiesAndSports'
  | 'categoryClothes'
  | 'categoryAutomotive'
  | 'categoryToy'
  | 'itemDescription'
  | 'itemPickupTime'
  | 'itemPickupTimePlaceholder'
  | 'itemPostConfirmationText'
  | 'pickupItemTime'
  | 'pickupItemLocation'
  | 'followButton'
  | 'viewProfileButton'
  | 'reviewsTitle'
  | 'viewAllButton'
  | 'reportPostButton'
  | 'chatButton'
  | 'chatInputPlaceholder'
  | 'markAsSoldButton'
  | 'buyersListText'
  | 'continueButton'
  | 'rateTitle'
  | 'successConfirmationTitle'
  | 'rateBuyerText'
  | 'feedbackQuestion'
  | 'feedbackCODFriendly'
  | 'feedbackFastResponse'
  | 'feedbackOnTime'
  | 'commentText'
  | 'commentPlaceholder'
  | 'laterButton'
  | 'offersPostedCount'
  | 'closedOffersPostedCount'
  | 'offersPostedList'
  | 'closedOffersPostedList'
  | 'seeReviewsButton'
  | 'allTitle'
  | 'reviewsFromBuyers'
  | 'reviewsFromSellers'
  | 'chatHeader'
  | 'buyersListMessages'
  | 'sellersListMessages'
  | 'markAsSoldText'
  | 'markSoldConfirmationText'
  | 'yesButton'
  | 'reportHeader'
  | 'reportQuestionText'
  | 'reportInappropriatePosts'
  | 'reportSuspiciousBehavior'
  | 'reportProblemsMeeting'
  | 'reportOtherPlaceholder'
  | 'reportButton'
  | 'reportConfirmationMessage'
  | 'usersOffersTitle'
  | 'usersOrdersTitle'
  | 'savedOrdersList'
  | 'addToCart'
  | 'removeFromCart'
  | 'original'
  | 'salePrice'
  | 'offerDetailDiscount'
  | 'storeCart'
  | 'totalPrice'
  | 'orderSummary'
  | 'addMoreItems'
  | 'itemsBelowAreSoldOut'
  | 'subtotal'
  | 'adminFee'
  | 'minimumOrder'
  | 'productLimitWarning'
  | 'quantity'
  | 'branchStoresTitle'
  | 'categoryRestaurant'
  | 'categoryCafe'
  | 'categoryHotel'
  | 'recentlyAddedStoresTitle'
  | 'navigationOrders'
  | 'categoryWholesaler'
  | 'categoryBakery'
  | 'categoryStreetVendor'
  | 'categoryVegetablesFruits'
  | 'categoryFishery'
  | 'searchHeaderPlaceholder'
  | 'exploreRestaurantsSearchPlaceholder'
  | 'promotionsTitle'
  | 'recommendedRestaurantsTitle'
  | 'sortByVariety'
  | 'sortByRating'
  | 'selectedBranchTitle'
  | 'foodSafetyButton'
  | 'todaysMenuTitle'
  | 'menuItemsCount'
  | 'storeInformationText'
  | 'goToCartButton'
  | 'ordersCount'
  | 'totalText'
  | 'addToCartButton'
  | 'messageStoreButton'
  | 'foodSafetyTitle'
  | 'foodSafetyText'
  | 'storeInformationTitle'
  | 'cartTitle'
  | 'addAnotherOrderTitle'
  | 'shippingMethodTitle'
  | 'byMotorcycle'
  | 'changeButton'
  | 'paymentMethodTitle'
  | 'byCash'
  | 'byCreditCard'
  | 'byOVOCash'
  | 'messageButton'
  | 'selectShippingMethod'
  | 'bySelfPickup'
  | 'byBicycle'
  | 'byCar'
  | 'deliveredByTitle'
  | 'orderStatusTitle'
  | 'statusBeingOrdered'
  | 'statusOnTheWay'
  | 'statusArrived'
  | 'orderNoteTitle'
  | 'motocycleShippingCost'
  | 'paymentMethodText'
  | 'orderReceivedText'
  | 'orderReceivedSwipe'
  | 'feedbackFriendly'
  | 'pickupInstructionsNote1'
  | 'remindMeButton'
  | 'seeMapButton'
  | 'cancelOrderButton'
  | 'pickupInstructionsNote2'
  | 'remainingPickupTime'
  | 'confirmationSwipe'
  | 'pickupInstructionsNote3'
  | 'feedbackFriendlyStaff'
  | 'feedbackGoodProduct'
  | 'feedbackFixedPrices'
  | 'submitButton'
  | 'orderListTitle'
  | 'seeOrderNote'
  | 'historyTitle'
  | 'seeMyReview'
  | 'storeMapTitle'
  | 'searchStorePlaceholder'
  | 'callOutTitle'
  | 'storesFoundListTitle'
  | 'selectVisibleStores'
  | 'notificationsDelete'
  | 'arrayOfMonths'
  | 'timeAgo'
  | 'isSelling'
  | 'postedTimeAgo'
  | 'pickupBeforeTime'
  | 'memberSinceTime'
  | 'hoursTitle'
  | 'daysTitle'
  | 'cartBuyNow'
  | 'receiptCode'
  | 'numberOfBranches'
  | 'storeOpenHours'
  | 'branchesNearbyCount'
  | 'availableItemCount'
  | 'notLoggedInTitle'
  | 'updateAppPrompt'
  | 'newVersionAvailable'
  | 'updateText'
  | 'skipText'

export type ArrayKey =
  | 'dayOfTheWeek'
  | 'priceLabels'
  | 'distanceLabels'
  | 'faqQuestion'
  | 'faqAnswer'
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
