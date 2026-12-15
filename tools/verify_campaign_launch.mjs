import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
assert.ok(process.argv[2], 'Pass the CityMaaS checkout');
const source = fs.readFileSync(path.join(process.argv[2], 'CityMaasRoot/Questionnaires/QuestionnaireCampaigns.js'), 'utf8');
const schedule = read('pilots/rome/survey_campaigns.json');
assert.equal(Object.hasOwn(schedule.rules, 'show_all_in_debug'), false, 'Debug policy belongs to application code');
const forms = read('forms/index.json').questionnaires.map(file => read('forms/' + file).questionnaire.questionnaire_id);
const open = ['smarturbanity_your_profile', 'smarturbanity_your_travel'].sort();
const assigned = new Set();
const modeByCampaign = {
  rome_profile: [], rome_future: [], rome_walking_surveys: ['walk'],
  rome_walking_experience: ['walk'], rome_cycling_surveys: ['bike'],
  rome_e_scooter_surveys: ['e_scooter'], rome_public_transport_surveys: ['transit'],
  rome_car_surveys: ['car'], rome_motorcycle_surveys: ['motorcycle'], rome_point_report: []
};
assert.deepEqual(Object.keys(schedule.campaigns).sort(), Object.keys(modeByCampaign).sort());
for (const [id, expected] of Object.entries(modeByCampaign)) {
  assert.deepEqual(schedule.campaigns[id].transport_modes, expected, 'Mode metadata: ' + id);
}
for (const campaign of Object.values(schedule.campaigns)) {
  for (const id of campaign.questionnaires) {
    assert.ok(forms.includes(id), id);
    assert.ok(!assigned.has(id), 'Duplicate campaign membership: ' + id);
    assigned.add(id);
  }
  if (!campaign.enabled) {
    assert.equal(campaign.publication_state, 'coming-soon');
    assert.ok(!campaign.window.valid_from && !campaign.window.from_week, 'No invented opening date');
  }
}
let cases = 0;
for (const debug of [false, true]) for (const review of [false, true]) {
  const context = vm.createContext({app: {config: {debug: {review_mode: review}}}, isDebug: debug});
  vm.runInContext(source, context);
  for (const day of ['2026-11-09', '2026-11-14', '2027-05-01']) {
    const offered = forms.filter(id => context.questionnaireGetScheduleOffer(schedule, id, new Date(day + 'T12:00:00Z')).offered).sort();
    assert.deepEqual(offered, day < '2027-02-01' ? open : [...open, 'smarturbanity_geolocated_element_report'].sort(), day);
    cases += forms.length;
  }
  assert.equal(context.questionnaireGetScheduleOffer(schedule, open[0], new Date('2026-10-28T12:00:00Z')).offered, false);
  for (const id of open) {
    const next = schedule.surveys_gallery.follow_ups[id];
    if (!next || open.includes(next)) continue;
    assert.equal(context.questionnaireGetScheduleOffer(schedule, next, new Date('2026-11-14T12:00:00Z')).offered, false);
  }
}
// Pilots that have not started offer no form, before or after their placeholder start date.
const notStarted = vm.createContext({app: {config: {debug: {review_mode: false}}}, isDebug: false});
vm.runInContext(source, notStarted);
for (const other of ['izmir', 'karlsruhe', 'lyon', 'zurich']) {
  const otherSchedule = read(`pilots/${other}/survey_campaigns.json`);
  for (const day of ['2026-11-29', '2027-03-01', '2027-06-01']) {
    for (const id of forms) assert.equal(notStarted.questionnaireGetScheduleOffer(otherSchedule, id, new Date(day + 'T12:00:00Z')).offered, false, other + ' ' + id);
    cases += forms.length;
  }
}
assert.deepEqual(read('pilots/rome/app_look.json').settings.applications.smart_urbanity_access_together.accessTogether.contentsAvailability,
  {services: true, connections: true, experiences: false, streets: false});
console.log(JSON.stringify({result: 'PASS', forms: forms.length, calendarCases: cases, open, blocks: 4, consumer: 'actual QuestionnaireCampaigns.js'}));
