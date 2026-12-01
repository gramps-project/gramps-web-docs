---
title: Arkkitehtuuri
description: 'Gramps Web -käyttöliittymän arkkitehtuuri: verkkokomponentit, tietovirta ja todennus.'
---

## Komponentit

Käyttöliittymä on rakennettu verkkokomponenteista. Ne määritellään `src`-hakemiston Javascript-tiedostoissa.

Tyypillisesti kukin tiedosto määrittelee yhden komponentin, joka alkaa seuraavasti:
```javascript
class GrampsjsSomeElement extends LitElement
```
ja päättyy seuraavasti:
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
Tämä määrittelee uuden HTML-elementin `grampsjs-some-element`, jota voidaan käyttää muualla.

`index.html`-tiedostoon sisältyvä pääsisäänkäyntipiste on `GrampsJs.js`-tiedostossa määritelty `gramps-js`-elementti. Se sisältää kaikkien yksittäisten sivujen määrittelyn (sivut vastaavat yksinkertaisesti elementtejä, jotka näytetään tai piilotetaan reitin/URL-osoitteen perusteella), valikon ja reitityksen.

`src/views`-hakemiston komponentit vastaavat yleensä koko sivun komponenteista, jotka noutavat tietoja taustajärjestelmästä (esimerkiksi henkilölukunäkymä), kun taas `src/components`-hakemiston komponentit ovat yleensä pienempiä rakennuspalikoita, joita käytetään näkymien sisällä ja jotka saavat tietonsa ylätason elementtinsä välittämistä attribuuteista. Tämä jako ei kuitenkaan ole ehdoton.

## Tietovirta

Tietoja vaihdetaan taustajärjestelmän/API:n kanssa `src/api.js`-tiedoston `apiGet`-, `apiPut`- ja `apiPost`-metodien avulla. Ne huolehtivat automaattisesti todennuksesta.

Tiedot välitetään ylätason komponenteista alikomponenteille ominaisuuksien kautta (katso esimerkiksi [Lit-dokumentaatio](https://lit.dev/docs/components/properties/)).

Kun tiedot on välitettävä takaisin alikomponentilta ylätason komponentille, käytetään mukautettuja tapahtumia. Ne voidaan käynnistää `src/api.js`-tiedoston `fireEvent`-funktiolla ja niitä voidaan kuunnella Litin `@`-syntaksilla [(dokumentaatio)](https://lit.dev/docs/components/events/).

## Todennus

Päivitystunniste ja todennustunniste tallennetaan selaimen paikalliseen tallennustilaan. Aina kun API-kutsu tehdään ja tunniste on vanhentunut, tallennettua päivitystunnistetta käytetään uuden käyttötunnisteen hakemiseen, minkä jälkeen API-kutsu toistetaan.

Käyttäjän valtuutusalue, joka tallennetaan käyttötunnisteen claim-tietoihin, haetaan `getPermissions`-funktiolla ja sitä käytetään ylätason `GrampsJs`-elementissä totuusarvoisten `canAdd`-, `canEdit`- ja `canManageUsers`-ominaisuuksien asettamiseen. Ominaisuudet välitetään alikomponenteille valtuutukseen liittyvien toimintojen toteuttamista varten.
