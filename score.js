// Weights are integer percentage points. Round only for display.
export function score(rows) {
  if (!Array.isArray(rows) || !rows.length) throw Error('Add at least one metric.');
  const items = rows.map(({name, weight, target, actual, direction}) => {
    if (!Number.isInteger(weight) || weight < 0 || weight > 100)
      throw Error('Use whole weights from 0 to 100.');
    if (!Number.isFinite(target) || target <= 0)
      throw Error('Each target must be greater than zero.');
    if (!Number.isFinite(actual) || actual < 0)
      throw Error('Enter a non-negative actual for every metric.');
    if (!['up','down'].includes(direction)) throw Error('Choose a direction.');
    const ratio = direction === 'up' ? actual / target : actual === 0 ? 1 : target / actual;
    const attainment = Math.min(1, ratio);
    const points = attainment * weight;
    return {name, weight, target, actual, direction, attainment, points, gap: weight - points};
  });
  if (items.reduce((sum, row) => sum + row.weight, 0) !== 100)
    throw Error('Weights must total 100%.');
  const total = items.reduce((sum, row) => sum + row.points, 0);
  const priority = items.reduce((best, row) => best.gap >= row.gap ? best : row);
  return {items, total, priority: priority.gap > 0 ? priority : null};
}

// Metric names in the UI come from fixed templates.
export function csv(report) {
  const lines = ['Metric,Direction,Weight,Target,Actual,Attainment %,Points,Gap'];
  for (const item of report.items) {
    const name = String(item.name).replace(/^[\s]*[=+@-]/, m => "'" + m).replaceAll('"','""');
    lines.push(['"'+name+'"', item.direction, item.weight, item.target, item.actual,
      (item.attainment*100).toFixed(2),item.points.toFixed(2),item.gap.toFixed(2)].join(','));
  }
  lines.push('Total,,100,,,,'+report.total.toFixed(2)+',');
  return lines.join('\r\n');
}
