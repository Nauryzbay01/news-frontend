import type { AppLocale } from '@/shared/lib/locale';

type Props = {
  locale: AppLocale;
};

const copy: Record<
  AppLocale,
  { title: string; description: string; placeholder: string; button: string }
> = {
  kk: {
    title: 'Жаңалықтар таспасына жазылыңыз',
    description: 'Күн сайын негізгі жаңалықтар поштаңызға келеді.',
    placeholder: 'Email',
    button: 'Жазылу',
  },
  ru: {
    title: 'Подпишитесь на ленту новостей',
    description: 'Главные новости дня — на вашу почту.',
    placeholder: 'Email',
    button: 'Подписаться',
  },
};

export function NewsletterSubscribe({ locale }: Props) {
  const t = copy[locale];

  return (
    <section className="newsletter">
      <h2 className="section-title">{t.title}</h2>
      <p className="newsletter__text">{t.description}</p>
      <form className="newsletter__form" action="#" method="post">
        <input type="email" name="email" placeholder={t.placeholder} className="newsletter__input" disabled />
        <button type="button" className="newsletter__button" disabled>
          {t.button}
        </button>
      </form>
    </section>
  );
}