const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// React Native has no Node built-ins, so resolve them to empty rather than
// failing the bundle. This was added for the Anthropic SDK, whose credential
// chain imported `node:fs`; the guide chat is a plain `fetch` now and that SDK
// is gone, but the rule stays as a guard — a transitive dependency reaching for
// a Node module should degrade rather than take the bundle down.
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
