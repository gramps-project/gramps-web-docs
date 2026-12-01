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
