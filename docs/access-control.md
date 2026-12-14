# Air-Bo hozzáférés-kezelés

Az Air-Bo csomagszintjei és funkció-hozzáférései a `src/lib/access/plans.ts` fájlban vannak központilag definiálva.

## Csomagok

- `free`: assessment, programkönyvtár, személyes ajánlások
- `pilot`: személyes journey, aktivitás, újramérés
- `professional`: haladó insightok
- `enterprise`: céges dashboard és admin funkciók

## Bekötés

Szerveroldali oldalon:

```ts
await requireFeature("advanced_insights", "/admin/outcomes");
```

Az ellenőrzés hiányzó session esetén loginra, hiányzó csomag-hozzáférés esetén az irányítópultra irányít `upgrade` jelzéssel.

Az egyedi `User.entitlements` értékek felülírhatják az alapértelmezett csomagmátrixot. A főadminisztrátor mindig Enterprise hozzáférést kap.
