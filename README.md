# Gramps Web: Documentation

This is the source repository for the [Gramps Web documentation website](https://www.grampsweb.org/).

For the source code of Gramps Web, please see

- [Gramps Web API](https://github.com/gramps-project/gramps-web-api/) for the (Python) backend
- [Gramps Web Frontend](https://github.com/gramps-project/gramps-web) for the (Javascript) frontend

Please use those repositories for reporting issues or feature requests.


## Serving the documentation locally

The site is built with [Astro Starlight](https://starlight.astro.build/).
You can run it locally and preview it in your browser while editing.

To do that, first install [Node.js](https://nodejs.org/) (version 22 or newer) and the dependencies:

```bash
npm install
```

Then start the preview server, which reloads the page when files change:

```bash
npm run dev
```

and open <http://localhost:4321/>.

The search only works in a full build of the site, which you can serve locally with:

```bash
npm run build
npm run preview
```

## Contributing

Contributions to the documentation are welcome! Please see the [Contributing Guide](CONTRIBUTING.md) for details.
