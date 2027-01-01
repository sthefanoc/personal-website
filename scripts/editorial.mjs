import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Order fixes the public subtask numbers. Append new stages at the end.
const stages = [
  [
    'research',
    'Researcher',
    'Verify dated primary sources and record uncertainties',
    [],
  ],
  [
    'interview',
    'Interviewer',
    'Record confirmed experience or explain why none is required',
    [],
  ],
  [
    'outline',
    'Planner',
    'Map the reader question to evidence and a takeaway',
    ['research', 'interview'],
  ],
  [
    'en',
    'Writer',
    'Write the English Markdown draft and metadata',
    ['outline'],
  ],
  [
    'review',
    'Technical reviewer',
    'Check facts, code, confidentiality and limitations',
    ['en'],
  ],
  [
    'seo',
    'Search editor',
    'Review the English original, links, search intent and metadata',
    ['review'],
  ],
  ...['pt', 'es', 'fr'].map((lang) => [
    lang,
    lang + ' translator',
    'Translate the reviewed English article and metadata into ' + lang,
    ['seo'],
  ]),
  [
    'localize',
    'Localization reviewer',
    'Verify all translations, slugs, placeholders and code',
    ['pt', 'es', 'fr'],
  ],
  [
    'implement',
    'Integrator',
    'Stage four drafts with one translation key and AI flags',
    ['localize'],
  ],
  [
    'qa',
    'QA reviewer',
    'Check rendering, accessibility, disclosure, links and tests',
    ['implement'],
  ],
  [
    'handoff',
    'Editor',
    'Present verification results and open issues to the author',
    ['qa'],
  ],
  ['approve', 'Author', 'Record explicit author approval', ['handoff']],
  [
    'publish',
    'Publisher',
    'Record separately authorized publication and verified URLs',
    ['approve'],
  ],
];

export function editorial(dir, [command = 'next', ...args]) {
  const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
  const { briefs } = read(join(dir, 'briefs.json'));
  const file = join(dir, 'progress.json');
  const state = existsSync(file) ? read(file) : {};
  const byId = new Map(briefs.map((b) => [b.id, b]));
  const lookup = (id) => {
    if (!byId.has(id)) throw Error('Unknown article ' + id);
    return byId.get(id);
  };
  const eligible = (b) =>
    b.depends_on.every((id) => state[lookup(id).id]?.done.handoff);
  function tasks(b) {
    const record = state[b.id] ?? { done: {}, blocked: {} };
    return stages.map(([key, agent, objective, requires], i) => ({
      task:
        'CONTENT-' +
        b.id.padStart(3, '0') +
        '-' +
        String(i + 1).padStart(2, '0'),
      key,
      agent,
      objective,
      requires,
      status: record.done[key]
        ? 'done'
        : record.blocked[key]
          ? 'blocked'
          : eligible(b) && requires.every((k) => record.done[k])
            ? 'ready'
            : 'waiting',
      note: record.done[key] ?? record.blocked[key],
    }));
  }
  const summary = (b) => {
    const list = tasks(b);
    const ready = list.filter((t) => t.status === 'ready').map((t) => t.key);
    const blocked = list
      .filter((t) => t.status === 'blocked')
      .map((t) => t.key);
    const done = state[b.id]?.done;
    const status = done?.publish
      ? 'published'
      : done?.approve
        ? 'approved'
        : done?.handoff
          ? 'ready_for_review'
          : blocked.length
            ? 'blocked'
            : done
              ? 'in_progress'
              : 'planned';
    const languages = Object.fromEntries(
      list
        .filter((t) => ['en', 'pt', 'es', 'fr'].includes(t.key))
        .map((t) => [t.key, t.status]),
    );
    return { id: b.id, title: b.title, status, languages, ready, blocked };
  };
  const save = () => {
    writeFileSync(file + '.tmp', JSON.stringify(state, null, 2) + '\n');
    renameSync(file + '.tmp', file);
  };
  const selected = () => (args.length ? args.map(lookup) : briefs);
  if (command === 'status') return selected().map(summary);
  if (command === 'resume')
    return selected()
      .filter((b) => state[b.id] && !state[b.id].done.publish)
      .map(summary);
  if (command === 'next' || command === 'start') {
    const batch = args.length
      ? args.map(lookup)
      : briefs.filter((b) => !state[b.id] && eligible(b)).slice(0, 5);
    for (const b of batch) {
      if (!eligible(b)) throw Error('Unfinished dependencies for ' + b.id);
      if (command === 'start') state[b.id] ??= { done: {}, blocked: {} };
    }
    if (command === 'start' && batch.length) save();
    return batch.map(summary);
  }
  if (!['show', 'done', 'block', 'unblock', 'reopen'].includes(command))
    throw Error('Unknown command ' + command);
  const [id, key, ...notes] = args;
  const b = lookup(id);
  if (command === 'show') return { ...b, ...summary(b), tasks: tasks(b) };
  const record = state[id];
  if (!record) throw Error('Start article ' + id + ' first');
  const task = tasks(b).find((t) => t.key === key);
  if (!task) throw Error('Unknown stage ' + key);
  const note = notes.join(' ').trim();
  if (command === 'reopen') {
    if (task.status !== 'done') throw Error('Stage is not complete');
    const reset = new Set([key]);
    for (const [stage, , , requires] of stages) {
      if (requires.some((k) => reset.has(k))) reset.add(stage);
    }
    for (const k of reset) {
      delete record.done[k];
      delete record.blocked[k];
    }
  } else if (command === 'unblock') {
    if (task.status !== 'blocked') throw Error('Stage is not blocked');
    delete record.blocked[key];
  } else {
    if (task.status !== 'ready' || !note)
      throw Error('A ready stage and evidence or question are required');
    record[command === 'done' ? 'done' : 'blocked'][key] = note;
  }
  save();
  return summary(b);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    console.log(
      JSON.stringify(editorial('editorial', process.argv.slice(2)), null, 2),
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
