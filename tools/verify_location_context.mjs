import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const consumer = process.argv[2];
assert.ok(consumer, 'Pass the actual QuestionnaireConditions.js consumer');
const context = vm.createContext({});
for (const name of ['QuestionnaireModel.js', 'QuestionnaireConditions.js']) {
  vm.runInContext(fs.readFileSync(path.join(path.dirname(consumer), name), 'utf8'), context);
}
const HEALTH = ['wheelchair', 'walker_or_cane', 'white_cane_or_guide_dog'];
const shown = (question, answers) => question.options.filter(option => !option.show_if || context.questionnaireMatchesShowIf(option, answers)).map(option => option.value);
for (const name of ['street_connection_assessment', 'street_segment_assessment']) {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'forms/locationReports', name + '.json'), 'utf8'));
  const questions = data.questionnaire.sections.flatMap(s => s.questions);
  const byId = Object.fromEntries(questions.map(q => [q.question_id, q]));
  assert.equal(new Set(questions.map(q => q.question_id)).size, questions.length);
  assert.equal(context.questionnaireShowIfOrderErrors(data.questionnaire).length, 0);
  for (const q of questions) {
    assert.equal(q.required, true, q.question_id + ' requires an answer');
    assert.equal(q.add_prefer_not_to_say, true, q.question_id + ' can be refused');
    assert.ok(!q.answer_scale, q.question_id + ' is not a numbered scale');
    for (const option of q.options || []) {
      assert.equal(option.privacy_classification === 'special_category_health', HEALTH.includes(option.value) && ['report_mode', 'travel_companions'].includes(q.question_id), q.question_id + '/' + option.value);
      for (const table of Object.values(data.languages)) assert.ok(table['#' + option.text]?.trim(), q.question_id + '/' + option.value);
    }
  }
  const companions = byId.travel_companions;
  assert.equal(companions.add_none, true);
  assert.deepEqual(shown(companions, {report_mode: 'bike'}), ['children', 'bags_or_loads']);
  assert.ok(shown(companions, {report_mode: 'walk'}).includes('stroller'));
  const unsafe = {place_feeling: 'not_very_safe'}, fine = {place_feeling: 'at_ease'};
  for (const key of ['unsafe_when', 'unsafe_reasons']) {
    assert.equal(context.questionnaireMatchesShowIf(byId[key], unsafe), true);
    assert.equal(context.questionnaireMatchesShowIf(byId[key], fine), false);
  }
  assert.deepEqual(shown(byId.fix_first, {unsafe_reasons: ['poor_lighting']}), ['poor_lighting', 'nothing']);
  if (name === 'street_segment_assessment') {
    assert.equal(byId.street_type.prefill_from, 'element.street_type');
    assert.ok(byId.street_type.options.every(option => option.image.endsWith('street_' + option.value + '.svg')));
    assert.equal(context.questionnaireMatchesShowIf(byId.passing_barriers, {can_pass: 'yes'}), false);
    assert.equal(context.questionnaireMatchesShowIf(byId.passing_barriers, {can_pass: 'with_difficulty'}), true);
    const walk = {report_mode: 'walk', street_type: 'neighbourhood_street'};
    assert.ok(shown(byId.passing_barriers, walk).includes('no_sidewalk'));
    assert.ok(shown(byId.passing_barriers, {report_mode: 'walk', street_type: "I don't know"}).includes('no_sidewalk'));
    assert.ok(!shown(byId.passing_barriers, {report_mode: 'walk', street_type: 'pedestrian_area'}).includes('no_sidewalk'));
    assert.ok(!shown(byId.passing_barriers, {report_mode: 'car', street_type: 'neighbourhood_street'}).includes('steps'));
    assert.equal(context.questionnaireMatchesShowIf(byId.separation_from_cars, walk), true);
    assert.equal(context.questionnaireMatchesShowIf(byId.separation_from_cars, {...walk, report_mode: 'car'}), false);
    assert.equal(context.questionnaireMatchesShowIf(byId.separation_from_cars, {...walk, street_type: 'pedestrian_area'}), false);
    assert.ok(shown(byId.unsafe_reasons, {report_mode: 'bike', street_type: 'multi_lane_avenue'}).includes('car_doors'));
    assert.ok(!shown(byId.unsafe_reasons, {report_mode: 'walk', street_type: 'multi_lane_avenue'}).includes('car_doors'));
  } else {
    assert.equal(byId.crossing_type.prefill_from, 'element.crossing_type');
    assert.ok(byId.crossing_type.options.every(option => option.image.endsWith('crossing_' + option.value + '.svg')));
    assert.deepEqual(byId.report_mode.options.map(option => option.value), ['walk', 'wheelchair', 'bike', 'escooter']);
    for (const [crossing_type, wait, stop] of [['signal', true, false], ['signal_with_island', true, false], ['tram_tracks', true, true], ['zebra_avenue', false, true], ['unmarked', false, true], ['underpass_or_overpass', false, false]]) {
      assert.equal(context.questionnaireMatchesShowIf(byId.green_wait, {crossing_type}), wait, 'green_wait/' + crossing_type);
      assert.equal(context.questionnaireMatchesShowIf(byId.drivers_stop, {crossing_type}), stop, 'drivers_stop/' + crossing_type);
    }
    assert.equal(context.questionnaireMatchesShowIf(byId.view_blockers, {vehicle_visibility: 'yes'}), false);
    assert.equal(context.questionnaireMatchesShowIf(byId.view_blockers, {vehicle_visibility: 'not_well'}), true);
    assert.ok(shown(byId.crossing_barriers, {report_mode: 'walk', crossing_type: 'underpass_or_overpass'}).includes('lift_or_escalator_broken'));
    assert.ok(!shown(byId.crossing_barriers, {report_mode: 'walk', crossing_type: 'zebra_avenue'}).includes('green_too_short'));
  }
}
console.log(JSON.stringify({result:'PASS',forms:2,languages:8,checks:['every question required and refusable','health label only on wheelchair and aids','answers filtered by mode and by type','safety follow-ups only when not at ease','fix-first offers only ticked items','question ordering'],limitations:['Source and actual model/condition checks; browser submission and native-language acceptance not exercised.']}));
