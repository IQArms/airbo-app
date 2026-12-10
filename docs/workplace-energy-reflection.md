# Air-Bo Workplace Energy Reflection v1

Ez a modul saját fejlesztésű, evidence-informed workplace önreflexiós modul. Nem WHO-5, PSS-4, IPAQ-SF vagy ESS, és nem validált klinikai mérőeszköz.

## Konstrukció

- 12 kérdés
- egységes időablak: az elmúlt 5 munkanap
- válaszskála: 1–5
- választható: `not_applicable`
- dimenziók: energy, focus, recovery, movement, workload
- score: 0–100 kategória- és összesített Reflection Index

Az üres kategória semleges 50-es értéket kap. A `not_applicable` válasz nem számít bele az adott kategória átlagába. Ez a modul nem módosítja a jelenlegi 20 kérdéses Energy Index Engine képletét.

## Használati korlát

Az eredmény önreflexiós visszajelzés a munkanapi mintákról. Nem diagnózis, nem kezelés, nem egészségügyi vagy klinikai mérés. A pilot során a kérdések érthetőségét, relevanciáját, újratesztelési stabilitását és az ajánlások illeszkedését külön kell mérni.

## Következő integrációs lépés

A modul jelenleg külön, tesztelt szolgáltatásként létezik. A következő sprintben külön UI-blokk, dashboard-kártya és ajánlási evidence mapping kapcsolható hozzá, anélkül hogy a meglévő Energy Indexet felülírná.
