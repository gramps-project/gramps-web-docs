# Gramps Web development: overview

URL: https://www.grampsweb.org/development/dev/

> Overview of the two components of Gramps Web – the Python backend Gramps Web API and the JavaScript frontend – and how they are versioned.

Gramps Web is a web application that consists of two components that are developed separately:

- **Gramps Web API** is a RESTful API written in Python and based on Flask. The source code is hosted at [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). It manages database access and genealogical functions directly leveraging the Gramps Python library. It serves as the backend of Gramps Web. For development documentation, see [Backend](https://www.grampsweb.org/development/backend/).
- **Gramps Web Frontend** is a Javascript web application that serves as the frontend to Gramps Web. The source code is hosted at [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). For development documentation, see [Frontend](https://www.grampsweb.org/development/frontend/).

A note on versioning: Gramps Web API and and the Gramps Web frontend are versioned independently. At present, "Gramps Web" &ndash; the combined application &ndash; does not have a separate version number. Both projects adhere to [SemVer](https://semver.org/).

If you are not a Python or Javascript developer but would still like to contribute to Gramps Web, check out [Contribute](https://www.grampsweb.org/contribute/contribute/).
