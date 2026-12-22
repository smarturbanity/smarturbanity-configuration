# Street, crossing and travel forms: "No" split, tactile path, declines

Decision (Lory, 2026-12-22, options 1A, 2A, 3A and 4A; the other points on 2026-12-02): the
street and crossing reports move from 7.1.0 to 7.2.0, the two correction reports
from 1.0.0 to 1.1.0, the travel survey from 3.0.0 to 3.1.0 and the survey after the trip from
5.0.0 to 5.1.0. The report about a point moves from 1.0.0 to 1.1.0 and a form about
a transit stop is new (1.0.0), after a check against the final framework.

- **"No" becomes two answers.** `can_pass` and `can_cross` offer "No, I cannot"
  (`cannot`) and "I could, but I avoid it" (`avoid`) instead of "No" (`no`). Both
  open the question about what stops the person.
- **Badly laid tactile path.** `passing_barriers` and `crossing_barriers` add
  "Tactile path there, but badly laid" (`tactile_path_badly_laid`) next to "No
  tactile path", which is unchanged. The reports show it to people on foot, and
  `fix_first` offers it when ticked.
- **"None of these"** (`add_none`, stored as `none`) in `passing_barriers`,
  `crossing_barriers` and `unsafe_reasons`.
- **Thirteen rows removed** from the travel survey tables: interrupted sidewalk or
  cycle path, traffic noise and polluted air (on foot, wheelchair, bike, e-scooter)
  and unpredictable delays (public transport). "Not knowing how long it will take"
  by car stays.
- **"Prefer not to say"** in the 21 travel survey questions that lacked it and are
  not tables.
- **Could you have taken another route?** (`route_alternatives`, survey after the trip):
  yes, one suited me (`usable`); there were others, not suitable (`not_usable`); the
  only one I know (`only_known`); I don't know. It separates a chosen route from a
  forced one: the framework excludes forced trips when it estimates the weights, and
  keeps them for duration and experience.
- **The last comment is optional** in the street and crossing reports (4A).
  `additional_comments` keeps its text and version: only the form's `required` changes.
- **No question on how long a place feels** (2A). The final framework estimates the
  weights from routes chosen in recorded trips, so `perceived_time_here` is not added.
- **Heat after the trip** (`trip_heat`): "Did you feel hot on this trip?", five steps.
- **Report about a point.** An obstacle can be a steep slope and has a new question on
  whether it blocks the way (`obstacle_effect`); a temporary one also asks how long it
  will last and when it was seen. Something useful that cannot be used is now either
  broken (`broken`) or blocked (`blocked`). No photo is asked (Lory, 2026-12-22).
- **Usual trip in the travel survey.** `mode_use_reason` and the table
  `mode_alternative` are removed. One question asks which other ways could make the
  usual trip (`usual_trip_alternatives`, with "No other way"). "I have no usual trip"
  (`no_usual_trip`) skips the questions about that trip.
- **Occasional use.** The six questions on why a mode is rarely used offer "I use it when
  I need it" (`when_needed`) to people who use it rarely or monthly, not to those who
  never do.
- **Transit stop** (`smarturbanity_transit_stop_experience`): shelter, getting on, and how
  much one can count on one line at one time of day, with an optional reason when the
  answer is low. No pilot offers it yet.
- **Trips by purpose** (`smarturbanity_trips_by_purpose`, separate survey, coming soon in Rome): which
  trips people usually make, then one question with several answers on how they make each
  one. A purpose not ticked means "I do not make this trip", unless the answer is
  "Prefer not to say".

## Reading earlier answers

- `not_usable` in `useful_element_state` 1.0.0 does not tell broken from blocked: never
  map it to one of the two. A count of "cannot be used" adds the three values.
- Answers to `mode_use_reason` and `mode_alternative` keep their keys and version 1.0.0.

- Collected answers are not rewritten. `no` from question version 1.0.0 means "No",
  without telling whether the person could not or avoided it: never map it to
  `cannot` or `avoid`. Any count of "does not get through" adds the three values.
- Answers to the removed rows (`sens_*_noise`, `sens_*_air`, `sens_*_sidewalk_gap`,
  `sens_*_cycle_gap`, `sens_transit_delays`) keep their keys and the question
  version 1.0.0 that explains them.

## Open points

- The app has no entry to the stop form from the stop card. Line and direction are typed
  as text until the app can offer the lines of the stop.
- When the application pins this configuration, its reading of point reports and the
  tests that list `works` and `not_usable` must accept `broken` and `blocked`.

- The eleven travel survey tables do not offer "Prefer not to say": the application
  hides that row in tables shown as a scale. It needs an application change first.
- The new question versions are not yet registered in the shared question pool.
- Translations other than Italian need a native review.
- `versions.json` is unchanged: applications read these forms only when their row
  moves to a commit that contains them.

The companion JSON lists every changed question with its version and hash.
