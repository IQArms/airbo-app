# Air-Bo videógyártási standard v1

## Cél

Az első 10 meglévő teaser és a 18 új workplace-energy program egységes, magyar nyelvű videósorozattá alakítása.

## Közös technikai forma

- MP4, H.264 videó és AAC hang
- 16:9 képarány, 1920×1080
- 25 fps
- természetes sebesség, gyorsítás nélkül
- magyar narráció: `hu-HU-NoemiNeural`, nyugodt, professzionális hang
- magyar felirat, égetett felirat nélkül külön VTT-fájllal
- egységes Air-Bo intro és outro
- természetes nappali fény, iroda vagy home office
- egy munkatárs, egyszerű és alacsony intenzitású mozdulatok

## Közös szerkezeti ritmus

1. 2–3 másodperces Air-Bo nyitókép
2. rövid helyzetfelvetés
3. vezetett gyakorlat vagy fókuszfeladat
4. csendes gyakorlási idő
5. rövid lezárás
6. Air-Bo zárókép és következő lépés

## Asset-térkép

| Csoport | Darab | Képi állapot | Hang | Véglegesítés |
|---|---:|---|---|---|
| Meglévő rövid videók | 10 | 7 mp teaser, újra kell vágni vagy újragyártani | kész | képi újragyártás szükséges |
| Új programok | 18 | hiányzik a végleges képi videó | kész | képi videó szükséges |
| Összesen | 28 | egységesítés alatt | 28/28 kész | renderelés után publikálható |

## Publikációs kapu

Egy videó csak akkor kerülhet a `public/videos/` mappába és a programkatalógusba, ha:

- a képi videó ténylegesen elkészült;
- a teljes magyar hangsáv hozzá van illesztve;
- a narráció nem csonkolódik;
- a videó hossza a programhoz illeszkedik;
- a hang és kép szinkronban van;
- a thumbnail, transcript és VTT-felirat elérhető;
- a Publication Validator sikeres.

## Fontos állapot

A magyar hangsávok elkészültek. A meglévő 10 videó 7 másodperces teaser, ezért azok nem használhatók végleges 2–4 perces programvideóként változtatás nélkül.

