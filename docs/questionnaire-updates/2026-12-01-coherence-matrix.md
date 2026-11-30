# Coherence matrix: factor to intervention

2026-12-01. One row per experience index of the revised framework, plus the two
things that are not indices (admissibility, topology and time). It maps the forms on
`lory/location-report-redesign`; "gap" marks a missing link. Citizen wording is
given in Italian, the language of the review. The profile rows are in
`smarturbanity_your_travel` (tables `sensitivity_*`, decision Lory 2026-12-01);
the wording still has to be tested with citizens.

Sources of the factors: D2.1, D2.2, D2.4 (Task 2.5) and the WP7 expert assessment,
read through summaries and not yet checked quote by quote. The expert ratings orient
the questions; they are not persona weights.

## Indices

| Index | Factors | Physical or operating attributes | Modes | Profile question ("Quanto ti pesa…", 1–4, "Non so" apart) | Report question (existing) | Trip question | DSS intervention |
|---|---|---|---|---|---|---|---|
| Traffic interaction, links | vehicles close, fast, many | separation type, speed, volume, lanes, parking | walk and aids, bike, e-scooter; essential for motorcycle | "Camminare vicino a veicoli in movimento" / "Pedalare insieme alle auto" | `separation_from_cars`; `unsafe_reasons`: fast_cars, too_many_cars, close_passing, car_doors, bikes_on_sidewalk | whole trip only | separated lane, 30 km/h, pedestrian area, limited traffic zone |
| Traffic interaction, connections | crossing a busy street, waiting, drivers not stopping, poor view | crossing type, signal and timing, island, sight lines | walk and aids, bike, e-scooter | "Attraversare una strada trafficata" | `crossing_type`, `green_wait`, `drivers_stop`, `vehicle_visibility`, `view_blockers`; `unsafe_reasons`: drivers_do_not_stop, unclear_priority | whole trip only | signal timing, raised crossing, island, parking removed near crossings |
| Spatial comfort | little room, obstacles, crowding | usable width, occupation, flows, vehicle load | walk and aids, bike, e-scooter, public transport | "Avere poco spazio per passare" / "Viaggiare su mezzi affollati" | `passing_barriers`: narrow, occupied; `place_dislikes`: too_crowded, illegal_parking; `place_likes`: space. Public transport: gap | whole trip only | wider sidewalk, parking reallocation, enforcement |
| Surface comfort | uneven or damaged surface, water | paving type and condition, drainage | walk and aids, bike, e-scooter; essential for motorcycle | "Trovare il fondo irregolare o rovinato" | `passing_barriers`: damaged_surface, water_when_raining | whole trip only | resurfacing, drainage |
| Physical effort | slopes, steps where they are passable | gradient, steps, ramps | walk and aids, bike | "Affrontare una salita" | crossing: steps_or_stairs, steep_ramp. Street: slope is a gap | whole trip only | ramps, lifts, alternative route |
| Movement continuity | path interrupted, hard transfers, unclear where to go | missing links, kerb ramps, roadworks, signs, tactile paths, interchange layout | all | "Trovare il marciapiede interrotto" / "…la ciclabile interrotta" / "Cambiare mezzo con difficoltà"; car and motorcycle: "Trovare strade chiuse ai veicoli e deviazioni" | `passing_barriers`: path_ends, no_sidewalk, roadworks, missing or blocked kerb ramp, no_tactile_path; `place_likes` clear_signs, `place_dislikes` no_signs. Transfers: gap | whole trip only | closing gaps, kerb ramps, signage, interchange redesign |
| Personal security | isolated places, poor light, harassment | lighting, active fronts, visibility, time of day | walk and aids, bike, e-scooter, public transport | "Passare in un luogo isolato di giorno" / "Aspettare a una fermata isolata di giorno"; the "di sera" rows only if the person travels after 20:00 (`travel_times`). Optional `evening_changes`: what the person changes in the evening | `place_feeling`, `unsafe_when` (after_dark), `unsafe_reasons`: poor_lighting, street_lights_off, nobody_around, closed_shops_and_doors, hidden_corners, neglect, harassing_people | whole trip only | lighting, active ground floors, maintenance |
| Thermal comfort | heat, no shade | shade, trees, surface materials, shelters; on board: air conditioning | walk and aids, bike, e-scooter, public transport | "Il caldo intenso lungo il percorso" / "Il caldo a bordo" | `place_dislikes`: too_hot_no_shade; `place_likes`: shade_and_trees, shelter; `unsafe_when`: when_hot | whole trip only | trees, shading, shelters |
| Acoustic comfort and air quality | noise, bad air | traffic volume and speed, measured or modelled noise and pollutants | walk and aids, bike | "Il rumore del traffico", "L'aria inquinata" (walking and bike tables only) | `place_dislikes`: noise, bad_air | whole trip only | traffic reduction, greenery |
| Environmental attractiveness (benefit) | greenery, beauty, life, calm | trees, green areas, active fronts, cleanliness | walk and aids, bike | `sensitivity_benefits`, "Quanto rendono più leggero il tuo tragitto queste cose?": "Alberi e verde lungo il percorso", "Una strada bella e curata", "Negozi e gente lungo la strada" | `place_likes`: greenery, beauty, shops_and_life, calm, cleanliness, benches; `place_dislikes`: ugly_or_neglected, dirt | whole trip only | greening, street redesign, maintenance |
| Reliability | unpredictable delays | punctuality, frequency, real-time information | public transport; essential for car (congestion) | "Avere ritardi imprevedibili"; car: "Trovare traffico e code", "Non sapere quanto ci metterai", "Cercare parcheggio" | gap: no report on a stop or a line | whole trip only | priority lanes, frequency, information |

## Not indices

| Element | Role in the model | Profile | Report | DSS intervention |
|---|---|---|---|---|
| Barriers (steps, missing kerb ramp, broken lift, no tactile path) | admissibility of links and connections per profile | capabilities and aids: `mobility_support_used`, `mode_frequency` | `can_pass`, `can_cross`, `passing_barriers`, `crossing_barriers` | kerb ramps, lifts, tactile paths |
| Directness, distance, speed | topology and travel time T | none; walking speed is hard to self-estimate | none | new links, crossings where people cross |
| Separation, width, speed, lighting, shade | attributes feeding the indices above | none | as listed per index | as listed per index |

## Modes

| Mode | Initial model | Profile rows |
|---|---|---|
| Walking, wheelchair, white cane, pushchair | complete | all indices; aids change admissibility and the wording examples |
| Bike | complete | all indices |
| E-scooter | bike model, to validate | bike rows |
| Public transport | performance and experience | spatial comfort, continuity (transfers), security (stops), thermal comfort, reliability |
| Car, motorcycle | time, admissibility, essential sensitivities | car driving: queues, unpredictable time, closed streets and detours, parking; motorcycle: queues, surface, closed streets, parking |

## Trip question

The most frequent trip asks `freq_trip_duration` and `freq_trip_perceived` (it
feels shorter, about right, longer). It gives the sign of the perceived difference for
the whole trip, not per index: "whole trip only" in the table.

## Gaps the matrix shows

1. **Trip, per index.** The perceived length is asked for the whole trip; which
   condition makes it feel longer is not asked.
2. **Reports outside the street.** No report on a stop or a public transport ride;
   no slope on the street report; car and motorcycle report only the street.
3. **E-scooter.** It uses the bike rows until its own model is validated.
4. **Car as a passenger** has no sensitivity table.
