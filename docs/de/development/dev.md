---
title: 'Gramps-Web-Entwicklung: Übersicht'
description: Übersicht über die beiden Komponenten von Gramps Web – das Python-Backend Gramps Web API und das JavaScript-Frontend – und deren Versionierung.
---

Gramps Web ist eine Webanwendung, die aus zwei separat entwickelten Komponenten besteht:

- **Gramps Web API** ist eine in Python geschriebene RESTful-API, die auf Flask basiert. Der Quellcode wird unter [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/) gehostet. Sie verwaltet den Datenbankzugriff und genealogische Funktionen direkt unter Verwendung der Gramps-Python-Bibliothek. Sie dient als Backend von Gramps Web. Die Entwicklungsdokumentation findest du unter [Backend](../backend/).
- **Gramps Web Frontend** ist eine in JavaScript geschriebene Webanwendung, die als Frontend für Gramps Web dient. Der Quellcode wird unter [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/) gehostet. Die Entwicklungsdokumentation findest du unter [Frontend](../frontend/).

Ein Hinweis zur Versionierung: Die Gramps Web API und das Gramps-Web-Frontend werden unabhängig voneinander versioniert. Derzeit hat „Gramps Web“ &ndash; die kombinierte Anwendung &ndash; keine separate Versionsnummer. Beide Projekte halten sich an [SemVer](https://semver.org/).

Wenn du kein Python- oder JavaScript-Entwickler bist, aber trotzdem zu Gramps Web beitragen möchtest, sieh dir [Beitragen](../../contribute/contribute/) an.
