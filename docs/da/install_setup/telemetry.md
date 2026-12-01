---
title: Telemetri
description: Hvilke anonymiserede telemetridata en Gramps Web-server sender, hvorfor, og hvordan du slår det fra.
---

Fra og med Gramps Web API-version 3.2.0 sender Gramps Web som standard fuldt anonymiserede telemetridata hver 24. time til et analyseterminalpunkt, der kontrolleres af Gramps Web-teamet. Denne side indeholder oplysninger om de indsamlede telemetridata, hvordan de bruges, og hvordan du deaktiverer dem, hvis du ønsker det.

## Hvilke data indsamles?

Telemetridataene er en lille JSON-nyttelast i følgende form:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Som du selv kan se [i kildekoden](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), er server- og træidentifikatorerne unikke for serveren og træet, men de indeholder ingen personhenførbare oplysninger. `timestamp` er det aktuelle tidspunkt som et Unix-tidsstempel

## Hvorfor indsamles dataene?

Ved at sende en unik identifikator én gang om dagen kan Gramps Web-teamet følge, hvor mange unikke servere der kører Gramps Web, og hvor mange unikke træer der bruges.

Dette er vigtigt for at forstå påvirkningen af eksterne tjenester, der bruges af Gramps Web, såsom kortfliser.

## Hvordan indsamles dataene?

Når der foretages en forespørgsel til din Gramps Web API-server, kontrollerer den, om der er sendt telemetri inden for de seneste 24 timer (ved at kontrollere en nøgle i den lokale cache). Hvis ikke, sendes ovenstående nyttelast til et slutpunkt, der logger dataene.

Logningsslutpunktet hostes på Google Cloud Run og distribueres direkte fra et [open source-lager](https://github.com/DavidMStraub/cloud-run-telemetry), så du kan undersøge, hvordan dataene behandles.

## Hvad vil der ske med dataene?

Først og fremmest vil Gramps Web-teamet ikke bruge andre data end den anonymiserede nyttelast, som hypotetisk kunne indsamles (såsom serverens IP-adresse).

De indsamlede anonymiserede ID'er og tidsstemplet vil blive aggregeret for at producere grafer såsom:

- Antal aktive Gramps Web-installationer som funktion af tiden
- Antal aktive Gramps Web-træer som funktion af tiden

Disse grafer vil blive offentliggjort på Gramps Web-dokumentationssiden.

## Hvordan deaktiverer du telemetri?

Da statistikdataene er nyttige for Gramps Web-teamet, og vi har sikret, at der ikke sendes personhenførbare data, **vil vi være taknemmelige, hvis du ikke deaktiverer telemetri!**

Ikke desto mindre giver Gramps Web brugerne fuld kontrol, så du kan naturligvis vælge at deaktivere funktionen, hvis du ønsker det.

For at gøre dette skal du blot indstille konfigurationsindstillingen `DISABLE_TELEMETRY` til `True` (f.eks. ved at indstille miljøvariablen `GRAMPSWEB_DISABLE_TELEMETRY` til `true` &ndash; se [konfigurationsdokumentationen](../configuration/) for yderligere oplysninger).
