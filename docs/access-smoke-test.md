# Air-Bo jogosultsági smoke test

## Cél

Ez az ellenőrzés igazolja, hogy a regisztrált felhasználók, pilot-felhasználók és adminok a megfelelő Air-Bo felületeket látják.

## Felhasználói teszt

1. Nyisd meg az éles oldalt, és jelentkezz be egy normál felhasználóval.
2. A felső navigációban jelenjen meg a név és az aktuális csomagszint.
3. Nyisd meg a `/profile` oldalt.
4. Ellenőrizd a csomagot, szerepkört és az elérhető funkciókat.
5. Nyisd meg a `/app`, `/journey`, `/activity` és `/recommendations` oldalakat.
6. Jelentkezz ki, majd nyisd meg közvetlenül az `/app` oldalt. A rendszer irányítson a `/login` oldalra.

## Upgrade-élmény

Ha egy funkció nincs benne az aktuális csomagban, a rendszer az `/upgrade?feature=...` oldalra irányít.

Ellenőrizd, hogy:

- a hiányzó funkció neve érthetően jelenik meg;
- látható az aktuális csomagszint;
- elérhető a profil és az irányítópult linkje;
- nincs üres vagy technikai hibaoldal.

## Admin teszt

1. Jelentkezz be admin jogosultságú felhasználóval.
2. Ellenőrizd az Admin menüpontot.
3. Nyisd meg az `/admin/system`, `/admin/users`, `/admin/programs` és `/admin/mail` oldalakat.
4. Normál felhasználóval ellenőrizd, hogy az `/admin/*` útvonalak nem érhetők el.
5. Ellenőrizd, hogy a főadminisztrátor szerepköre nem vehető el.

## Elfogadási feltételek

- [ ] A normál felhasználó csak a csomagjához tartozó funkciókat látja.
- [ ] A csomagszint megjelenik a navigációban.
- [ ] A tiltott funkció upgrade oldalra vezet.
- [ ] A kijelentkezés után a védett oldalak nem érhetők el.
- [ ] Az admin útvonalak csak admin szerepkörrel érhetők el.
- [ ] Nincs személyes adat vagy jelszó a kliensoldali jogosultsági üzenetekben.

## Megjegyzés

A jogosultsági modell központi konfigurációból működik a `src/lib/access/plans.ts` fájlban. A csomagok és funkciók később adminisztrációs felületről is módosíthatók.
