> Document Template: v0.4.2

<p align="center">
  <h1 align="center"> <code>react-native-ping</code> </h1>
</p>

**English** | [简体中文](README.md)

This project is based on [react-native-ping@1.2.8](https://github.com/RoJoHub/react-native-ping/releases/tag/v1.2.8).

The version correspondence details are as follows:

| Name | Version(Npm Address) | Release Information | Supported RN Version | Supported Autolink | Compile API Version | Community Baseline Version | Source code address |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @react-native-ohos/react-native-ping | [~1.0.0](https://www.npmjs.com/package/@react-native-ohos/react-native-ping) | [GitHub Releases](https://github.com/react-native-oh-library/react-native-ping/releases) | `0.72.*`, `0.77.*`, `0.82.*`, `0.84.*`, `0.86.*` | partially(0.72) | API20+ | 1.2.8 | [sig](https://github.com/react-native-oh-library/react-native-ping/tree/sig) |

## Introduction

react-native-ping is a highly accurate ICMP Ping controller for React Native. It provides capabilities such as network connectivity testing (start) and network traffic statistics (getTrafficStats).

## Installation

Go to the project directory and run the following command:

**npm**

```bash
npm install @react-native-ohos/react-native-ping
```

**yarn**

```bash
yarn add @react-native-ohos/react-native-ping
```

## Link

| Version | Supported Autolink | Supported RN Version |
| --- | --- | --- |
| ~1.0.0 | partially(0.72) | 0.72, 0.77, 0.82, 0.84, 0.86 |

Follow the Autolink guide to configure your project. <https://gitcode.com/CPF-RN/ohos_react_native/blob/main/docs/en/02-development/02-development-guide/autolinking.md>

If the version you are using supports Autolink and the project has integrated Autolink, you can skip the ManualLink configuration.
<details>
  <summary>ManualLink: This step provides guidance for manually configuring native dependencies.</summary>

Open the `harmony` directory of the OpenHarmony project in DevEco Studio.

### 1. Overrides RN SDK

To ensure the project relies on the same version of the RN SDK, you need to add an `overrides` field in the project's root `oh-package.json5` file, specifying the RN SDK version to be used. The replacement version can be a specific version number, a semver range, or a locally available HAR package or source directory.

For more information about the purpose of this field, please refer to the [official documentation](https://developer.huawei.com/consumer/en/doc/harmonyos-guides-V5/ide-oh-package-json5-V5#en-us_topic_0000001792256137_overrides).

```json
{
  "overrides": {
    "@rnoh/react-native-openharmony": "file:../node_modules/@react-native-oh/react-native-harmony/react_native_openharmony.har" // a locally available HAR package
    // "@rnoh/react-native-openharmony": "0.82.18" // ohpm version
    // "@rnoh/react-native-openharmony" : "./react_native_openharmony" // source code directory
  }
}
```

### 2. Introducing Native Code

Currently, two methods are available:

- Use the HAR file.
- Directly link to the source code.

Method 1 (recommended): Use the HAR file.

> [!TIP] The HAR file is stored in the `harmony` directory in the installation path of the third-party library.

Open `entry/oh-package.json5` file and add the following dependencies:

```json
"dependencies": {
    "@react-native-ohos/react-native-ping": "file:../../node_modules/@react-native-ohos/react-native-ping/harmony/RNPing.har"
  }
```

Click the `sync` button in the upper right corner.

Alternatively, run the following command on the terminal:

```bash
cd entry
ohpm install
```

Method 2: Directly link to the source code.

> [!TIP] For details, see [Directly Linking Source Code](https://gitcode.com/CPF-RN/usage-docs/blob/master/en/link-source-code.md).

### 3. Configuring CMakeLists and Introducing RNCPingPackage

Open `entry/src/main/cpp/CMakeLists.txt` and add the following code:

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

Open `entry/src/main/cpp/PackageProvider.cpp` and add the following code:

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

### 4. Introducing RNReactNativePingPackage on the ArkTS Side

Open `entry/src/main/ets/RNPackagesFactory.ets` and add the following code:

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

### Running

Click the `sync` button in the upper right corner.

Alternatively, run the following command on the terminal:

```bash
cd entry
ohpm install
```

Then build and run the code.

## Constraints

### Compatibility

1. RNOH 0.72.59 / 0.77.18-1 / 0.82.7, HarmonyOS SDK API 20, DevEco Studio 6.0.1.260, ROM NEXT.0.0.71.
2. RNOH 0.84.2 (RN 0.84.1), HarmonyOS SDK API 26, DevEco Studio 26.0.0. The library example passed bundle and HAP builds.
3. RNOH 0.86.1 (RN 0.86.3), HarmonyOS SDK API 26, DevEco Studio 26.0.0. The library example passed bundle and HAP builds.

### Permission Requirements

Add the following code in `entry/src/main/module.json5`:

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

### Compiling and Running API Requirements

> [!TIP] Currently, this third-party library supports compilation in projects with `API20+` and running on ROMs with `API20+`.

> [!TIP] The following features depend on APIs of specific versions. Compiling projects with or running on versions lower than the specified API version may cause some features to be restricted.
1. Version 1.0.0 introduced the system probe result structure. On `API20+` ROMs, Ping uses the system network probe. Version `1.0.1-beta.1` has an IPv4 socket fallback for earlier ROMs. [NetConn_ProbeResultInfo](https://developer.huawei.com/consumer/en/doc/harmonyos-references/capi-netconnection-netconn-proberesultinfo)

## Example

The following code shows the basic use scenario of the repository:

> [!WARNING] The name of the imported repository remains unchanged.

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
      <Text>{rtt === null ? 'RTT unavailable' : `RTT: ${rtt}ms`}</Text>
    </View>
  );
}
```

## How to Use

**Ping a host**

```javascript
import Ping from 'react-native-ping';

Ping.start('114.114.114.114').then(rtt => console.log(rtt)).catch(console.error);
```

**Read traffic statistics**

```javascript
import Ping from 'react-native-ping';

Ping.getTrafficStats().then(stats => console.log(stats)).catch(console.error);
```

## Available APIs

> [!TIP] The "Platform" column indicates where the original library supports the API.

> [!TIP] The "OpenHarmony Platform Support" column uses "Yes", "No", and "partially". Usage is consistent across platforms, with behavior aligned with iOS or Android.

### API

| Name | Type | Parameter Type | Return Value | Required | Platform | OpenHarmony Platform Support | Description |
| --- | --- | --- | --- | --- | --- | --- | --- |
| start | function | `ipAddress: string, options?: PingOptions` | `Promise<number>` | `ipAddress` is required | Android/iOS | partially | Probes the IP address and returns RTT in milliseconds. On OpenHarmony, `options.timeout` sets the probe duration. `payloadSize` is iOS-only. |
| getTrafficStats | function | / | `Promise<TrafficStats>` | No | Android/iOS | Yes | Reads device traffic totals and average transfer rates between successive calls. |

### getTrafficStats

| Name | Description | Type | Platform | OpenHarmony Platform Support |
| ---- | ----------- | ---- | -------- | ---------------------------- |
| receivedNetworkSpeed | Receiving speed | string | All | Yes |
| sendNetworkSpeed | Sending speed | string | All | Yes |
| receivedNetworkTotal | Total received | string | All | Yes |
| sendNetworkTotal | Total sent | string | All | Yes |

### Error Codes

| Name | Description | Type | Platform | OpenHarmony Platform Support |
| ---- | ----------- | ---- | -------- | ---------------------------- |
| PingUtil_Message_Timeout | Timeout | string | iOS,Android | No |
| PingUtil_Message_PreviousPingIsStillRunning | Running | string | / | No |
| PingUtil_Message_HostErrorNotSetHost | IP not set | string | iOS,Android | Yes |
| PingUtil_Message_HostErrorUnknown | Unknown host error | string | iOS,Android | Yes |
| PingUtil_Message_HostErrorHostNotFound | Host not found | string | Only iOS | No |
| PingUtil_Message_Unknown | Unknown error | string | Only iOS | No |

## Known Issues

- The options configuration of the start method does not take effect
- Only PingUtil_Message_HostErrorNotSetHost and PingUtil_Message_HostErrorUnknown are supported among the error codes, and the others are not supported

## Other

None

## Directory Structure

```text
/react-native-ping                                   # Project root (npm package root)
├── harmony/                                         # HarmonyOS adaptation code
│   ├── RNPing.har                                   # HarmonyOS HAR package
│   └── RNPing/                                      # HarmonyOS module sources
│       ├── index.ets                                # Module entry
│       ├── ts.ets                                   # Package and TurboModule exports
│       ├── oh-package.json5                         # HarmonyOS module dependency config
│       └── src/main/
│           ├── ets/                                 # ArkTS adapter code and codegen output
│           ├── cpp/                                 # C++ adapter code, PingTool and codegen output
│           └── module.json5                         # Module and permission config
├── internal/                                        # TurboModule Spec
│   └── NativePing.ts
├── xts/                                             # Automated tests
├── example/                                         # Gate example (rnt demo / upstream demo)
├── index.js                                         # JavaScript entry
├── index.d.ts                                       # Type declarations
├── package.json                                     # Package metadata, files whitelist and scripts
├── README.md                                        # Chinese documentation
├── README_en.md                                     # English documentation
├── CHANGELOG.md                                     # Version history
├── README.OpenSource                                # Open source declaration
├── COMMITTERS.md                                    # Maintainer list
├── OAT.xml                                          # OAT self-check config
└── LICENSE                                          # License
```

## How to Contribute

If you find any problem when using react-native-ping, submit an [issue](https://github.com/react-native-oh-library/react-native-ping/issues) or a [PR](https://github.com/react-native-oh-library/react-native-ping/pulls).

## License

The repository is based on [The MIT License (MIT)](https://github.com/RoJoHub/react-native-ping/blob/master/LICENSE).
