import { getCollection } from 'astro:content';

type Entry = { data: { date: Date; title: string } };

// Más reciente primero; con la misma fecha, por título.
const byDate = (a: Entry, b: Entry) =>
  b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title, 'es');

export const getPosts = async () =>
  (await getCollection('blog', ({ data }) => !data.draft)).sort(byDate);

export const getProjects = async () =>
  (await getCollection('proyectos', ({ data }) => !data.draft)).sort(byDate);

export const formatDate = (date: Date) =>
  date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
