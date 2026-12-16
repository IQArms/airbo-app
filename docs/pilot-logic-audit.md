# Air-Bo pilot logikai audit

## Ellenőrzött területek

- 30 program asset- és katalóguskapcsolata
- videotár szűrés és publikáció
- dashboard napi programválasztása
- ajánlási események deduplikációja és attribúciója
- admin program- és pilotnézetek
- authenticated aktivitásmérés

## Javítva

1. A dashboard nem fixen az első katalógusprogramot használja, hanem az utolsó assessment persona- és kategóriaértékei alapján választ napi programot.
2. A videotár mind a 30 meglévő videót megjeleníti.
3. Az ajánlási események programonként deduplikálódnak.
4. Az ajánlási események `recommendationId` és `programId` attribútumot kapnak.
5. Az első assessment nélküli felhasználónál nem jelenik meg téves újramérési felszólítás.

## Pilot előtti manuális ellenőrzés

- Ellenőrizni, hogy mind a 30 videóhoz a megfelelő cím és videófájl tartozik.
- Ellenőrizni a magyar narrációt és a feliratot minden videónál.
- Ellenőrizni, hogy a kártyán jelzett programidő és a videó tényleges tartalma összhangban van.
- A generikus thumbnail-eket fokozatosan egyedi programképekre cserélni.
- A `Content review pending` programokat szakmailag átnézni a pilot előtt.
- Az admin dashboardon összevetni a lokális analytics és az adatbázis ActivityRepository számait.
- Egy új assessmentből ellenőrizni: persona → ajánlás → dashboard napi program → videóindítás → aktivitási esemény.

## Ismert korlátok

- A videótechnikai asset megléte önmagában nem jelent szakmai tartalmi jóváhagyást.
- Az outcome és impact riportok association-only értelmezésűek; nem bizonyítanak ok-okozati kapcsolatot.
- A lokális analytics és a szerveres aktivitás külön csatorna, ezért az admin riportoknál egységes aggregációs forrást kell használni.

## Validáció

- Vitest: 48/48 teszt sikeres.
- TypeScript: sikeres.
- Legutóbbi releváns commitok: `ae5bf28`, `7b3f2af`, `edb030f`.
