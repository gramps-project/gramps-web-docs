# Manage Users

URL: https://www.grampsweb.org/administration/users/

> How tree owners invite, view, edit, delete and export user accounts and set their roles and AI chat permissions in Gramps Web.

The user management interface is accessible via **Settings > Manage Users** (the user icon in the top app bar). It is only available to users with the Owner or Administrator role.

## User roles

See [User system](https://www.grampsweb.org/install_setup/users/) for a full description of the available user roles and their permissions. The main difference between guests and members is that guests can't see [private records](https://www.grampsweb.org/user-guide/privacy/), so choose the role together with what you mark as private.

## View and filter users

Accounts that can't sign in yet are listed separately under **Pending accounts**: *unconfirmed* users haven't confirmed their e-mail address, and *disabled* users are waiting for you to [give them a role](https://www.grampsweb.org/administration/users/#edit-a-user). The section is only shown while there are such accounts, and the filters below it don't apply to it.

**Linked sign-in methods** lists the external providers (see [OIDC authentication](https://www.grampsweb.org/install_setup/oidc/)) a user has linked. It doesn't tell whether the user can also sign in with a password.

## Invite users

To invite someone, click **Add a new user**, choose their role and leave **Send welcome e-mail** ticked. They get an e-mail with a link to choose their password and can then sign in right away. The e-mail is in the language you use Gramps Web in.

If the person is in your tree, select them in the same dialog (Gramps Web API 3.27 or later). They become the user's [Home Person](https://www.grampsweb.org/user-guide/first-login/) automatically, so relationships and charts are relative to them from the first sign-in. The user can still choose a different Home Person on each device.

The link in the e-mail works once and expires after seven days, unless the server is [configured](https://www.grampsweb.org/install_setup/configuration/#optional-settings) differently. To send a new one, choose **Send welcome e-mail** in the ⋮ menu of the user's row.

If you don't see **Send welcome e-mail** when adding a user, there are two possible reasons:

- The server is not set up to [send e-mails](https://www.grampsweb.org/install_setup/configuration/), or runs a Gramps Web API older than 3.27. In both cases, enter a password for the new user yourself and pass it on.
- The server only allows [single sign-on](https://www.grampsweb.org/install_setup/oidc/), so there is no password to choose.

### Let people register themselves

People can also [register](https://www.grampsweb.org/user-guide/registration/) on their own, but can only sign in once you have [given them a role](https://www.grampsweb.org/administration/users/#edit-a-user). They are not notified when you do.

In a multi-tree setup, they need the link from the **Registration** section at the top of the page, which is hidden while registration is disabled for the tree. In a single-tree setup, the login page has a registration link, unless the server administrator has disabled registration.

## Edit a user

Click the edit (pencil) icon on any row to open the edit dialog. You can change the user's:

- Full name
- E-mail address
- Role

This is the primary way to **enable a newly self-registered user**: change their role from *disabled* to any active role (e.g. Member or Editor).

You can also choose which person in the tree the user is, or change it (Gramps Web API 3.27 or later). That person is their [Home Person](https://www.grampsweb.org/user-guide/first-login/) until they choose a different one. Users can see this person in their settings, but not change it. In a multi-tree setup, you can only do this for users of your own tree.

E-mail addresses do not have to be unique (since Gramps Web API 3.22), so several accounts can share the same address.

Disabling a user, or changing their password, ends all of their sessions within 15 minutes.

:::note
Owners cannot edit, change the password of, or delete users with a higher role, such as the site administrator. Users with the same role, such as two owners of a tree, can manage each other.
:::

## Merge two users

If someone has two accounts – for example one from self-registration and one from single sign-on – a site administrator can merge them with **Merge into…** in the ⋮ menu of the account to remove (Gramps Web API 3.26 or later). That account is deleted, and its sign-in methods and edit history move to the account you keep.

## Delete a user

Choose **Delete user** in the ⋮ menu of the user's row and confirm the dialog. This action cannot be undone.

:::note
To prevent a tree from being left without anybody who can administer it, you cannot lower your own role below Owner or delete your own account if you are the only Owner or Administrator of the tree. Promote another user to Owner first. An administrator can still change or remove the last owner of another user's tree, since they can appoint a new one.
:::

## Export and import user accounts

These buttons are useful when [migrating to a different Gramps Web instance](https://www.grampsweb.org/administration/export/).

- **Export** – downloads a JSON file containing all user accounts (without passwords, since passwords are stored in encrypted form).
- **Import** – uploads a previously exported JSON file to create user accounts in bulk. All imported users will need to set a new password via the "Forgot password" link, since passwords cannot be transferred.

## AI chat permissions

If AI chat has been enabled on the server, the **Assistant** section at the top of the page lets you control which user roles are allowed to use the chat feature:

- Everybody (including guests)
- Member and above
- Contributor and above
- Editor and above
- Owners and administrators only
- Nobody (disable chat for all users)
