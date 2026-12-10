# Air-Bo tartalmi validációs audit v1

## Hatókör és döntés

Az audit a jelenlegi kódot vizsgálta: 20 kérdés, kategória-score, Energy Index, persona-szabályok, ajánlómotor, napi program és a videókatalógus.

**Pilot-döntés: feltételes GO.** A tartalom alacsony intenzitású workplace energy programként bemutatható, de a mérőeszköz jelenleg nem validált pszichometriai mérés. Az Energy Index csak önbevallásos Air-Bo mutatóként kommunikálható; nem diagnózis, nem egészségügyi mérés, és nem állapot-előrejelzés.

## 1. Assessment audit

### Ami rendben van

- Öt külön dimenziót kezel: energy, focus, recovery, movement, stress load.
- Minden dimenzióban négy kérdés van, ezért a dimenziók egyenlő súllyal jelennek meg.
- Az 1–5 válaszskála egyszerű és jól érthető.
- A stress load kérdések fordított pontozása technikailag következetes: magasabb végső score kedvezőbb munkaritmust jelent.
- Azonos válaszvektor determinisztikusan azonos eredményt ad.

### Kritikus korlátok

- A kérdések saját fejlesztésűek; nincs dokumentált expert review, cognitive interview, test–retest vagy construct-validity vizsgálat.
- Egyes tételek több konstrukciót kevernek: például az „energikusnak érzed magad” és a „tartalékod van a fontos feladatokra” nem feltétlenül ugyanazt méri.
- A „ma”, „munkanap eleje”, „munka után” és „következő nap” eltérő időablakokat használ. Ez ronthatja az összehasonlíthatóságot.
- A stress load fordított pontszáma valójában inkább „terheléskezelési kapacitás”, nem stresszterhelés. A címkézés félreérthető.
- Hiányzik a „nem releváns / nem tudom megítélni” válasz; ez különösen a munka utáni kérdésnél fontos.

### Javasolt v1.1

1. Rögzítsük az időablakot: „az elmúlt 5 munkanapban”.
2. A stressLoad belső mezőt nevezzük át vagy UI-ban magyarázzuk: „terheléskezelési ritmus”.
3. Adjunk „nem releváns” opciót, amely nem kerül be a kategória átlagába.
4. Pilot alatt gyűjtsünk item-level válaszokat, completion time-ot és újratesztelési adatot.
5. 10–15 pilot-interjúban vizsgáljuk a relevanciát, érthetőséget és hiányzó témákat. A tartalmi validitásnál a relevancia, teljesség és érthetőség alapvető szempontok a COSMIN módszertan szerint.

## 2. Scoring és Energy Index

Jelenlegi képlet:

```text
válasz normalizálása: (válasz - 1) × 25
Energy Index = az 5 kategória-score egyszerű átlaga
```

Ez átlátható és reprodukálható, de nem bizonyított, hogy egyetlen „energia” konstruktumot mér. A score-t ezért nem szabad objektív teljesítménymérőként vagy egészségügyi mutatóként pozicionálni.

Javasolt felhasználói szöveg:

> Az Energy Index az Air-Bo önbevallásos kérdőívéből számított személyes iránymutató. Nem egészségügyi vagy orvosi mérés.

## 3. Persona audit

A besorolás jelenleg prioritási sorrendben működik:

1. Peak Performer: index ≥85 és minden kategória ≥70
2. Energy Rebuilder: energy <40
3. Recovery Needed: recovery <40
4. Focus Builder: focus <45
5. Stable Performer: index ≥65 és minden kategória ≥50
6. egyébként Growth Mode

### Megállapítás

A szabályok determinisztikusak, de a határértékek jelenleg termékhipotézisek, nem validált küszöbök. Azonos összpontszám mellett jelentősen eltérő profilok ugyanabba a personába kerülhetnek, és a szabályok sorrendje felülírhatja az alacsony recovery-t, ha korábban más feltétel teljesül.

### Javaslat

Készüljön minden persona mellé egy publikus belső specifikáció: cél, belépési feltétel, kizáró feltétel, elsődleges kategória és ajánlási cél. A küszöböket pilotadat alapján, előre rögzített döntési szabállyal kell felülvizsgálni.

## 4. Recommendation Evidence Matrix

| Domináns jel | Persona | Első ajánlás | Indoklás | Biztonsági megjegyzés |
|---|---|---|---|---|
| alacsony energy | Energy Rebuilder | Asztal melletti átmozgatás / energiaaktiváló blokk | rövid, eszköz nélküli ritmusváltás | könnyű intenzitás, fájdalom esetén megállni |
| alacsony focus | Focus Builder | Fókuszindító blokk / figyelem-reset | következő feladat kijelölése és megszakítás utáni visszatérés | nincs teljesítményígéret |
| alacsony recovery | Recovery Needed | Képernyőmentes szünet / mikroszünet | munkablokkok közötti lezárás és váltás | egyéni napirendhez igazítandó |
| alacsony movement | Energy Rebuilder / Growth Mode | Asztal melletti átmozgatás | rövid testhelyzet-váltás és mozgásbeiktatás | lassú, opcionális mozdulatok |
| alacsony terheléskezelési ritmus | Growth Mode / Focus Builder | Légzéses reset / prioritás-reset | figyelemváltás és egyszerű következő lépés | légzésvisszatartás nélkül |
| magas és kiegyensúlyozott profil | Stable Performer / Peak Performer | Meeting utáni váltás / napközi lezárás | meglévő munkaritmus fenntartása | ne sugalljon „optimális” egészségi állapotot |

Az ajánlómotor jelenlegi logikája ezt részben lefedi, de az indoklás nincs a program-entitásokban tárolva. A következő iterációban minden programhoz legyen `rationale`, `safetyNotes` és `evidenceLevel` mező.

## 5. Videók Content Safety Review

| Videótípus | Cél | Kockázati szint | Engedélyezett állítás | Kötelező kontroll |
|---|---|---:|---|---|
| breathing reset | rövid figyelemváltás | alacsony | „segíthet egy rövid váltásban” | nincs légzésvisszatartás, kellemetlenségnél stop |
| morning activation | munkanap-indítás | alacsony | „rövid indító rutin” | opcionális tempó, ülve is követhető változat |
| meeting transition | váltás két feladat között | alacsony | „lezárási rutin” | semleges, nem terápiás nyelv |
| focus start | fókuszblokk indítása | alacsony | „segít kijelölni a következő lépést” | nincs kognitív teljesítményígéret |
| distraction reset | visszatérés megszakítás után | alacsony | „visszatérési rituálé” | rövid, megszakítható instrukciók |
| close loop | munkanap-rendezés | alacsony | „nyitott szálak rendezése” | ne állítson alvás- vagy mentális egészség-hatást |
| desk movement | könnyű átmozgatás | alacsony–közepes | „rövid mozgásszünet” | fájdalom/szédülés esetén azonnali megállás |
| midday movement | napközbeni ritmusváltás | alacsony–közepes | „álló, könnyű mozgássor” | helyigény és egyensúlyi kockázat jelezve |
| shoulder/neck flow | testhelyzet-váltás | alacsony–közepes | „lassú mobilizáló mozdulatok” | ne legyen fájdalomig tartó nyújtás |
| screen-free / micro pause | munkablokk lezárása | alacsony | „képernyőtől eltávolodó szünet” | egyéni munkakörnyezethez igazítás |

A videófájlok tényleges mozdulatait képkockánként és hanganyag alapján külön szakértői review-val kell jóváhagyni; a fájlnevek és metadata önmagukban nem bizonyítják a tartalom biztonságát.

## 6. Pilot mérési terv

- **Megértés:** minden kérdés után 1–5 érthetőségi visszajelzés.
- **Relevancia:** „Ez a kérdés a munkanapodról szólt?”
- **Stabilitás:** 7–14 napon belüli ismételt kitöltés hasonló munkanapon.
- **Ajánlási illeszkedés:** persona, ajánlás és indoklás külön értékelése.
- **Használhatóság:** videóindítás, legalább 80%-os lejátszás, befejezés és önkéntes „hasznos volt” jelzés.
- **Biztonság:** kellemetlenség, fájdalom, szédülés vagy nem megfelelő instrukció jelentése; cél P1 tartalmi incidensből 0.

## Végső döntés

Az Air-Bo tartalmi modellje pilot-hipotézisként használható. A technikai rendszer reprodukálható, a programok alacsony intenzitású workplace-rutinokra épülnek, de a kérdőív, az index és a persona-küszöbök validációja még nincs lezárva. Pilot kommunikációban kötelező az önbevallásos, nem orvosi jelleg egyértelmű feltüntetése.

## Források

- [COSMIN content validity methodology](https://www.cosmin.nl/wp-content/uploads/COSMIN-methodology-for-content-validity-user-manual-v1.pdf) – relevancia, teljesség és érthetőség.
- [WHO physical activity and sedentary behaviour guidelines](https://www.who.int/publications/i/item/9789240015128) – mozgás és ülő viselkedés általános keretei.
- [WHO physical activity fact sheet](https://www.who.int/news-room/fact-sheets/detail/physical-activity) – a fizikai aktivitás tág, mindennapi értelmezése.
- [Systematic review of diaphragmatic breathing](https://pubmed.ncbi.nlm.nih.gov/31436595/) – a légzőgyakorlatok bizonyítékai nem indokolnak orvosi hatásígéreteket.
