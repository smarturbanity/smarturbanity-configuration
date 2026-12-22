# Street, crossing and travel forms: "No" split, tactile path, declines

Decision (Lory, 2026-12-22, options 1A, 2A, 3A and 4A; the other points on 2026-12-02): the
street and crossing reports move from 7.1.0 to 7.2.0, the two correction reports
from 1.0.0 to 1.1.0, the travel survey from 3.0.0 to 3.1.0 and the survey after the trip from
5.0.0 to 5.1.0. One question is added.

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

## Reading earlier answers

- Collected answers are not rewritten. `no` from question version 1.0.0 means "No",
  without telling whether the person could not or avoided it: never map it to
  `cannot` or `avoid`. Any count of "does not get through" adds the three values.
- Answers to the removed rows (`sens_*_noise`, `sens_*_air`, `sens_*_sidewalk_gap`,
  `sens_*_cycle_gap`, `sens_transit_delays`) keep their keys and the question
  version 1.0.0 that explains them.

## Open points

- The eleven travel survey tables do not offer "Prefer not to say": the application
  hides that row in tables shown as a scale. It needs an application change first.
- The new question versions are not yet registered in the shared question pool.
- Translations other than Italian need a native review.
- `versions.json` is unchanged: applications read these forms only when their row
  moves to a commit that contains them.

The companion JSON lists every changed question with its version and hash.
