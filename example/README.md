# react-native-ping 示例工程

[English](./README.en.md) | **简体中文**

- `rnt demo` 提供 RNT 中的连通性测试和流量统计用例。
- `源库 demo` 来自社区 v1.2.8，支持输入 IP 并查看往返时延。

默认 `package.json` 使用 RN 0.82，与 `package_0.82.json` 一致。在独立副本中，可以用对应的 `package_0.72.json`、`package_0.77.json`、`package_0.84.json` 或 `package_0.86.json` 替换它。

## 构建示例

以 RN 0.86 为例，在仓库根目录执行以下命令。构建 RN 0.84 时，复制 `package_0.84.json`。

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

`npm run dev` 生成 `bundle.harmony.js`。用 DevEco Studio 打开 `example/harmony`，为 `com.example.rnping` 配置签名并构建 HAP。
