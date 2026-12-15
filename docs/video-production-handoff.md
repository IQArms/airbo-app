# Air-Bo videógyártási átadási lap

## Cél

Egységes, magyar nyelvű workplace-energy videók készítése CapCutban. A videók nem egészségügyi vagy fitness-tartalmak; rövid, alacsony intenzitású munkahelyi energia-, fókusz- és regenerációs gyakorlatok.

## Gyártási szabvány

- 16:9, 1280×720 vagy 1920×1080
- 14 másodperces AI-draft: két, egyenként 7 másodperces jelenet
- magyar narráció, nyugodt tempó, természetes szünettel
- magyar képernyőfelirat; angol szöveg csak belső fájl- vagy programazonosítóként maradhat
- természetes daylight iroda vagy home office
- egységes Air-Bo jelölés a jobb alsó sarokban
- export: MP4, H.264, hanggal
- ellenőrzés: nincs levágott mondat, hibás magyar szó, villódzás vagy túl gyors mozdulat

## Gyártási sorrend

### Első hullám – prioritás

1. Posture Reset
2. Meeting Recovery
3. Focus Breath
4. Context Switching Reset
5. Screen Fatigue Recovery
6. Overload Recovery

### Következő 12 program

7. Walk Break Activation
8. Attention Recovery
9. Mental Reset
10. Micro Break Recovery
11. Energy Dip Recovery
12. Focus Recovery Flow
13. Desk Stretch Reset
14. Transition Reset
15. Meeting Preparation
16. Seated Leg Reset
17. Side Reach Reset
18. Gentle Exhale Reset

### Katalógus további programjai

19. Workspace Comfort Check
20. Meeting Debrief
21. Notification Boundary
22. End of Day Reset
23. Micro Pause Routine
24. Neck Reset
25. Thoracic Rotation
26. Wrist Relief
27. Hip Opener
28. Standing Mobility Flow
29. Afternoon Recharge
30. Email Reset

## Fájlnév-konvenció

```text
public/videos/airbo-short-01.mp4 ... airbo-short-30.mp4
public/images/airbo/<slug>.png
```

A programazonosító és a videó sorszáma a katalógusban marad az egyetlen megfeleltetés. Feltöltés előtt ellenőrizd, hogy ugyanaz a videó ne legyen két programhoz rendelve.

## CapCut munkamenet

1. Nyisd meg a megfelelő Air-Bo projektet.
2. Ellenőrizd a két jelenetet és a teljes időtartamot.
3. Cseréld a narrációt a program magyar szövegére.
4. Ellenőrizd a feliratokat; a narráció és a képernyőszöveg egyezzen.
5. Tartsd meg az egységes Air-Bo jelölést.
6. Exportálj MP4-be.
7. Ellenőrizd a kész fájlt lejátszással.
8. Csak ellenőrzés után kerüljön a fájl a `public/videos` könyvtárba.

## Publikációs kapu

Egy program csak akkor kerülhet `published` állapotba, ha megvan:

- magyar narráció
- ellenőrzött felirat
- thumbnail
- videó URL
- biztonsági megjegyzés
- program- és ajánlási megfeleltetés
- lejátszási ellenőrzés

Ha bármelyik hiányzik, maradjon `planned` állapotban.

## Délutáni átadás ellenőrzőlista

- [ ] Posture Reset projekt nem módosul véletlenül
- [ ] következő program külön projektben készül
- [ ] narráció magyar
- [ ] felirat magyar
- [ ] Air-Bo jelölés egységes
- [ ] export fájlnév helyes
- [ ] videó lejátszható
- [ ] katalógusban a megfelelő programhoz kapcsolódik
