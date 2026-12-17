type OrderedProject = { id: string; data: { order?: number } };
export function compareProjects(a: OrderedProject, b: OrderedProject) {
  return (
    (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
    a.id.localeCompare(b.id, 'es')
  );
}
