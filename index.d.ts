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

type PingOptions = {
  /** Amount of time in ms to wait before reporting ping failed (Default: 1000ms) */
  timeout?: number;
  /** [iOS only] Size of the payload to send to the server (Default: 56 bytes) */
  payloadSize?: number;
};

type TrafficStats = {
  receivedNetworkSpeed: string;
  receivedNetworkTotal: string;
  sendNetworkSpeed: string;
  sendNetworkTotal: string;
};

export default class Ping {
  /**
   * Ping a specified server and return the RTT (Round-trip time) in ms
   * 
   * @param ipAddress IP Address of the server to ping (eg: 8.8.8.8)
   * @param options   Optional parameters
   */
  static start(
    ipAddress: string,
    options?: PingOptions,
  ): Promise<number>;

  static getTrafficStats(): Promise<TrafficStats>;
}
