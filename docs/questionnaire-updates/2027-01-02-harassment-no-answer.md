# Questions about harassment: "Prefer not to say"

Decision (Lory, 2027-01-02): a question about harassment always offers a way not to answer.
Sixteen required questions in six surveys did not.

| Survey | Version | Questions that now offer it |
|---|---|---|
| Car, trip experience and conditions | 2.0.1 to 2.1.0 | `car_day_insecure`, `car_evening_insecure`, `car_insecurity_factors` |
| Cycling, security and comfort | 2.0.1 to 2.1.0 | `bike_day_insecure`, `bike_evening_insecure`, `bike_insecurity_factors` |
| E-scooter, road and personal safety | 2.0.1 to 2.1.0 | `escooter_day_insecure`, `escooter_evening_insecure`, `escooter_insecurity_factors` |
| Motorcycle, safety and comfort | 2.0.1 to 2.1.0 | `motorcycle_day_insecure`, `motorcycle_evening_insecure`, `motorcycle_insecurity_factors` |
| Public transport, safety and comfort | 3.0.1 to 3.1.0 | `put_day_insecure`, `put_evening_insecure`, `put_insecurity_factors` |
| Walking, trips and safety | 2.0.1 to 2.1.0 | `walk_insecurity_factors` |

- **The questions stay required.** Declining is an answer, stored as `Prefer not to say`.
- **The app supplies the answer and its translations** in the eight languages
  (`add_prefer_not_to_say`), so the surveys carry no new text.
- **"Doesn't apply to me" and "None of these" stay.** They say something about the person's
  trips; declining does not. Never map one to the other.
- **Already there, so unchanged:** the questions on harassment because of who one is
  (`*_identity_harassment`, `*_identity_harassment_worry`), the day and evening questions of
  the walking survey, and the survey after the trip (`trip_personal_security`, `trip_incidents`).
- **Collected answers are not rewritten.** Each question takes a new minor version.

## Open points

- In `*_insecurity_factors`, which accept several answers, the app lets "Prefer not to say" be
  ticked together with other answers, as in every other question of this kind.
- The new question versions are not yet registered in the shared question pool.
- `versions.json` is unchanged: applications read these forms only when their row moves to a
  commit that contains them.

The companion JSON lists every changed question with its version and hash.
