# react-native-ping example

**English** | [简体中文](./README.md)

- `rnt demo` contains the RNT connectivity and traffic statistics cases.
- `源库 demo` comes from upstream v1.2.8 and accepts an IP address to measure round-trip time.

The default `package.json` uses RN 0.82 and matches `package_0.82.json`. In a separate copy, replace it with `package_0.72.json`, `package_0.77.json`, `package_0.84.json`, or `package_0.86.json` to select the corresponding framework.

## Build the example

Run these commands from the repository root for RN 0.86. For RN 0.84, copy `package_0.84.json` instead.

```sh
cd react-native-ping
npm pack
cd ../example
cp package_0.86.json package.json
npm install --legacy-peer-deps
npm run dev
cd harmony
ohpm install --all
```

`npm run dev` generates `bundle.harmony.js`. In DevEco Studio, open `example/harmony`, configure signing for `com.example.rnping`, and build the HAP.
