# Apply the 17 December 2026 decisions to the Rome configuration

Source: `lory/rome-december-settings`. Target: `main`.

1. **Streets open.** People in Rome can open Streets in Access Together and assess
   a street after saying it is there, like a crossing.
2. **Point reports open now.** The Rome point-report campaign starts on 17 December
   2026 instead of 1 February 2027, so the form is accepted today.
3. **Fewer report types.** "Report something here" no longer offers a fault for the
   office, a closed passage, a missing connection or path, or an improvement idea;
   the three forms behind them are disabled. They may return with the Digital Lab.
4. **Street and crossing assessments load.** Their workflows name version 7.1.0,
   the version of the forms since the improvement-priority question; with 7.0.0
   the applications would refuse the newer forms.
5. **Time bands.** "What can I reach" and Reach Explorer offer 5, 15, 30 and 60
   minutes in Rome, 15 first (`accessibility_thresholds.reach_minutes`).
6. **Service opportunities go with the other contributions.** The published
   questionnaire `smarturbanity_service_opportunities` is saved in
   `feedback_contributions` like every other questionnaire, no longer in
   `/entity-groups/services`; the spatial mock drops its diversion separately.
7. **The pilot dates open the campaigns.** The survey campaigns of every pilot
   no longer carry `enabled`: a campaign opens on the pilot start date, or on
   its own dates, and `coming-soon` keeps the unfinished ones closed. Keys that
   only repeated the defaults (`priority: 0`, empty windows, `area: null`,
   `exclusive: false`, empty containers, `end_date: null`, `config_version`) are
   gone. Nothing changes for people in Rome; in the four pilots not yet started
   the profile questionnaires now name their campaign.
8. **Old files removed.** The working notes and texts of merged branches, the
   checks that needed the archived CityMaaS checkout, the questionnaire list page
   with its assets, and three notes of finished work. No application or the
   spatial mock read any of them.
9. **Branch names.** A new `AGENTS.md` asks agents to name every branch
   `<owner>/<purpose>` and its folder `<owner>--<purpose>`.

Needs the PlanEasy release from `lory/december-decisions-alignment`: older code
ignores the time bands and keeps Streets locked, and code that ignores `coming-soon`
would open the campaigns that no longer say `enabled: false`. Services without a source keep
counting as confirmed in Rome until someone doubts them (the default of
`access_lab.services.count_unsourced`). `versions.json` is unchanged:
installations read this commit only when their row moves to it.
