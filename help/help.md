# Get Help

URL: https://www.grampsweb.org/help/help/

> Where to ask questions about Gramps Web, how to get better answers from AI assistants, how to report problems and how to suggest new features.

If you run into issues or need help with Gramps Web, please pick one of the following options.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend issues</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend issues</a>

See below for some guidance on where to head first.

## Asking questions

The official Gramps Discourse forum has a [separate category for Gramps Web](https://gramps.discourse.group/c/gramps-web/). Please use it to ask any questions you may have about Gramps Web, for instance

- Questions on the usage of Gramps Web
- Questions on the configuration of Gramps Web
- Troubleshooting a deployment of Gramps Web
- Ideas about improvements to Gramps Web
- ...

## Asking an AI assistant

If the [AI assistant](https://www.grampsweb.org/user-guide/chat/) is enabled in your Gramps Web, you can ask it directly how to do something in Gramps Web: it reads this documentation to answer such questions (Gramps Web API 3.27+).

General AI assistants such as ChatGPT or Claude often know little about Gramps Web.
For better answers, give the assistant the link [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) together with your question: it lists all pages of this documentation, so the assistant can read the ones it needs.
The answers can still be wrong, so check them against the documentation.

## Reporting issues

If you encounter a problem that you believe is a bug in Gramps Web, please report it via GitHub.

There are two separate GitHub repositories for the code used in Gramps Web, one for the user interface (&ldquo;frontend&rdquo;) and one for the server code (&ldquo;backend&rdquo;):

- [Frontend issues](https://github.com/gramps-project/gramps-web/issues)
- [Backend issues](https://github.com/gramps-project/gramps-web-api/issues)


If you are unsure where to file an issue, don't worry and just choose either of the two &ndash; the maintainers will be able to transfer the issue if necessary.

In either case, please always include the following information in your report:

- Details about your setup (e.g. a docker-compose file with sensitive values redacted, or whether your are using a hosted version, such as Grampshub, or a pre-configured image, such as DigitalOcean)
- Version information. To obtain it, go to the "System information" tab on the Settings page in Gramps Web and copy/paste the values in the box, which should look something like this:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Suggesting enhancements

For general ideas and discussion about future improvements, feel free to open a discussion in the [forum](https://gramps.discourse.group/c/gramps-web/). You may also want to check the issue pages (see links above) whether a particular feature is already planned or being worked on.

For specific enhancements with a limited scope, feel free to directly open an issue with a feature request in the appropriate frontend or backend Github repository.
