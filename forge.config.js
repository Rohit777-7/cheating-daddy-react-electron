// forge.config.js
// Updated to explicitly use main.js as the electron entry point.
// Paste this file at F:\cheating-daddy\forge.config.js (replace the old one).

const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseV1Options, FuseVersion } = require('@electron/fuses');

module.exports = {
  /*
   * Explicitly tell Forge which file is the app entry.
   * This ensures Forge/electron-forge loads `main.js` in the repo root.
   */
  entryPoint: 'main.js',

  packagerConfig: {
    asar: true,
    extraResource: ['./src/assets/SystemAudioDump'],
    name: 'Cheating Daddy',
    icon: 'src/assets/logo',
    // macOS signing/notarize options (commented out for local dev)
    // osxSign: { ... },
    // osxNotarize: { ... },
  },

  rebuildConfig: {},

  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'cheating-daddy',
        productName: 'Cheating Daddy',
        shortcutName: 'Cheating Daddy',
        createDesktopShortcut: true,
        createStartMenuShortcut: true,
      },
    },
    {
      name: '@electron-forge/maker-dmg',
      platforms: ['darwin'],
    },
    {
      name: '@reforged/maker-appimage',
      platforms: ['linux'],
      config: {
        options: {
          name: 'Cheating Daddy',
          productName: 'Cheating Daddy',
          genericName: 'AI Assistant',
          description: 'AI assistant for interviews and learning',
          categories: ['Development', 'Education'],
          icon: 'src/assets/logo.png',
        },
      },
    },
  ],

  plugins: [
    {
      name: '@electron-forge/plugin-auto-unpack-natives',
      config: {},
    },

    // Fuses are used to enable/disable various Electron functionality
    // at package time (before code signing / packaging)
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};
