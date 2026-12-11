# Pilot Experience & Data Quality

## Videófüggetlen működés

A programdetail oldal a videóasset hiányát nem kezeli blokkoló hibaként: a program metadata, cél, időtartam, intenzitás és completion flow továbbra is használható. A végleges videók később ugyanahhoz a programazonosítóhoz kapcsolhatók.

## Feedback

A `ProgramFeedback` modell anonim pilot visszajelzést tárol a böngészőben. Nem tárol nevet vagy emailt. A visszajelzések admin nézete: `/admin/pilot-feedback`.

## Adatminőség

Az outcome dashboard csak attribution azonosítóval rendelkező programhasználatot és legalább két reflection snapshotot tud összekapcsolni. Öt felhasználó alatt az outcome érték `Insufficient Data` marad.
