# react-native-maps-indoors-mapbox

## Documentation

Visit [our reference document site](https://app.mapsindoors.com/mapsindoors/reference/react-native/mapbox/3.0.1/index.html) to get an overview of what the MapsIndoors SDK offers.

## Changelog

### [3.0.1] - 2026-12-18

#### Changed

- Updated the MapsIndoors Android SDK to 4.27.0.
- On Android, camera moves that the SDK makes, such as `MapControl.goTo`, cluster zoom and route
  framing, now follow the device's "Remove animations" setting. When it is on, the camera jumps
  instead of animating.

#### Fixed

- On Android, after you reload the same solution with a user role applied, removing that role with
  `MapsIndoors.applyUserRoles` removes its restricted rooms from search and selection again.
- On Android, after you switch solutions, location icons no longer go missing and `MapsIndoors.load`
  no longer fails to resolve.
- On Android, switching solutions while the map renders a label no longer crashes the app.
- On Android, taps near the corner of a polygon select the right location more reliably. Where two
  locations overlap near such a corner, a tap there can now select the other location.
- On Android, `showMapMarkers: false` and `showRoadLabels: false` in `MPMapConfig` stay in effect
  after the default MapsIndoors style reloads.
- On Android, 3D models whose asset URLs contain spaces or other percent-encoded characters now render.
- On Android, when `MapControl.create` runs again on the same map, 3D buildings that the previous
  `MapControl` faded or hid get their original look back.

### [3.0.0] - 2026-12-10

#### Changed

- **Breaking on iOS:** the MapsIndoors iOS SDK 4.26.1 requires Swift Package Manager. Migrate
  CocoaPods apps to React Native's SwiftPM integration before upgrading. See [iOS](#ios) or [Expo](#expo).
- Updated Mapbox Maps SDK for iOS to 11.35.0 and MapsIndoors Android SDK to 4.26.0.

#### Added

- On iOS, `MPMapConfig.expandedTapAreaEnabled` controls whether taps can reach beyond a marker's icon.
  Use `MapControl.setExpandedTapAreaEnabled` and `getExpandedTapAreaEnabled` to change or read it after map creation.
- On Android, a solution can show restricted rooms as unlabeled shapes by enabling its restricted-room display rule in the CMS.

#### Fixed

- On iOS, a position received while the Mapbox style is loading now displays the blue dot once the style is ready, even if the app sends no further position updates.
- On iOS, concurrent attempts to register the same offline dataset now reuse it in `MapsIndoors.cacheData` and `MapsIndoors.setBaseMapTilesEnabled`.
- On Android, a non-animated `MapControl.goTo` that interrupts an animation keeps the camera at the new destination.
- On Android, Live Data resumes after a network interruption while the app stays in the foreground.

### [2.12.0] - 2026-11-30

#### Added

- On iOS, the SDK's own text, such as on route markers and in VoiceOver announcements, is available
  in Arabic

#### Changed

- Updated the MapsIndoors iOS SDK to 4.25.0, with the Mapbox Maps SDK 11.34.1
- Updated the MapsIndoors Android SDK to 4.25.0, with Mapbox Turf 7.10.1 (from 6.15.0) and the
  Mapbox Maps SDK for Android 11.35.0, which fixes CVE-2026-111497 in the Brotli library that Mapbox
  Common bundles
- On iOS, Mapbox Standard's 3D landmark models are hidden from the zoom level where base-map
  buildings start to fade, so under a tilted camera they no longer stand in front of a venue's floor
  plan
- On iOS, when the route network cannot be downloaded and none is cached,
  `MPDirectionsService.getRoute` rejects with the cause, such as no connection or a timeout, instead
  of "Route network not found"
- On Android, a custom floor selector set with `MapControl.setFloorSelector` should not call its
  `OnFloorSelectionChangedListener` with a floor it receives through `setSelectedFloorByFloorIndex`.
  When a `MapControl` call changes the floor, listeners added with
  `MapControl.addOnFloorUpdateListener` are now called right away, and a second time if the selector
  reports the floor back

#### Fixed

- On iOS, routes work offline after `MapsIndoors.cacheData`. The solution's route network was not
  cached with the rest of its data, so offline routes failed with "Route network not found"
- On iOS, routing picks up a route network that changed on the server after the next load,
  synchronization or app launch. When the cached route network had been replaced, every route in the
  venue failed
- On iOS, offline routes join the route network on the nearest edge on the start's and destination's
  floor, without a detour, an extra step or a wrong first instruction, and a turn across due south
  is no longer reported as straight on
- On iOS, offline routing avoids the way types added with `MPDirectionsService.addAvoidWayType`, as
  online routing does
- On iOS, Live Data started with `MapControl.enableLiveData` keeps updating after the connection
  drops and after the app has been in the background for more than a minute, and each live update is
  delivered once
- On iOS, `MapsIndoors.load`, `synchronizeContent` and `cacheData` no longer hang when a file they
  need is already being downloaded for another call, and reading locations while the SDK reloads or
  updates them no longer crashes the app
- On iOS, `MapsIndoors.load` called right after the app launches checks the API key. Until the
  network status was known, any key was accepted
- On iOS, `MPDisplayRule.reset()` on the display rule of a floor, building or venue no longer shows
  it on the map
- On iOS, when `MapControl.setFilter` is called again before the camera has moved for the previous
  filter, only the latest filter moves the camera
- On iOS, in a language the SDK has no translation for, its text shows in English instead of
  internal keys, and in right-to-left languages the floor-change arrow on a route points at the
  destination floor
- On iOS, where point locations overlap, the same one is shown on top on every launch of the app
- On Android, `MapsIndoors.synchronizeContent` rejects when part of the solution's data fails to
  load. It never settled
- On Android, `MapsIndoors.load` right after `MapsIndoors.destroy` no longer fails or stalls.
  Calling `MapsIndoors.destroy` again shortly after a reload, or loading a solution with another API
  key while event logging is on, no longer crashes the app
- On Android, a failed load or synchronization no longer leaves every later request with a
  100-second timeout
- On Android, when `MapsIndoors.load` loads another solution while the map stays on screen, and a
  floor is selected before the camera reaches the new venue, the new solution's floor plan is shown.
  Its tiles were missing until the floor changed
- On Android, listeners added with `MapControl.addOnFloorUpdateListener` are called when a
  `MapControl` call such as `goTo` or `setFilter` changes the floor while the floor selector is
  hidden, while no building is in focus, or with a custom floor selector set with
  `MapControl.setFloorSelector` that does not report the change back
- On Android, when a display rule's icon is changed and the new icon fails to load, for example
  offline, the map keeps the previous icon instead of showing the location type's icon
- On iOS, after a floor change, the previous floor's wall shadows no longer stay on the map until
  the camera moves
- On iOS, a flat label turns with the camera when the map is rotated without zooming
- On iOS, overlapping rooms of the same size no longer swap which one is drawn on top
- On iOS, when the camera is fitted to a route or to bounds with uneven padding from
  `MapControl.setMapPadding`, such as a bottom sheet, the route sits in the middle of the space the
  padding leaves
- On iOS, an open info window moves with its location when the map is rendered again
- On iOS, the accuracy circle around the user's position is drawn at its display rule's opacity
- On iOS, the map no longer crashes intermittently when it draws location markers
- On iOS, a route shown or cleared right after the map is created is applied once the map style has
  loaded. It was dropped
- On iOS, when zooming back in from the overview, 3D models and floor plans appear as soon as the
  zoom enters their range
- On iOS, routes that combine indoor and outdoor travel choose a venue's exit and entrance by the
  travel costs from the origin, and no longer fail when one origin and destination pair cannot be
  routed or the query has a departure or arrival time
- On Android, with clustering on, clusters stay clustered up to the map's maximum zoom, as on Google
  Maps
- On Android, the map no longer does extra work on the main thread, on every update, for each
  location without a 2D model

### [2.11.0] - 2026-11-10

#### Added

- `MPDisplayRule.getIconZoomFactor` and `setIconZoomFactor`: how much a location's icon grows across
  the solution's icon zoom range. The factor must be finite and within `0 < factor <= 4`; any other
  value is ignored with a console warning. The default is `1`. Mapbox only: icons do not scale with
  Google Maps
- `MPSolutionConfig.iconScaleZoomFrom` and `iconScaleZoomTo`: the solution's icon zoom range, as the
  solution stores it, or `undefined` when it is not set
- Swift Package Manager support for apps built with React Native 0.88's `npx react-native spm`
  (experimental). The package ships a `Package.swift` next to the podspec; CocoaPods stays supported

#### Changed

- Updated the MapsIndoors iOS SDK to 4.24.1, the release that carries base-map caching before the
  first map
- Updated the MapsIndoors Android SDK to 4.24.2

#### Fixed

- On iOS, `MapsIndoors.synchronizeBaseMapTiles` no longer rejects with error 9000 before
  `MapControl.create` has run, so base-map tiles can be cached ahead of the first map, as on
  Android. `MapsIndoors.isBaseMapCachingSupported` and `synchronizeBaseMapTiles` now agree on
  Mapbox. Until `MapControl.create` has run, the MapsIndoors Mapbox style is cached
- `MapControl.selectBuilding` and `MapControl.goTo` now pass a building's floors to the native SDK,
  which used to receive the building without any

### [2.10.0] - 2026-11-02

#### Added

- MapsIndoors Insights now attributes sessions from this package to its own component -
  `React Native/android SDK` or `React Native/iOS SDK`, with the package's published version -
  instead of reporting them as the plain native SDK. The version travels on `MapsIndoors.load`,
  which is when the native SDK starts the session and snapshots the component, so the first session
  after a cold start is attributed too

#### Changed

- No Mapbox download token is needed any more (Mapbox SDK 11.8+ downloads are public). The Expo
  plugin ignores `downloadToken`, warns when it is set, and no longer writes
  `MAPBOX_DOWNLOADS_TOKEN` to `gradle.properties` or credentials to `~/.netrc`. The Mapbox Maven
  repository is added without credentials
- `MapControl.getCurrentFloorIndex`, `getCurrentMapsIndoorsZoom`, `isFloorSelectorHidden` and
  `isUserPositionShown` reject when there is no map control. iOS resolved `null`, which reads as a
  real floor index, zoom or `false`; Android crashed

#### Fixed

- On iOS, the blue dot now shows for a JavaScript position provider whose results leave out
  `floorIndex`. Every such update was rejected, silently
- On iOS, the blue dot now shows for a position provider set after calling `MapsIndoors.load` again
  while the map stays mounted
- Expo builds without `downloadToken` no longer fail to download Mapbox. The plugin wrote
  `undefined` as the token to `gradle.properties` and `~/.netrc`, which Mapbox rejects with 401.
  If an earlier plugin version wrote one, remove the `machine api.mapbox.com` entry from `~/.netrc`
- Opening and closing a map no longer leaks memory on every visit. On iOS, setting a position
  provider kept the map alive in a retain cycle. On Android, the map's `MapControl` was never
  destroyed and a layout callback kept running for good, so each map stayed in memory; the
  `MapControl` is now destroyed with its map view. Without one, Android `MapControl` calls now
  reject, resolve `null` or do nothing, as on iOS, instead of crashing
- On Android, `MapControl.clearFilter`, `clearHighlight` and `showUserPosition` resolve when there is
  no map control, instead of never settling
- MapsIndoors Insights `directions_started` and `directions_completed` events now carry the
  route's origin and destination location and venue, as from native apps. Requires a route
  `MPDirectionsService.getRoute` returned since the last `MapsIndoors.load`, among the ten most
  recently used; a copy made through JSON qualifies, an edited route does not

### [2.9.1] - 2026-10-16

#### Changed

- `MPRouteStopIconConfig.getImage()` returns a string instead of a `URL`, and a custom
  `RouteStopIconConfig.getImage()` may return either
- Updated the MapsIndoors Android and iOS SDKs to 4.23.0
- On iOS, camera moves the SDK makes for you (`goTo`, selecting with `moveCamera`, filter, highlight
  and route fits) are instant when the system's Reduce Motion setting is on
- On Android, with a custom floor selector that turns automatic floor changes off, `goTo`,
  `selectLocation`, `setFilter` and `setHighlight` keep the current floor
- On iOS, `MapControl` and `MPDirectionsRenderer` promises settle once the map has applied the call,
  not before
- On iOS, the `MapControl.getCurrent*` getters and `isFloorSelectorHidden` resolve `null` when there
  is no map control, instead of crashing
- On iOS, `MPDirectionsRenderer.setRoute` and `setDefaultRouteStopIcon` reject when a URL icon fails
  to download, instead of never settling

#### Fixed

- `MPDirectionsRenderer.setDefaultRouteStopIcon` and `setRoute` rejected an `MPRouteStopIconConfig`
  stop icon with "Invalid URL" on React Native versions with a standards-compliant `URL`, such as
  Expo 55, so the icon never reached the map. Labels containing `?` or `#` now work too
- Setting `MapControl.showUserPosition` no longer crashes the app on iOS. The iOS SDK now accepts
  the call from React Native's module thread, where 4.20.0 required the main thread
- `MapControl` and `MPDirectionsRenderer` calls no longer crash the app on iOS. They now reach the map
  on the main thread, in the order they were made
- `MPDirectionsRenderer.setRoute` and `setDefaultRouteStopIcon` with URL icons no longer overwrite a
  later `setRoute`, `clear` or `setDefaultRouteStopIcon` when their download finishes last
- The published package no longer contains the core unit tests (`src/core/__tests__`)
- `MPCameraPosition.create` no longer swaps tilt and bearing, so reading the camera with
  `getCurrentCameraPosition` and passing the result back to `animateCamera` keeps the map's pitch
  and rotation

### [2.9.0] - 2026-09-18

#### Added

##### Offline base map tiles support [Mapbox]

- Offline Mapbox base-map tiles. `MapsIndoors.setBaseMapTilesEnabled(enabled, apiKey)` marks a
  solution for base-map caching, and `MapsIndoors.synchronizeBaseMapTiles(onProgress?, apiKeys?)`
  downloads the tiles - the outdoor map underneath MapsIndoors, which `cacheData` does not cover.
  Both are needed for a map that renders with no network connection. Progress is reported through
  the optional `onProgress` listener, since the download can take minutes.
  `MapsIndoors.isBaseMapCachingSupported()` reports whether the map provider can cache at all

##### Improved DirectionsRenderer

- `MPDirectionsRenderer.setOptions(options)` and `getOptions()`, which style a rendered route from a
  single `MPDirectionsRendererOptions` object - line color, opacity, weight and `MPStrokeStyle`, the
  background halo, the animated overlay and its `MPRouteAnimationType`, a repeating
  `MPRouteStampType` stamp with its `MPRouteArrowStyle`, `MPRouteMarkerDisplayRule` styling for the
  route's start and end markers, per connector `MPLegBoundaryIcons`, 3D elevation (Mapbox only) and
  the camera's fit-bounds max zoom. Each option resolves on its own - the value set here, then the
  solution level default from the CMS, then the SDK's built-in default - so options left out are
  inherited rather than reset. This supersedes `setPolylineColors` and `setAnimatedPolyline`, which
  are now deprecated
- `MPDirectionsRenderer.finishGuidance(usagePercentage?)`, which signals that guidance on the
  current route has finished, optionally supplying how much of the route was travelled

##### Enhanced Language support

- `resolveLanguageTag(tag, availableLanguages)` and `normalizeLanguageTag(tag)`, for turning a
  device locale into the exact language tag a solution publishes before calling
  `MapsIndoors.setLanguage`. `resolveLanguageTag('zh-Hant-TW', solution.availableLanguages)`
  returns `'zh-Hant'`
- `MPSolution.resolveLanguage(language)`, the same lookup against that solution's own languages
#### Changed

- Updated the MapsIndoors Android SDK to 4.22.0 and the iOS SDK to 4.20.0, the releases that carry
  the base-map tile cache
- `MPSolution.hasLanguage` now matches language tags the way the native SDKs do, instead of
  requiring an exact string. Casing is ignored, the ICU underscore form is accepted (`zh_Hans`),
  legacy region-only Chinese tags resolve to their script (`zh-CN` matches `zh-Hans`, `zh-TW`
  matches `zh-Hant`), and a more specific tag falls back to a less specific one (`en-US` matches
  `en`). It stays deliberately strict about ambiguity: bare `zh` does not match a solution that
  publishes only `zh-Hans` and `zh-Hant`, because there is no way to tell which script is wanted
- `MapsIndoors.setLanguage` documents what its returned boolean means on each platform. On Android
  it is `false` for a language the solution does not have, and also while the SDK is still loading
  or synchronizing - in which case the change is queued rather than lost. On iOS it reports only
  that the tag was accepted, with no check against the solution. Read the language back with
  `getLanguage` to confirm a change took effect
- `MapsIndoors.setLanguage` resolves `false` for an empty language tag without calling into the
  native SDK, matching Android's own precondition. iOS would otherwise accept it and store an
  empty language

#### Fixed

- The iOS geometry helpers never decoded the polygon they were given, because
  `JSONDecoder` is not polymorphic and the SDK's internal `mp_polygon` accessors are nil on a
  freshly decoded value. `MPPolygon.contains` therefore always answered `false`, `getArea` always
  `0`, and `distanceToClosestEdge` resolved `undefined` despite being typed `Promise<number>`. The
  concrete geometry type is now decoded from the GeoJSON `type` discriminator, as on Android, so
  multi-polygon geometry works by construction
- Serialising SDK models to the bridge on Android walked native memory by reflection. `MPLocation`
  holds an `MPIcon` whose layer holds an `android.graphics.Bitmap`, and the buffer behind a Bitmap
  carries a `Cleaner` that is linked to every other live Cleaner in the process - so the work grew
  with whatever the host app had allocated, not with the map data. This only showed up on physical
  devices with a real app around them
- `MapsIndoors.setLanguage` always resolved `null` on iOS, despite being typed `Promise<boolean>`.
  It now resolves the native SDK's real result, as it already did on Android
- `MapsIndoors.getAvailableLanguages` and `getDefaultLanguage` rejected with an unparseable error
  on iOS when called before the solution had loaded, so the `MPError` never reached the caller.
  Both now reject with an `MPError`, as they already did on Android
- `MapsIndoors.getDefaultLanguage` resolved `null` on Android when no solution was loaded, despite
  being typed `Promise<string>`. It now rejects with an `MPError`, matching iOS
- `MapsIndoors.getSolution` resolved `null` on Android whenever no solution was loaded - including
  the moment right after a language change, which reloads the solution. Callers either crashed in
  `JSON.parse` or got a solution whose `availableLanguages` was `undefined`, so `hasLanguage`
  answered `false` for every tag. It now rejects with an `MPError`, matching iOS
- `MapsIndoors.getLocations` discarded a native rejection instead of propagating it, then failed
  in `JSON.parse` with "Unexpected character: u". The real error now reaches the caller
- `MPError.parse` threw a `SyntaxError` when a rejection did not carry the native SDK's JSON
  payload - a bridge-level or JavaScript error - replacing the real message with "JSON Parse
  error: Unexpected character". It now wraps such a message as an unknown error and keeps the text

### [2.8.0] - 2026-08-17

#### Changed

- **Breaking:** raised the minimum iOS deployment target to 16.0 (from 15.6), as required by the
  MapsIndoors iOS SDK. Update your Podfile, and `expo-build-properties`' `deploymentTarget` if you
  use Expo - see [iOS](#ios)
- **Breaking:** raised the minimum supported React Native version to 0.75.0
- Updated MapsIndoors Android SDK to 4.18.6
- Updated MapsIndoors iOS SDK to 4.19.1

#### Fixed

- The map turning black after navigating away from and back to the map screen when using
  `react-native-screens`' native stack
- The map continuing to render in the background while the app was backgrounded, which wasted
  battery

### 2.7.0

- Updated MapsIndoors Android SDK to 4.18.3
- Updated MapsIndoors iOS SDK to 4.17.2
- Added React Native New Architecture support (TurboModules / Fabric interop layer)
- Added `setPolylineColors` to `MPDirectionsRenderer` to allow customizing the foreground and background color of the displayed route

## Getting started

From the app root, install the package:

```sh
npm install @mapsindoors/react-native-maps-indoors-mapbox
```

### iOS

Use React Native's experimental SwiftPM integration. We verified React Native 0.88.2 with an iOS
deployment target of 16.4. The MapsIndoors package itself requires iOS 16 or later. All native
modules in the app must support SwiftPM.

From the bare app's `ios` folder, run `npx react-native spm`. To convert an existing CocoaPods
project, save your project changes first and run `npx react-native spm add --deintegrate`.
React Native autolinks the module and resolves the native SDK version in its `Package.swift`.
A manual Xcode package addition is unnecessary.

#### Providing API key

Navigate to your application settings and add your Mapbox public access token to info with the key `MBXAccessToken`

### Android

Use `compileSdk` 36 or later and Android Gradle Plugin 8.9.3 or later.

#### Android Mapbox Setup

​
To get the underlying Mapbox to function, you need to perform the following steps:
​

1. Navigate to `android/app/src/main/res/values`.
2. Create a file in this folder called `mapbox_access_token.xml`.
3. Copy and paste the below code snippet and replace `YOUR_KEY_HERE` with your Mapbox api key.
​

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="mapbox_access_token" translatable="false">YOUR_KEY_HERE</string>
    <string name="mapbox_api_key" translatable="false">YOUR_KEY_HERE</string>
</resources>
```

#### MapsIndoors Gradle Setup

​
The plugin Gradle project has trouble resolving the MapsIndoors dependency, so to ensure that it is resolved correctly, do the following:

1. Navigate to the app's project level `build.gradle`.
2. add `maven { url 'https://maven.mapsindoors.com/' }` to `allprojects`/`repositories` as well as the Mapbox maven
​

```groovy
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.mapsindoors.com/' }
        maven { url 'https://api.mapbox.com/downloads/v2/releases/maven' }
    }
}
```

### Expo

For the iOS SwiftPM preview, use Expo SDK 58.1.2 with React Native 0.88.2 and a native app build. Expo Go does not include MapsIndoors. Enable the SwiftPM experiment and configure the Mapbox public access token:

```json
{
  "expo": {
    "experiments": { "swiftPackageManager": true },
    "plugins": [
      [
        "@mapsindoors/react-native-maps-indoors-mapbox/app.plugin.js",
        { "publicToken": "YOUR_MAPBOX_PUBLIC_TOKEN" }
      ]
    ]
  }
}
```

Run `npx expo prebuild --platform ios` on macOS and build the generated project. Every native dependency in the app must support Expo's SwiftPM integration. In our SDK 58.1.2 test, adding `expo-dev-client` prevented autolinking because its native dependencies lacked SwiftPM support. [Expo SDK 58 release notes](https://expo.dev/changelog/sdk-58#swift-package-manager-builds)

## Usage

### Showing your map

This snippet shows you how to set up MapsIndoors in a React Native application.

```javascript
import MapsIndoors, { MapControl, MapView } from 'react-native-maps-indoors';
...
//Function to initialize mapsindoors and mapcontrol. To load a solution and show data onto the map.
const loadMapsIndoors = () => {
    //Load solution data with your api key
    MapsIndoors.load('API_KEY').then(async () => {
        //Create the MapControl. Which will be using the MapView of the component.
        const mc = await MapControl.create(new MPMapConfig({useDefaultMapsIndoorsStyle: true}), NativeEventEmitter);
        //Get a venue and move the camera to it.
        let venue: MPVenue = (await MapsIndoors.getVenues()).getAll()[0];
        mapControl.goTo(venue);
    }
}

...
render() {
  return (
    <MapView
        style={{
            width: Dimensions.get('window').width,
            height: Dimensions.get('window').height,
        }}
    />
  );
}
...
```

### Showing a route

```javascript
  const showRoute = async () => {
    let point = new MPPoint(57.0580431, 9.9505475);
    let point2 = new MPPoint(57.0581638, 9.9507732, 10);
    var directionsService = await MPDirectionsService.create();

    //Optional query parameters for the route.
    directionsService.setIsDeparture(true);
    directionsService.setTime(Date.now());
    directionsService.setTravelMode('bicycling');

    var route = await directionsService.getRoute(point, point2);
    directionsRenderer = new MPDirectionsRenderer(NativeEventEmitter);
    directionsRenderer.setRoute(route);
  };
```

### Searching locations

This code snippet shows a function called `searchForParking` that takes a single argument of type `MPPoint`. The function uses `MapsIndoors` to search for locations matching the query string `"parking"` near the point specified, and uses the filter to only get the first 10 matches.
​
It mathces in the locations' descriptions, names, and external IDs to the query string. Once the search is complete, it is possible to update/get information from the locations (not specified in the code snippet).

```javascript
const searchForParking = async (point: MPPoint) => {
    let query = MPQuery.create({query: "parking",
                                near: point,
                                queryProperties: [MPLocationPropertyNames.description, MPLocationPropertyNames.name, MPLocationPropertyNames.externalId]});
    let filter = MPFilter.create({take: 10});
    let parkingLotsNearPoint = await MapsIndoors.getLocationsAsync(query, filter);
}
```

### Changing the look with DisplayRules

​
This code snippet shows three ways to manipulate display rules in the MapsIndoors SDK.
​
The `hideLocationsByDefault` method hides all markers that are not explicitly visible by setting the main display rule to not visible.
​
The `showLocationsByDefault` method ensures all markers are shown by setting the main display rule to visible.
​
The `changeTypePolygonColor(String type, String color)` method changes the fill color for all polygons belonging to a specific type. It gets the display rule for the specified type using `getDisplayRuleByName`, and sets the fill color using `setPolygonFillColor`.
​
These methods can all be used to customize the display of markers and polygons on the map.
​

```javascript
// This method changes the main display rule to hide all markers,
// This will cause all locations/types that are not explicitly visible to be hidden.
const hideLocationsByDefault = async () => {
    let mainDisplayRule = await MapsIndoors.getMainDisplayRule();
    mainDisplayRule?.setVisible(false);
}
​
// This method changes the main display rule to show all markers,
// This will cause all locations/types that are not explicitly visible to be shown.
const showLocationsByDefault = async () => {
    let mainDisplayRule = await MapsIndoors.getMainDisplayRule();
    mainDisplayRule?.setVisible(true);
}
​
// This method changes the fill color for all polygons belonging to a specific [type]
// the color MUST be a valid hex color string.
const changeTypePolygonColor = async (type: string, color: string) => {
    let typeDisplayRule = await MapsIndoors.getDisplayRuleByName(type);
    typeDisplayRule?.setPolygonFillColor(color);
}
```

[3.0.1]: https://github.com/MapsPeople/react-native-mapsindoors-mapbox/compare/3.0.0...3.0.1
[3.0.0]: https://github.com/MapsPeople/react-native-mapsindoors-mapbox/compare/2.12.0...3.0.0
[2.8.0]: https://github.com/MapsPeople/react-native-mapsindoors-mapbox/compare/2.7.0...2.8.0
