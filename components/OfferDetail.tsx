import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    ScrollView,
    Dimensions,
    Image,
    Alert,
} from 'react-native';
import Analytics from 'appcenter-analytics';

import RNPickerSelect from 'react-native-picker-select';

import Styles from './common/Styles';
import Config, { Notification } from './common/Config';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGButton from './common/DGButton';
import NotificationModal from './common/NotificationModal';
import RatingModal from './common/RatingModal';

import Offer from './models/OfferDetails';

import ApiConn from './services/ApiConn';
import DGSlider from './common/DGSlider';
import { Navigation } from './StoreOffers';
import { UnitOptions } from './common/Lang';

type Props = {
    navigation: Navigation<{
        store_id: number;
        product_id: number;
        order_id: string;
        sell_by_date: string;
        receipt_code: string;
        action: "REVIEW";
        refreshStoreOffers: () => void;
    }>;
}

type State = {
    gotOfferDetail: boolean;
    offer_qty: number;
    displayNotify: boolean;
    displayRating: boolean;
    refreshing: boolean;
}

// Display component for choosing a number.
export default class OfferDetail extends React.Component<Props, State> {
    store_id = this.props.navigation.state.params.store_id;
    product_id = this.props.navigation.state.params.product_id;
    order_id = this.props.navigation.state.params.order_id || "";
    sell_by_date = this.props.navigation.state.params.sell_by_date || "";
    receipt_code = this.props.navigation.state.params.receipt_code || "";

    offer: Offer | null = null;
    showReviewDialog = false;
    state = {
        gotOfferDetail: false,
        offer_qty: 1,
        displayNotify: false,
        displayRating: false,
        // displayQR: false,
        refreshing: true,
    }


    componentDidMount() {
        Config.log(3, "OfferDetail: componentDidMount.");
        Config.log(5, "OfferDetail: componentDidMount. this.store_id:", this.store_id, "this.product_id", this.product_id, "this.receipt_code", this.receipt_code, "this.sell_by_date", this.sell_by_date);

        if (this.props.navigation.state.params.action === "REVIEW") {
            this.showReviewDialog = true;
        }

        Config.addNotificationsListener(this.notificationsUpdatedHandler);  // Listen for notifications.

        this.getOfferDetail();
    }

    componentWillUnmount() {
        Config.log(3, "OfferDetail: componentWillUnmount.");

        Config.removeNotificationsListener(this.notificationsUpdatedHandler);
    }

    notificationsUpdatedHandler = (data: Notification) => {
        Config.log(3, "OfferDetail: notificationsUpdatedHandler: handler: List updated.");

        if ((data.type === "PICKEDUP" || data.type === "CANCELLED") && data.receipt_code) {
            // First, close other dialog/modals.
            this.setState({
                displayNotify: false,
                // displayQR: false,
                displayRating: false,
            });

            this.receipt_code = data.receipt_code;
            this.getOfferDetail();
        }

        // this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
        // this.refreshList();  // So that the numbers update, as well.
    }

    getOfferDetail() {
        Config.log(3, "OfferDetail: getOfferDetail.");

        this.setState({ refreshing: true, });

        if (this.receipt_code === "") {
            // ApiConn.getOfferDetails(this.store_id, this.product_id, this.order_id)

            // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
            // Config.convertISO8601ToSQLDate does the work.
            ApiConn.getOfferDetails(this.store_id, this.product_id, undefined, Config.convertISO8601ToSQLDate(this.sell_by_date))
                .then((results) => {
                    Config.log(5, "OfferDetail: refreshList: getOfferDetail: results:", results);

                    this.offer = results;
                    this.offer.sell_by_date = this.sell_by_date

                    this.setState({
                        gotOfferDetail: true,
                        refreshing: false,
                        // offer_qty: newNum,
                    });
                })
                .catch((error) => {
                    Analytics.trackEvent("ERROR: getOfferDetail", { "Error": JSON.stringify(error) });
                    Config.log(1, "OfferDetail: refreshList: getOfferDetail: CATCH: error:", error);
                    this.setState({ gotOfferDetail: true, refreshing: false, });
                });
        }
        else {
            ApiConn.getOrderDetailsByReceiptCode(this.receipt_code)
                .then((results) => {
                    Config.log(5, "OfferDetail: refreshList: getOrderDetailsByReceiptCode: results:", results);

                    this.offer = results;

                    this.setState({
                        gotOfferDetail: true,
                        refreshing: false,
                        // offer_qty: newNum,
                        displayRating: this.showReviewDialog,
                    });

                    this.showReviewDialog = false;  // Reset the flag.
                })
                .catch((error) => {
                    Analytics.trackEvent("ERROR: getOrderDetailsByReceiptCode", { "Error": JSON.stringify(error) });
                    Config.log(1, "OfferDetail: refreshList: getOrderDetailsByReceiptCode: CATCH: error:", error);
                    this.setState({ gotOfferDetail: true, refreshing: false, });
                });
        }
    }

    closeModalNotify() {
        Config.log(3, "OfferDetail: closeModalNotify.");

        this.setState({ displayNotify: false, });
    }

    newNotifyTime(inTime: string) {
        Analytics.trackEvent("OfferDetail: Notification: newNotifyTime");
        Config.log(3, "OfferDetail: newNotifyTime: inTime:", inTime);
        Config.notifyTime = inTime;
        this.closeModalNotify();
    }

    closeModalRating() {
        Config.log(3, "OfferDetail: closeModalRating.");

        this.setState({ displayRating: false, });
    }

    newRating(inNew: number, offer: Offer) {
        Config.log(3, "OfferDetail: newRating: inNew:", inNew);

        this.closeModalRating();

        this.setState({ refreshing: true, });

        ApiConn.addRating(offer.store.store_id, offer.order_id, inNew)
            .then(() => {
                Config.log(5, "OfferDetail: newRating: addRating.");

                this.setState({ refreshing: false, });
            })
            .catch((error: Error) => {
                Analytics.trackEvent("ERROR: newRating: addRating", { "Error": JSON.stringify(error) });
                Config.log(1, "OfferDetail: newRating: addRating: CATCH: error:", error);

                this.setState({ refreshing: false, });
            });
    }

    // closeModalQR() {
    //     Config.log(3, "OfferDetail: closeModalRating.");

    //     this.setState({ displayQR: false, });
    // }

    buySuccess = () => {
        Config.log(3, "OfferDetail: buySuccess.");
        // this.setState({ refreshing: true, });
        Analytics.trackEvent("Buy Success");

        // Order payment will be called directly from the payment gateway.
        // We just need to make sure the order is fully paid.
        // ApiConn.createPayment(
        //     payObj.MOID,
        //     payObj.PayMethod,
        //     payObj.Amt,
        //     payObj.TID,
        //     payObj.AuthDate,
        //     payObj.AuthCode,
        //     payObj.ResultCode + ": " + payObj.ResultMsg,
        //     JSON.stringify(payObj)
        // )
        ApiConn.checkFullPayment(this.receipt_code)
            .then((result) => {
                Config.log(3, "OfferDetail: buySuccess: orderPaid: SUCCESS: result:", result);

                this.setState({ refreshing: false, });

                this.getOfferDetail();  // Get the info again, and refresh display!

                if (typeof this.props.navigation.state.params.refreshStoreOffers === 'function')
                    this.props.navigation.state.params.refreshStoreOffers();  // Refresh the parent's component, as well.
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: buySuccess: orderPaid", { "Error": JSON.stringify(error) });
                Config.log(1, "OfferDetail: buySuccess: orderPaid: CATCH: error:", error, typeof error);

                this.buyFailure();  // If not fully paid on the one payment transaction, cancel the whole order.
            });
    }

    buyFailure = () => {
        Config.log(3, "OfferDetail: buyFailure.");
        Analytics.trackEvent("Buy Failure");

        ApiConn.orderCancel(this.receipt_code)
            .then(() => {
                Config.log(5, "OfferDetail: buyFailure: orderCancel.");

                this.setState({ refreshing: false, });
            })
            .catch((error) => {
                Config.log(1, "OfferDetail: buyFailure: orderCancel: CATCH: error:", error);
                Analytics.trackEvent("ERROR: buyFailure: orderCancel", { "Error": JSON.stringify(error) });

                this.setState({ refreshing: false, });
            });

        Alert.alert(
            Config.i18n("alertBuyProblemTitle"),
            Config.i18n("alertBuyProblemText"),
            [
                {
                    text: Config.i18n("alertOk"),
                    onPress: () => {
                        Config.log(5, "OfferDetail: buyFailure: alert: OK!");
                    }
                }
            ]
        );
    }

    buyButtonPressed(inType: 0 | 1, offer: Offer) {
        Analytics.trackEvent("Buy button", { "type": inType === 0 ? "Korean FirstData" : inType === 1 ? "Foreign FirstData" : "TBD" });
        if (Config.sessionToken !== "") {
            Config.log(3, "OfferDetail: buyButtonPressed: this.offer.sell_by_date:", offer.sell_by_date);

            // Alert.alert(Config.i18n("alertBuyButtonTitle"), Config.i18n("alertBuyButtonText"),
            //     [
            //         { text: Config.i18n("alertCancel"), onPress: () => { Config.log(5, "OfferDetail: buyButtonPressed: Cancelled.") }, style: 'cancel' },
            //         {
            //             text: Config.i18n("alertOk"), onPress: () => {
            this.setState({ refreshing: true, });

            const total_price = this.state.offer_qty * offer.sale_price;


            // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
            // Config.convertISO8601ToSQLDate does the work.
            ApiConn.createOrder(
                offer.store.store_id,
                offer.product_id,
                this.state.offer_qty,
                total_price,
                offer.store.distance.toFixed(1),
                Config.convertISO8601ToSQLDate(offer.sell_by_date)
            )
                .then((result) => {
                    Config.log(3, "OfferDetail: buyButtonPressed: createOrder: SUCCESS: result:", result);

                    // this.order_id = result;
                    this.receipt_code = result;

                    // For debug purposes, we're incuding the ability to enter a fake payment and continue.
                    if (Config.PAYMENT_MODE === "SKIP") {
                        const payObj = {
                            MOID: this.receipt_code,
                            PayMethod: 'SKIP',
                            Amt: total_price,
                            TID: '12345abcde',
                            AuthDate: Config.formatISODate(),
                            AuthCode: '12345abcde',
                            ResultCode: '200',
                            ResultMsg: 'SUCCESS',
                        };

                        ApiConn.createPayment(
                            payObj.MOID,
                            payObj.PayMethod as 'SKIP',
                            payObj.Amt,
                            payObj.TID as '12345abcde',
                            payObj.AuthDate,
                            payObj.AuthCode as '12345abcde',
                            payObj.ResultCode + ": " + payObj.ResultMsg,
                            JSON.stringify(payObj)
                        )
                            .then((result) => {
                                Config.log(5, "OfferDetail: buyButtonPressed: createPayment: SUCCESS: result:", result);
                                this.buySuccess();
                            })
                            .catch((error) => {
                                Analytics.trackEvent("ERROR: buyButtonPressed: createPayment", { "Error": JSON.stringify(error) });
                                Config.log(1, "OfferDetail: buyButtonPressed: createPayment: CATCH: error:", error, typeof error);
                            });
                    }
                    else {
                        const newOrder = {
                            offer_qty: this.state.offer_qty,
                            product_name: offer.product_name,
                            total_price: total_price,
                            receipt_code: this.receipt_code,
                            cust_name: Config.name,
                            cust_phone: Config.phone,
                            cust_email: Config.email,
                            store_name: offer.store.store_name,
                            store_id: this.store_id,
                            product_id: this.product_id,
                        }

                        this.props.navigation.navigate("DGFirstData", { order: newOrder, type: inType, success: this.buySuccess, failure: this.buyFailure, });
                    }
                })
                .catch((error) => {
                    Config.log(1, "OfferDetail: buyButtonPressed: createOrder: CATCH: error:", error, typeof error);
                    Analytics.trackEvent("ERROR: buyButtonPressed: createOrder", { "Error": JSON.stringify(error) });

                    this.setState({ refreshing: false, });

                    try {
                        const errObj = JSON.parse(error);

                        if (errObj.message === "INSUFFICENT_ITEMS") {
                            Alert.alert(Config.i18n("alertOrderErrorTitle"), Config.i18n("alertInsufficientItemsText"));
                        } else {
                            Config.log(5, "OfferDetail: buyButtonPressed: createOrder: CATCH: Unknown error.");
                        }
                    }
                    catch (err) {
                        Config.log(5, "OfferDetail: buyButtonPressed: createOrder: CATCH: error is NOT valid JSON.");
                    }
                });
            //             }
            //         },
            //     ]
            // );

        } else {
            Config.promptForLogin();
        }
    }
    notifyShowModal = () => {
        Config.log(5, "OfferDetail: notifyShowModal: Config.notifyTime: ", Config.notifyTime)
        this.setState({ displayNotify: true, });
        const newDate = new Date();
        const hour = newDate.getHours();
        const minute = newDate.getMinutes();
        let newTimeForCheck = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute); // Format as two digit hour and minutes.
        if (this.compareTime(Config.notifyTime, newTimeForCheck)) {
            Config.notifyTime = newTimeForCheck;
            Config.log(5, "OfferDetail: notifyShowModal: compareTime: true: new Config.notifyTime", Config.notifyTime)
        }

    }

    markOrderPickedUp(inReceipt: string, inStoreId: number) {
        console.log(inReceipt, inStoreId)
        // ApiConn.pickupOrderByReceiptCode(inReceipt, inStoreId);
    }

    renderOfferDetail(offer: Offer) {
        // Store pic or default pic.
        const offerPic = offer.image_path ? { uri: Config.apiUrl + offer.image_path, } : Config.images.noFoodPic;

        // Ratings
        // let rating = this.offer.rating;
        // if (!isNaN(rating)) {rating = parseFloat(rating).toFixed(1); }  // Try to make the rating only have 1 decimal place.

        // Stars. Convert number to nearest number of stars or half stars.
        // const percentStars = ((Math.round((this.offer.rating / 5) * 10)) * 10) + "%";  // Rounded to the nearest 10's %

        let offerQty = null;
        if (offer.receipt_code === "" && offer.offer_state === 'U') {
            let allQtys = [];
            if (offer.offer_qty) {
                // for (let i = this.offer.offer_qty; i > 0; i--) {  // To default to buying all the offers for purchase.
                //     allQtys.push(<Picker.Item label={"" + i} value={i} key={i} />);
                // }
                // for (let i = 1; i <= this.offer.offer_qty; i++) {  // To default to buying just one by default.
                //     allQtys.push(<Picker.Item label={"" + i} value={i} key={i} />);
                // }

                for (let i = 1; i <= offer.offer_qty; i++) {
                    allQtys.push({
                        label: "" + i,
                        value: i,
                        color: 'black',
                    });
                }
            }
            offerQty = (
                // <Picker
                //     selectedValue={this.state.offer_qty}
                //     style={styles.inputPicker}
                //     onValueChange={(itemValue, itemIndex) => {
                //         this.setState({ offer_qty: itemValue, });
                //     }}>
                //     {allQtys}
                // </Picker>

                <RNPickerSelect
                    placeholder={{
                        label: Config.i18n("selectQty"),
                        value: null,
                    }}
                    value={this.state.offer_qty}
                    items={allQtys}
                    style={pickerSelectStyles}
                    onValueChange={(itemValue, itemIndex) => {
                        this.setState({ offer_qty: itemValue, });
                    }}
                    Icon={() => { return (<DGText style={pickerSelectStyles.arrow}>{'\uf0dd'}</DGText>); }}
                />
            );
        }
        else {
            offerQty = (
                <DGText style={styles.itemQtyText}>{Config.i18n("offerQty")} {offer.offer_qty}</DGText>
            )
        }

        let lowerBody = null;
        let orderQtyAndPrice = null;
        let notifyBell = null;

        if (offer.receipt_code !== "") {  // If there's a receipt_code, it's S or P.
            Config.log(5, "OfferDetail: renderOfferDetail: customer_user_id:", offer.customer_user_id, "user_id:", Config.user_id, "this.offer.order_status_code:", offer.order_status_code);
            if (offer.customer_user_id !== ""
                && Config.user_id !== ""
                && ("" + offer.customer_user_id) === ("" + Config.user_id)
                && offer.order_status_code !== 'C'
            ) {

                orderQtyAndPrice = (
                    <DGText style={styles.lowerBodyQtyAndPrice}>
                        {Config.i18n("offerQtyAndPrice", [offer.offer_qty.toString(), Config.i18n("currencyFormat", [offer.sale_price.toString()]), Config.i18n("currencyFormat", [offer.total_price.toString()])])}
                    </DGText>
                );

                notifyBell = (
                    <TouchableOpacity style={styles.pickupIconWrapper} onPress={() => this.notifyShowModal()}>
                        <DGText style={styles.pickupIcon}>{'\uf0f3'}</DGText>
                    </TouchableOpacity>
                );

                if (offer.order_status_code === 'S') {
                    lowerBody = (
                        <View style={[styles.lowerBodyBoughtWrapper, { flexDirection: 'column' }]}>
                            <View style={styles.lowerBodyBoughtTextWrapper}>
                                <DGText style={styles.lowerBodyBoughtTextTitle}>{Config.i18n("offerBoughtTitle")}</DGText>
                                <DGText style={styles.lowerBodyBoughtText}>{Config.i18n("offerBoughtText")}</DGText>
                            </View>
                            <DGSlider
                                text="Meow" // TODO i18n
                                // onPress={() => this.setState({ displayQR: true, })}
                                onDone={() => this.markOrderPickedUp(offer.receipt_code, offer.store.store_id)}
                            />
                        </View>
                    );
                }
                else {
                    let newDate = "";
                    let newTime = "";
                    if (offer.pickedup_datetime !== '') {
                        const dateTimeArr = offer.pickedup_datetime.split(" ");
                        newDate = dateTimeArr[0];
                        newTime = Config.i18nTime(dateTimeArr[1]);
                    }

                    lowerBody = (
                        <View style={styles.lowerBodyBoughtWrapper}>
                            <View style={styles.lowerBodyPickedUpTextWrapper}>
                                <DGText style={styles.lowerBodyPickedUpTitle}>{Config.i18n("offerPickedUpTitle")}</DGText>
                                <DGText style={styles.lowerBodyPickedUpText}>{Config.i18n("offerPickedUpText", [(newDate + " " + newTime)])}</DGText>
                            </View>
                        </View>
                    );
                }

            } else {
                lowerBody = (
                    <View style={styles.lowerBodyBoughtWrapper}>
                        <View style={styles.lowerBodyBoughtTextWrapper}>
                            <DGText style={styles.lowerBodyBoughtTextTitle}>{Config.i18n("offerSoldOutTitle")}</DGText>
                            {/* <DGText style={styles.lowerBodyBoughtText}>Click on the blue button at right to show the QR code to the store.</DGText> */}
                        </View>
                        {/* <DGButton
                                style={styles.lowerBodyQRButton}
                                text={'\uf029'}
                                textStyle={styles.lowerBodyQRButtonText}
                                onPress={() => this.setState({ displayQR: true, })}
                            /> */}
                    </View>
                );
            }
        }
        else {
            lowerBody = (
                <View style={styles.lowerBodyNotBoughtWrapper}>
                    <View style={styles.productBuyPriceWrapper}>
                        <DGText style={styles.productBuyTitle}>{Config.i18n("offerTotalTitle")}: </DGText>
                        <DGText style={styles.productBuyPrice}>{Config.i18n("currencyFormat", [(this.state.offer_qty * offer.sale_price).toString()])}</DGText>
                    </View>
                    <View style={styles.productBuyButtonView}>
                        <View style={styles.productBuyButtonTitleWrapper}>
                            <View style={styles.productBuyButtonTitleLines}></View>
                            <DGText style={styles.productBuyButtonTitle}>{Config.i18n("buttonBuyTitle")}</DGText>
                        </View>
                        <View style={styles.productBuyButtonWrapper}>
                            <DGButton
                                style={styles.productBuyButton}
                                text={Config.i18n("buttonBuyDomestic")}
                                onPress={() => this.buyButtonPressed(0, offer)}
                            />
                            <DGButton
                                style={styles.productBuyButton}
                                text={Config.i18n("buttonBuyForeign")}
                                onPress={() => this.buyButtonPressed(1, offer)}
                            />
                        </View>
                    </View>
                </View>
            )
        }

        let unitText = "";
        if (offer.unit !== "") {
            const localizedUnitOption = Config.i18nUnitOptions()[offer.unit as UnitOptions];
            if (localizedUnitOption) {
                unitText = " - " + localizedUnitOption;
            }
            else {
                // unitText = " (" + this.offer.unit + ")";
                unitText = " - " + offer.unit;
            }
        }

        return (
            <View style={[Styles.common.mainBody, styles.mainBody]}>
                <View style={styles.upper}>
                    {/* <View style={styles.favoritesWrapper}>
                        <DGText style={[styles.tileFavoritesIcon, favIconFilled]}>{'\uf004'}</DGText>
                        <DGText style={styles.tileFavoritesText}>{this.offer.num_favorites}</DGText>
                    </View> */}
                    <View style={styles.picAndPriceWrapper}>
                        <View style={styles.picWrapper}>
                            <Image style={styles.pic} source={offerPic} />
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceLeftWrapper}>
                                <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [offer.sale_price.toString()])}</DGText>
                            </View>
                            <View style={styles.itemPriceRightWrapper}>
                                <DGText style={styles.itemPriceDiscount}>-{offer.discount}%</DGText>
                                <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [offer.original_price.toString()])}</DGText>
                            </View>
                        </View>
                    </View>

                    {/* <View style={styles.timesWrapper}>
                        <DGText style={styles.timesIcon}>{'\uf017'}</DGText>
                        <DGText style={styles.timesText}>{this.offer.open_hours} | {this.offer.open_days}</DGText>
                    </View> */}
                    {/* <View style={styles.ratingWrapper}>
                        <DGText style={styles.ratingStars}>{'\uf005\uf005\uf005\uf005\uf005'}</DGText>
                        <DGText numberOfLines={1} ellipsizeMode='clip' style={[styles.ratingStars, styles.filledStars, { width: percentStars }]}>{'\uf005\uf005\uf005\uf005\uf005'}</DGText>
                    </View> */}
                    <TouchableOpacity style={styles.distanceAndAddressWrapper}
                        onPress={() => {
                            Analytics.trackEvent("Address clicked from Receipts/Offers", { "Store": Config.i18nName(offer.store.store_name) });
                            Config.newLat = offer.store.lat;
                            Config.newLon = offer.store.lon;
                            this.props.navigation.navigate('StoresMap')
                        }}>
                        <View>
                            <DGText style={styles.storeNameText}>{Config.i18nName(offer.store.store_name)}</DGText>
                            <DGText style={styles.postalAddressText}>{offer.store.postal_address}</DGText>
                        </View>
                        <View style={styles.distanceWrapper}>
                            <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
                            <DGText>{offer.store.distance.toFixed(1)}{Config.i18n("storeDistance")}</DGText>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.productNameWrapper}>
                    <DGText style={styles.productName}>{offer.product_name}{unitText}</DGText>
                </View>
                {offer.description ? (<DGText style={styles.productDesc}>{offer.description}</DGText>) : null}
                <View style={[styles.mid, Styles.common.dropShadowShallow]}>
                    <View style={styles.midLeft}>
                        {offerQty}
                    </View>
                    <View style={styles.midRight}>
                        {/* <DGText style={styles.phoneNum}>{this.offer.phone_num}</DGText> */}
                        {/* <DGText style={styles.homepage}>{this.offer.homepage}</DGText> */}
                        <View style={styles.pickupTextWrapper}>
                            <DGText style={styles.pickupText}>{Config.i18n("offerPickupPrefix")} {Config.i18nTime(offer.pickup_start_time)} - {Config.i18nTime(offer.pickup_end_time)}</DGText>
                            {/* <DGText style={styles.pickupText}>{Config.i18nName(this.offer.store_name)}</DGText>
                            <DGText style={styles.pickupText}>{this.offer.postal_address}</DGText> */}
                        </View>
                        {notifyBell}
                    </View>
                </View>
                <View style={styles.lower}>
                    <View style={styles.lowerBodyWrapper}>
                        {orderQtyAndPrice}
                        {lowerBody}
                    </View>
                </View>
            </View>
        );
    }
    compareTime(timeOld: string, timeNew: string) {
        let arrayTimeOld = timeOld.split(":");
        let arrayTimeNew = timeNew.split(":");
        if (timeOld === "") return true;
        for (let i = 0; i < arrayTimeOld.length; i++) {
            if (parseInt(arrayTimeOld[i]) < parseInt(arrayTimeNew[i])) {
                // Old time is lower than new, already should have notified
                // Need to update to now
                return true;
            }
            if (parseInt(arrayTimeOld[i]) > parseInt(arrayTimeNew[i])) {
                // Old time is later than new,
                // No need to update
                return false;
            }
        }
        return true

    }
    render() {
        Config.log(3, "OfferDetail: render.");
        const offer = this.offer;
        let headerName = "";
        let bodyView = null;
        let ratingScore = 0;
        let receipt_code = "";
        if (this.state.refreshing || offer === null) {
            return (<LoadingPopup />);
        }
        else {
            // else if (this.state.gotOfferDetail && this.offer !== null) {
            headerName = offer.product_name;
            bodyView = this.renderOfferDetail(offer);
            receipt_code = offer.receipt_code;
            // notifyTime = this.offer.pickup_start_time;
            // ratingScore = this.offer.rating;
        }

        // let modalNotify = null;
        // if (this.state.displayNotify) {
        //     modalNotify = this.renderNotificationModal();
        // }

        let notificationModal = null;
        if (this.state.displayNotify) {

            notificationModal = (
                <NotificationModal
                    visible={this.state.displayNotify}
                    onRequestClose={() => this.closeModalNotify()}
                    notifyTime={Config.notifyTime}
                    notifyData={{ type: "REMINDER", receipt_code: receipt_code, }}
                    onTimeSubmit={(inTime: string) => this.newNotifyTime(inTime)}
                />
            );
        }

        let ratingModal = null;
        if (this.state.displayRating && offer) {
            ratingModal = (
                <RatingModal
                    visible={this.state.displayRating}
                    onRequestClose={() => this.closeModalRating()}
                    ratingScore={ratingScore}
                    onNewRating={(inRating: number) => this.newRating(inRating, offer)}
                />
            );
        }

        // let qrModal = null;
        // if (this.state.displayQR) {
        //     qrModal = (
        //         <QRModal
        //             visible={this.state.displayQR}
        //             onRequestClose={() => this.closeModalQR()}
        //             qrData={{ receipt_code: receipt_code }}
        //             title={this.offer.offer_qty + "x " + headerName}
        //         />
        //     );
        // }

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                {notificationModal}
                {ratingModal}
                {/* {qrModal} */}
                <Header titleStyle={styles.headerText}
                    left="back"
                    title={headerName}
                // right={{
                //     icon: '\uf1e0',
                //     onPress: () => { Config.log(3, "OfferDetail: render: Header: right icon pressed."); },
                // }}
                />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    {bodyView}
                </ScrollView>
            </View >
        );
    }
}

const styles = StyleSheet.create({
    mainBody: {
        paddingBottom: 0,
    },
    headerText: {
        fontSize: 20,
    },
    upper: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // paddingTop: 20,
        // paddingBottom: 10,
        // paddingHorizontal: 30,
        // backgroundColor: 'pink',
    },
    favoritesWrapper: {
        position: 'absolute',
        top: 20,
        right: 30,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'green',
    },
    tileFavoritesIcon: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 30,
        color: Styles.colors.brightRed,
    },
    tileFavoritesIconFilled: {
        fontFamily: Styles.fonts.awesomeSolid,
    },
    tileFavoritesText: {
        color: Styles.colors.brightRed
    },
    picAndPriceWrapper: {
        width: '100%',
        // width: 225,
        // height: 165,
        height: 210,
        justifyContent: 'flex-start',
        alignItems: 'center',
        // backgroundColor: 'green',
    },
    picWrapper: {
        width: '100%',
        // borderRadius: 10,
        // backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'pink',
    },
    pic: {
        height: 200,
        width: '100%',
        // borderRadius: 10,
        backgroundColor: Styles.colors.lightGrey,
    },
    itemPricesWrapper: {
        position: 'absolute',
        bottom: 0,
        right: 30,
        zIndex: 100,
        flexDirection: 'row',
        // height: 50,
        // width: 175,
        paddingHorizontal: 20,
        paddingVertical: 5,
        // justifyContent: 'flex-end',
        // borderWidth: 5,
        // borderColor: Styles.colors.backgroundWhite,
        // borderColor: 'red',
        backgroundColor: Styles.colors.lightBlue1,
        borderRadius: 10,
    },
    itemPriceLeftWrapper: {
        // borderWidth: 1, borderColor: 'red',
        // justifyContent: 'flex-end',
        // alignItems: 'flex-end',
    },
    itemPriceSale: {
        // fontFamily: Styles.fonts.mainFontBold,
        marginRight: 5,
        fontSize: 26,
        // lineHeight: 30,
        // color: Styles.colors.textBlue,
        color: Styles.colors.textWhite,
    },
    itemPriceRightWrapper: {
        // borderWidth: 1, borderColor: 'green',
    },
    itemPriceDiscount: {
        textAlign: 'right',
        paddingRight: 5,
        fontSize: 12,
    },
    itemPriceOriginal: {
        // fontSize: 20,
        lineHeight: 18,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        // textDecorationColor: 'red',
    },
    timesWrapper: {
        flexDirection: 'row',
        marginTop: 10,
        marginBottom: 5,
        // backgroundColor: 'blue',
    },
    ratingWrapper: {
        marginTop: 10,
        width: 114,
        // backgroundColor: 'green',
    },
    ratingStars: {
        fontFamily: Styles.fonts.awesomeSolid,
        height: 20,
        width: '100%',
        color: Styles.colors.disabledGrey,
        fontSize: 20,
    },
    filledStars: {
        position: 'absolute',
        top: 0,
        color: Styles.colors.textBlue,
        // backgroundColor: 'red',
    },
    distanceAndAddressWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    distanceWrapper: {
        flexDirection: 'row',
        marginLeft: 20,
    },
    distanceIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        marginRight: 5,
    },
    storeNameText: {
        fontSize: 18,
    },
    postalAddressText: {
        fontSize: 14,
        color: Styles.colors.disabledGrey,
        lineHeight: 18,
    },
    mid: {
        flexDirection: 'row',
        marginTop: 10,
        marginHorizontal: 10,
        padding: 10,
        borderRadius: 10,
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'blue',
    },
    midLeft: {
        // flex: 1,
        width: 85,
        justifyContent: 'center',
        alignItems: 'center',  // Makes Picker disappear. Need to offset with width: '100%' or flex: 1 on Picker.
        paddingHorizontal: 5,
        borderRightWidth: 0.5,
        borderRightColor: Styles.colors.lightGrey,
    },
    // inputPicker: {
    //     // flex: 1,
    //     // width: '100%',
    //     // height: '100%',
    //     width: '100%',
    //     height: 30,  // Making it smaller than default makes it disappear on some phones?
    //     // borderWidth: 1, borderColor: 'red',
    //     // backgroundColor: 'yellow',
    // },
    itemQtyText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
    },
    midRight: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pickupTextWrapper: {
        marginHorizontal: 10,
        flex: 1,
    },
    pickupText: {
        fontSize: 14,
        // flex: 1,
    },
    sellByDateText: {
        fontSize: 14
    },
    pickupIconWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'pink',
    },
    pickupIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        width: 50,
        // height: 30,
        // lineHeight: 40,
        // marginHorizontal: 10,
        textAlign: 'center',
    },
    lower: {
        flex: 1,
        marginTop: 10,
        width: '100%',
        paddingHorizontal: 5,
        justifyContent: 'flex-start',
        alignItems: 'center',
        // backgroundColor: 'cyan',
        // borderWidth: 1, borderColor: 'red',
    },
    productNameWrapper: {
        marginTop: 10,
        // backgroundColor: 'yellow',
    },
    productName: {
        textAlign: 'center',
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
    },
    productDesc: {
        marginTop: 5,
        paddingHorizontal: 30,
        // backgroundColor: 'cyan',
    },

    lowerBodyNotBoughtWrapper: {
        width: '100%',
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'pink',
    },
    productBuyPriceWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        // alignItems: 'center',
        marginTop: 20,
        // backgroundColor: 'cyan',
    },
    productBuyTitle: {
        fontSize: 16,
        marginRight: 10,
    },
    productBuyPrice: {
        // fontFamily: Styles.fonts.mainFontBold,
        fontSize: 30,
        textAlign: 'center',
    },
    productBuyButtonView: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        // backgroundColor: 'lime',
    },
    productBuyButtonTitleWrapper: {
        height: 30,
        width: 200,
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        // backgroundColor: 'yellow',
        // position: 'relative',
    },
    productBuyButtonTitleLines: {
        height: '50%',
        width: '100%',
        borderTopWidth: 0.5,
        // borderTopColor: 'black',
        borderLeftWidth: 0.5,
        // borderLeftColor: 'black',
        borderRightWidth: 0.5,
        // borderRightColor: 'black',
        // backgroundColor: 'grey',
    },
    productBuyButtonTitle: {
        alignSelf: 'center',
        position: 'absolute',
        top: 5,
        backgroundColor: Styles.colors.backgroundWhite,
        width: 80,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    productBuyButton: {
        marginVertical: 5,
        marginHorizontal: 10,
        width: 150,
        height: 50,
    },
    productBuyButtonWrapper: {
        flexDirection: 'row',
        // backgroundColor: 'cyan',
    },
    lowerBodyWrapper: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        // borderWidth: 1, borderColor: 'red',
    },
    lowerBodyQtyAndPrice: {
        fontSize: 20,
    },
    lowerBodyBoughtWrapper: {
        width: '100%',
        flexDirection: 'row',
        marginTop: 5,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        // borderWidth: 1, borderColor: 'red',
        // backgroundColor: 'cyan',
    },
    lowerBodyBoughtTextWrapper: {
        flexShrink: 1,
        // borderWidth: 1, borderColor: 'blue',
    },
    lowerBodyBoughtTextTitle: {
        color: Styles.colors.brightRed,
        fontSize: 30,
        textAlign: 'center',
    },
    lowerBodyBoughtText: {
        marginTop: 5,
        fontSize: 14,
    },
    lowerBodyPickedUpTextWrapper: {
        width: '100%',
        padding: 20,
        borderRadius: 10,
        backgroundColor: Styles.colors.darkBlue2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    lowerBodyPickedUpTitle: {
        fontSize: 50,
        color: Styles.colors.textWhite,
    },
    lowerBodyPickedUpText: {
        fontSize: 14,
        color: Styles.colors.textWhite,
        textAlign: 'center',
    },
    lowerBodyQRButton: {
        width: 100,
        height: 100,
        margin: 10,
    },
    lowerBodyQRButtonText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 80,
    },
});

const pickerSelectStyles = StyleSheet.create({
    // underline: {
    //     borderTopWidth: 0,
    //     // borderTopColor: '#888988',
    //     // marginHorizontal: 4,
    //     // backgroundColor: 'pink',
    // },
    inputAndroid: {
        width: '100%',
        height: 30,
        margin: 0,
        // color: Styles.colors.textBlack,
        color: 'black',
        // textAlign: 'center',  // Doesn't work on Android. Blegh.
        paddingRight: 30,
        // backgroundColor: 'pink',
    },
    inputIOS: {
        width: '100%',
        height: 30,
        margin: 0,
        // color: Styles.colors.textBlack,
        color: 'black',
        textAlign: 'center',
        paddingRight: 30,
        // backgroundColor: 'pink',
    },
    viewContainer: {
        margin: 0,
        // backgroundColor: 'pink',
    },
    arrow: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 25,
        // color: 'black',
    },
});