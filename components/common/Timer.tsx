import { Text, View, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import Styles from './Styles'

type Props = {
    time: number,
    textStyle?: object,
    onStop?: () => void
}
const Timer = (props: Props) => {
    const { time, onStop, textStyle } = props

    const [count, setCount] = useState(time)

    useEffect(() => {
        let interval: NodeJS.Timeout | undefined = undefined;
        if (count) {
            interval = setInterval(() => setCount((seconds: number) => seconds - 1), 1000)
        } else {
            onStop && onStop()
            interval && clearInterval(interval)
        }
        return () => interval && clearInterval(interval)
    }, [count])


    return (
        <View>
            <Text style={[styles.text, textStyle]}>
                {getDuration(count)}
            </Text>
        </View>
    )
}

export default Timer

const styles = StyleSheet.create({
    text: {
        alignSelf: 'flex-end',
        fontSize: 14,
        paddingRight: 10,
        color: Styles.colors.textRed
    }
});


function get2D(num: number): string {
    if (String(num).length < 2) {
        return '0' + num
    }
    return num.toString()
}

function getDuration(seconds: number): string {
    const secs = get2D(seconds % 60)
    const mins = get2D(Math.floor(seconds / 60))

    return `${mins}:${secs}`
}
