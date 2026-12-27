# Plugins

URL: https://www.grampsweb.org/administration/plugins/

> How tree owners install, update and remove Gramps Web plugins, and why each user has to turn them on.

Plugins extend Gramps Web with additional features. The [list of plugins](https://www.grampsweb.org/plugins/) shows what is available. Tree owners install them for their tree under **Settings > Plugins**.

:::note[Plugins need to be enabled on the server]
Plugins are off by default. If you don't see **Plugins** in the settings, whoever runs your server has to set [`pluginsEnabled`](https://www.grampsweb.org/install_setup/frontend-config/#plugins) first. This needs Gramps Web 26.12.0 or later.
:::

## Before you install a plugin

A plugin runs with the permissions of the person using it: it can read, change and delete whatever they can, including private records.

Plugins are third-party software, developed independently of Gramps Web. A maintainer of Gramps Web reviews a plugin before it is first listed, but not each new version. Install only plugins you trust; their source code is linked in the list.

## Each user turns plugins on

Installing a plugin makes it available to everyone in the tree, but it only runs for users who agree to it. You agree by installing it; everyone else has to turn on **Load** under **Settings > Plugins**.

This choice applies to one browser, so it has to be made again on another device. It also applies to one version: after an update that changes the plugin's code, users have to turn on **Load** again.

To add a plugin's pages to the main menu for everyone, turn on **Show in menu**. Users who don't load the plugin don't see them.

## Updates

New versions are never installed automatically. When there is one, an **Update** button and the release notes appear next to the installed plugin.

If a version turns out to be harmful, the maintainers can withdraw it. Gramps Web then no longer loads it and shows the reason instead.

## If a plugin doesn't load

- **Gramps Web is not served over HTTPS.** Browsers only provide the function that checks a plugin's code on HTTPS pages and on `localhost`, so plugins don't load at an address like `http://192.168.1.10:5055`. See [Docker with Let's Encrypt](https://www.grampsweb.org/install_setup/lets_encrypt/) for one way to set up HTTPS.
- **You are signed in as an administrator.** Plugins never run with the Admin role, which has access to all trees on the server. Administrators can install them, but need an account with the Owner role or lower to use them.
- **The server sends a Content Security Policy.** It has to [allow plugins](https://www.grampsweb.org/install_setup/frontend-config/#plugins).
