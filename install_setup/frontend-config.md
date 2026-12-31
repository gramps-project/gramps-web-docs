# Customizing the frontend

URL: https://www.grampsweb.org/install_setup/frontend-config/

> How to change the behavior of the Gramps Web frontend with options in its config.js file.

The Gramps Web frontend is a Javascript application that is deployed as a set of static HTML, CSS, and Javascript files. Normally, no special configuration is necessary for the frontend. However, some behaviour can be changed by setting appropriate options in the `config.js` file at the root of the distribution.

The file should have the following structure:

```javascript
window.grampsjsConfig = {
    option: value
}
```

With the [Docker Compose based setup](https://www.grampsweb.org/install_setup/deployment/), create the `config.js` file next to your `docker-compose.yml`. Then mount it by adding the last line below to the `volumes:` of the `grampsweb:` block:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Run `docker compose up -d` to apply the change. Create the file before you do this: if it is missing, Docker creates a directory with that name instead. If you edit the file later, run `docker compose restart grampsweb`.

The following option keys exist.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | If true, hide the DNA link on the navigation bar.
`hideRegisterLink` | boolean | If true, hide the registration link on the login page. This should be used for multi-tree deployments. It only hides the link; to disallow registration, set `REGISTRATION_DISABLED` in the [server configuration](https://www.grampsweb.org/install_setup/configuration/), which since Gramps Web API 3.26 also hides the link.
`loginRedirect` | string | URL to redirect to when not logged in and navigating to any page other than "login" or "register"
`mapBaseStyleLight` | string | MapLibre style URL for the base map in light theme (default: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre style URL for the base map in dark theme (default: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre style URL for the OpenHistoricalMap overlay (default: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | If false, remove the [Wikidata buildings](https://www.grampsweb.org/user-guide/map/#wikidata-buildings) layer from the map (default: true)
`pluginDevUrl` | string | Address of a plugin to load during [plugin development](https://www.grampsweb.org/development/plugins/). Only local addresses are accepted.
`pluginMirrors` | array | Sites that plugins can be installed from (default: `https://plugins.grampsweb.org`), see [below](https://www.grampsweb.org/install_setup/frontend-config/#plugins)
`pluginsEnabled` | boolean | If false, no [plugins](https://www.grampsweb.org/administration/plugins/) can be installed or loaded (default: true)

## Plugins

Tree owners can install [plugins](https://www.grampsweb.org/administration/plugins/), and each user decides whether to load them. To turn plugins off for the whole server, set `pluginsEnabled` to `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Plugins are installed from `https://plugins.grampsweb.org`. To use [another mirror](https://www.grampsweb.org/development/plugins/#host-your-own-plugins), set `pluginMirrors`. It replaces the default, so list both if you want to keep it:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Plugins only load if Gramps Web is served over HTTPS or on `localhost`. If your web server sends a Content Security Policy, it must allow `blob:` in `script-src` and the addresses of the mirrors in `connect-src`.
