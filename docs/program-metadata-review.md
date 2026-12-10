# Program metadata review v1

## Kötelező publikációs kapuk

Egy program csak akkor válthat `published` állapotra, ha minden alábbi mező kitöltött:

- title és description
- category
- durationMinutes és durationSeconds
- programPurpose
- recommendedWhen
- expectedBenefit
- intensity: `LOW` vagy jóváhagyott `MODERATE`
- safetyNotes
- evidenceTag
- thumbnail
- működő videoUrl/videoPath
- scriptStatus: `recorded` vagy `published`

## Ellenőrzési szempontok

| Terület | Ellenőrzés |
|---|---|
| Tartalmi illeszkedés | Munkahelyi energia, fókusz, mozgásszünet vagy recovery célhoz kapcsolódik |
| Nyelvezet | Nem állít diagnózist, kezelést vagy egészségügyi hatást |
| Végrehajthatóság | Irodában, egyszerű eszköz nélkül, 2–5 perc alatt követhető |
| Biztonság | Tartalmazza a megállási és komforttartományra vonatkozó szöveget |
| Vizuál | Egy szereplő, nyugodt tempó, jól látható mozdulatok |
| Technika | 16:9 thumbnail, MP4 videó, elérhető fájlútvonal |
| Ajánlás | Legalább egy persona és legalább két energy tag |

## Státuszok

- `planned`: katalógusban szerepel, videó még nincs kész
- `script-ready`: narráció és jelenetterv elkészült
- `recorded`: videó elkészült, technikai ellenőrzés alatt
- `published`: videó, thumbnail és metadata validálva; ajánlható a felhasználóknak

## Review eredmény sablon

```text
Program:
Reviewer:
Dátum:
Tartalmi review: PASS / CHANGES
Biztonsági review: PASS / CHANGES
Technikai review: PASS / CHANGES
Publikálható: IGEN / NEM
Megjegyzés:
```
