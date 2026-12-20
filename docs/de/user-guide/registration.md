---
title: Registrierung
description: So registrierst du ein neues Benutzerkonto in einer Gramps-Web-Instanz und lässt es vom Eigentümer des Stammbaums aktivieren.
---

In einer Installation mit einem einzigen Stammbaum kann jeder ein neues Konto bei einer Gramps-Web-Instanz registrieren. Es muss jedoch manuell von einem Website-Eigentümer aktiviert werden, bevor es zum Anmelden verwendet werden kann.

In einer Installation mit mehreren Stammbäumen benötigen Benutzer zusätzlich die Stammbaum-ID für die Registrierung. In der Praxis bedeutet dies, dass sie sich über einen vom Eigentümer des Stammbaums freigegebenen Registrierungslink registrieren können.

## 1. Registrierungsformular finden

Im Anmeldeformular auf der Startseite von Gramps Web gibt es normalerweise einen Link „Neues Konto registrieren“.

Wenn dieser Link fehlt, ist entweder die Registrierung auf diesem Server deaktiviert oder es handelt sich um eine Installation von Gramps Web mit mehreren Stammbäumen. Wende dich in beiden Fällen an den Eigentümer des Stammbaums. Er kann ein Konto für dich erstellen oder dir einen Registrierungslink senden.

Wenn der Server die Anmeldung mit einem externen Konto unterstützt (z. B. Google, Microsoft oder das Single-Sign-on deiner Organisation), werden diese Optionen ebenfalls auf der Registrierungsseite angeboten. Wenn du eine davon auswählst, wird dein Konto ohne Passwort und ohne die unten beschriebene E-Mail-Bestätigung erstellt. Sofern der Server Rollen nicht automatisch zuweist, muss das Konto weiterhin vom Eigentümer des Stammbaums aktiviert werden (Schritt 4).

Der Eigentümer des Stammbaums kann den Registrierungslink unter [Einstellungen > Benutzer verwalten](../../administration/users/#registration-link-multi-tree-setup-only) finden und kopieren.

## 2. Registrierungsformular absenden

Das Registrierungsformular hat vier Pflichtfelder: Benutzername, Passwort, E-Mail-Adresse und vollständiger Name. Wenn alle vier Felder ausgefüllt sind, klicke auf „Absenden“, um den Registrierungsvorgang zu starten.


## 3. E-Mail-Adresse bestätigen

Nachdem das Formular abgesendet wurde, wird eine automatische E-Mail an die angegebene E-Mail-Adresse gesendet, die einen Link zur E-Mail-Bestätigung enthält. Wenn du darauf klickst, wird eine Bestätigungsseite geöffnet.

Wenn die Bestätigungs-E-Mail nicht eintrifft (und du deinen Spam-Ordner überprüft hast), wurde die E-Mail möglicherweise vom Administrator des Gramps-Web-Servers nicht korrekt konfiguriert.

## 4. Konto aktivieren

Nachdem die E-Mail-Adresse bestätigt wurde, erhält der Eigentümer des Stammbaums eine E-Mail-Benachrichtigung und kann das neue Benutzerkonto unter **Einstellungen > Benutzer verwalten** aktivieren. Dort ist es unter **Ausstehende Konten** aufgeführt. Dazu muss die Benutzerrolle von „deaktiviert“ in eine der [anderen Rollen](../../install_setup/users/) geändert werden.

Beachte, dass der neue Benutzer keine automatische Benachrichtigung darüber erhält, dass sein Konto aktiviert wurde. Daher ist es ratsam, dass der Administrator ihn persönlich darüber informiert.
