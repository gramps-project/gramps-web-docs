# Developing plugins

URL: https://www.grampsweb.org/development/plugins/

> How to write, test and publish a plugin that extends Gramps Web with additional features.

A plugin extends Gramps Web, for example with pages, dashboard cards, family tree charts and sections on the pages of people or places, without changing Gramps Web itself. It is a JavaScript module that runs in the browser and works with the tree through the [Gramps Web API](https://www.grampsweb.org/development/backend/api/), with the permissions of the signed-in user. It can't add anything to the backend.

:::caution
The plugin API is experimental and can still change.
:::

## Where to find what

- [Plugin template](https://github.com/DavidMStraub/gramps-web-plugin-template) – the repository to start from, with build, checks and an example page and card
- [Plugin SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – the reference of everything a plugin can use
- [Data entry plugin](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – a complete example
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – where plugins are published

## Write and test a plugin

1. Create a repository from the [plugin template](https://github.com/DavidMStraub/gramps-web-plugin-template) and choose a `key` and a name as its README describes. The key can't be changed after the first release.
2. Run `npm install` and `npm run dev`. This serves the plugin at `http://localhost:8002` and rebuilds it on every change.
3. In the [`config.js`](https://www.grampsweb.org/install_setup/frontend-config/) of a [local Gramps Web](https://www.grampsweb.org/development/frontend/setup/), set the plugin's address and reload the page:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web then loads the plugin on every page load, without installing it. Only addresses on your own computer are accepted.

## Publish a plugin

1. Make sure that the repository is public, has an open source license that GitHub recognizes, and contains `package-lock.json`.
2. Publish a GitHub release whose tag is the `version` in `manifest.json`, such as `1.0.0` or `v1.0.0`.
3. Open a pull request that adds your repository to `plugins.yaml` in [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

After a maintainer has reviewed and merged it, tree owners can install the plugin, and it appears in the [list of plugins](https://www.grampsweb.org/plugins/) within about a day. The list takes the name and description, and their `translations` if there are any, from `manifest.json` and links to your repository, so describe in the README what the plugin does and how to use it.

### New versions

Each further GitHub release is published within about an hour, without another pull request. Its release notes are shown to tree owners when they update. Pre-releases are not published.

A release that doesn't build or fails the checks is skipped and not tried again, so fix it with a new release. `npm run check` runs the same checks on your computer.

## Host your own plugins

To offer plugins only on your own server, for example, you can run a mirror: a site like `plugins.grampsweb.org` with your own choice of plugins. The plugins' repositories still have to be public. See the [README of gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) for how to create one, and [`pluginMirrors`](https://www.grampsweb.org/install_setup/frontend-config/#plugins) for how to use it.
