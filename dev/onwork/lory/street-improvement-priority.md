# Ask how urgent it is to improve a street or a crossing

Owner: Lory. Scope: the street segment and crossing reports only. The primary
checkout stays on main. Branch `lory/street-improvement-priority` from main 5c7ee46.

Add `segment_improvement_importance` and `connection_improvement_importance`, both
1.0.0, in eight languages; both forms 7.1.0. Decision 1A from the PlanEasy Access
Hub element reports task; see docs/questionnaire-updates/2026-12-15-street-improvement-priority.md.

Completed. Checked: both forms parse and keep their formatting, question ids are
unique, every language has the new question and answers. The repository tools
verify_questionnaire_languages and verify_response_choices expect the old
CityMaaS application layout and were not run. Open: the shared question pool and
the native review of non-Italian translations.
