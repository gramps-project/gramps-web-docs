---
title: TrueNASin käyttöönotto
description: Gramps Webin asentaminen Docker Compose -sovelluksena TrueNAS Community Edition 25.04:ssä tai uudemmassa.
---

Tässä oppaassa kerrotaan, kuinka Gramps Web otetaan käyttöön TrueNAS Community Edition 25.04:ssä.

:::caution
Tämä opas on tarkoitettu TrueNAS Community Edition 25.04:lle tai uudemmalle, jossa otettiin käyttöön uusi Docker Compose -pohjainen sovellusjärjestelmä. Se ei koske TrueNASin aiempia versioita.
:::

## Edellytykset

- TrueNAS Community Edition 25.04 tai uudempi
- TrueNASin verkkokäyttöliittymän perusteiden tuntemus
- Datasetti Gramps Webin tietojen tallentamista varten

## Yleiskatsaus

TrueNAS Community Edition 25.04:ssä otettiin käyttöön uusi Docker Compose -pohjainen sovellusjärjestelmä, joka korvaa aiemman Helm chart -pohjaisen lähestymistavan. Tässä oppaassa käydään läpi mukautetun Gramps Web -sovelluksen luominen Docker Composen avulla.

## Vaihe 1: Valmistele tallennustila

1. Siirry TrueNASin verkkokäyttöliittymässä kohtaan **Datasets**
2. Luo uusi datasetti Gramps Webille (esim. `grampsweb`). Merkitse muistiin tämän datasetin koko polku, esimerkiksi `/mnt/storage/grampsweb`, sillä tarvitset sitä myöhemmin.

Luo alihakemistot eri komponenteille:
- `users` - Käyttäjätietokanta
- `database` - Gramps-tietokantatiedosto(t)
- `media` - Mediatiedostot



## Vaihe 2: Luo Docker Compose -sovellus

1. Siirry TrueNASin verkkokäyttöliittymässä kohtaan **Apps**
2. Napsauta kohtaa **Discover Apps**
3. Hae hakusanalla ”Gramps Web” ja napsauta sitä
4. Napsauta **Install**

Tämä vie sinut sovelluksen määrityssivulle.

## Vaihe 3: Määritä sovellus

### Gramps Webin määritykset

- **Timezone:** Aseta paikallinen aikavyöhykkeesi (esim. `Europe/Berlin`)
- **Redis password:** Aseta Redisille salasana. Sovellus käyttää tätä vain sisäisesti.
- **Disable telemetry:** jätä tämä valintaruutu valitsematta – katso [lisätietoja täältä](../telemetry/).
- **Secret key:** on erittäin tärkeää, että asetat tähän vahvan ja yksilöllisen arvon. Katso [palvelimen määritykset](../configuration/#existing-configuration-settings) ohjeista satunnaisen avaimen luomiseen.
- **Additional Environment Variables:** Sinun on määritettävä kaikki ylimääräiset [määritysvaihtoehdot](../configuration/) ympäristömuuttujina, joiden etuliitteenä on `GRAMPSWEB_`. Tutustu [määritysohjeisiin](../configuration/) huolellisesti – esimerkiksi totuusarvot on ympäristömuuttujissa asetettava arvoiksi `true` tai `false` (kaikki pienillä kirjaimilla), mikä on yleinen sudenkuoppa.

Aseta **ainakin** `GRAMPSWEB_BASE_URL` Gramps Web -esiintymäsi käyttöosoitteeksi – tämä on tarpeen asianmukaista toimintaa varten.

Voit myös määrittää sähköpostiasetukset tässä vaiheessa, sillä niitä tarvitaan esimerkiksi salasanan palautuksiin. Asiaankuuluvat ympäristömuuttujat ovat:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Kaikkia määrityksiä voi muuttaa myöhemmin napsauttamalla TrueNASin Apps-käyttöliittymässä kohtaa ”Edit”.


### Tallennustilan määritykset

- **Users Storage**: Valitse aiemmin luomasi `users`-hakemiston polku.
- **Index Storage**: Voit jättää oletusasetuksen ”ixVolume (Dataset created automatically by the system)”
- **Thumbnail Cache Storage**: Voit jättää oletusasetuksen ”ixVolume (Dataset created automatically by the system)”
- **Cache Storage**: Voit jättää oletusasetuksen ”ixVolume (Dataset created automatically by the system)”
- **Media Storage**: Valitse aiemmin luomasi `media`-hakemiston polku.
- **Gramps Database Storage**: Valitse aiemmin luomasi `database`-hakemiston polku.

### Resurssien määritykset

Suosittelemme varaamaan vähintään 2 suoritinydintä ja 4096 Mt RAM-muistia sujuvan toiminnan varmistamiseksi.


## Vaihe 4: Käytä Gramps Webiä

Kun sovellus on otettu käyttöön, voit käyttää Gramps Webiä napsauttamalla TrueNASin Apps-käyttöliittymässä olevaa ”Web UI” -painiketta. Sinun pitäisi nähdä käyttöönottotoiminnon tervehdys ”Welcome to Gramps Web”.

Jos haluat sallia käyttäjien käyttää Gramps Web -käyttöliittymääsi, **älä** altista sovellusta suoraan internetiin, vaan siirry seuraavaan vaiheeseen.


## Vaihe 5: Määritä käänteinen välityspalvelin

Jotta voit altistaa Gramps Web -esiintymäsi käyttäjille turvallisesti, on suositeltavaa määrittää käänteinen välityspalvelin. Sen avulla voit hallita SSL/TLS-varmenteita ja käyttöoikeuksia.

Helpoin vaihtoehto on käyttää virallista TrueNASin Nginx Proxy Manager -sovellusta. Hae sovellusta TrueNASin Apps-käyttöliittymässä ja asenna se. Voit jättää kaikki asetukset oletusarvoihinsa, mutta suosittelemme asettamaan yhden ylimääräisen ympäristömuuttujan: `DISABLE_IPV6`, jonka arvoksi asetetaan `true`, jotta mahdolliset IPv6-ongelmat vältetään.

Kun käyttöönotto on valmis, avaa Nginx Proxy Managerin verkkokäyttöliittymä ja luo uusi välityspalvelin seuraavilla asetuksilla:

- Scheme: `http`
- Forward Hostname / IP: TrueNAS-palvelimesi isäntänimi (esim. `truenas`)
- Forward Port: Gramps Web -sovelluksellesi määritetty portti (tarkista tarkka portti TrueNASin Apps-käyttöliittymästä)
- Valitse SSL-välilehdellä ”Force SSL”
- Valitse ”SSL Certificates” -kohdassa ”Add SSL Certificate” > ”Let's Encrypt” luodaksesi uuden Let's Encrypt -varmenteen verkkotunnuksellesi.

Katso [Nginx Proxy Managerin dokumentaatiosta](https://nginxproxymanager.com/guide/) lisätietoja reitittimen määrittämisestä ja SSL-varmenteiden hankkimisesta.
