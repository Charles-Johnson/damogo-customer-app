import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    ScrollView,
    Dimensions,
    Text,
    Image,
    Alert,
    Linking,
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';

import ApiConn from './services/ApiConn';

// Display component for choosing a number.
export default class OfferDetail extends React.Component {
    constructor() {
        // Config.log(3, "EditTemplate: constructor.");
        super();

        this.product_type = "";
        this.product_id = "";
        this.product_name = "";
        this.image_path = "";
        this.unit = "";
        this.original_price = "";
        this.sale_price = "";
        this.discount = "";
        this.pickup_start_time = "";
        this.pickup_end_time = "";
        this.offer_id = "";
        this.offer_date = "";
        this.offer_state = "";
        this.sold_datetime = "";
        // this.customer_name = "";
        // this.customer_phone = "";
        // this.customer_order_id = "";
        // this.receipt_code = "";

        this.customer_name = "Peter Panthamous";
        this.customer_phone = "123-456-7890";
        this.customer_order_id = "12353";
        this.receipt_code = "230dii281kl";

        this.state = {
            refreshing: false,  // For spinner while saving template.
        }
    }

    componentDidMount() {
        // If something was passed in, let's start processing for local use!
        // let thisItem = { image_path: Config.images.defaultFoodPic, };  // Stub.
        let thisItem = {};  // Handle for cases of no item passed in.
        if (Config.exists('navigation', this.props) && Config.exists('item', this.props.navigation.state.params))  // Handle for when something is passed in.
            thisItem = this.props.navigation.state.params.item;

        Config.log(5, "OfferDetail: componentDidMount: thisItem:", thisItem);
        if (Config.exists('product_type', thisItem)) this.product_type = thisItem.product_type;
        if (Config.exists('product_id', thisItem)) this.product_id = thisItem.product_id;
        if (Config.exists('product_name', thisItem)) this.product_name = thisItem.product_name;
        if (Config.exists('image_path', thisItem)) this.image_path = thisItem.image_path;
        if (Config.exists('unit', thisItem)) this.unit = thisItem.unit;
        if (Config.exists('original_price', thisItem)) this.original_price = thisItem.original_price;
        if (Config.exists('sale_price', thisItem)) this.sale_price = thisItem.sale_price;
        if (Config.exists('discount', thisItem)) this.discount = thisItem.discount;
        if (Config.exists('pickup_start_time', thisItem)) this.pickup_start_time = thisItem.pickup_start_time;
        if (Config.exists('pickup_end_time', thisItem)) this.pickup_end_time = thisItem.pickup_end_time;
        if (Config.exists('offer_id', thisItem)) this.offer_id = thisItem.offer_id;
        if (Config.exists('offer_date', thisItem)) this.offer_date = thisItem.offer_date;
        if (Config.exists('offer_state', thisItem)) this.offer_state = thisItem.offer_state;
        if (Config.exists('sold_datetime', thisItem)) this.sold_datetime = thisItem.sold_datetime;
        // if (Config.exists('customer_name', thisItem)) this.customer_name = thisItem.customer_name;
        // if (Config.exists('customer_phone', thisItem)) this.customer_phone = thisItem.customer_phone;
        // if (Config.exists('customer_order_id', thisItem)) this.customer_order_id = thisItem.customer_order_id;
        // if (Config.exists('receipt_code', thisItem)) this.receipt_code = thisItem.receipt_code;

        this.setState({ refreshToggle: !this.state.refreshToggle, });  // Force refresh after setting all the values.
    }

    markPickedUp = () => {
        Config.log(3, "OfferDetail: markPickedUp.");

        Alert.alert("Mark Picked Up", "Are you sure you want to mark this offer as Picked Up?",
            [
                {
                    text: 'Cancel', onPress: () => {
                        Config.log(5, "OfferDetail: markPickedUp: Alert cancelled.");
                        resolve();
                    }
                    , style: 'cancel'
                },
                {
                    text: 'SUBMIT', onPress: () => {
                        Config.log(5, "OfferDetail: markPickedUp: marking: this.offer_id:", this.offer_id);

                        this.setState({ refreshing: true, });
                        ApiConn.pickupOffer(this.offer_id)
                            .then(() => {
                                Config.log(5, "OfferDetail: markPickedUp: SUCCESS.");

                                this.setState({ refreshing: false, });

                                this.props.navigation.goBack();  // Go back to the template list!
                                ApiConn.getListOfOffers(new Date(), []);  // Force new list of templates!
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "OfferDetail: markPickedUp: ERROR:", error);
                            });
                    }
                },
            ]);
    }

    cancelSale = () => {
        Config.log(3, "OfferDetail: cancelSale.");

        Alert.alert("Cancel Sale", "Are you sure you want to cancel and remove this sold offer? A notification will be sent to the customer.",
            [
                {
                    text: 'Cancel', onPress: () => {
                        Config.log(5, "OfferDetail: cancelSale: Alert cancelled.");
                        resolve();
                    }
                    , style: 'cancel'
                },
                {
                    text: 'SUBMIT', onPress: () => {
                        Config.log(5, "OfferDetail: cancelSale: cancelling sale: this.offer_id:", this.offer_id);

                        this.setState({ refreshing: true, });
                        ApiConn.cancelOffer(this.offer_id)
                            .then(() => {
                                Config.log(5, "OfferDetail: cancelSale: SUCCESS.");

                                this.setState({ refreshing: false, });

                                this.props.navigation.goBack();  // Go back to the template list!
                                ApiConn.getListOfOffers(new Date(), []);  // Force new list of templates!
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "OfferDetail: cancelSale: ERROR:", error);
                            });
                    }
                },
            ]);
    }

    callPhone = () => {
        Linking.canOpenURL("tel:" + this.customer_phone)
            .then((supported) => {
                if (!supported) {
                    Config.log(1, "OfferDetail: callPhone: Can not handle calling phone number!");
                } else {
                    return Linking.openURL("tel:" + this.customer_phone);
                }
            })
            .catch((error) => {
                Config.log(1, "OfferDetail: callPhone: ERROR:", error);
            });
    }

    render() {
        Config.log(3, "OfferDetail: render.");
        // Config.log(5, "OfferDetail: render: this:", this);

        let customer_section = null;
        let button_section = null;

        if (this.offer_state !== "U") {
            customer_section = (
                <View style={styles.itemSectionWrapper}>
                    <View style={styles.itemPriceLeft}>
                        <Text style={styles.sectionTitleText}>Customer:</Text>
                    </View>
                    <View style={styles.itemSectionTwoWide}>
                        {/* <Text style={styles.itemCustomerOrderId}>{this.customer_order_id}</Text> */}
                        <Text style={styles.itemBoldText}>{this.customer_name}</Text>
                        <TouchableOpacity style={styles.itemCustomerPhoneWrapper} onPress={this.callPhone}>
                            <Text style={[styles.itemBoldText, styles.itemIconText, styles.itemLinkText]}>{'\uf098'}</Text>
                            <Text style={[styles.itemBoldText, styles.itemLinkText]}> {this.customer_phone}</Text>
                        </TouchableOpacity>
                        <Text style={styles.itemStandardText}>SOLD: {this.sold_datetime}</Text>
                    </View>
                </View>
            );

            if (this.offer_state === "S") {
                button_section = (
                    <View style={styles.buttonWrapper}>
                        <TouchableOpacity style={styles.markPickedUpButton} onPress={this.markPickedUp}>
                            <Text style={styles.markPickedUpText}>Mark Picked Up</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.cancelSaleButton} onPress={this.cancelSale}>
                            <Text style={styles.cancelSaleText}>Cancel Sale</Text>
                        </TouchableOpacity>
                    </View>
                );
            }
        }

        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText}
                    left="back"
                    title={Config.i18n("offerDetailsHeader")}
                />
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, width: fullWidth }}>
                    {/* <View style={[Styles.common.mainBody, styles.mainBody]}> */}
                    <View style={styles.itemTitleWrapper}>
                        <Text style={styles.itemTitleText}>{this.product_name} ({this.unit})</Text>
                        {/* <Text style={styles.itemTitleSubText}>({this.unit}) - {(this.product_type === "P" ? "portion" : "item")}</Text> */}
                    </View>
                    <View style={styles.itemImageWrapper}>
                        <Image style={styles.itemImage}
                            resizeMode='contain'
                            // source={(this.image_path !== "") ? this.image_path : Config.images.noFoodPic} />
                            source={(this.image_path !== "") ? { uri: Config.apiUrl + this.image_path } : Config.images.defaultFoodPic} />
                    </View>
                    <View style={styles.itemInfoWrapper}>
                        <View style={styles.itemSectionWrapper}>
                            <View style={styles.itemSectionTitleWrapper}>
                                <Text style={styles.sectionTitleText}>Prices:</Text>
                            </View>
                            <View style={styles.itemSectionOneWide}>
                                <View style={styles.itemPriceOriginalWrapper}>
                                    <Text style={styles.itemsSmallText}>Orig: </Text>
                                    <Text style={[styles.itemStandardText, styles.itemPriceOriginalStrike]}>{Config.currencySymbolPrefix}{this.original_price.toLocaleString()}{Config.currencySymbolPostfix}</Text>
                                </View>
                                <View style={styles.itemPriceDiscountWrapper}>
                                    <Text style={styles.itemsSmallText}>Disc: </Text>
                                    <Text style={styles.itemStandardText}>{this.discount}%</Text>
                                </View>
                            </View>
                            <View style={[styles.itemSectionOneWide, styles.itemPriceRight]}>
                                <Text style={styles.itemSaleText}>Sale!</Text>
                                <Text style={styles.itemPriceSale}>{Config.currencySymbolPrefix}{this.sale_price.toLocaleString()}{Config.currencySymbolPostfix}</Text>
                            </View>
                        </View>
                        <View style={styles.itemSectionWrapper}>
                            <View style={styles.itemSectionTitleWrapper}>
                                <Text style={styles.sectionTitleText}>Pickup:</Text>
                            </View>
                            <View style={styles.itemSectionTwoWide}>
                                <Text style={styles.itemStandardText}>{this.offer_date}</Text>
                                <Text style={styles.itemStandardText}>{this.pickup_start_time} - {this.pickup_end_time}</Text>
                            </View>
                        </View>
                        {customer_section}
                        {button_section}
                    </View>
                    {/* </View> */}
                </ScrollView>
                {loadingIcon}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    headerText: {},
    mainBody: {},
    itemTitleWrapper: {
        width: '100%',
        alignItems: 'center',
        padding: 10,
        // borderWidth: 1, borderColor: 'blue',
    },
    itemTitleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 24,
        color: Styles.colors.textBlue,
    },
    itemTitleSubText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
    },
    itemImageWrapper: {
        width: '100%',
        // marginVertical: 5,
        // borderWidth: 1, borderColor: 'green',
    },
    itemImage: {
        height: 150,
        width: '100%',
    },
    itemInfoWrapper: {
        width: '100%',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    itemSectionWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-start',
        marginVertical: 5,
        // borderWidth: 1, borderColor: 'green',
    },
    itemSectionTitleWrapper: {
        flex: 1,
    },
    sectionTitleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
    },
    itemSectionOneWide: {
        flex: 1,
    },
    itemSectionTwoWide: {
        flex: 2,
        alignItems: 'flex-end'
    },
    itemPriceOriginalWrapper: {
        flexDirection: 'row',
    },
    itemPriceOriginalStrike: {
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        textDecorationColor: 'red',
    },
    itemPriceDiscountWrapper: {
        flexDirection: 'row',
    },
    itemPriceRight: {
        backgroundColor: Styles.colors.brightRed,
        alignItems: 'flex-end',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    itemsSmallText: {
        fontFamily: Styles.fonts.mainFontRegular,
    },
    itemStandardText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 16,
    },
    itemBoldText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    itemLinkText: {
        color: Styles.colors.textBlue,
    },
    itemIconText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
    },
    itemSaleText: {
        fontFamily: Styles.fonts.mainFontBoldItalic,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
    itemPriceSale: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 24,
        color: Styles.colors.textWhite,
    },
    itemCustomerPhoneWrapper: {
        flexDirection: 'row',
    },
    buttonWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 10,
    },
    markPickedUpButton: {
        marginTop: 10,
        width: 250,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.buttonBackground,
    },
    markPickedUpText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.buttonTextColor,
    },
    cancelSaleButton: {
        marginTop: 25,
        width: 200,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.backgroundWhite,
        borderWidth: 1, borderColor: Styles.colors.backgroundBlue,
    },
    cancelSaleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.textBlue,
    },
});