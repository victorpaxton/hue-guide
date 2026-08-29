const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// The Anthropic SDK reaches for Node built-ins in its credential chain, which
// only runs when no explicit apiKey is supplied. React Native has no such
// modules, so resolve them to empty rather than failing the bundle.
//
// `node:async_hooks` is the exception: expo-router renders every route in Node
// during a static web export and needs a real AsyncLocalStorage. Stubbing it
// fails the export with "AsyncLocalStorage is not a constructor". Nothing in
// the React Native bundle imports it, so letting it through costs nothing.
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith("node:") && moduleName !== "node:async_hooks") {
    return { type: "empty" };
  }
  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = withNativewind(config, { input: "./global.css" });
