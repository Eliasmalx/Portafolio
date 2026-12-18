type OrderedProject = { id: string; data: { order?: number } };
export function compareProjects(a: OrderedProject, b: OrderedProject) {
  return (
    (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
    a.id.localeCompare(b.id, 'es')
  );
}

export function serviceProjects<
  T extends OrderedProject & { data: { servicesOrder?: number } },
>(projects: T[]) {
  return projects
    .filter((p) => p.data.servicesOrder !== undefined)
    .sort(
      (a, b) =>
        (a.data.servicesOrder ?? Infinity) -
          (b.data.servicesOrder ?? Infinity) || compareProjects(a, b),
    )
    .slice(0, 5);
}
