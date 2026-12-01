---
title: Søgeindeks
description: Sådan holdes fuldtekstsøgeindekset for et Gramps Web-træ opdateret, og sådan genopbygger du det.
---

Sektionen **Søgeindeks** under [Administrationsindstillinger](../settings/) viser status for fuldtekstsøgeindekset og giver dig mulighed for at genopbygge det.

## Administrer søgeindeks

Gramps Web vedligeholder et fuldtekstsøgeindeks, som normalt opdateres automatisk, når data ændres. Statusindikatoren viser, hvor mange objekter der aktuelt er indekseret, sammenlignet med det samlede antal objekter.

Klik på **Opdater søgeindeks** for at starte en fuldstændig genopbygning. Der vises en statusindikator, mens opgaven kører i baggrunden. Dette er sjældent nødvendigt.

Hvis et træ endnu ikke har et søgeindeks, f.eks. efter en serveropgradering, der ændrede indeksformatet, opbygger Gramps Web det i baggrunden, første gang træet åbnes. Mens det opbygges, viser sektionen "Søgeindekset opbygges." i stedet for antallet, **Opdater søgeindeks** er deaktiveret, og søgeresultaterne kan være ufuldstændige. Opbygningen vises under [Notifikationer](../../user-guide/notifications/) som opgaven "Opdater søgeindeks".
