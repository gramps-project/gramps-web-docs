# Registration

URL: https://www.grampsweb.org/user-guide/registration/

> How to register a new user account on a Gramps Web instance and get it enabled by the tree owner.

In a single-tree installation, anybody can register a new account at a Gramps Web instance, but it will need to be enabled manually by a site owner before it can be used to log in.

In a multi-tree installation, users additionally require the tree ID to sign up; in practice, this means they can sign up using a registration link shared by the tree owner.

## 1. Find registration form

On the login form on the home page of Gramps Web, usually there is a link "Register new account".

If this link is missing, either registration is disabled on this server, or it is a multi-tree installation of Gramps Web. In either case, contact the tree owner, who can create an account for you or send you a registration link.

If the server supports signing in with an external account (such as Google, Microsoft, or your organization's single sign-on), the registration page offers these as well. Choosing one creates your account without a password and without the e-mail confirmation below. Unless the server assigns roles automatically, the account still has to be enabled by the tree owner (step 4).

The tree owner can find and copy the registration link under [Settings > Manage users](https://www.grampsweb.org/administration/users/#registration-link-multi-tree-setup-only).

## 2. Submit registration form

The registration form has four mandatory fields: username, password, e-mail address, and full name. When all four fields have been filled, click "submit" to start the registration process.


## 3. Confirm e-mail address

After the form has been submitted, an automated e-mail will be sent to the e-mail address provided containing an e-mail confirmation link. Clicking it will open a confirmation page.

If the confirmation e-mail does not arrive (and you have checked your Spam folder), it could be that e-mail has not been configured correctly by the Gramps Web server administrator.

## 4. Enable account

After the e-mail address has been confirmed, the tree owner will receive an e-mail notification and can enable the new user account under **Settings > Manage users**, where it is listed under **Pending accounts**, by changing the user role from "disabled" to any of the [other roles](https://www.grampsweb.org/install_setup/users/).

Note that the new user will *not* receive an automated notification that their account has been enabled, so it is advisible for the administrator to notify them personally.
