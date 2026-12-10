const {
    withProjectBuildGradle,
    withPlugins,
    withDangerousMod,
    withInfoPlist,
  } = require("@expo/config-plugins");
  
  const path = require("path");
  const fs = require("fs");
  
  /**
   * Plugin to add mapbox api key and access token to mapbox_access_token.xml
   * @param {*} apiKey api key to set
   * @param {*} token access token to set
   * @param {*} config expo project config
   * @returns modified config
   */
  const withAPIKeys = (token) => (config) => {
    return withDangerousMod(config, [
      "android",
      async (config) => {
        const filePath = path.resolve(
          config.modRequest.projectRoot,
          config.modRequest.platformProjectRoot,
          `app/src/main/res/values`
        );
  
        // new file
        const fileName = "mapbox_access_token.xml";
        const content = `<?xml version="1.0" encoding="utf-8"?>
    <resources>
        <string name="mapbox_access_token" translatable="false">${token}</string>
        <string name="mapbox_api_key" translatable="false">${token}</string>
    </resources>`;
  
        const newFilePath = path.resolve(filePath, fileName);
  
        // create a new file
        if (!fs.existsSync(newFilePath)) {
          fs.writeFileSync(newFilePath, content);
        }
  
        return config;
      },
    ]);
  };
  
  /**
   * Plugin to add mapsindoors maven repository
   * @param {*} config expo project config
   * @returns modified config
   */
  const withMavenRepo = (config) => {
    return withProjectBuildGradle(config, (modConf) => {
      const content = modConf.modResults.contents.replace(
        "maven { url 'https://www.jitpack.io' }",
  
        `maven { url 'https://www.jitpack.io' }
           maven { url 'https://maven.mapsindoors.com/' }
           maven { url 'https://api.mapbox.com/downloads/v2/releases/maven' }`
      );
  
      modConf.modResults.contents = content;
      return modConf;
    });
  };
  
  /**
   * Plugin to add mapsindoors Plist infos
   * @param {*} config expo project config
   * @param {*} token access token to set
   * @returns modified config
   */
  const withTokenInfoPlist = (token) => (config) => {
    return withInfoPlist(config, (modConf) => {
      modConf.modResults["MBXAccessToken"] = token;
      return modConf;
    });
  };
  
  /**
   * Combine Expo configuration and properties
   * @param {*} config expo project config
   * @param {*} {downloadToken} deprecated and ignored: Mapbox SDK downloads need no token
   * @param {*} {publicToken} Mapbox public token
   * @returns modified config
   */
  const withMapsPeopleMapbox = (
    config,
    { downloadToken, publicToken }
  ) => {
    if (downloadToken !== undefined) {
      console.warn(
        "@mapsindoors/react-native-maps-indoors-mapbox: `downloadToken` is deprecated and ignored. Mapbox SDK downloads need no token; remove it from your plugin config."
      );
    }

    const plugins = [
      withAPIKeys(publicToken),
      withMavenRepo,
      withTokenInfoPlist(publicToken),
    ];
  
    return withPlugins(config, plugins);
  };
  
  module.exports = withMapsPeopleMapbox;