export default function AutoBuyoutLanding() {
  const services = [
    {
      title: 'Выкуп авто после ДТП',
      text: 'Покупаем автомобили любой сложности повреждений',
      image:
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Выкуп битых авто',
      text: 'Быстрая оценка и честная стоимость',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Не на ходу',
      text: 'Забираем эвакуатором бесплатно',
      image:
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Разборка на запчасти',
      text: 'Скупаем авто для разбора',
      image:
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const advantages = [
    '💰 Лучшая цена',
    '⏱ Деньги за 1 час',
    '📄 Оформление документов',
    '🚗 Забираем авто в любом состоянии',
  ];

  const reviews = [
    '“Продал машину за 40 минут. Всё честно!” — Алексей',
    '“Приехали быстро, деньги сразу на руки.” — Дмитрий',
    '“Очень удобно и без лишних документов.” — Сергей',
  ];

  return (
    <div className="bg-[#ececf1] min-h-screen text-gray-900 font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold">RazborkaParts</h1>

          <div className="flex items-center gap-4">
            <span className="font-medium">096 351 56 76</span>

            <button className="bg-orange-500 hover:bg-orange-600 transition text-white px-5 py-2 rounded-xl font-medium shadow">
              Заказать звонок
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1920&auto=format&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center w-full">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Выкуп авто после ДТП за 1 час
            </h2>

            <p className="text-xl text-gray-200">
              Бесплатный выезд • Мгновенная оценка • Деньги сразу
            </p>
          </div>

          {/* FORM */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full justify-self-center">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Оценка автомобиля
            </h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Имя"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="tel"
                placeholder="Телефон"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="text"
                placeholder="Марка"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="text"
                placeholder="Модель"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="number"
                placeholder="Год"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <select className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400">
                <option>Коробка передач</option>
                <option>Механика</option>
                <option>Автомат</option>
              </select>

              <input
                type="number"
                placeholder="Пробег (км)"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <button className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-3 rounded-xl font-semibold shadow-lg">
                Оставить заявку
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-sm text-lg font-medium"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Наши услуги</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>

                  <p className="text-gray-600 mb-5">{service.text}</p>

                  <button className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-3 rounded-xl font-medium">
                    Подробнее
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto space-y-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center italic shadow-sm"
            >
              {review}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#071133] py-24 text-center text-white px-6">
        <h2 className="text-5xl font-bold mb-8">
          Получите деньги за авто уже сегодня
        </h2>

        <button className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg">
          Позвонить сейчас
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-10 text-center text-gray-600">
        <p className="mb-2">096 351 56 76</p>
        <p>RazborkaParts © 2025</p>
      </footer>

      {/* FLOAT BUTTONS */}
      <div className="fixed left-5 bottom-5 flex flex-col gap-4 z-50">
        <button className="w-14 h-14 rounded-full bg-sky-500 text-white text-2xl shadow-xl hover:scale-110 transition">
          ✈
        </button>

        <button className="w-14 h-14 rounded-full bg-purple-500 text-white text-2xl shadow-xl hover:scale-110 transition">
          📞
        </button>
      </div>
    </div>
  );
}
