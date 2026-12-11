# User Attribution Layer

Az analytics események kizárólag belső rendszerazonosítókat használhatnak: `userId`, `anonymousVisitorId`, `assessmentId`, `recommendationId`, `programId` és `previousAssessmentId`.

Személyes adatok (email, név, IP, eszközazonosító, fingerprint) nem kerülhetnek eseménybe. A metadata sanitizer ezeket a kulcsokat kiszűri.

## Anonim és regisztrált út

Anonim látogatónál az első esemény létrehozza az `airbo:anonymous-visitor-id:v1` UUID-t. Regisztráció után a kliens meghívhatja a `migrateAnonymousAttribution(userId)` szolgáltatást, amely az azonos visitor ID-hoz tartozó eseményeket belső user ID-ra váltja és migrációs naplót készít.

## Retention

Az attribution események alapértelmezett megőrzési célja 18 hónap. A `purgeAttributionData` csak a linkage eseményeket törli; assessment rekordokat nem érint.

## Admin ellenőrzés

Az `/admin/attribution` oldal az attributed, anonim, regisztrált, unlinked és retest-linked arányokat, valamint a privacy validáció állapotát mutatja.
