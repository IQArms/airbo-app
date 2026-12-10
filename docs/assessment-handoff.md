# Assessment Handoff

Az anonymous assessment eredménye a regisztráció előtt a böngészőben marad, így a felhasználó nem kezdi újra az utat.

## Flow

1. Az assessment befejezése létrehozza az `airbo:assessment-handoff:v1` rekordot.
2. A result oldal azonnal megjeleníti az Energy Indexet, personát és ajánlásokat.
3. A registration wall regisztrációra vagy belépésre hív.
4. Sikeres auth után az import service létrehozza az első Journey snapshotot és Recommendation History bejegyzést.
5. Az import után a handoff törlődik, majd a felhasználó `/app` oldalra kerül.

## Storage

- `airbo:assessment-handoff:v1`: átmeneti anonymous assessment
- `airbo:assessment-history:v1`: Journey snapshotok
- `airbo:imported-assessment:v1`: importált első assessment
- `airbo:recommendation-history:v1`: első ajánlási előzmény
- `airbo:analytics:v1`: lokális, backend-ready eseménynapló

Az import idempotens: meglévő import esetén nem hoz létre új snapshotot.
