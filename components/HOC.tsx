// @ts-nocheck

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-navigation';

export const handleBackground = (
    Screen: (props: object) => JSX.Element,
    backgroundColor: string,
    barStyle: 'light-content' | 'dark-content'
): (props: object) => JSX.Element => {
    return (props: any) => (<SafeAreaView style={{ flex: 1, backgroundColor }} forceInset={{ bottom: 'never' }}>
        <StatusBar backgroundColor={backgroundColor} barStyle={barStyle} />
        <Screen {...props} />
    </SafeAreaView>);
};