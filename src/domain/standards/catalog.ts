import standardsCatalogData from '../../data/standards/standards-catalog.json';
import { StandardReference } from '../../types';

export const standardsCatalog: StandardReference[] = standardsCatalogData as StandardReference[];

export const getStandardReference = (id: string): StandardReference | undefined =>
  standardsCatalog.find((record) => record.id === id);

export const getStandardReferences = (ids: string[]): StandardReference[] =>
  ids
    .map((id) => getStandardReference(id))
    .filter((record): record is StandardReference => Boolean(record));

export const listStandardsByTopic = (topic: string): StandardReference[] =>
  standardsCatalog.filter((record) =>
    [record.applicability, record.title, record.standard].join(' ').toLowerCase().includes(topic.toLowerCase())
  );
