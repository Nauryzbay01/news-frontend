'use client';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  return (
    <div className="page-stub">
      <h1>Қате / Ошибка</h1>
      <p>{error.message}</p>
      <button type="button" onClick={reset}>
        Қайта жүктеу / Обновить
      </button>
    </div>
  );
}