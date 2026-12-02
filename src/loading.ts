import type { AsyncState, Book } from './task1-types';
export type { AsyncState };

export interface BookSource {
  load(): Promise<Book[]>;
}

export async function initApp(
  source: BookSource,
  publish: (state: AsyncState<Book[]>) => void,
): Promise<void> {
   // 1. Опубликуйте loading до начала загрузки.
  publish({ status: 'loading' });

  try {
     // 2. Дождитесь source.load() и опубликуйте success с полученным массивом.
    const books = await source.load();
    publish({ status: 'success', data: books });
  } catch (err: unknown) {
    // 3. При отказе опубликуйте error с сообщением по правилам 4.1.
    const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
    publish({ status: 'error', message });
  }
}
