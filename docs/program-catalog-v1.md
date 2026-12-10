# Air-Bo Program Catalog v1

## Katalógus-szabály

Ez az egyetlen kanonikus programkatalógus. A keret pontosan 30 elem:

- 12 published program
- 18 planned program

Új program csak racionalizálás után kerülhet be. Azonos gyakorlat több néven nem jelenhet meg, mert ez torzítaná az ajánlási és használati analitikát.

## Published · 12

| ID | Program | Kategória |
|---|---|---|
| breath-reset-02 | 2 perces légzéses reset | Breathing |
| breath-start-day | Reggeli energiaindító | Breathing |
| breath-transition | Meeting utáni váltás | Breathing |
| focus-deep-start | Deep focus indítás | Focus |
| focus-distraction-reset | Figyelem-reset | Focus |
| focus-close-loop | Napközi lezárás | Focus |
| movement-desk-reset | Asztal melletti átmozgatás | Movement |
| movement-midday | Déli lendület | Movement |
| movement-shoulder-flow | Váll- és nyakflow | Movement |
| recovery-screen-break | Képernyőmentes szünet | Recovery |
| recovery-end-day | Munkanap-záró átállás | Recovery |
| recovery-micro-pause | Mikroszünet-rutin | Recovery |

## Planned · 18

| Megőrzött ID | Kanonikus programnév | Kategória | Mapping |
|---|---|---|---|
| movement-neck-reset | Posture Reset | Movement | Movement, Energy |
| movement-thoracic-rotation | Walk Break Activation | Movement | Movement, Energy |
| movement-wrist-relief | Attention Recovery | Movement | Focus, Movement |
| movement-hip-opener | Desk Stretch Reset | Movement | Movement, Recovery |
| movement-standing-flow | Standing Mobility Flow | Movement | Movement, Energy |
| breath-physiological-sigh | Meeting Recovery | Breathing | Recovery, Workload |
| breath-box-breathing | Focus Breath | Breathing | Focus, Energy |
| breath-four-six | 4–6 Breathing | Breathing | Recovery, Energy |
| breath-calm-reset | Transition Reset | Breathing | Focus, Recovery |
| breath-stress-interrupt | Stress Interrupt | Breathing | Workload, Recovery |
| focus-deep-work-ritual | Deep Work Start Ritual | Focus | Focus, Energy |
| focus-context-switch-reset | Context Switching Reset | Focus | Focus, Workload |
| focus-email-reset | Email Reset | Focus | Focus, Workload |
| focus-afternoon-recovery | Afternoon Focus Recovery | Focus | Focus, Recovery |
| recovery-afternoon-recharge | Afternoon Recharge | Recovery | Energy, Recovery |
| recovery-screen-fatigue | Screen Fatigue Recovery | Recovery | Recovery, Focus |
| recovery-energy-dip | Energy Dip Recovery | Recovery | Energy, Recovery |
| recovery-overload-reset | Overload Recovery | Recovery | Workload, Recovery |

## Rationalization decisions

- **Keep:** a 30-as keret, minden stabil ID és a 12 meglévő published program.
- **Rename:** a planned programok kanonikus nevei a fenti táblázat szerint kezelendők; a technikai ID-k kompatibilitás miatt változatlanok maradnak.
- **Merge:** a hasonló fogalmakat a recommendation mapping kezeli, nem hozunk létre párhuzamos programot.
- **Retire:** jelenleg nincs külön retired elem; minden korábbi planned rekord a fenti 18 elem egyikéhez tartozik.

## Recommendation mapping

Az ajánlás dimenziói kizárólag ezek lehetnek: `Energy`, `Focus`, `Recovery`, `Movement`, `Workload`. A mapping a program entitásban található, és erre építhető az Evidence Matrix, az ajánlómotor és a pilot analitika.
