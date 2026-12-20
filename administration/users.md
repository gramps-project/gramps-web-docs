# Manage Users

URL: https://www.grampsweb.org/administration/users/

> How tree owners view, add, edit, delete and export user accounts and set their roles and AI chat permissions in Gramps Web.

The user management interface is accessible via **Settings > Manage Users** (the user icon in the top app bar). It is only available to users with the Owner or Administrator role.

## User roles

See [User system](https://www.grampsweb.org/install_setup/users/) for a full description of the available user roles and their permissions. The main difference between guests and members is that guests can't see [private records](https://www.grampsweb.org/user-guide/privacy/), so choose the role together with what you mark as private.

## View and filter users

Accounts that can't sign in yet are listed separately under **Pending accounts**: *unconfirmed* users haven't confirmed their e-mail address, and *disabled* users are waiting for you to [give them a role](https://www.grampsweb.org/administration/users/#edit-a-user). The section is only shown while there are such accounts, and the filters below it don't apply to it.

**Linked sign-in methods** lists the external providers (see [OIDC authentication](https://www.grampsweb.org/install_setup/oidc/)) a user has linked. It doesn't tell whether the user can also sign in with a password.

## Edit a user

Click the edit (pencil) icon on any row to open the edit dialog. You can change the user's:

- Full name
- E-mail address
- Role

This is the primary way to **enable a newly self-registered user**: change their role from *disabled* to any active role (e.g. Member or Editor).

The edit dialog can also link the account to the person in the tree who uses it (Gramps Web API 3.27 or later). If the user hasn't chosen a [Home Person](https://www.grampsweb.org/user-guide/first-login/) on a device, the linked person is used. Users can see the link in their settings, but not change it. In a multi-tree setup, only users of your own tree can be linked.

If the link in a welcome e-mail (see [below](https://www.grampsweb.org/administration/users/#add-a-user-manually)) has expired, **Send welcome e-mail** in the edit dialog sends a new one.

E-mail addresses do not have to be unique (since Gramps Web API 3.22), so several accounts can share the same address.

Disabling a user, or changing their password, ends all of their sessions within 15 minutes.

:::note
Owners cannot edit, change the password of, or delete users with a higher role, such as the site administrator. Users with the same role, such as two owners of a tree, can manage each other.
:::

## Add a user manually

Click **Add a new user** to create an account without requiring self-registration.

If the server can [send e-mails](https://www.grampsweb.org/install_setup/configuration/) and runs Gramps Web API 3.27 or later, you can instead leave the password to the user: with **Send welcome e-mail** ticked, the user gets an e-mail with a link to choose it.

## Merge two users

If someone has two accounts – for example one from self-registration and one from single sign-on – a site administrator can merge them with **Merge into…** in the edit dialog of the account to remove (Gramps Web API 3.26 or later). That account is deleted, and its sign-in methods and edit history move to the account you keep.

## Delete a user

Click the delete (trash) icon on any row and confirm the dialog. This action cannot be undone.

:::note
To prevent a tree from being left without anybody who can administer it, you cannot lower your own role below Owner or delete your own account if you are the only Owner or Administrator of the tree. Promote another user to Owner first. An administrator can still change or remove the last owner of another user's tree, since they can appoint a new one.
:::

## Export and import user accounts

These buttons are useful when [migrating to a different Gramps Web instance](https://www.grampsweb.org/administration/export/).

- **Export** – downloads a JSON file containing all user accounts (without passwords, since passwords are stored in encrypted form).
- **Import** – uploads a previously exported JSON file to create user accounts in bulk. All imported users will need to set a new password via the "Forgot password" link, since passwords cannot be transferred.

## Registration link (multi-tree setup only)

In a multi-tree setup the registration link for new users is in the **Registration** section at the top of the manage users page. You can copy this link and share it with people you want to invite to register an account on your tree. The section is hidden while registration is disabled for the tree.

:::note
In a single-tree setup there is a generic "Register" link on the login page; the per-tree registration link is only needed in multi-tree installations.
:::

## AI chat permissions

If AI chat has been enabled on the server, the **Assistant** section at the top of the page lets you control which user roles are allowed to use the chat feature:

- Everybody (including guests)
- Member and above
- Contributor and above
- Editor and above
- Owners and administrators only
- Nobody (disable chat for all users)
