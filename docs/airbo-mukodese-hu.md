# Hogyan működik az Air-Bo?

## Röviden

Az Air-Bo egy Energy Intelligence Platform. Segít megérteni, hogy mi támogatja a jobb munkanapot, majd egyszerű, rövid workplace energy programokat ajánl.

Az Air-Bo nem egészségügyi rendszer, nem diagnosztikai eszköz és nem sportkövető.

## A felhasználói folyamat

```text
Landing oldal
    ↓
Energy Assessment
    ↓
Energy Index és Energy Persona
    ↓
Személyre szabott ajánlások
    ↓
Program használata
    ↓
Teljesítés és visszajelzés
    ↓
Energy Journey
    ↓
Reflection Retest
```

### 1. Assessment

A felhasználó kérdésekre válaszol az energiájáról, fókuszáról, regenerációjáról, mozgásáról és munkaterheléséről. A válaszokból az Air-Bo saját önreflexiós mutatót és személyes profilt számít.

### 2. Energy Persona

A rendszer a válaszok mintázata alapján egy Energy Personát rendel a felhasználóhoz. Ez nem diagnózis és nem végleges címke; egy pillanatnyi önreflexiós nézőpont, amely segít kiválasztani a következő lépést.

### 3. Ajánlások

Az ajánlómotor a persona, az assessment kategóriaeredményei és a program metaadatai alapján választ programokat. Az ajánlás célja nem a felhasználó minősítése, hanem egy könnyen végrehajtható következő lépés megmutatása.

### 4. Programok

A programok rövid workplace energy gyakorlatok. Minden programhoz tartozik cél, időtartam, ajánlott használati helyzet, intenzitás és biztonsági megjegyzés. A program videóval vagy videó nélkül is tesztelhető.

### 5. Journey és újramérés

A felhasználó az assessmenteket, programteljesítéseket és fontos aktivitásokat a Journey-ben követheti. Legalább hét nap után új Reflection mérés készíthető, így összehasonlíthatóvá válik a korábbi és a legújabb önreflexiós eredmény.

## Mi történik regisztrációkor?

Az assessment vendégként is kitölthető. A handoff folyamat ideiglenesen megőrzi az eredményt. Regisztráció után a rendszer:

1. létrehozza a felhasználói profilt,
2. importálja az első assessmentet,
3. létrehozza a Journey kezdőpontját,
4. megőrzi az ajánlási és aktivitási adatokat,
5. a dashboardra irányít.

Így a regisztráció nem szakítja meg az elkezdett Energy Journey-t.

## Hogyan működik az adatkezelés?

### Anonim használat

Regisztráció előtt a böngésző egy véletlenszerű anonim visitor ID-t használ. Ez nem email, nem név és nem eszközazonosító.

### Regisztrált használat

Bejelentkezés után a személyes üzleti adatok PostgreSQL-adatbázisban, repository és service rétegen keresztül kerülnek tárolásra.

### Attribution

Az analytics események belső rendszerazonosítókkal kapcsolhatók össze:

- userId
- anonymousVisitorId
- assessmentId
- recommendationId
- programId
- previousAssessmentId

Analytics eseményekben nem tárolunk emailcímet, nevet, IP-címet, device ID-t vagy böngésző fingerprintet.

## Mit mér az analytics?

Az Air-Bo többek között ezeket az eseményeket követi:

- assessment completed
- recommendation generated
- video started
- video completed
- practice completed
- retest completed
- program feedback

Ezekből látható, hogy mely programokat kezdik el, melyeket fejezik be, és mely ajánlások vezetnek tényleges használathoz.

## Mit jelent az Outcome Intelligence?

Az Outcome Intelligence a programhasználatot és a későbbi Reflection eredményeket hasonlítja össze.

Például vizsgálhatja:

- akik egy programot gyakoroltak, hogyan változott az átlagos Reflection delta,
- akik nem gyakorolták, hogyan alakult ugyanez,
- mely programoknál látszik erősebb Focus vagy Recovery változás.

Az eredmények association-based riportok. Nem bizonyítanak ok-okozati kapcsolatot, és nem állítják, hogy egy program önmagában okozta a változást.

## Minimum adatküszöb

Program outcome csak akkor értelmezhető, ha legalább öt felhasználónál rendelkezésre áll megfelelő retest és programhasználati adat. Ez alatt a rendszer `Insufficient Data` állapotot mutat.

## Admin működés

- `/admin/pilot` – pilot összesítés
- `/admin/outcomes` – outcome intelligence
- `/admin/content-performance` – programteljesítmény
- `/admin/pilot-feedback` – aggregált visszajelzés
- `/admin/attribution` – attribution és privacy állapot
- `/admin/system` – adatbázis, migration és auth diagnosztika

Az admin riportok aggregált insightokat mutatnak, nem egyéni munkavállalói jelentéseket.

## Biztonsági és értelmezési alapelv

Az Air-Bo célja a személyes fejlődés és a fenntartható munkanapi teljesítmény támogatása. Az eredményeket érdemes önreflexiós iránytűként kezelni, nem objektív vagy egészségügyi állapotmérésként.
