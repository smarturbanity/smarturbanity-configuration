# Pilots that have not started show their questionnaires as coming soon

İzmir, Karlsruhe, Lyon and Zurich had no survey calendar, so the apps treated every
questionnaire as open there. Each now has a calendar with a placeholder start date
(1 March 2027) and the same campaigns as Rome, all disabled and marked coming soon:
citizens see the questionnaires as coming soon and cannot answer any of them. Rome
is unchanged.

When a pilot is scheduled, replace its start date and open its campaigns as Rome did.

Validation: pilot configuration check covers the four calendars and their links;
888 calendar cases with the app's QuestionnaireCampaigns.js, including the four
pilots before and after the placeholder date. The final ownership assertion of the
pilot configuration check already fails on main with the current CityMaaS code.
