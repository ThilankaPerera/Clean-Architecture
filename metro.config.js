// @ts-check
const { getDefaultConfig } = require('expo/metro-config');

/**
 * Metro's web resolution can pick Zustand's ESM build (`esm/*.mjs`), which uses
 * `import.meta` — invalid in Metro's classic web bundle. Force the CommonJS
 * entrypoints (same as Node `require.resolve`).
 */
const config = getDefaultConfig(__dirname);
const upstreamResolve = config.resolver.resolveRequest;

const zustandMain = require.resolve('zustand');
const zustandMiddleware = require.resolve('zustand/middleware');

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web') {
    if (moduleName === 'zustand') {
      return { type: 'sourceFile', filePath: zustandMain };
    }
    if (moduleName === 'zustand/middleware') {
      return { type: 'sourceFile', filePath: zustandMiddleware };
    }
  }
  if (typeof upstreamResolve === 'function') {
    return upstreamResolve(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
