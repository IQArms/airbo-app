# Air-Bo UX állapotok

Az alap útvonalak egységes betöltési és hibaállapotot használnak.

## Betöltés

A dashboard, Journey, Activity, Ajánlások és Profil oldalak sem üres fehér képernyőt mutatnak adatbetöltés közben. A semleges skeleton jelzi, hogy a felület dolgozik.

## Hiba

Hiba esetén magyar nyelvű, nyugodt üzenet jelenik meg. A felhasználó újrapróbálhatja a betöltést, és nem kap technikai stack trace-t.

## Üres állapotok

Az üzleti modulok saját üres állapotot használnak, például „Még nincs befejezett programod” vagy „Az első aktivitásod itt jelenik meg”. Ezek mindig következő lépést is adnak.
