# Ask how urgent it is to improve a street or a crossing

Source: `lory/street-improvement-priority`. Target: `main`.

People reporting on a street or a crossing are asked, at the end, how urgent it is
to improve it, from Not urgent to Very urgent. The PlanEasy Access Hub can ask the
same question alone from the street or crossing popup, and Access Atlas uses the
answers for its improvement priority theme. Earlier answers remain valid.

Both reports move to version 7.1.0. The answers reuse the wording and translations
of the missing-connection urgency question; the question texts are new in all
eight languages, with non-Italian translations awaiting native review.

Validated both forms, their eight language dictionaries and unique question ids.
`versions.json` is unchanged: installations read the new forms only when their row
moves to this commit.
