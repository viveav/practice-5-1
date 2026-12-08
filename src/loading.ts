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
    const books = await source.load();
    publish({ status: 'success', data: books });
  } catch {
    publish({ status: 'error', message: 'Сбой сети. Не удалось загрузить книги.' });
  }
}
