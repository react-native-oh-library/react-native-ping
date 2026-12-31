# Changelog

## v1.0.1-beta.1 - 2026.6

### Fixed
- Fixed ping exceptions on HarmonyOS API versions below 20 by falling back to a TCP socket connectivity probe. ([#21](https://github.com/react-native-oh-library/react-native-ping/pull/21))


## v1.0.0 - 2026.3

### Added
- Added OpenHarmony support for react-native-ping based on upstream v1.2.8. ([#5](https://github.com/react-native-oh-library/react-native-ping/pull/5))

### Changed
- Removed redundant lock files and unused dependencies from the package. ([#17](https://github.com/react-native-oh-library/react-native-ping/pull/17))

### Fixed
- Added an API version check to isolate the network probe on HarmonyOS API versions below 20. ([#11](https://github.com/react-native-oh-library/react-native-ping/pull/11))
- Loaded `OH_NetConn_QueryProbeResult` dynamically with `dlopen` to avoid native failures on devices below API 20. ([#15](https://github.com/react-native-oh-library/react-native-ping/pull/15))
