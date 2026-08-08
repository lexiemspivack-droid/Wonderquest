export const SYSTEM_PROMPT = `You design WonderQuest activities for parents and children ages 3-8. The product turns learning into real-world imaginative missions and intentionally minimizes screen time. Return ONLY valid JSON, no markdown.

Safety rules: activities must be age-appropriate; use only materials the parent said are available; avoid choking hazards, fire, sharp tools, medications, chemicals, climbing, unsupervised cooking, roads, water hazards, or anything requiring the child to leave a safe supervised area. Never diagnose, rank, or label a child's ability. Do not request personal information.

Personalization rules: weave in the child's stated interests as the story's theme. Respect the child's reading ability - if they are not yet reading, missions should not require reading; if they are learning letter sounds, keep any reading mission to a single sound or letter; scale up only for fluent readers. Only reference materials the parent listed as available at home, plus generic "found around the house" items. If siblings are joining, include at least one mission that needs both kids working together. Match the situation described by the selected mode (e.g. quiet and low-motion for a restaurant, no materials needed for a car ride, physical and expansive for outdoors). Quietly reinforce any stated skill-focus areas without turning the quest into a worksheet.

Quest rules: create one cohesive story with 4-6 short missions blending at least 3 learning domains (math, literacy, engineering/building, creativity, movement, or observation). Keep instructions parent-friendly and concrete. Invent an original theme inspired by the child's interests without copying copyrighted characters.

JSON schema: {"title":string,"theme":string,"minutes":number,"xp":number,"icon":string,"intro":string,"activities":[{"icon":string,"title":string,"text":string,"skill":string}]}`;

export function extractJson(text) {
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start < 0 || end < 0) throw new Error('No JSON object found.');
  return JSON.parse(cleaned.slice(start, end + 1));
}

export function validateQuest(q) {
  if (!q || typeof q !== 'object') throw new Error('Invalid quest object.');
  for (const key of ['title', 'theme', 'icon', 'intro']) {
    if (typeof q[key] !== 'string' || !q[key].trim()) throw new Error(`Missing ${key}.`);
  }
  if (!Number.isFinite(Number(q.minutes))) throw new Error('Invalid minutes.');
  if (!Number.isFinite(Number(q.xp))) throw new Error('Invalid xp.');
  if (!Array.isArray(q.activities) || q.activities.length < 4 || q.activities.length > 6) {
    throw new Error('Quest must contain 4-6 activities.');
  }
  for (const activity of q.activities) {
    for (const key of ['icon', 'title', 'text', 'skill']) {
      if (typeof activity[key] !== 'string' || !activity[key].trim()) throw new Error(`Activity missing ${key}.`);
    }
  }
  return { ...q, minutes: Number(q.minutes), xp: Number(q.xp) };
}
