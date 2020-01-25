import * as React from "react";
import { StyleSheet, View, ScrollView, Dimensions, Image } from "react-native";


const BackgroundCarousel = props => {
    scrollRef = React.createRef();
    const [currentIndex, setIndex] = React.useState(0)

    const setSelectedIndex = event => {
        const contentOffset = event.nativeEvent.contentOffset;
        const viewSize = event.nativeEvent.layoutMeasurement;

        // Divide the horizontal offset by the width of the view to see which page is visible
        const selectedIndex = Math.floor(contentOffset.x / viewSize.width);
        setIndex(selectedIndex)
    };

    const { images } = props;
    return (
        <View style={{ height: "100%", width: "100%" }}>
            <ScrollView
                horizontal
                pagingEnabled
                onMomentumScrollEnd={setSelectedIndex}
                ref={this.scrollRef}
            >
                {images.map(image => (
                    <Image
                        style={styles.backgroundImage}
                        source={{ uri: image }}
                        key={image}
                    />
                ))}
            </ScrollView>
            <View style={styles.circleDiv}>
                {images.map((image, i) => (
                    <View
                        style={[
                            styles.whiteCircle,
                            { opacity: i === currentIndex ? 0.5 : 1 }
                        ]}
                        key={image}
                        active={i === currentIndex}
                    />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    backgroundImage: {
        height: "100%",
        width: Dimensions.get("window").width
    },
    circleDiv: {
        position: "absolute",
        bottom: 15,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: 10
    },
    whiteCircle: {
        width: 6,
        height: 6,
        borderRadius: 3,
        margin: 5,
        backgroundColor: "#fff"
    }
});

export { BackgroundCarousel };