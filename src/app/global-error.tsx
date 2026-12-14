'use client';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: Props) {
  return (
    <html lang="ru">
      <body style={{ padding: 48, fontFamily: 'system-ui, sans-serif' }}>
        <h1>Қате / Ошибка</h1>
        <p>{error.message}</p>
        <button type="button" onClick={reset}>
          Қайта жүктеу / Обновить
        </button>
      </body>
    </html>
  );
}