# SmartUrbanity Configuration

Central configuration repository for the SmartUrbanity digital ecosystem.

The repository provides version-controlled, machine-readable configuration shared across SmartUrbanity applications and pilots. It separates common SmartUrbanity definitions from pilot-specific configuration, allowing applications to load the appropriate configuration without embedding pilot-specific rules in the software.

## Configuration principles

The repository follows these principles:

1. **Code defaults** provide the shared runtime baseline in PlanEasy.
2. **Shared definitions** describe common SmartUrbanity concepts and vocabularies.
3. **Pilot configurations** contain only pilot-specific additions or overrides.
4. **Forms** are reusable definitions whose applicability can depend on the pilot, mobility mode, campaign or other runtime context.

Applications should consume these configuration files rather than maintain independent copies of SmartUrbanity definitions.

## Questionnaires and shared question pool

Applications load complete standalone JSON questionnaires from `forms/`. The shared question pool and its immutable version history are maintained separately from this configuration repository. No question bank, compilation flow or generated bank snapshot belongs in this repository.

The shared editor and executable tools are maintained separately. Each runtime questionnaire contains only its selected question definitions, stable question IDs and exact semantic versions. Question revision history and authoring annotations belong to the shared question pool, not these runtime JSON files. The builder can inspect past pool revisions and select the version to include. Git retains the history of questionnaire compositions.

Only `forms/surveys/` is the survey review scope for Marzieh. Pre Trip and Post Trip belong to `forms/tripSurveys/`, alongside the location-report review scope, which includes service creation. Research wording changes remain on their review branches until accepted.

## Questionnaire privacy labels

All questions in `forms/surveys`, `forms/tripSurveys` and `forms/locationReports`
require an answer when visible. Heightened personal and health questions offer
an explicit refusal, except the service-creation activity matrix, which still
requires at least one available activity. Existing ordinary-personal refusal
choices are retained. This policy needs the coordinated application support for
text and matrix refusal; the flags alone do not implement those controls.

Forms can declare `questionnaire.privacy_classification`. Questions in the three
folders above carry explicit labels; an individual option can also carry a more
specific label:

- `personal_data`: the response is linked to a participant record;
- `heightened_personal`: the response warrants additional handling, for example
  because it contains a location, a habitual travel pattern or free text;
- `special_category_health`: the response may reveal health, injury or disability.

`special_category: "health"` separately flags a question or option for review.
Option-level labels apply only when that option is selected. These labels are
metadata for review and downstream handling; they do not themselves collect
consent, restrict access or redact exports. The legal treatment and application
controls need separate review.
See [GDPR Article 9](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679).

Forms use canonical answer keys. The form's `questionnaire_version` and each
question's `question_id` and `question_version` identify the content reviewed and
used for collection.

## Repository structure

The intended structure is:

```text
smarturbanity-configuration/
│
├── base/              published copy from PlanEasy, never edited here
│   ├── defaults.json
│   └── definitions/
│
├── definitions/
│   └── ...
│
├── forms/
│   ├── surveys/
│   ├── tripSurveys/
│   ├── locationReports/
│   └── usabilityTests/
│
├── pilots/
│   └── rome/
│
├── versions.json
└── README.md
```

Shared-content indexes enumerate their direct children. CityMaaS owns the common
defaults at `code/apps/web/Projects/SmartUrbanity/Configurations/defaults.json` of PlanEasy.
The configuration loader combines those defaults, the selected pilot's technical
settings, and the pilot document. Objects merge recursively; arrays replace.
Explicit null, false, zero and empty arrays remain explicit.

Each pilot has three documents. The first two are split into topic files, so that each
subject can be read and edited on its own:

| File | What it holds |
| --- | --- |
| `pilots/rome/rome.json` | Pilot identity (`pilot_id`, `pilot_identity`), mode selection, questionnaire catalogue, and the links to the other files: `application_config`, `content.dataset_files` and its `parts`. |
| `pilots/rome/map.json` | Map look: initial view and zoom limits (`map`). |
| `pilots/rome/data_model.json` | Data model and its preparation: area groups, package properties, model preparation parameters, days a temporary obstacle reported on a point stays on the map (`data_model`). |
| `pilots/rome/services.json` | Embedded dataset of the pilot's service subtypes (`datasets.service_subtypes`). |
| `pilots/rome/contribution_forms.json` | Which form opens for each kind of contribution (`content.form_workflows`). |
| `pilots/rome/application.json` | Technical settings: language, Movesion, answer storage, consent and questionnaires, and its `parts`. `rome.json` references it through `application_config`. |
| `pilots/rome/app_look.json` | Access Together look and flow: available content blocks, suggested places and study area, campaign groups, landing avatars. |
| `pilots/rome/reports.json` | Access Together reports and profile: report types, fault categories per form, follow-up form, offices, profile questions. |
| `pilots/rome/survey_campaigns.json` | Campaign calendar, form choices and container associations, referenced through `content.dataset_files`. |

How the topic files join. `rome.json` and `application.json` each list their topic
files in `parts`; the application reads every document already joined with its parts:

- each part is an object of the same shape as its document, holding only its topic;
- objects combine, key by key, at any depth;
- any other value (text, number, list, null) may be set by one file only; setting it in
  two files is an error, so the order of the files never matters;
- a part cannot list further parts, and paths are relative to the repository root.

Access Together reads the pilot's profile questions and report menu from
`applications.smart_urbanity_access_together.customization` in `reports.json`; the code defaults
leave them empty. `customization` was called `flow` before; it needs a CityMaaS release that
reads the new name, and that release still reads `flow`. The joined documents need the CityMaaS reader that supports `parts`;
an older reader ignores them and would load the pilot without its topic files.

The list of pilots, with their names and initial languages, ships with the CityMaaS code
(`Projects/SmartUrbanity/Configuration/pilots.json`); a pilot's language there must match
`application.json`'s `settings.default_language`. The root index lists only the forms
directory; the files in `definitions/` are read by their own paths. There is no external base, application manifest,
per-pilot index or separate service-subtype copy.

A pilot marked `"status": "draft"` in the CityMaaS pilot list is a draft: CityMaaS offers it only in
development and test, never in production. Karlsruhe, İzmir, Lyon and Thurgau (Greater Zurich Area)
are drafts with only their identity, language, map centre and the shared consent
rules; each grows its own topic files as its pilot is prepared.

`pilots/rome-spv` is a test pilot derived from Rome: its study area is the 500 m circle
around Via Eudossiana 18 (San Pietro in Vincoli, Municipio I), with a 700 m data band (data to 1.2 km, a 15-minute walk from the centre) and ISTAT census sections
as areas. PlanEasy's end-to-end tests use it with a small model committed in the PlanEasy
repository, with the same point barriers and street details as Rome except the surroundings of the street; forms and campaigns are Rome's, but it also offers the reports Rome switched off
on 17 December 2026 (missing stretch or connection, closed passage, improvement idea).
No pilot offers a fault report to repair: that flow will be designed later.

The research consent wording, its languages and the participant-code service ship with CityMaaS
(`code/apps/web/Projects/SmartUrbanity/Configurations/defaults.json` of PlanEasy); each pilot's `application.json` keeps only
the consent version, withdrawal contact and age limit.

## Application and server configuration

Adopt this revision with the CityMaaS reader that supports `application_config`, `parts`,
embedded `datasets` and code-owned defaults. Readers that expect the former
`base.json` or `manifests/` cannot consume this layout. The spatial server reads
the same code-owned defaults from the published copy in `base/`. This branch
does not update or deploy either consumer.

## Shared definitions

`definitions/` contains configuration that belongs to the common SmartUrbanity model rather than to a specific pilot.

The base SmartUrbanity catalogue (service, access point, supporting element, opportunity and
social function types, mobility modes, user types and the mappings between them) ships with
PlanEasy, in the accessibility base, so the applications show it even
without this repository. A pilot changes it only through its own dataset files, as Rome does with
`pilots/rome/services.json` for its service subtypes, rather than duplicating the catalogue.

## Published copy of the accessibility base

`base/` holds a copy of two things PlanEasy owns: the defaults of the SmartUrbanity applications
(`base/defaults.json`) and the catalogue of the accessibility base (`base/definitions/`). It is there for
servers that run without PlanEasy, such as the spatial database server, which read it from this repository
like the pilots. The applications do not read it. Never edit it here: change the files in PlanEasy and
run `npm run agent -- smarturbanity:publish-base -- --configuration <this checkout>` there;
`base/manifest.json` names the PlanEasy file and the checksum of every copied file.

`definitions/question_review_tags.json` holds the tags reviewers give each question in the CityMaaS Admin Portal Question review, besides status and priority:

- `purposes`: why SmartUrbanity asks the question, for example the calibration of perceived costs or a monitoring indicator;
- `pilots`: the pilots that need the question; no pilot means every pilot.

A question can carry several tags in each group. Labels are `#` tags translated in the file's `languages`, in the eight form languages. A purpose added from the Admin Portal stays in the review working copies and exports, marked as not yet in configuration, until it is added here. The tags are SmartUrbanity review metadata and never enter the shared PlanEasy question pool. Budapest replicates the apps but is not a pilot, so it is not listed.

## Pilot configuration

`pilots/` contains the configuration specific to each SmartUrbanity pilot.

For example:

```text
pilots/
└── rome/
    ├── rome.json                 identity and links
    ├── map.json                  map look
    ├── data_model.json           data model and preparation
    ├── services.json             service subtypes
    ├── contribution_forms.json   forms per contribution
    ├── application.json          technical settings
    ├── app_look.json             Access Together look and flow
    ├── reports.json              reports and profile
    └── survey_campaigns.json     campaign calendar
```

A pilot configuration describes the capabilities and settings available in that pilot.

For example, a simple mobility mode configuration may be:

```json
{
  "walk": {},
  "transit": {}
}
```

This indicates that the Rome configuration currently exposes walking and public transport as configured mobility modes.

Pilot configuration may progressively include other domains such as:

- available mobility modes;
- mobility profiles and presets;
- accessibility thresholds;
- available opportunities;
- service types and subtypes;
- languages;
- campaigns and participation phases;
- application features;
- map and interface configuration.

`default_language` is the language the applications open in for that pilot, until the
user chooses another one; Rome opens in Italian. Without it, each application keeps its
own default.

`languages` lists the languages citizens can choose in Access Together; Rome offers English
and Italian, like the pilot's mobile app. Without it, every application language is offered.

The pilot's connections are not configured here: its Movesion sign-in client for each
runtime environment and the database that receives its participant answers (Rome's
production answers go to `rome-db` in Movesion's `smart-urbanity` project) ship with the
applications' code. This repository holds only content and interface.

`data_model.study_area` identifies the pilot's geographical boundary through
an Area Group and an optional property selector. The boundary is the complete
geometry of the matching polygons, not their rectangular extent. For example,
Rome selects Monteverde Nuovo, Monteverde Vecchio, Casaletto - Colli Portuensi and Porta Portese, the four zones of
phase 1 of the pilot, with the borders approved on 1 October 2026. Every listed name
must exist in the model's source.
When Study Area records name the included entities of an analytical Area Group,
`study_area.membership` declares that group and common name property. Rome uses
`denominazi`; Area Groups use geometric intersection with the resulting boundary.

Access Together uses this same boundary. `accessTogether.place.studyArea` in the pilot's
`app_look.json` can add only `greyBandM`, the grey band that widens the area on the map:
Rome uses 1000 metres, equal to `mask_buffer_m`, so the band has data everywhere. A pilot
that needs a different area in Access Together declares a centre with `radiusM`, as
`rome-spv` does with 500 metres.

`data_model.data_bbox` separately declares the hard data-loading extent as
`[minLongitude, minLatitude, maxLongitude, maxLatitude]`. Spatial entities must
be fully contained by this rectangle; geometries that cross it are not loaded.

Area Group `order` controls the selector order and `selectable: false` keeps a
technical boundary group in the model without presenting it as an analytical
choice. Rome exposes Quartieri, Sezioni censuarie and Celle H3 in that order;
the four zones define the Study Area boundary only. Areas outside
that boundary may remain loaded only when fully contained by `data_bbox`, but
Access Inspector shows them with one neutral colour instead of a KPI class.

`data_model.package_properties` lists, per element kind, the attributes the spatial
database exposes to applications. Rome's connections expose `walk_access`,
`bike_access` and the derived attributes `crossing_kind` and `crossing_users` that
forms may use to prefill a question (see [Prefill from element attributes](#prefill-from-element-attributes)).

`data_model.preparation` holds what the Admin Portal needs to build the pilot's model and its
service reports: `procedure_sources` names the manifest of the source layers, and `parameters`
adds the pilot's values to the application's model preparation settings: the model id and name,
the source layers of each area and service group, the source fields that count services and
list areas, and for `report_conversion` the provider and address fields, the entrance label and
the campaign the reports belong to. Without them the application uses neutral defaults.

`pilot_identity` names the city that address searches assume and, in `service_campaign`, the
campaign that the Access Hub service contributions belong to. Without them searches name no city
and contributions carry no campaign.

## Extensions and overrides

Some SmartUrbanity definitions are shared across pilots, while others may require local adaptation.

Pilot-specific configuration may therefore:

- enable or disable shared definitions;
- add pilot-specific definitions;
- override selected properties of shared definitions.

The objective is to avoid maintaining complete copies of the SmartUrbanity taxonomy for every pilot.

Conceptually:

```text
shared definition
       ↓
pilot extension / restriction
       ↓
effective pilot configuration
```

Stable shared identifiers should be preserved whenever possible.

## Forms

`forms/` contains reusable JSON-based forms used by SmartUrbanity applications.

Current form families include:

```text
forms/
├── surveys/
├── tripSurveys/
├── locationReports/
└── usabilityTests/
```

Forms can include questionnaires concerning user characteristics, daily mobility, travel experience and individual transport modes, as well as trip-related and geolocated reporting workflows.

Each `tripSurveys/` form declares when it is answered in `questionnaire.trip_phase`, `"pre"` or `"post"`; the questionnaire editor groups the trip forms by it. It is metadata and does not change the form version.

`usabilityTests/` holds questionnaires completed after a moderated usability test of an application. Their questions are not yet in the shared question pool, so they carry no `question_id` or `question_version`, and they are offered only through a campaign.

A form definition should describe the form itself, while its availability can depend on the runtime context.

This avoids creating separate copies of the same form for every pilot.

Every form is self-standing: it asks its own context questions (point of view, how often the person uses the place) and does not rely on answers given in another form. An application may pre-fill such a question from an earlier answer, but the person confirms it in the form.

### Minimum and details

The street connection and street segment assessments start with a short minimum that every response collects: the point of view, how often the person uses the element, its type (`connection_form`; `walk_facility` or `bike_facility`), for a street crossing how it is controlled (`crossing_kind`) and who it is for (`crossing_users`), the use difficulty and the perceived traffic risk for the selected mode, and personal security separately during the day and after dark for every place. These are the indicators the infrastructure view uses. Minimum questions and `continue_audit` carry `"required": true` and every detail question `"required": false`, so the viewer (review mode) and the guided chat treat them alike. The minimum ends with `continue_audit`; every later question carries `"show_if": {"continue_audit": "yes_audit", ...}`, so a person who stops there sends a complete minimum response. Keep new detail questions behind that condition. `crossing_kind` and `crossing_users` declare `prefill_from`, so with a known element attribute they cost one confirmation each.

For street-level connections the minimum also asks what happens at a traffic light
(`traffic_control`, for `crossing_kind=signal`) and whether a refuge island is present
(`refuge_island`), both required with an explicit unknown answer. The minimum's total
varies with the selected modes and connection type; clients derive it from the
applicable questions. Signal-call, audible-signal, waiting-time and green-time details
are behind `continue_audit=yes_audit`.

Version 4.0.0 groups the minimum by place, getting through, road safety and personal security, matching the mode questionnaires. New keys `pedestrian_use_difficult` / `cyclist_use_difficult` use yes/no/cannot_get_through; `pedestrian_traffic_unsafe` / `cyclist_traffic_unsafe` and `personal_day_unsafe` / `personal_evening_unsafe` use yes/no/not_applicable. Unknown remains explicit; personal security also allows prefer not to say. These replace the former difficulty, perceived-risk and combined personal-safety questions. No historical responses exist for this change (owner confirmation); no migration is introduced.

On a broken or switched-off traffic light, ask driver yielding instead of green duration or waiting for green. Waiting before crossing and stopping to rest are separate optional questions: only the former is restricted to street-level crossings. Technical inventories and frequency questions keep their distinct purpose and answer formats. The map reads the selected walking/cycling perspective and treats unknown/not-applicable answers as missing, not as a positive or negative assessment.

### Prefill from element attributes

A question of a form that assesses a mapped element may declare `"prefill_from": "element.<attribute>"`. The value comes from that attribute of the assessed element (the response `entity`) as exposed by the spatial database, today the mock and later the server. The database merges several sources, among them OpenStreetMap; a form never names a source tag such as `osm.crossing`, because mapping a source to an attribute belongs to the database import.

- Only `single_option` questions declare it, and the attribute's values are `value`s of that question's options.
- When the element has the attribute and its value is one of the options, the application shows the question with that option selected and says that it comes from the map. The person confirms it or chooses another answer, including "I don't know".
- When the attribute is missing, `null` or not one of the options, nothing is selected and the question is asked normally. A missing attribute never means "no", and the import leaves the attribute empty when its sources disagree.
- A prefilled value is a proposal, not an answer: it enters `answers` only when the person confirms it. A question hidden by `show_if` is not prefilled, and `required` keeps its meaning.
- Without asking, the response records in `meta.prefill` how each question that declares `prefill_from` was answered: `{"<answer_key>": "confirmed" | "changed" | "asked"}`, where `asked` means there was no proposal. It measures how often the database is right and is not an answer.
- Adding `prefill_from` to a question changes application behaviour, so the form needs a new version (see [Versioning](#versioning)).

A form about a mapped element may also limit a visit: `options.max_questions` is the most questions it shows, and `"always_ask": true` marks the ones that come first; then come those the map has no value for, then those to confirm.

Element attributes available for prefill:

| Attribute | Element | Values |
| --- | --- | --- |
| `element.crossing_kind` | connection of type `crossing` | `signal`, `marked_no_signal`, `unmarked` |
| `element.crossing_users` | connection of type `crossing` | `pedestrians_only`, `shared_ped_bike`, `separate_bike_lane`, `bikes_not_marked` |

The import derives them; this table records the intended mapping from OpenStreetMap for Rome so that importers agree. `crossing_kind` reads `crossing` on the crossing node and on the crossing segments of the connection:

| OpenStreetMap `crossing` | `crossing_kind` |
| --- | --- |
| `traffic_signals`, `zebra;traffic_signals` | `signal` |
| `zebra`, `marked` | `marked_no_signal` |
| `uncontrolled` | `marked_no_signal`, less reliable; whether to set it or leave the attribute empty is still open |
| `unmarked` | `unmarked` |
| `traffic_island` only, any other value, or segments that disagree | no value |

`crossing_users` is set only with evidence: a crossing segment with `cycleway=crossing` gives `shared_ped_bike`, or `separate_bike_lane` when a source shows separate bicycle markings; `bicycle=no` (`bike_access: false`) gives `pedestrians_only`. `bike_access: true` alone gives no value, because it does not say how the crossing is marked. An island (`traffic_island`, `crossing:island`), the push button, the audible signal, tactile paving and kerbs are not imported yet, so no question is prefilled from them.

### Special-category data

`special_category: "health"` marks GDPR art. 9 health data, pending legal review; no runtime behaviour yet. It sits on a question when the whole question collects the respondent's own health, disability, aid use, functional capacity or health effects, and on an option when only that option does. Questions about other people or the infrastructure, and healthcare as a destination, are not marked.

### Missing elements

A missing crossing or connection uses `missing_connection_report`; a missing walking or cycling path uses `missing_path_report`. Both reuse option sets of the assessments (`connection_form`, `walk_facility`, `bike_facility`) and of the improvement proposal (`proposal_beneficiaries`), so their answers can be compared. The "No, correct it" on a mapped street segment or crossing opens `segment_correction_report` or `connection_correction_report`: a reason (`correction_reason`, with the values of the service correction), then its follow-ups, which reuse the service correction and assessment keys (`street_type`, `crossing_type`, `passing_barriers`, `crossing_barriers`). Earlier answers to `missing_network_element_report` hold only `observation_details` and mean `not_there`; the form stays for them. The missing connection splits `level_change` into `ramp_or_lift` and `stairs` and adds `exists_closed`; the missing path adds `accessible_sidewalk`, `passage_through_area`, `other` and "I don't know" and drops `shoulder`. Map them to the assessment sets when comparing answers.

### Questionnaire consent

Every form starts with one common eligibility screen: data-processing consent, an
optional age declaration and an optional email. Forms do not repeat it. The
application's code-owned defaults carry the SmartUrbanity consent under
`questionnaires.consent`, and a pilot may override single values, for example
the age declaration and its minimum age. The age declaration is enabled per pilot:

```json
{"questionnaires": {"consent": {"adult": {"enabled": true, "min_age": 18}}}}
```

Forms carry no notice link (`gdpr_link`) and do not repeat the consent choices of the
pilot: `options.ask_consent`, `options.ask_adult` and `options.ask_email` appear in a
form only when that form differs from its pilot, for example a report that asks no
consent (`"ask_consent": false`) or a form without the email (`"ask_email": false`).
These keys are read when the form is opened and are not part of the stored answers, so
removing a value that repeats the pilot's keeps the form version. Whether the
participant code is saved follows from the email in the consent screen, so forms carry
no `save_user_id`.

#### Privacy notices

This repository holds no privacy documents or notice links. Each pilot's notices, in
the pilot's languages, their versions and the privacy guidelines live on the
SmartUrbanity website, which lists each pilot's notices in `pilot/<pilot>/privacy.json`;
there is no common notice. The code-owned defaults name the website once, as the top-level
`website_url`, `www.smarturbanity.com` in every runtime environment; the applications read
the lists from there for the loaded `pilot_id`.

`participant_code_destination`, in the code-owned defaults, names the service that
turns the participant's email into the pseudonymous participant code: Movesion's
participant-code service, `POST /v1/participant-code` on the
`smarturbanity_participant_code_address` server, the same service in every runtime
environment. Local runs and browser tests send that request to the spatial server
mock instead, so no test email reaches Movesion. The client does not compute the
code from a salt, and this repository does not configure the destination.

The consent text in the code-owned defaults is a draft (`version: "1.0.0-draft"`) until Movesion supplies the final text; the final text must come with a new `version`, so earlier acceptances are not reused. `questionnaires.consent.languages` carries the SmartUrbanity consent text in every language, keyed by language and `#` tag; the other gate texts come from the application dictionary.

## Survey schedule and campaigns

When a form is offered is pilot configuration, not part of the form. Each pilot declares it in its own dataset `pilots/<pilot>/survey_campaigns.json` (`config_type: smarturbanity_survey_campaigns`), listed in the pilot document's `content.dataset_files`.

```json
{
  "config_type": "smarturbanity_survey_campaigns",
  "pilot_id": "rome",
  "pilot_period": {"start_date": "2026-11-14", "timezone": "Europe/Rome"},
  "rules": {"offer_tool_feedback": true},
  "campaigns": {
    "rome_walking": {
      "name": "Walking",
      "transport_modes": ["walk"],
      "window": {"from_week": 1, "until_week": 8, "extended_until": "2026-12-20"},
      "questionnaires": ["smarturbanity_walking_safety", "smarturbanity_walking_routes"]
    }
  }
}
```

- A campaign is a named group of forms (by `questionnaire_id`) with one availability window. `from_week` / `until_week` count from `pilot_period.start_date` (week 1 starts on that day, inclusive). `valid_from` / `valid_until` are ISO dates and take precedence over weeks. `extended_until` moves the end date and tells applications that the campaign was extended. `null` means open-ended.
- The pilot decides when its campaigns open: a campaign without dates of its own opens on `pilot_period.start_date`, and is active while today falls in its window. The pilot's base offer is simply its open-ended campaigns; a test event is a campaign with a short window. Write only the keys that differ from the default: no `window` means from the pilot start with no end, no `area` means everywhere, `exclusive` is `false` and `priority` is `0` unless set. `enabled: false` is still honoured as a hard off switch, but no pilot uses it. There is no pilot end date: a campaign ends only at its own `valid_until`, `until_week` or `extended_until`.
- `area` limits a campaign to a place: `{"type": "circle", "center": {"lat": ..., "lon": ...}, "radius_m": ...}` or `{"type": "area_group", "area_group_id": ..., "area_ids": [...]}` from `data_model.area_groups`.
- When at least one active campaign is `exclusive`, only the forms of the active exclusive campaigns are offered; otherwise the forms of all active campaigns are offered. Campaigns sharing a `group` belong to the same event. If a form is in several active campaigns, the one with the highest `priority` decides its window.
- `publication_state: "coming-soon"` keeps a campaign closed with the label **Coming soon** and no date, whatever its window; remove it to let the dates decide.
- İzmir, Karlsruhe, Lyon and Thurgau have not started: their calendars carry a placeholder start date (1 March 2027) and the same campaigns as Rome, all marked `coming-soon`, so their forms appear as coming soon and none can be answered. Replace the date and remove `coming-soon` when each pilot is scheduled.
- While `pilot_period.start_date` is `null`, every campaign without dates of its own is open. Debug and review modes in the application code show every form, marked with its schedule status.
- A form card shows when its window ends ("until 24 Oct", "extended until ...", "opens on ...", "always available") and the form's `estimated_minutes`. Responses should record the id of the campaign through which the form was shown in their `campaign` metadata.

The optional `surveys_gallery` block describes the page that lists the forms:

```json
"surveys_gallery": {
  "title": {"en": "Short questionnaires on how you get around ...", "it": "Brevi questionari su come ti muovi ..."},
  "note": {"en": "Your answers help the research understand ...", "it": "Le tue risposte aiutano la ricerca ..."},
  "feedback_questionnaire": "smarturbanity_feedback_surveys",
  "follow_ups": {"smarturbanity_walking_habits": "smarturbanity_walking_road_safety"},
  "follow_up_stop_when": {"smarturbanity_walking_habits": {"walk_days": ["no"]}}
}
```

- `title` and `note` are the page header and the line below it, one text per language code.
- `feedback_questionnaire` is the form offered to comment on the questionnaires themselves.
- `follow_ups` chains the forms of one topic: after a participant sends the form on the left, the application offers the form on the right.
- `follow_up_stop_when` ends a chain early: when the sent form has one of the listed values for that question (for example "no" to the walking question "In a typical week, do you make at least one trip where you walk or use a wheelchair most of the way?"), no follow-up is offered.
- Every id must be a `questionnaire_id` listed in `forms/index.json`, and every stop question and value must exist in its form.

## Context-dependent configuration

Forms, sections, questions and potentially other configurable components may define conditions based on context.

Relevant context can include:

- pilot;
- mobility mode;
- campaign;
- application feature;
- participation phase.

For example, a question related to cycling should be able to declare that it requires cycling to be available rather than explicitly listing every pilot where the question should be hidden.

Conceptually:

```json
{
  "requires": {
    "modes": ["cycling"]
  }
}
```

Explicit pilot-specific applicability can still be used when the distinction is genuinely related to a particular pilot.

The preferred principle is:

```text
capability-based condition
        before
pilot-specific exception
```

This reduces pilot-specific logic embedded in reusable configuration.

## Application usage

SmartUrbanity applications should load the configuration corresponding to their pilot and resolve references to shared definitions and forms.

Conceptually:

```text
Application
    │
    ▼
Pilot configuration
    │
    ├── Shared definitions
    ├── Pilot extensions
    ├── Forms
    └── Other configuration
```

The resulting effective configuration represents the SmartUrbanity environment available to that application.

## Versioning

Published questionnaires contain only the selected question definitions. Each question
pins a neutral `question_id` and a semantic `question_version`; revision history and
review notes belong to the authoring pool, while questionnaire composition history is
retained in Git. Sections do not require an `id`. Service sections declare their
existing `hub_feature` role for application behavior.

Privacy metadata belongs to each question, using `privacy_classification` with
one of `personal_data`, `heightened_personal`, or `special_category_health`.
These values describe handling needs for review; they do not establish a legal basis
or constitute approval. An option carries only `special_category_health`, when
choosing it reveals health or disability while the question as a whole does not;
questionnaire-level objects do not repeat them.

Configuration files should be version controlled through Git.

Individual configuration objects may additionally expose explicit schema or configuration versions where required, particularly for reusable definitions and forms.

Changes affecting identifiers, schemas or application behaviour should be treated as compatibility-sensitive changes.

Applications check the `questionnaire_version` of each form they load against the version they expect. Changes to stored answer keys, question structure, options or application behaviour need a new form version and a matching application update. Adding `privacy_classification` metadata alone does not change the response contract and retains the form version. `versions.json` on `main` names the configuration commit each installation reads, keyed by the application id written into its image. `installations.<application id>` is the commit for one installation in prod and test and must be a full commit. `development.<application id>` applies only to images built for the dev environment and may name a commit or a branch; without it, a dev image reads the prod row. `repositories.smarturbanity-configuration` is the default for installations not listed and the only entry read by images up to version 1.0.14, so it stays at a commit those images can load. Applications read only this file from `main` and every other configuration file at the named revision; when the file cannot be read or no entry applies, they report the configuration as unavailable and never fall back to `main`. A compatible change reaches an installation when its row moves to the new commit, without a deploy; a change the deployed code cannot read moves the row only after the code that reads it is deployed.

## Scope

This repository contains **configuration**, not operational SmartUrbanity data.

Runtime data such as observations, reports, calculated KPIs, spatial model instances or user submissions should be managed by the corresponding SmartUrbanity services and data stores rather than committed as configuration.

## Status

The configuration architecture is under active development. File structures and schemas may evolve while the pilot configuration model and integration between SmartUrbanity applications are consolidated.
