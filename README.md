> 文档模板：v0.4.2

<p align="center">
  <h1 align="center"> <code>react-native-ping</code> </h1>
</p>

[English](README_en.md) | **简体中文**

本项目基于 [react-native-ping@1.2.8](https://github.com/RoJoHub/react-native-ping/releases/tag/v1.2.8) 开发。

版本所属关系如下：

| 三方库名称 | 三方库版本（npm地址） | 发布信息 | 支持RN版本 | Autolink | 编译API版本 | 社区基线版本 | 源码地址 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @react-native-ohos/react-native-ping | [~1.0.0](https://www.npmjs.com/package/@react-native-ohos/react-native-ping) | [GitHub Releases](https://github.com/react-native-oh-library/react-native-ping/releases) | `0.72.*`, `0.77.*`, `0.82.*`, `0.84.*`, `0.86.*` | partially(0.72) | API20+ | 1.2.8 | [sig](https://github.com/react-native-oh-library/react-native-ping/tree/sig) |

## 简介

react-native-ping 是一个高性能的 ICMP Ping 控制器，提供网络连通性测试（start）与网络流量统计（getTrafficStats）等能力。

## 下载安装

进入到工程目录并输入以下命令：

**npm**

```bash
npm install @react-native-ohos/react-native-ping
```

**yarn**

```bash
yarn add @react-native-ohos/react-native-ping
```

## Link

| 版本 | 是否支持Autolink | RN框架版本 |
| --- | --- | --- |
| ~1.0.0 | partially(0.72) | 0.72, 0.77, 0.82, 0.84, 0.86 |

使用 Autolink 的工程需要根据该文档配置，Autolink 框架指导文档：<https://gitcode.com/CPF-RN/ohos_react_native/blob/main/docs/zh-cn/02-开发/02-开发指南/Autolinking.md>

如您使用的版本支持 Autolink，并且工程已接入 Autolink，可跳过 ManualLink 配置。
<details>
  <summary>ManualLink: 此步骤为手动配置原生依赖项的指导</summary>

首先需要使用 DevEco Studio 打开项目里的 HarmonyOS 工程 `harmony`。

### 1. Overrides RN SDK

为了让工程依赖同一个版本的 RN SDK，需要在工程根目录的 `oh-package.json5` 添加 overrides 字段，指向工程需要使用的 RN SDK 版本。替换的版本既可以是一个具体的版本号，也可以是一个模糊版本，还可以是本地存在的 HAR 包或源码目录。

关于该字段的作用请阅读[官方说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides-V5/ide-oh-package-json5-V5#zh-cn_topic_0000001792256137_overrides)

```json
{
  "overrides": {
    "@rnoh/react-native-openharmony": "file:../node_modules/@react-native-oh/react-native-harmony/react_native_openharmony.har" // 指向本地 har 包的路径
    // "@rnoh/react-native-openharmony": "0.82.18" // ohpm 在线版本
    // "@rnoh/react-native-openharmony" : "./react_native_openharmony" // 指向源码路径
  }
}
```

### 2. 引入原生端代码

目前有两种方法：

- 通过 har 包引入；
- 直接链接源码。

方法一：通过 har 包引入（推荐）

> [!TIP] har 包位于三方库安装路径的 `harmony` 文件夹下。

打开 `entry/oh-package.json5`，添加以下依赖

```json
"dependencies": {
    "@react-native-ohos/react-native-ping": "file:../../node_modules/@react-native-ohos/react-native-ping/harmony/RNPing.har"
  }
```

点击右上角的 `sync` 按钮

或者在命令行终端执行：

```bash
cd entry
ohpm install
```

方法二：直接链接源码

> [!TIP] 如需使用直接链接源码，请参考[直接链接源码说明](https://gitcode.com/CPF-RN/usage-docs/blob/master/zh-cn/link-source-code.md)

### 3. 配置 CMakeLists 和引入 RNCPingPackage

打开 `entry/src/main/cpp/CMakeLists.txt`，添加：

```diff
project(rnapp)
cmake_minimum_required(VERSION 3.4.1)
set(CMAKE_SKIP_BUILD_RPATH TRUE)
set(RNOH_APP_DIR "${CMAKE_CURRENT_SOURCE_DIR}")
set(NODE_MODULES "${CMAKE_CURRENT_SOURCE_DIR}/../../../../../node_modules")
set(OH_MODULE_DIR "${CMAKE_CURRENT_SOURCE_DIR}/../../../oh_modules")
set(RNOH_CPP_DIR "${CMAKE_CURRENT_SOURCE_DIR}/../../../oh_modules/@rnoh/react-native-openharmony/src/main/cpp")
set(RNOH_GENERATED_DIR "${CMAKE_CURRENT_SOURCE_DIR}/generated")
set(LOG_VERBOSITY_LEVEL 1)
set(CMAKE_ASM_FLAGS "-Wno-error=unused-command-line-argument -Qunused-arguments")
set(CMAKE_CXX_FLAGS "-fstack-protector-strong -Wl,-z,relro,-z,now,-z,noexecstack -s -fPIE -pie")
+ set(OH_MODULES "${CMAKE_CURRENT_SOURCE_DIR}/../../../oh_modules")

set(WITH_HITRACE_SYSTRACE 1) # for other CMakeLists.txt files to use
add_compile_definitions(WITH_HITRACE_SYSTRACE)

add_subdirectory("${RNOH_CPP_DIR}" ./rn)

# RNOH_BEGIN: manual_package_linking_1
+ add_subdirectory("${OH_MODULES}/@react-native-ohos/react-native-ping/harmony/RNPing/src/main/cpp" ./ping)
# RNOH_END: manual_package_linking_1

file(GLOB GENERATED_CPP_FILES "${RNOH_CURRENT_SOURCE_DIR}/generated/*.cpp")

add_library(rnoh_app SHARED
    ${GENERATED_CPP_FILES}
    "./PackageProvider.cpp"
    "${RNOH_CPP_DIR}/RNOHAppNapiBridge.cpp"
)

target_link_libraries(rnoh_app PUBLIC rnoh)

# RNOH_BEGIN: manual_package_linking_2
+ target_link_libraries(rnoh_app PUBLIC rnoh_ping)
# RNOH_END: manual_package_linking_2
```

打开 `entry/src/main/cpp/PackageProvider.cpp`，添加：

```diff
#include "RNOH/PackageProvider.h"
+ #include "RNCPingPackage.h"

using namespace rnoh;

std::vector<std::shared_ptr<Package>> PackageProvider::getPackages(Package::Context ctx) {
    return {
+     std::make_shared<RNCPingPackage>(ctx),
    };
}
```

### 4. 在 ArkTS 侧引入 RNReactNativePingPackage

打开 `entry/src/main/ets/RNPackagesFactory.ets`，添加：

```diff
  ...
+ import {RNReactNativePingPackage} from '@react-native-ohos/react-native-ping/ts';

export function createRNPackages(ctx: RNPackageContext): RNPackage[] {
  return [
+   new RNReactNativePingPackage(ctx),
  ];
}
```
</details>

### 运行

点击右上角的 `sync` 按钮

或者在命令行终端执行：

```bash
cd entry
ohpm install
```

然后编译、运行即可。

## 约束与限制

### 兼容性

1. RNOH：0.72.59 / 0.77.18-1 / 0.82.7，SDK：HarmonyOS API 20，IDE：DevEco Studio 6.0.1.260，ROM：NEXT.0.0.71。
2. RNOH：0.84.2（RN 0.84.1），SDK：HarmonyOS API 26，IDE：DevEco Studio 26.0.0。库内 example 的 bundle 和 HAP 构建通过。
3. RNOH：0.86.1（RN 0.86.3），SDK：HarmonyOS API 26，IDE：DevEco Studio 26.0.0。库内 example 的 bundle 和 HAP 构建通过。

### 权限要求

在 `entry/src/main/module.json5` 中添加：

```json
requestPermissions: [
  {
    name: "ohos.permission.INTERNET",
  },
  {
    name: "ohos.permission.GET_NETWORK_INFO",
  },
  {
    name: "ohos.permission.GET_WIFI_INFO",
  },
],
```

### 编译运行API要求

> [!TIP] 当前三方库支持在 `API20+` 工程编译，及 `API20+` ROM运行。

> [!TIP] 以下功能依赖特定版本的API，使用 `低于指定API版本的工程编译` 或 `低于指定API版本的ROM运行` 均可能导致部分功能受限。
1. 1.0.0 版本引入网络探测结果结构，`API20+` ROM 使用系统网络探测接口。`1.0.1-beta.1` 在低于 API 20 的 ROM 上走 IPv4 socket 兼容路径。[NetConn_ProbeResultInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-netconnection-netconn-proberesultinfo)

## 使用示例

下面的代码展示了这个库的基本使用场景：

> [!WARNING] 使用时 import 的库名不变。

```tsx
import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import Ping from 'react-native-ping';

export default function PingExample() {
  const [rtt, setRtt] = useState<number | null>(null);

  const handlePing = async () => {
    try {
      const value = await Ping.start('114.114.114.114');
      setRtt(value);
    } catch (error) {
      setRtt(null);
      console.error(error);
    }
  };

  return (
    <View style={{flex: 1, justifyContent: 'center', padding: 16}}>
      <TouchableOpacity onPress={handlePing}>
        <Text>Ping</Text>
      </TouchableOpacity>
      <Text>{rtt === null ? '未获取到 RTT' : `RTT: ${rtt}ms`}</Text>
    </View>
  );
}
```

## 使用说明

**Ping 测试**

```javascript
import Ping from 'react-native-ping';

Ping.start('114.114.114.114').then(rtt => console.log(rtt)).catch(console.error);
```

**流量统计**

```javascript
import Ping from 'react-native-ping';

Ping.getTrafficStats().then(stats => console.log(stats)).catch(console.error);
```

## 接口说明

> [!TIP] 「平台」列表示原三方库支持该接口的平台。

> [!TIP] 「OpenHarmony平台支持」列用「是」「否」「部分支持」标注适配情况。使用方法跨平台一致，效果对标 iOS 或 Android 的效果。

### API

| 名称 | 类型 | 参数类型 | 返回值 | 必填 | 平台 | OpenHarmony平台支持 | 描述 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| start | function | `ipAddress: string, options?: PingOptions` | `Promise<number>` | `ipAddress` 是 | Android/iOS | 部分支持 | 探测指定 IP 地址并返回 RTT（毫秒）。OpenHarmony 将 `options.timeout` 换算为探测时长，不支持 `payloadSize`。 |
| getTrafficStats | function | / | `Promise<TrafficStats>` | 否 | Android/iOS | 是 | 获取设备累计流量和两次读取之间的平均速率。 |

### getTrafficStats

| 名称 | 描述 | 类型 | 平台 | OpenHarmony平台支持 |
| ---- | ---- | ---- | ---- | ------------------- |
| receivedNetworkSpeed | 接收速度 | string | All | 是 |
| sendNetworkSpeed | 发送速度 | string | All | 是 |
| receivedNetworkTotal | 接收总量 | string | All | 是 |
| sendNetworkTotal | 发送总量 | string | All | 是 |

### 错误码

| 名称 | 描述 | 类型 | 平台 | OpenHarmony平台支持 |
| ---- | ---- | ---- | ---- | ------------------- |
| PingUtil_Message_Timeout | 超时 | string | iOS,Android | 否 |
| PingUtil_Message_PreviousPingIsStillRunning | 正在运行 | string | / | 否 |
| PingUtil_Message_HostErrorNotSetHost | 未设置ip | string | iOS,Android | 是 |
| PingUtil_Message_HostErrorUnknown | host未知错误 | string | iOS,Android | 是 |
| PingUtil_Message_HostErrorHostNotFound | host找不到 | string | Only iOS | 否 |
| PingUtil_Message_Unknown | 未知错误 | string | Only iOS | 否 |

## 遗留问题

- start方法的options配置不生效
- 错误码只支持PingUtil_Message_HostErrorNotSetHost和PingUtil_Message_HostErrorUnknown，其他不支持

## 其他

无

## 目录结构

```text
/react-native-ping                                   # 项目根目录（npm 包根）
├── harmony/                                         # 鸿蒙适配代码
│   ├── RNPing.har                                   # HarmonyOS HAR 包
│   └── RNPing/                                      # 鸿蒙模块源码
│       ├── index.ets                                # 模块入口
│       ├── ts.ets                                   # Package 与 TurboModule 导出
│       ├── oh-package.json5                         # 鸿蒙模块依赖配置
│       └── src/main/
│           ├── ets/                                 # ArkTS 适配代码与 codegen 产物
│           ├── cpp/                                 # C++ 适配代码、PingTool 与 codegen 产物
│           └── module.json5                         # 模块与权限配置
├── internal/                                        # TurboModule Spec
│   └── NativePing.ts
├── xts/                                             # 自动化测试
├── example/                                         # 门禁示例工程（rnt demo / 源库 demo）
├── index.js                                         # JS 入口
├── index.d.ts                                       # 类型声明
├── package.json                                     # 包信息、files 白名单与脚本
├── README.md                                        # 中文说明
├── README_en.md                                     # 英文说明
├── CHANGELOG.md                                     # 版本更新记录
├── README.OpenSource                                # 开源软件声明
├── COMMITTERS.md                                    # 维护者名单
├── OAT.xml                                          # OAT 自检配置
└── LICENSE                                          # 许可证
```

## 贡献代码

使用过程中发现任何问题都可以提交 [Issue](https://github.com/react-native-oh-library/react-native-ping/issues)，当然，也非常欢迎提交 [PR](https://github.com/react-native-oh-library/react-native-ping/pulls)。

## 开源协议

本项目基于 [The MIT License (MIT)](https://github.com/RoJoHub/react-native-ping/blob/master/LICENSE)，请自由地享受和参与开源。
