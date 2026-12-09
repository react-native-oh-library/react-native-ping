/*
 * MIT License
 *
 * Copyright (c) 2026 Huawei Device Co., Ltd.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

// Adapted from RoJoHub/react-native-ping v1.2.8, example/App.js (MIT).
import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ping from 'react-native-ping';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
    padding: 16,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    alignSelf: 'stretch',
    paddingHorizontal: 8,
  },
  buttonText: {
    fontSize: 24,
    padding: 32,
  },
  msText: {
    fontSize: 24,
    padding: 32,
  },
});

export default function UpstreamPingDemo() {
  const [ipAddress, setIpAddress] = useState('114.114.114.114');
  const [ms, setMs] = useState<number | string>('');

  const onPressButton = async () => {
    const option = {timeout: 1000};
    let nextMs: number | string = '';
    try {
      nextMs = await Ping.start(ipAddress, option);
      console.log(nextMs);
    } catch (error) {
      console.error(error);
    }

    setMs(nextMs);
    try {
      console.log(await Ping.getTrafficStats());
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={setIpAddress}
        value={ipAddress}
        autoCapitalize="none"
      />
      <TouchableOpacity onPress={onPressButton}>
        <Text style={styles.buttonText}>Ping</Text>
      </TouchableOpacity>
      <Text style={styles.msText}>ms:{ms}</Text>
    </View>
  );
}
