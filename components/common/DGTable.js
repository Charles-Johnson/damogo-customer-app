import React from 'react';
import {
    View,
    ScrollView,
    Text,
    StyleSheet
} from 'react-native'

import Styles from './Styles';


export default class DGTable extends React.Component {

    constructor(props) {
        super(props);
    }

    render() {
        let rowsCount = parseInt(this.props.rows);
        let columnsCount = parseInt(this.props.columns);
        let textList = this.props.text;
        let rowView = [];
        let listTextHandler = 0;
        for (let i = 0; i < rowsCount; i++) {
            let Columns = [];
            for (let j = 0; j < columnsCount; j++) {
                Columns.push(<View key={j} style={styles.itemView}><Text style={[styles.itemText, styles.answer]}>{textList[listTextHandler]}</Text></View>);

                listTextHandler++;
            }
            rowView.push(<View style={styles.tableRow} key={i}>{Columns}</View>);

        }
        // console.log(rowView);
        return (
            <View style={styles.body}>
                {rowView}
            </View>
        )

    }
}

const styles = StyleSheet.create({
    body: {
        // margin: 20,
        flexDirection: 'column'
    },
    tableRow: {
        flexDirection: 'row'
    },
    itemView: {
        flex: 1,
        borderWidth: .5,
        borderColor: "black",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
    },
    itemText: {
        textAlign: "center"
    },
    answer: {
        marginTop: 5,
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 12,
    },


})