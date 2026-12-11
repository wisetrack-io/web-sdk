# Changelog

## [2.5.1] - 2026-12-11

### Changed

- Improved event timestamp accuracy and session tracking when device clocks change or requests are delayed.

## [2.5.0] - 2026-12-04

### Changed

- Isolated sandbox and production data, storage, and queued requests to prevent cross-environment mixing.

## [2.4.0] - 2026-11-14

### Added

- Diagnostics support for AI-assisted integration.

### Improved

- More detailed error information from the server.
- Documentation updates.

## [2.3.3] - 2026-10-19

### Added

- **Plain-object events**: `trackEvent()` also accepts an event as a plain object (`WTEventData`: `{ type, name, params, amount, currency }`), for environments that cannot construct a `WTEvent`, such as Google Tag Manager. This restores what worked before 2.3.0. Numeric string amounts are accepted; a revenue event without a valid numeric amount is rejected with an error log.
- **String screen patterns**: `excludedScreenPatterns` accepts regex source strings as well as `RegExp`s. Invalid patterns are logged and ignored.

### Fixed

- **`excludedScreenPatterns`**: RegExp patterns were lost when the initial config was persisted (serialized to `{}`), making screen tracking throw `pattern.test is not a function` on every URL change.
- **`init()` validation**: a missing `appToken`, `clientSecret` or config object (e.g. from JavaScript or Google Tag Manager) threw a `TypeError`; it is now logged like an empty value and initialization is skipped.
- **Plain-object events**: since 2.3.0, tracking an event that was not created with `WTEvent.defaultEvent()`/`revenueEvent()` threw `event.validate is not a function`.

## [2.3.2] - 2026-10-11

### Added

- **ETH Currency**: Correct `ETH` Currency spelling.

## [2.3.1] - 2026-10-11

### Added

- **App Framework**: Added `wordpress` as a supported `appFrameWork` value

## [2.3.0] - 2026-09-30

### Changed

- **Deep Links**: A deep link received before `setOnDeeplinkListener` is called is now held and delivered when the listener is set, so the listener can be registered after `init()`. `setOnDeeplinkListener(null)` removes the listener
- **Authentication**: Failed authentication is now retried automatically in the background
- **Network Handling**: Better timeout, retry and rate-limit handling for more stable delivery

### Fixed

- **Logging**: Log level `NONE` now fully disables SDK logs, and debug logs no longer expose internal details
- **CDN Build**: The CDN bundle no longer interferes with the host page console
- **Browser Compatibility**: Added a fallback for browsers without `crypto.randomUUID`
- **Busy Pages**: Fixed requests that could fail on pages sending many events
- **Deep Links**: The same deep link URL is no longer delivered again on later URL changes
- **Deep Links**: `deeplinkEnabled: false` is now reported to the server; it was always sent as `true`
- **Deep Links**: An error thrown by the deep link listener is logged and no longer breaks the SDK

## [2.2.1] - 2026-05-23

### Fixed

- **Session Tracking**: Fix session tracking issues

## [2.1.3] - 2026-04-21

### Fixed

- **Session Tracking**: Fix session tracking issues

## [2.1.2] - 2026-03-31

### Fixed

- **Build Compatibility**: Fixed build and type-check issues caused by updated dev dependencies
- **TypeScript 6 Support**: Resolved deprecated and incompatible compiler options for TypeScript 6

## [2.1.0] - 2026-01-26

### Added

- **Client Secret Authentication**: Added required `clientSecret` field to `WTInitialConfig` for enhanced security
- **Deep Link Tracking & Handling**: Comprehensive deep link support for attribution and user engagement
  - `setOnDeeplinkListener(callback)` - Set callback to receive deep link events
  - `getLastDeeplink()` - Retrieve the last recorded deep link
  - `getDeferredDeeplink()` - Get deferred deep links for attribution
  - `deeplinkEnabled` configuration option (defaults to `true`)

### Changed

- **Configuration API**: `clientSecret` is now a required field in `WTInitialConfig`
- **SDK Initialization**: Enhanced initialization flow with better error handling and state management

## [2.0.9] - 2025-10-19

### Added

- **Initialization Flow**: Improved SDK initialization logic with better state management for prevent multiple SDK initialization calls
- **Enhanced Network Configuration**: Prevent requests caching

## [2.0.8] - 2025-10-06

### Changed

- Update Documents

## [2.0.7] - 2025-10-04

### Removed

- **Legacy Event Classes**: Removed `WTEvent.Default` and `WTEvent.Revenue` classes in favor of static factory methods
- **Redundant Methods**: Eliminated `addParam()` and `toJSON()` methods for cleaner API

### Changed

- **WTEvent API Refactor**: Completely redesigned WTEvent class with simplified static factory methods
  - `WTEvent.defaultEvent(name, params)` replaces `new WTEvent.Default(name).addParam()`
  - `WTEvent.revenueEvent(name, amount, currency, params)` replaces `new WTEvent.Revenue(name, amount, currency).addParam()`
  - Parameters are now passed as a single object instead of multiple `addParam()` calls

- **Log Level Default**: Changed default log level from `debug` to `info` for better production experience
- **SDK Environment Default**: Changed default SDK environment to `production`

## [2.0.6] - 2025-08-30

### Changed

- Update Documents

## [2.0.5] - 2025-08-30

### Added

- Event Parameters Validation: Added comprehensive validation for event
  parameters to prevent malicious content
- Key and Value validation with 50-character limit and forbidden key
  restrictions

## [2.0.4] - 2025-07-23

### Fixed

- SDK Initialization: Modify the config and initial SDK structure

## [2.0.3] - 2025-07-21

### Fixed

- CDN Support: Added standalone CDN build for browser usage without npm
- Global Access: SDK now available as `WiseTrackSDK` global variable in browsers

## [2.0.1] - 2025-07-20

### Changed

- Preserved console logs for user-controlled logging levels
- Updated build configuration to maintain SDK logging functionality

### Fixed

- Console logs now respect user-defined log levels in all environments

## [2.0.0] - 2025-07-20

### Added

- Initial public release of the WiseTrack Web SDK.
- Supports loading via CDN and npm.
- Provides ESM and CommonJS modules for modern bundlers.
- Includes production and development CDN builds.
- Added full TypeScript support and typings.
