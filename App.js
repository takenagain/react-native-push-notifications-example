/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {Component} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {requestPushPermission} from './pushNotifications';

export default class App extends Component {

    componentDidMount() {
        requestPushPermission().catch(error => {
            console.warn('Push notification permission request failed', error);
        });
    }

    render() {
        return (
            <View style={styles.container}>
                <Text style={styles.welcome}>Welcome to React Native!</Text>
                <Text style={styles.instructions}>To get started, edit App.js</Text>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',
    },
    welcome: {
        fontSize: 20,
        textAlign: 'center',
        margin: 10,
    },
    instructions: {
        textAlign: 'center',
        color: '#333333',
        marginBottom: 5,
    },
});
