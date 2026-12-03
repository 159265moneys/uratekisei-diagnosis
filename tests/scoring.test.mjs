import test from 'node:test';
import assert from 'node:assert/strict';
import '../data.js';

const { questions, types, dimensions } = globalThis.URA_DATA;
const score = globalThis.URA_SCORE;

test('20 unique questions cover four axes, with two reversed items per axis', () => {
  assert.equal(questions.length, 20);
  assert.equal(new Set(questions.map(q => q.id)).size, 20);
  for (const axis of dimensions) {
    const items = questions.filter(q => q.axis === axis.id);
    assert.equal(items.length, 5);
    assert.equal(items.filter(q => q.reverse).length, 2);
  }
});

test('all 16 result codes are unique, reachable, and correctly score reversed questions', () => {
  assert.equal(types.length, 16);
  assert.equal(new Set(types.map(t => t.code)).size, 16);
  assert.deepEqual(types.map(t => t.id), Array.from({ length: 16 }, (_, i) => i));
  for (const type of types) {
    const signs = Object.fromEntries(dimensions.map((axis, i) => [axis.id, type.code[i] === axis.positiveCode ? 1 : -1]));
    const answers = questions.map(q => 3 * signs[q.axis] * (q.reverse ? -1 : 1));
    const result = score(answers);
    assert.equal(result.type.id, type.id, type.name);
    assert.equal(result.code, type.code);
    for (const axis of dimensions) assert.equal(result.scores[axis.id], signs[axis.id] * 15);
  }
});

test('neutral answers are valid and deterministically resolve to the declared fallback', () => {
  const answers = Array(20).fill(0);
  assert.deepEqual(score(answers).scores, { focus: 0, change: 0, lead: 0, plan: 0 });
  assert.equal(score(answers).code, 'QXLP');
  assert.equal(score(answers).type.name, 'おかん司令官');
  assert.deepEqual(score(answers), score(answers));
});

test('a tied axis uses its first non-neutral adjusted answer rather than randomness', () => {
  const answers = Array(20).fill(0);
  answers[0] = -2;
  answers[8] = 2;
  assert.equal(score(answers).scores.focus, 0);
  assert.equal(score(answers).code[0], 'H');
  answers[0] = 0;
  answers[8] = 0;
  answers[4] = 2;
  answers[12] = -2;
  assert.equal(score(answers).scores.focus, 0);
  assert.equal(score(answers).code[0], 'H');
});

test('missing, sparse, fractional, string, and out-of-range responses are rejected', () => {
  for (const bad of [null, {}, [], Array(19).fill(0), Array(21).fill(0), Array(20)]) {
    assert.throws(() => score(bad), TypeError);
  }
  for (const value of [undefined, null, NaN, Infinity, -Infinity, 0.5, '1', -4, 4]) {
    const answers = Array(20).fill(0);
    answers[7] = value;
    assert.throws(() => score(answers), TypeError);
  }
});

test('scoring does not mutate answers, and all result cards have complete sample content', () => {
  const answers = Object.freeze(Array(20).fill(1));
  assert.doesNotThrow(() => score(answers));
  for (const type of types) {
    assert.ok(type.name && type.tagline && type.description && type.faction && type.color);
    assert.equal(type.strengths.length, 3);
    assert.equal(type.suitableEnvironment.length, 3);
    assert.equal(type.careers.length, 3);
    assert.ok(type.salaryPreview.isSample);
    assert.ok(type.salaryPreview.min < type.salaryPreview.max);
    assert.ok(type.jobs.length >= 2 && type.jobs.every(job => job.isSample));
  }
});

test('faction mapping is consistent with the two declared primary axes', () => {
  const factions = { QX: '潜行班', QK: '守備班', HX: '情報班', HK: '共創班' };
  for (const type of types) assert.equal(type.faction, factions[type.code.slice(0, 2)]);
});
