# Gramps Web Install / Setup

URL: https://www.grampsweb.org/install_setup/setup/

> How to choose a way to get Gramps Web: signing up for a hosted instance, or self-hosting on your own hardware or in the cloud.

This section deals with the installation and setup of Gramps Web, as well as other options to get started.

## Getting started with Gramps Web

Gramps Web is a web app that runs on a server and is accessed via the web browser. It is meant to be made accessible to authenticated users via the internet.

If you want to use Gramps Web for your genealogical research data, you have to choose one of the following options:

| Option | Technical setup | Who it suits |
|--------|-----------------|--------------|
| [Sign up for a hosted instance](https://www.grampsweb.org/install_setup/setup/#sign-up-for-a-hosted-instance) | None | Anyone who wants to start right away, without running a server |
| [Self-host in the cloud](https://www.grampsweb.org/install_setup/setup/#self-host-in-the-cloud) | Some | Users who want their own server, but not their own hardware |
| [Self-host on your own hardware](https://www.grampsweb.org/install_setup/setup/#self-host-on-your-own-hardware) | Most | Users familiar with Docker who want maximal flexibility and control |

All options run the same open-source software – there is no paid edition.

:::tip
One of the main principles of Gramps Web is to put users in control of their own data at any time, so migrating data from one instance to another is simple. Don't worry about being locked in after having chosen one of the options!
:::

## Sign up for a hosted instance

A hosted Gramps Web is the easiest way to get started with Gramps Web, since no installation or configuration is required.
The provider runs the server, installs updates and makes backups; you only need a web browser.

Hosted Gramps Web instances are offered by [Grampshub](https://www.grampshub.com), a paid hosting service run by David Straub, the lead developer of Gramps Web.
Grampshub funds parts of the project's infrastructure and contributes to its development; see [How Grampshub supports Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
The Gramps open source community does not take responsibility for its services.

If you use a hosted option for Gramps Web, you can skip the rest of this section and jump right to the [Administration](https://www.grampsweb.org/administration/admin/) section.

## Self-host in the cloud

The simplest way to run Gramps Web on your own cloud server is a pre-installed cloud image, such as our [DigitalOcean 1-click app](https://www.grampsweb.org/install_setup/digital_ocean/).
It sets up the server for you, but you are responsible for updates and backups.

Alternatively, you can rent any virtual server and install Gramps Web with Docker Compose, as described in [Deploy with Docker](https://www.grampsweb.org/install_setup/deployment/).

:::note
Gramps Web runs on a server of its own and is not compatible with ordinary "shared hosting" offers for websites.
:::

## Self-host on your own hardware

Gramps Web runs on any computer that can run Docker, including a Raspberry Pi in your basement, since we also provide Docker images for the ARM architecture.
You install it with Docker Compose and take care of updates, backups and making it reachable from the internet yourself.

See [Deploy with Docker](https://www.grampsweb.org/install_setup/deployment/) for setup instructions.
