# Street and crossing reports: how urgent is it to improve

Decision (Lory, 2026-12-15, option 1A): the street segment and the crossing report
ask how urgent it is to improve the element. D3.2 section 8 says the Access Hub
collects the improvement priority of a network element; neither form asked it.
Both forms move from 7.0.0 to 7.1.0.

- **New questions:** `segment_improvement_importance` ("How urgent is it to improve
  this street?") and `connection_improvement_importance` ("How urgent is it to
  improve this crossing?"), version 1.0.0, in "What you would change" after
  `fix_first` and before `additional_comments`.
- **Answers:** the five answers of `missing_element_urgency`, from Not urgent
  (`1_not_urgent`) to Very urgent (`5_very_urgent`), with their existing
  translations, plus "I don't know" and "Prefer not to say".
- **No numbered scale:** like the frequency question, the answers are shown as
  words without `answer_scale`, following the 2026-11-30 rule that no question in
  these reports is a numbered scale.
- **Required and private** like every question of these reports:
  `required: true`, `privacy_classification: "heightened_personal"`.
- **Application:** the Access Hub offers "Improvement priority" in the popup of a
  street or crossing once the person confirmed the element exists, and asks this
  question alone; Access Atlas already reads both keys for its improvement priority
  theme. Earlier answers are unchanged.

## Open points

- The new questions are not yet registered in the shared question pool.
- Translations other than Italian need a native review.

The companion JSON lists both questions with their version and hash.
