/**
 * MIT License
 *
 * Copyright (C) 2026 Huawei Device Co., Ltd.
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

const loadPing = ({ useTurbo = true } = {}) => {
  global.__RN_TURBO_REGISTRY__ = useTurbo
    ? { get: jest.fn(() => global.__RN_TURBO_MODULE__) }
    : undefined;

  let Ping;
  jest.isolateModules(() => {
    /* eslint-disable global-require */
    Ping = require('../index').default;
  });
  return Ping;
};

describe('react-native-ping package entry', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.__RN_TURBO_MODULE__ = {
      start: jest.fn().mockResolvedValue(18),
      getTrafficStats: jest.fn().mockResolvedValue({
        receivedNetworkSpeed: '1KB/s',
        receivedNetworkTotal: '2MB',
        sendNetworkSpeed: '3KB/s',
        sendNetworkTotal: '4MB',
      }),
    };
    global.__RN_NATIVE_PING__ = {
      start: jest.fn().mockResolvedValue(27),
      getTrafficStats: jest.fn().mockResolvedValue({
        receivedNetworkSpeed: '5KB/s',
        receivedNetworkTotal: '6MB',
        sendNetworkSpeed: '7KB/s',
        sendNetworkTotal: '8MB',
      }),
    };
  });

  test('resolves RNCPing through TurboModuleRegistry', async () => {
    const Ping = loadPing();

    await expect(Ping.start('1.1.1.1', { timeout: 5000 })).resolves.toBe(18);
    expect(global.__RN_TURBO_REGISTRY__.get).toHaveBeenCalledWith('RNCPing');
    expect(global.__RN_TURBO_MODULE__.start).toHaveBeenCalledWith(
      '1.1.1.1',
      { timeout: 5000 },
    );
  });

  test('falls back to NativeModules.Ping when TurboModuleRegistry is unavailable', async () => {
    const Ping = loadPing({ useTurbo: false });

    await expect(Ping.start('8.8.8.8')).resolves.toBe(27);
    expect(global.__RN_NATIVE_PING__.start).toHaveBeenCalledWith(
      '8.8.8.8',
      undefined,
    );
  });

  test('passes native start errors through to the caller', async () => {
    const error = new Error('probe failed');
    global.__RN_TURBO_MODULE__.start.mockRejectedValueOnce(error);
    const Ping = loadPing();

    await expect(Ping.start('192.0.2.1', { timeout: 1000 })).rejects.toBe(error);
  });

  test('returns traffic statistics from the TurboModule', async () => {
    const Ping = loadPing();

    await expect(Ping.getTrafficStats()).resolves.toEqual({
      receivedNetworkSpeed: '1KB/s',
      receivedNetworkTotal: '2MB',
      sendNetworkSpeed: '3KB/s',
      sendNetworkTotal: '4MB',
    });
    expect(global.__RN_TURBO_MODULE__.getTrafficStats).toHaveBeenCalledTimes(1);
  });

  test('returns traffic statistics from the NativeModules fallback', async () => {
    const Ping = loadPing({ useTurbo: false });

    await expect(Ping.getTrafficStats()).resolves.toEqual({
      receivedNetworkSpeed: '5KB/s',
      receivedNetworkTotal: '6MB',
      sendNetworkSpeed: '7KB/s',
      sendNetworkTotal: '8MB',
    });
    expect(global.__RN_NATIVE_PING__.getTrafficStats).toHaveBeenCalledTimes(1);
  });
});
