// ==================== ПЕРЕВОДЫ ====================
const Translations = {
    ru: {
        // Общие
        'welcome': 'Добро пожаловать!',
        'login': 'Войти',
        'register': 'Регистрация',
        'logout': 'Выйти',
        'bonuses': 'бонусов',
        'navigation': 'Навигация',
        'home': 'Главная',
        'profile': 'Личный кабинет',
        'reviews': 'Отзывы',
        'myTrips': 'Мои поездки',
        'bonusProgram': 'Бонусная программа',
        'support': 'Поддержка',
        'search': 'Поиск',
        'from': 'Откуда',
        'to': 'Куда',
        'date': 'Дата',
        'returnDate': 'Обратно',
        'passengers': 'Пассажиры',
        'passenger': 'пассажир',
        'passengers_few': 'пассажира',
        'passengers_many': 'пассажиров',
        'adults': 'Взрослые',
        'children': 'Дети (до 12 лет)',
        'infants': 'Младенцы (до 2 лет)',
        'findTrips': 'Найти рейсы',
        'heroTitle': 'Путешествуй с комфортом',
        'heroSubtitle': 'Более 5000 маршрутов по 15 странам',
        'oneWay': 'В одну сторону',
        'roundTrip': 'Туда и обратно',
        'routeMap': 'Карта маршрутов',
        'route': 'Маршрут',
        'distance': 'Расстояние',
        'popularRoutes': 'Популярные направления',
        'availableTrips': 'Доступные рейсы',
        'filters': 'Фильтры',
        'apply': 'Применить',
        'reset': 'Сбросить',
        'buy': 'Купить',
        'price': 'Цена',
        'seats': 'мест',
        'departure': 'Отправление',
        'arrival': 'Прибытие',
        'duration': 'в пути',
        'hours': 'ч',
        'company': 'Перевозчик',
        'busType': 'Тип автобуса',
        'amenities': 'Удобства',
        'departureTime': 'Время отправления',
        'timeAsc': 'По времени (сначала ранние)',
        'timeDesc': 'По времени (сначала поздние)',
        'priceAsc': 'По цене (сначала дешевые)',
        'priceDesc': 'По цене (сначала дорогие)',
        'distance_colon': 'Расстояние:',
        'seats_short': 'мест',
        'buy_btn': 'Купить',
        'login_btn': 'Войти',
        'seats_label': 'Места',
        'pass_short': 'пасс',
        'bronze_level': 'Бронзовый уровень',
        'silver_level': 'Серебряный уровень',
        'gold_level': 'Золотой уровень',
        'platinum_level': 'Платиновый уровень',
        'card_payment': 'Банковская карта',
        'cash_payment': 'Наличные водителю',
        'route_label': 'Маршрут',
        'date_label': 'Дата',
        'time_label': 'Время',
        'carrier_label': 'Перевозчик',
        'bus_label': 'Автобус',
        'passengers_label': 'Пассажиры',
        'passenger_label': 'Пассажир',
        'document_label': 'Документ',
        'cost_label': 'Стоимость',
        'payment_method_label': 'Способ оплаты',
        'status_upcoming': 'Предстоит',
        'status_completed': 'Завершена',
        'verified_badge': 'Проверено',
        'all_carriers': 'Все перевозчики',
        'bonus_accrual': 'Начисление бонусов за поездку',
        'trips_to_gold': 'поездок до уровня Золота',
        'confirm_booking': 'Подтвердить бронирование',
'trip_summary': 'Кратко о поездке',
'share_impression': 'Поделитесь впечатлениями о поездке',
'clean_comfortable': 'Чисто, комфортно, вежливый водитель',
'delayed_cold': 'Опоздание, холодно',
'thank_you_choice': 'Спасибо, что выбрали нас!',
'logout_message': 'Вы вышли из системы',
// В раздел ru (русский) добавьте:
'briefly_about_trip': 'Кратко о поездке',
'share_impressions': 'Поделитесь впечатлениями о поездке',
'pros_placeholder': 'Чисто, комфортно, вежливый водитель',
'cons_placeholder': 'Опоздание, холодно',
'title': 'Заголовок',
'review': 'Отзыв',
'pros': 'Плюсы',
'cons': 'Минусы',
        // Поддержка - FAQ
        'faq': 'Часто задаваемые вопросы',
        'howToBuy': 'Как купить билет?',
        'howToBuyAnswer': 'Выберите маршрут на главной странице, укажите дату и количество пассажиров. Нажмите "Найти рейсы", выберите подходящий рейс и нажмите "Купить". Следуйте инструкциям по выбору мест, заполнению данных пассажиров и оплате. После оплаты билет появится в разделе "Мои поездки".',
        'howToReturn': 'Как вернуть билет?',
        'howToReturnAnswer': 'Вернуть билет можно в личном кабинете в разделе "Мои поездки". Нажмите на билет и выберите "Вернуть билет". Возврат возможен не позднее чем за 2 часа до отправления. Деньги вернутся на карту в течение 3-5 рабочих дней. При возврате бонусы не возвращаются.',
        'bonusProgramQuestion': 'Бонусная программа',
        'bonusProgramAnswer': 'За каждую поездку, оплаченную картой, вы получаете бонусы: 1% при бронзовом уровне, 2% при серебряном, 3% при золотом и 5% при платиновом. Бонусами можно оплатить до 30% стоимости следующих поездок. Уровень повышается с количеством поездок.',
        'luggage': 'Багаж',
        'luggageAnswer': 'В стоимость билета включен провоз багажа до 20 кг и ручной клади до 5 кг. Дополнительный багаж оплачивается отдельно - 500 тенге за место. Спортивный инвентарь (лыжи, велосипеды) перевозится в специальных отсеках.',
        'pets': 'Животные в автобусе',
        'petsAnswer': 'Да, перевозка животных разрешена при наличии ветеринарного паспорта. Животное должно находиться в переноске. Стоимость перевозки животного равна стоимости детского билета. Служебные собаки-поводыри перевозятся бесплатно.',
        'children': 'Детские билеты',
        'childrenAnswer': 'Дети до 5 лет без предоставления отдельного места - бесплатно. Дети от 5 до 12 лет - 50% от стоимости взрослого билета. Для детей старше 12 лет - полный тариф. При покупке билета укажите возраст ребенка.',
        'paymentProblem': 'Проблема с оплатой',
        'paymentProblemAnswer': 'Если деньги списались, но билет не пришел - проверьте раздел "Мои поездки" и папку "Спам". Если билета нет, обратитесь в службу поддержки, указав номер транзакции. Деньги вернутся в течение 3-5 рабочих дней в случае ошибки.',
        'whereIsMyTicket': 'Где мой билет?',
        'whereIsMyTicketAnswer': 'Электронный билет приходит на вашу почту сразу после оплаты. Также вы можете найти его в разделе "Мои поездки" в личном кабинете. Если билет не пришел, проверьте папку "Спам" или обратитесь в поддержку.',
        'changeDate': 'Смена даты',
        'changeDateAnswer': 'Изменить дату можно в разделе "Мои поездки". Выберите билет и нажмите "Изменить дату". Доступно не позднее чем за 24 часа до отправления. Разница в стоимости билетов доплачивается или возвращается. Комиссия за изменение даты - 300 тенге.',
        'late': 'Опоздание на автобус',
        'lateAnswer': 'Если вы опоздали на автобус, билет считается использованным и деньги не возвращаются. Вы можете связаться со службой поддержки для возможного переноса на другой рейс при наличии свободных мест, но это будет платно.',
        'discount': 'Скидки и льготы',
        'discountAnswer': 'Скидки предоставляются: студентам - 10% при предъявлении студенческого билета, пенсионерам - 15%, многодетным семьям - 20%. Для получения скидки свяжитесь с поддержкой после покупки билета.',
        'time': 'Время в пути',
        'timeAnswer': 'Время в пути зависит от маршрута и погодных условий. В среднем скорость движения составляет 60-70 км/ч. Каждые 3-4 часа предусмотрены остановки на 15-20 минут для отдыха.',
        'cancelled': 'Отмена рейса',
        'cancelledAnswer': 'В случае отмены рейса перевозчиком мы возвращаем 100% стоимости билета или предлагаем альтернативный рейс. Уведомление приходит на почту и в SMS. Деньги возвращаются в течение 24 часов.',
        'complaint': 'Жалоба на перевозчика',
        'complaintAnswer': 'Если у вас возникли претензии к качеству обслуживания, напишите нам в поддержку. Укажите номер билета и дату поездки. Мы рассмотрим вашу жалобу в течение 3 рабочих дней и примем меры.',
        
        // Бонусы
        'bronze': 'Бронза',
        'silver': 'Серебро',
        'gold': 'Золото',
        'platinum': 'Платина',
        'cashback': 'кэшбэк',
        'bronzeRange': '0-5 поездок',
        'silverRange': '6-20 поездок',
        'goldRange': '21-50 поездок',
        'platinumRange': '50+ поездок',
        'yourBonus': 'Ваш бонусный счет',
        'bonusInfo': 'Доступно для оплаты до 50% стоимости билетов',
        'tripsToNextLevel': 'поездок до следующего уровня',
        'max_level_reached': 'Достигнут максимальный уровень',
        'max_level': 'максимальный',
        'trips_to_next': 'поездок до',
        'level': 'уровень',
        'bonus_history': 'История бонусов',
        'bonus_spent_for_ticket': 'Списание бонусов за билет',
        
        // Отзывы
        'writeReview': 'Написать отзыв',
        'averageRating': 'Средняя оценка',
        'totalReviews': 'Всего отзывов',
        'companies': 'Перевозчиков',
        'allCompanies': 'Все перевозчики',
        'allRatings': 'Все рейтинги',
        'rating5': '5 звезд',
        'rating4': '4 звезды и выше',
        'rating3': '3 звезды и выше',
        'newest': 'Сначала новые',
        'oldest': 'Сначала старые',
        'highest': 'Сначала высокие оценки',
        'lowest': 'Сначала низкие оценки',
        'loadMore': 'Загрузить еще',
        'pros': 'Плюсы',
        'cons': 'Минусы',
        'verified': 'Проверено',
        'trip': 'Поездка',
        'selectTrip': 'Выберите поездку',
        'selectCompany': 'Выберите перевозчика',
        'rating': 'Оценка',
        'title': 'Заголовок',
        'review': 'Отзыв',
        'publish': 'Опубликовать отзыв',
        'bonus_for_review': 'Бонус за отзыв',
        'review_published': 'Отзыв опубликован! Начислено 50 бонусов',
        
        // Покупка
        'purchaseTickets': 'Покупка билетов',
        'step1': '1. Выбор мест',
        'step2': '2. Данные пассажиров',
        'step3': '3. Оплата',
        'step4': '4. Подтверждение',
        'selectSeats': 'Выберите места',
        'free': 'Свободно',
        'selected': 'Выбрано',
        'occupied': 'Занято',
        'selectedSeats': 'Выбрано мест',
        'totalAmount': 'Сумма',
        'passengerData': 'Данные пассажиров',
        'payment': 'Оплата',
        'ticketPrice': 'Стоимость билетов',
        'total': 'ИТОГО',
        'useBonuses': 'Использовать бонусы',
        'available': 'Доступно',
        'cardPayment': 'Банковская карта',
        'cashPayment': 'Наличные водителю',
        'cardNumber': 'Номер карты',
        'expiry': 'Срок',
        'cashInfo': 'При оплате наличными бонусы не начисляются',
        'confirmation': 'Подтверждение',
        'dateTime': 'Дата и время',
        'seats': 'Места',
        'paymentMethod': 'Способ оплаты',
        'bonusEarned': 'Будет начислено бонусов',
        'agreeTerms': 'Я согласен с условиями покупки',
        'back': 'Назад',
        'next': 'Далее',
        'purchaseSuccess': 'Покупка завершена!',
        'ticketsSuccess': 'Билеты успешно приобретены!',
        'great': 'Отлично',
        'seat': 'Место',
        'max_seats': 'Можно выбрать не более 8 мест',
        'last_name': 'Фамилия',
        'first_name': 'Имя',
        'middle_name': 'Отчество',
        'birth_date': 'Дата рождения',
        'document_number': 'Номер документа',
        'fill_passenger_data': 'Заполните данные пассажира',
        'agree_terms_required': 'Необходимо согласиться с условиями',
        'select_seats_error': 'Выберите места',
        
        // Аутентификация
        'password': 'Пароль',
        'confirmPassword': 'Подтвердите пароль',
        'login_error': 'Неверный email или пароль',
        'user_exists': 'Пользователь уже существует',
        'welcome_bonus': 'Приветственный бонус',
        'register_success': 'Регистрация успешна! Начислено 500 бонусов',
        'password_mismatch': 'Пароли не совпадают',
        
        // Формы
        'fill_required_fields': 'Заполните все обязательные поля',
        'no_results': 'Ничего не найдено',
        'show_more': 'Показать еще',
        'empty': 'пуст',
        'profile_updated': 'Профиль обновлен',
        'avatar_updated': 'Аватар обновлен',
        
        // Поездки
        'totalTrips': 'Всего поездок',
        'totalHours': 'В пути',
        'totalSpent': 'Потрачено',
        'tripsTimeline': 'Хронология поездок',
        'noTrips': 'У вас пока нет поездок',
        'no_upcoming_trips': 'Нет предстоящих поездок',
        'no_past_trips': 'История поездок пуста',
        'ticketDetails': 'Детали билета',
        'print': 'Печать',
        'complete': 'Завершить поездку',
        'ticket': 'Билет',
        'electronic_ticket': 'Электронный билет',
        'boarding_qr': 'QR-код для посадки',
        'show_qr_to_driver': 'Покажите этот код водителю',
        'trip_completed': 'Поездка завершена',
        'pdf_saved': 'PDF сохранен',
        'login_to_see': 'Войдите, чтобы увидеть свои поездки',
        
        // Профиль
        'changePhoto': 'Сменить фото',
        'tripsToNext': 'поездок до следующего уровня',
        'trips': 'Поездок',
        'contacts': 'Контакты',
        'name': 'Имя',
        'phone': 'Телефон',
        'saveChanges': 'Сохранить изменения',
        'upcoming': 'Предстоящие',
        'history': 'История',
        'bonusHistory': 'Бонусы',
        'settings': 'Настройки'
    },
    
    kz: {
        // Общие
        'welcome': 'Қош келдіңіз!',
        'login': 'Кіру',
        'register': 'Тіркелу',
        'logout': 'Шығу',
        'bonuses': 'бонустар',
        'navigation': 'Навигация',
        'home': 'Басты бет',
        'profile': 'Жеке кабинет',
        'reviews': 'Пікірлер',
        'myTrips': 'Менің сапарларым',
        'bonusProgram': 'Бонустық бағдарлама',
        'support': 'Қолдау',
        'search': 'Іздеу',
        'from': 'Қайдан',
        'to': 'Қайда',
        'date': 'Күні',
        'returnDate': 'Қайту',
        'passengers': 'Жолаушылар',
        'passenger': 'жолаушы',
        'passengers_few': 'жолаушы',
        'passengers_many': 'жолаушы',
        'adults': 'Ересектер',
        'children': 'Балалар (12 жасқа дейін)',
        'infants': 'Нәрестелер (2 жасқа дейін)',
        'findTrips': 'Рейстерді табу',
        'heroTitle': 'Жайлы саяхатта',
        'heroSubtitle': '15 ел бойынша 5000+ бағыт',
        'oneWay': 'Бір жаққа',
        'roundTrip': 'Барып-қайту',
        'routeMap': 'Бағыттар картасы',
        'route': 'Бағыт',
        'distance': 'Қашықтық',
        'popularRoutes': 'Танымал бағыттар',
        'availableTrips': 'Қолжетімді рейстер',
        'filters': 'Сүзгілер',
        'apply': 'Қолдану',
        'reset': 'Қалпына келтіру',
        'buy': 'Сатып алу',
        'price': 'Бағасы',
        'seats': 'орын',
        'departure': 'Жөнелту',
        'arrival': 'Келу',
        'duration': 'жолда',
        'hours': 'сағ',
        'company': 'Тасымалдаушы',
        'busType': 'Автобус түрі',
        'amenities': 'Ыңғайлылықтар',
        'departureTime': 'Жөнелту уақыты',
        'timeAsc': 'Уақыт бойынша (ерте)',
        'timeDesc': 'Уақыт бойынша (кеш)',
        'priceAsc': 'Баға бойынша (арзан)',
        'priceDesc': 'Баға бойынша (қымбат)',
        'distance_colon': 'Қашықтық:',
        'seats_short': 'орын',
        'buy_btn': 'Сатып алу',
        'login_btn': 'Кіру',
        'seats_label': 'Орындар',
        'pass_short': 'жолаушы',
        'bronze_level': 'Қола деңгей',
        'silver_level': 'Күміс деңгей',
        'gold_level': 'Алтын деңгей',
        'platinum_level': 'Платина деңгей',
        'card_payment': 'Банк картасы',
        'cash_payment': 'Қолма-қол ақша',
        'route_label': 'Бағыт',
        'date_label': 'Күні',
        'time_label': 'Уақыты',
        'carrier_label': 'Тасымалдаушы',
        'bus_label': 'Автобус',
        'passengers_label': 'Жолаушылар',
        'passenger_label': 'Жолаушы',
        'document_label': 'Құжат',
        'cost_label': 'Құны',
        'payment_method_label': 'Төлем әдісі',
        'status_upcoming': 'Алдағы',
        'status_completed': 'Аяқталған',
        'verified_badge': 'Расталған',
        'all_carriers': 'Барлық тасымалдаушылар',
        'bonus_accrual': 'Сапар үшін бонустар есептеу',
        'trips_to_gold': 'Алтын деңгейге дейін сапар',
        
        // Поддержка - FAQ
        'faq': 'Жиі қойылатын сұрақтар',
        'howToBuy': 'Билетті қалай сатып алуға болады?',
        'howToBuyAnswer': 'Басты бетте бағытты, күні мен жолаушылар санын таңдаңыз. "Рейстерді табу" батырмасын басып, қолайлы рейсті таңдап, "Сатып алу" батырмасын басыңыз. Орын таңдау, жолаушылар деректерін толтыру және төлем бойынша нұсқауларды орындаңыз. Төлемнен кейін билет "Менің сапарларым" бөлімінде пайда болады.',
        'howToReturn': 'Билетті қалай қайтаруға болады?',
        'howToReturnAnswer': 'Билетті "Менің сапарларым" бөлімінде қайтаруға болады. Билетті басып, "Билетті қайтару" таңдаңыз. Қайтару жөнелтуге 2 сағаттан кешіктірмей мүмкін. Ақша картаға 3-5 жұмыс күні ішінде қайтарылады. Қайтарған кезде бонустар қайтарылмайды.',
        'bonusProgramQuestion': 'Бонустық бағдарлама',
        'bonusProgramAnswer': 'Картамен төленген әр сапар үшін бонустар аласыз: қола деңгейде 1%, күміс деңгейде 2%, алтын деңгейде 3%, платина деңгейде 5%. Бонустармен келесі сапарлардың 30% дейін төлей аласыз. Деңгей сапарлар санымен артады.',
        'luggage': 'Багаж',
        'luggageAnswer': 'Билет бағасына 20 кг дейін багаж және 5 кг дейін қол жүгі кіреді. Қосымша багаж бөлек төленеді - 500 теңге. Спорттық жабдықтар (шаңғы, велосипед) арнайы бөлімдерде тасымалданады.',
        'pets': 'Автобустағы жануарлар',
        'petsAnswer': 'Иә, жануарларды тасымалдау ветеринарлық паспорт болған кезде рұқсат етіледі. Жануар тасымалдаушыда болуы керек. Жануарды тасымалдау құны балалар билетінің құнына тең. Көмекші иттер тегін тасымалданады.',
        'children': 'Балалар билеттері',
        'childrenAnswer': '5 жасқа дейінгі балалар жеке орынсыз - тегін. 5 жастан 12 жасқа дейінгі балалар - ересек билет құнының 50%. 12 жастан асқан балалар - толық тариф. Билет сатып алғанда баланың жасын көрсетіңіз.',
        'paymentProblem': 'Төлем мәселесі',
        'paymentProblemAnswer': 'Егер ақша есептен шығарылса, бірақ билет келмесе - "Менің сапарларым" бөлімін және "Спам" қалтасын тексеріңіз. Егер билет болмаса, транзакция нөмірін көрсете отырып, қолдау қызметіне хабарласыңыз. Қате болған жағдайда ақша 3-5 жұмыс күні ішінде қайтарылады.',
        'whereIsMyTicket': 'Менің билетім қайда?',
        'whereIsMyTicketAnswer': 'Электронды билет төлемнен кейін бірден электрондық поштаңызға келеді. Сондай-ақ оны жеке кабинетіңіздегі "Менің сапарларым" бөлімінен таба аласыз. Егер билет келмесе, "Спам" қалтасын тексеріңіз немесе қолдау қызметіне хабарласыңыз.',
        'changeDate': 'Күнін өзгерту',
        'changeDateAnswer': 'Күнін "Менің сапарларым" бөлімінде өзгертуге болады. Билетті таңдап, "Күнін өзгерту" батырмасын басыңыз. Жөнелтуге 24 сағат қалғанға дейін мүмкін. Билет құнындағы айырмашылық төленеді немесе қайтарылады. Күнді өзгерту комиссиясы - 300 теңге.',
        'late': 'Автобусқа кешігу',
        'lateAnswer': 'Егер автобусқа кешігіп қалсаңыз, билет пайдаланылған болып есептеледі және ақша қайтарылмайды. Бос орын болған жағдайда басқа рейске ауыстыру үшін қолдау қызметіне хабарласуыңызға болады, бірақ бұл ақылы болады.',
        'discount': 'Жеңілдіктер',
        'discountAnswer': 'Жеңілдіктер беріледі: студенттерге - 10% (студенттік билет бойынша), зейнеткерлерге - 15%, көпбалалы отбасыларға - 20%. Жеңілдік алу үшін билет сатып алғаннан кейін қолдау қызметіне хабарласыңыз.',
        'time': 'Жолдағы уақыт',
        'timeAnswer': 'Жолдағы уақыт бағытқа және ауа райына байланысты. Орташа жылдамдық 60-70 км/сағ. Әр 3-4 сағат сайын 15-20 минуттық демалыс тоқтайды.',
        'cancelled': 'Рейстің күшін жою',
        'cancelledAnswer': 'Тасымалдаушы рейсті күшін жойған жағдайда біз билет құнының 100% қайтарамыз немесе балама рейс ұсынамыз. Хабарландыру электрондық пошта мен SMS арқылы келеді. Ақша 24 сағат ішінде қайтарылады.',
        'complaint': 'Тасымалдаушыға шағым',
        'complaintAnswer': 'Егер сізде қызмет көрсету сапасына қатысты шағымдар болса, бізге қолдау қызметіне жазыңыз. Билет нөмірін және сапар күнін көрсетіңіз. Біз сіздің шағымыңызды 3 жұмыс күні ішінде қарастырамыз және шара қолданамыз.',
        

        'confirm_booking': 'Брондауды растау',
'trip_summary': 'Сапар туралы қысқаша',
'share_impression': 'Сапар туралы әсеріңізбен бөлісіңіз',
'clean_comfortable': 'Таза, ыңғайлы, сыпайы жүргізуші',
'delayed_cold': 'Кешігу, суық',
'thank_you_choice': 'Бізді таңдағаныңызға рахмет!',
'logout_message': 'Сіз жүйеден шықтыңыз',
'briefly_about_trip': 'Сапар туралы қысқаша',
'share_impressions': 'Сапар туралы әсеріңізбен бөлісіңіз',
'pros_placeholder': 'Таза, ыңғайлы, сыпайы жүргізуші',
'cons_placeholder': 'Кешігу, суық',
'title': 'Тақырып',
'review': 'Пікір',
'pros': 'Артықшылықтары',
'cons': 'Кемшіліктері',
        // Бонусы
        'bronze': 'Қола',
        'silver': 'Күміс',
        'gold': 'Алтын',
        'platinum': 'Платина',
        'cashback': 'кэшбэк',
        'bronzeRange': '0-5 сапар',
        'silverRange': '6-20 сапар',
        'goldRange': '21-50 сапар',
        'platinumRange': '50+ сапар',
        'yourBonus': 'Сіздің бонустық шотыңыз',
        'bonusInfo': 'Билет құнының 50% дейін төлеуге болады',
        'tripsToNextLevel': 'келесі деңгейге дейін сапар',
        'max_level_reached': 'Максималды деңгейге жетті',
        'max_level': 'максималды',
        'trips_to_next': 'дейін сапар',
        'level': 'деңгей',
        'bonus_history': 'Бонустар тарихы',
        'bonus_spent_for_ticket': 'Билет үшін бонустарды есептен шығару',
        
        // Отзывы
        'writeReview': 'Пікір жазу',
        'averageRating': 'Орташа баға',
        'totalReviews': 'Барлық пікірлер',
        'companies': 'Тасымалдаушылар',
        'allCompanies': 'Барлық тасымалдаушылар',
        'allRatings': 'Барлық рейтингтер',
        'rating5': '5 жұлдыз',
        'rating4': '4 жұлдыз және жоғары',
        'rating3': '3 жұлдыз және жоғары',
        'newest': 'Алдымен жаңалары',
        'oldest': 'Алдымен ескілері',
        'highest': 'Алдымен жоғары бағалар',
        'lowest': 'Алдымен төмен бағалар',
        'loadMore': 'Тағы жүктеу',
        'pros': 'Артықшылықтары',
        'cons': 'Кемшіліктері',
        'verified': 'Расталған',
        'trip': 'Сапар',
        'selectTrip': 'Сапарды таңдаңыз',
        'selectCompany': 'Тасымалдаушыны таңдаңыз',
        'rating': 'Баға',
        'title': 'Тақырып',
        'review': 'Пікір',
        'publish': 'Пікірді жариялау',
        'bonus_for_review': 'Пікір үшін бонус',
        'review_published': 'Пікір жарияланды! 50 бонус есептелді',
        
        // Покупка
        'purchaseTickets': 'Билеттерді сатып алу',
        'step1': '1. Орын таңдау',
        'step2': '2. Жолаушылар деректері',
        'step3': '3. Төлем',
        'step4': '4. Растау',
        'selectSeats': 'Орын таңдаңыз',
        'free': 'Бос',
        'selected': 'Таңдалған',
        'occupied': 'Бос емес',
        'selectedSeats': 'Таңдалған орындар',
        'totalAmount': 'Бағасы',
        'passengerData': 'Жолаушылар деректері',
        'payment': 'Төлем',
        'ticketPrice': 'Билеттер құны',
        'total': 'БАРЛЫҒЫ',
        'useBonuses': 'Бонустарды пайдалану',
        'available': 'Қолжетімді',
        'cardPayment': 'Банк картасы',
        'cashPayment': 'Қолма-қол ақша',
        'cardNumber': 'Карта нөмірі',
        'expiry': 'Мерзімі',
        'cashInfo': 'Қолма-қол төлемде бонустар есептелмейді',
        'confirmation': 'Растау',
        'dateTime': 'Күні мен уақыты',
        'seats': 'Орындар',
        'paymentMethod': 'Төлем әдісі',
        'bonusEarned': 'Есептелетін бонустар',
        'agreeTerms': 'Мен сатып алу шарттарымен келісемін',
        'back': 'Артқа',
        'next': 'Келесі',
        'purchaseSuccess': 'Сатып алу аяқталды!',
        'ticketsSuccess': 'Билеттер сәтті сатып алынды!',
        'great': 'Тамаша',
        'seat': 'Орын',
        'max_seats': '8 орыннан артық таңдау мүмкін емес',
        'last_name': 'Тегі',
        'first_name': 'Аты',
        'middle_name': 'Әкесінің аты',
        'birth_date': 'Туған күні',
        'document_number': 'Құжат нөмірі',
        'fill_passenger_data': 'Жолаушы деректерін толтырыңыз',
        'agree_terms_required': 'Шарттармен келісу керек',
        'select_seats_error': 'Орындарды таңдаңыз',
        
        // Аутентификация
        'password': 'Құпия сөз',
        'confirmPassword': 'Құпия сөзді растау',
        'login_error': 'Қате email немесе құпия сөз',
        'user_exists': 'Пайдаланушы бар',
        'welcome_bonus': 'Қош келдіңіз бонусы',
        'register_success': 'Тіркелу сәтті! 500 бонус есептелді',
        'password_mismatch': 'Құпия сөздер сәйкес келмейді',
        
        // Формы
        'fill_required_fields': 'Барлық міндетті өрістерді толтырыңыз',
        'no_results': 'Ештеңе табылмады',
        'show_more': 'Тағы көрсету',
        'empty': 'бос',
        'profile_updated': 'Профиль жаңартылды',
        'avatar_updated': 'Аватар жаңартылды',
        
        // Поездки
        'totalTrips': 'Барлық сапарлар',
        'totalHours': 'Жолда',
        'totalSpent': 'Жұмсалды',
        'tripsTimeline': 'Сапарлар хронологиясы',
        'noTrips': 'Сізде әлі сапарлар жоқ',
        'no_upcoming_trips': 'Алдағы сапарлар жоқ',
        'no_past_trips': 'Сапарлар тарихы бос',
        'ticketDetails': 'Билет мәліметтері',
        'print': 'Басып шығару',
        'complete': 'Сапарды аяқтау',
        'ticket': 'Билет',
        'electronic_ticket': 'Электронды билет',
        'boarding_qr': 'Міну үшін QR-код',
        'show_qr_to_driver': 'Осы кодты жүргізушіге көрсетіңіз',
        'trip_completed': 'Сапар аяқталды',
        'pdf_saved': 'PDF сақталды',
        'login_to_see': 'Өз сапарларыңызды көру үшін кіріңіз',
        
        // Профиль
        'changePhoto': 'Фото ауыстыру',
        'tripsToNext': 'келесі деңгейге дейін',
        'trips': 'Сапар',
        'contacts': 'Байланыс',
        'name': 'Аты',
        'phone': 'Телефон',
        'saveChanges': 'Өзгерістерді сақтау',
        'upcoming': 'Алдағы',
        'history': 'Тарих',
        'bonusHistory': 'Бонустар',
        'settings': 'Баптаулар'
    },
    
    en: {
        // Общие
        'welcome': 'Welcome!',
        'login': 'Login',
        'register': 'Register',
        'logout': 'Logout',
        'bonuses': 'bonuses',
        'navigation': 'Navigation',
        'home': 'Home',
        'profile': 'Profile',
        'reviews': 'Reviews',
        'myTrips': 'My Trips',
        'bonusProgram': 'Bonus Program',
        'support': 'Support',
        'search': 'Search',
        'from': 'From',
        'to': 'To',
        'date': 'Date',
        'returnDate': 'Return',
        'passengers': 'Passengers',
        'passenger': 'passenger',
        'passengers_few': 'passengers',
        'passengers_many': 'passengers',
        'adults': 'Adults',
        'children': 'Children (under 12)',
        'infants': 'Infants (under 2)',
        'findTrips': 'Find Trips',
        'heroTitle': 'Travel with Comfort',
        'heroSubtitle': 'Over 5000 routes in 15 countries',
        'oneWay': 'One way',
        'roundTrip': 'Round trip',
        'routeMap': 'Route Map',
        'route': 'Route',
        'distance': 'Distance',
        'popularRoutes': 'Popular Routes',
        'availableTrips': 'Available Trips',
        'filters': 'Filters',
        'apply': 'Apply',
        'reset': 'Reset',
        'buy': 'Buy',
        'price': 'Price',
        'seats': 'seats',
        'departure': 'Departure',
        'arrival': 'Arrival',
        'duration': 'duration',
        'hours': 'h',
        'company': 'Company',
        'busType': 'Bus Type',
        'amenities': 'Amenities',
        'departureTime': 'Departure Time',
        'timeAsc': 'Time (earliest first)',
        'timeDesc': 'Time (latest first)',
        'priceAsc': 'Price (cheapest first)',
        'priceDesc': 'Price (most expensive first)',
        'distance_colon': 'Distance:',
        'seats_short': 'seats',
        'buy_btn': 'Buy',
        'login_btn': 'Login',
        'seats_label': 'Seats',
        'pass_short': 'pass',
        'bronze_level': 'Bronze level',
        'silver_level': 'Silver level',
        'gold_level': 'Gold level',
        'platinum_level': 'Platinum level',
        'card_payment': 'Bank card',
        'cash_payment': 'Cash to driver',
        'route_label': 'Route',
        'date_label': 'Date',
        'time_label': 'Time',
        'carrier_label': 'Carrier',
        'bus_label': 'Bus',
        'passengers_label': 'Passengers',
        'passenger_label': 'Passenger',
        'document_label': 'Document',
        'cost_label': 'Cost',
        'payment_method_label': 'Payment method',
        'status_upcoming': 'Upcoming',
        'status_completed': 'Completed',
        'verified_badge': 'Verified',
        'all_carriers': 'All carriers',
        'bonus_accrual': 'Bonus accrual for the trip',
        'trips_to_gold': 'trips to Gold level',
        
        // Support - FAQ
        'faq': 'Frequently asked questions',
        'howToBuy': 'How to buy a ticket?',
        'howToBuyAnswer': 'Select a route on the main page, specify the date and number of passengers. Click "Find Trips", choose a suitable trip and click "Buy". Follow the instructions for seat selection, passenger data entry and payment. After payment, the ticket will appear in "My Trips" section.',
        'howToReturn': 'How to return a ticket?',
        'howToReturnAnswer': 'You can return a ticket in "My Trips" section. Click on the ticket and select "Return Ticket". Returns are possible no later than 2 hours before departure. Money will be returned to the card within 3-5 business days. Bonuses are not refunded upon return.',
        'bonusProgramQuestion': 'Bonus program',
        'bonusProgramAnswer': 'For each trip paid by card, you receive bonuses: 1% at bronze level, 2% at silver, 3% at gold and 5% at platinum. Bonuses can be used to pay up to 30% of future trips. The level increases with the number of trips.',
        'luggage': 'Luggage',
        'luggageAnswer': 'The ticket price includes luggage up to 20 kg and carry-on luggage up to 5 kg. Additional luggage is paid separately - 500 tenge per item. Sports equipment (skis, bicycles) is transported in special compartments.',
        'pets': 'Pets on the bus',
        'petsAnswer': 'Yes, pets are allowed with a veterinary passport. The animal must be in a carrier. The cost of transporting an animal equals the cost of a child ticket. Service guide dogs are transported free of charge.',
        'children': 'Children tickets',
        'childrenAnswer': 'Children under 5 years without a separate seat - free. Children from 5 to 12 years - 50% of the adult ticket price. For children over 12 years - full fare. When purchasing a ticket, specify the child\'s age.',
        'paymentProblem': 'Payment problem',
        'paymentProblemAnswer': 'If money was debited but the ticket did not arrive - check the "My Trips" section and the "Spam" folder. If there is no ticket, contact support with the transaction number. Money will be returned within 3-5 business days in case of error.',
        'whereIsMyTicket': 'Where is my ticket?',
        'whereIsMyTicketAnswer': 'The electronic ticket comes to your email immediately after payment. You can also find it in the "My Trips" section in your personal account. If the ticket did not arrive, check the "Spam" folder or contact support.',
        'changeDate': 'Change date',
        'changeDateAnswer': 'You can change the date in "My Trips" section. Select the ticket and click "Change Date". Available no later than 24 hours before departure. The difference in ticket price is paid or refunded. Date change fee - 300 tenge.',
        'late': 'Late for the bus',
        'lateAnswer': 'If you miss the bus, the ticket is considered used and money is not refunded. You can contact support for possible transfer to another flight if seats are available, but this will be charged.',
        'discount': 'Discounts',
        'discountAnswer': 'Discounts are provided: for students - 10% with a student ID, for pensioners - 15%, for large families - 20%. To get a discount, contact support after purchasing the ticket.',
        'time': 'Travel time',
        'timeAnswer': 'Travel time depends on the route and weather conditions. The average speed is 60-70 km/h. Every 3-4 hours there are stops for 15-20 minutes for rest.',
        'cancelled': 'Flight cancellation',
        'cancelledAnswer': 'In case of flight cancellation by the carrier, we refund 100% of the ticket price or offer an alternative flight. Notification comes by email and SMS. Money is returned within 24 hours.',
        'complaint': 'Complaint against the carrier',
        'complaintAnswer': 'If you have complaints about the quality of service, write to us in support. Specify the ticket number and date of the trip. We will review your complaint within 3 business days and take action.',
        

        'confirm_booking': 'Confirm booking',
'trip_summary': 'Trip summary',
'share_impression': 'Share your impressions about the trip',
'clean_comfortable': 'Clean, comfortable, polite driver',
'delayed_cold': 'Delay, cold',
'thank_you_choice': 'Thank you for choosing us!',
'logout_message': 'You have logged out',

'briefly_about_trip': 'Briefly about the trip',
'share_impressions': 'Share your impressions about the trip',
'pros_placeholder': 'Clean, comfortable, polite driver',
'cons_placeholder': 'Delay, cold',
'title': 'Title',
'review': 'Review',
'pros': 'Pros',
'cons': 'Cons',
        // Bonuses
        'bronze': 'Bronze',
        'silver': 'Silver',
        'gold': 'Gold',
        'platinum': 'Platinum',
        'cashback': 'cashback',
        'bronzeRange': '0-5 trips',
        'silverRange': '6-20 trips',
        'goldRange': '21-50 trips',
        'platinumRange': '50+ trips',
        'yourBonus': 'Your bonus account',
        'bonusInfo': 'Available to pay up to 50% of ticket price',
        'tripsToNextLevel': 'trips to next level',
        'max_level_reached': 'Maximum level reached',
        'max_level': 'maximum',
        'trips_to_next': 'trips to',
        'level': 'level',
        'bonus_history': 'Bonus history',
        'bonus_spent_for_ticket': 'Bonus spent for ticket',
        
        // Reviews
        'writeReview': 'Write a review',
        'averageRating': 'Average rating',
        'totalReviews': 'Total reviews',
        'companies': 'Companies',
        'allCompanies': 'All companies',
        'allRatings': 'All ratings',
        'rating5': '5 stars',
        'rating4': '4 stars and above',
        'rating3': '3 stars and above',
        'newest': 'Newest first',
        'oldest': 'Oldest first',
        'highest': 'Highest rated first',
        'lowest': 'Lowest rated first',
        'loadMore': 'Load more',
        'pros': 'Pros',
        'cons': 'Cons',
        'verified': 'Verified',
        'trip': 'Trip',
        'selectTrip': 'Select a trip',
        'selectCompany': 'Select a company',
        'rating': 'Rating',
        'title': 'Title',
        'review': 'Review',
        'publish': 'Publish review',
        'bonus_for_review': 'Bonus for review',
        'review_published': 'Review published! 50 bonuses awarded',
        
        // Purchase
        'purchaseTickets': 'Purchase Tickets',
        'step1': '1. Select Seats',
        'step2': '2. Passenger Data',
        'step3': '3. Payment',
        'step4': '4. Confirmation',
        'selectSeats': 'Select seats',
        'free': 'Free',
        'selected': 'Selected',
        'occupied': 'Occupied',
        'selectedSeats': 'Selected seats',
        'totalAmount': 'Total amount',
        'passengerData': 'Passenger data',
        'payment': 'Payment',
        'ticketPrice': 'Ticket price',
        'total': 'TOTAL',
        'useBonuses': 'Use bonuses',
        'available': 'Available',
        'cardPayment': 'Bank card',
        'cashPayment': 'Cash to driver',
        'cardNumber': 'Card number',
        'expiry': 'Expiry',
        'cashInfo': 'No bonuses are credited when paying cash',
        'confirmation': 'Confirmation',
        'dateTime': 'Date and time',
        'seats': 'Seats',
        'paymentMethod': 'Payment method',
        'bonusEarned': 'Bonuses to be earned',
        'agreeTerms': 'I agree with the terms of purchase',
        'back': 'Back',
        'next': 'Next',
        'purchaseSuccess': 'Purchase completed!',
        'ticketsSuccess': 'Tickets successfully purchased!',
        'great': 'Great',
        'seat': 'Seat',
        'max_seats': 'You can select no more than 8 seats',
        'last_name': 'Last name',
        'first_name': 'First name',
        'middle_name': 'Middle name',
        'birth_date': 'Birth date',
        'document_number': 'Document number',
        'fill_passenger_data': 'Fill passenger data',
        'agree_terms_required': 'You must agree to the terms',
        'select_seats_error': 'Select seats',
        
        // Authentication
        'password': 'Password',
        'confirmPassword': 'Confirm password',
        'login_error': 'Invalid email or password',
        'user_exists': 'User already exists',
        'welcome_bonus': 'Welcome bonus',
        'register_success': 'Registration successful! 500 bonuses awarded',
        'password_mismatch': 'Passwords do not match',
        
        // Forms
        'fill_required_fields': 'Fill all required fields',
        'no_results': 'No results found',
        'show_more': 'Show more',
        'empty': 'empty',
        'profile_updated': 'Profile updated',
        'avatar_updated': 'Avatar updated',
        
        // Trips
        'totalTrips': 'Total trips',
        'totalHours': 'In transit',
        'totalSpent': 'Total spent',
        'tripsTimeline': 'Trips timeline',
        'noTrips': 'You have no trips yet',
        'no_upcoming_trips': 'No upcoming trips',
        'no_past_trips': 'No past trips',
        'ticketDetails': 'Ticket details',
        'print': 'Print',
        'complete': 'Complete trip',
        'ticket': 'Ticket',
        'electronic_ticket': 'Electronic ticket',
        'boarding_qr': 'Boarding QR code',
        'show_qr_to_driver': 'Show this code to the driver',
        'trip_completed': 'Trip completed',
        'pdf_saved': 'PDF saved',
        'login_to_see': 'Login to see your trips',
        
        // Profile
        'changePhoto': 'Change photo',
        'tripsToNext': 'trips to next level',
        'trips': 'Trips',
        'contacts': 'Contacts',
        'name': 'Name',
        'phone': 'Phone',
        'saveChanges': 'Save changes',
        'upcoming': 'Upcoming',
        'history': 'History',
        'bonusHistory': 'Bonuses',
        'settings': 'Settings'
    }
};

// ==================== ЯЗЫК ====================
const LanguageManager = {
    currentLang: localStorage.getItem('busgo_language') || 'ru',
    
    init() {
        this.loadLanguage(this.currentLang);
        this.setupLanguageSelector();
    },
    
    loadLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('busgo_language', lang);
        
        const currentLangSpan = document.getElementById('currentLanguage');
        if (currentLangSpan) {
            const langNames = {
                'ru': 'Русский',
                'kz': 'Қазақша',
                'en': 'English'
            };
            currentLangSpan.textContent = langNames[lang] || 'Русский';
        }
        
        document.querySelectorAll('.language-option').forEach(opt => {
            const optLang = opt.dataset.lang;
            if (optLang === lang) {
                opt.classList.add('active');
                const checkIcon = opt.querySelector('.language-check i');
                if (checkIcon) checkIcon.style.display = 'inline-block';
            } else {
                opt.classList.remove('active');
                const checkIcon = opt.querySelector('.language-check i');
                if (checkIcon) checkIcon.style.display = 'none';
            }
        });
        
        this.translateStaticElements();
        this.translateDynamicContent();
        this.updateUserHeader();
        this.translatePlaceholders();
        this.forceUpdateAllPages();
    },
    
    translateStaticElements() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (Translations[this.currentLang] && Translations[this.currentLang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = Translations[this.currentLang][key];
                } else if (el.tagName === 'OPTION') {
                    el.textContent = Translations[this.currentLang][key];
                } else {
                    el.textContent = Translations[this.currentLang][key];
                }
            }
        });
        
        // Специальная обработка для FAQ
        document.querySelectorAll('.faq-question span[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (Translations[this.currentLang] && Translations[this.currentLang][key]) {
                el.textContent = Translations[this.currentLang][key];
            }
        });
        
        document.querySelectorAll('.faq-answer[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (Translations[this.currentLang] && Translations[this.currentLang][key]) {
                el.textContent = Translations[this.currentLang][key];
            }
        });
    },
    
    translatePlaceholders() {
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (Translations[this.currentLang] && Translations[this.currentLang][key]) {
                el.placeholder = Translations[this.currentLang][key];
            }
        });
        
        document.querySelectorAll('select option[data-i18n]').forEach(option => {
            const key = option.getAttribute('data-i18n');
            if (key && Translations[this.currentLang] && Translations[this.currentLang][key]) {
                option.textContent = Translations[this.currentLang][key];
            }
        });
    },
    
    translateDynamicContent() {
        this.translateBurgerMenu();
        this.translateModals();
        this.translateFilters();
        this.translatePopularRoutes();
        this.translateReviews();
        this.translateBonusProgram();
        this.translateTripCards();
        this.translateSearch();
        this.translateProfile();
        this.translateTrips();
        this.translateMap();
    },
    
    translateMap() {
        const routeDistance = document.getElementById('routeDistance');
        if (routeDistance) {
            const span = routeDistance.querySelector('span');
            if (span) {
                span.textContent = Translations[this.currentLang]['distance'];
            }
        }
    },
    
    forceUpdateAllPages() {
        setTimeout(() => {
            Render.renderTrips();
            Render.renderPopularRoutes();
            ReviewManager.updateStats();
            ReviewManager.renderReviews();
            Tickets.renderUserTickets();
            BonusManager.renderBonusHistory();
            Auth.updateProfileUI();
            Auth.updateUI();
            this.translateMap();
            SupportManager.init();
        }, 50);
    },
    
    translateBurgerMenu() {
        const burgerNavLinks = document.querySelectorAll('.burger-nav-link');
        burgerNavLinks.forEach(link => {
            const page = link.dataset.page;
            const span = link.querySelector('span');
            if (span && page) {
                const keyMap = {
                    'home': 'home',
                    'profile': 'profile',
                    'reviews': 'reviews',
                    'trips': 'myTrips',
                    'bonus': 'bonusProgram',
                    'support': 'support'
                };
                const key = keyMap[page];
                if (key && Translations[this.currentLang][key]) {
                    span.textContent = Translations[this.currentLang][key];
                }
            }
        });
        
        const burgerSectionTitle = document.querySelector('.burger-section-title');
        if (burgerSectionTitle) {
            burgerSectionTitle.textContent = Translations[this.currentLang]['navigation'];
        }
    },
    
    translateModals() {
        const authModalTitle = document.getElementById('authModalTitle');
        if (authModalTitle) {
            const isLogin = document.getElementById('loginTab')?.classList.contains('active');
            authModalTitle.textContent = isLogin ? Translations[this.currentLang]['login'] : Translations[this.currentLang]['register'];
        }
        
        const authSubmitBtn = document.getElementById('authSubmitBtn');
        if (authSubmitBtn) {
            const isLogin = document.getElementById('loginTab')?.classList.contains('active');
            authSubmitBtn.innerHTML = `<span>${Translations[this.currentLang][isLogin ? 'login' : 'register']}</span>`;
        }
        
        const loginTab = document.getElementById('loginTab');
        const registerTab = document.getElementById('registerTab');
        if (loginTab) loginTab.innerHTML = `<span>${Translations[this.currentLang]['login']}</span>`;
        if (registerTab) registerTab.innerHTML = `<span>${Translations[this.currentLang]['register']}</span>`;
        
        const purchaseTitle = document.querySelector('#purchaseModal .modal-header h2');
        if (purchaseTitle) {
            purchaseTitle.textContent = Translations[this.currentLang]['purchaseTickets'];
        }
        
        const progressSteps = document.querySelectorAll('.progress-step');
        progressSteps.forEach((step, index) => {
            const stepKey = `step${index + 1}`;
            step.textContent = Translations[this.currentLang][stepKey];
        });
        
        const reviewTitle = document.querySelector('#reviewModal .modal-header h2');
        if (reviewTitle) {
            reviewTitle.textContent = Translations[this.currentLang]['writeReview'];
        }
        
        const successTitle = document.querySelector('#successModal .modal-header h2');
        if (successTitle) {
            successTitle.textContent = Translations[this.currentLang]['purchaseSuccess'];
        }
        
        const successMessage = document.querySelector('#successModal .modal-body p');
        if (successMessage) {
            successMessage.textContent = Translations[this.currentLang]['ticketsSuccess'];
        }
        
        const greatBtn = document.querySelector('#successModal .btn-primary');
        if (greatBtn) {
            greatBtn.innerHTML = `<span>${Translations[this.currentLang]['great']}</span>`;
        }
    },
    
    translateFilters() {
        const filterToggle = document.getElementById('filterToggle');
        if (filterToggle) {
            filterToggle.innerHTML = `<i class="fas fa-sliders-h"></i> <span>${Translations[this.currentLang]['filters']}</span>`;
        }
        
        const applyFilters = document.getElementById('applyFilters');
        if (applyFilters) {
            applyFilters.innerHTML = `<span>${Translations[this.currentLang]['apply']}</span>`;
        }
        
        const resetFilters = document.getElementById('resetFilters');
        if (resetFilters) {
            resetFilters.innerHTML = `<span>${Translations[this.currentLang]['reset']}</span>`;
        }
        
        const filterLabels = document.querySelectorAll('.filter-group label');
        if (filterLabels[0]) filterLabels[0].textContent = Translations[this.currentLang]['departureTime'];
        if (filterLabels[1]) filterLabels[1].textContent = Translations[this.currentLang]['price'];
        if (filterLabels[2]) filterLabels[2].textContent = Translations[this.currentLang]['company'];
        
        const sortSelect = document.getElementById('sortTrips');
        if (sortSelect) {
            const options = sortSelect.querySelectorAll('option');
            if (options[0]) options[0].textContent = Translations[this.currentLang]['timeAsc'];
            if (options[1]) options[1].textContent = Translations[this.currentLang]['timeDesc'];
            if (options[2]) options[2].textContent = Translations[this.currentLang]['priceAsc'];
            if (options[3]) options[3].textContent = Translations[this.currentLang]['priceDesc'];
        }
    },
    
    translatePopularRoutes() {
        const popularCards = document.querySelectorAll('.popular-card');
        popularCards.forEach(card => {
            const priceSpan = card.querySelector('.popular-price');
            if (priceSpan) {
                const price = priceSpan.textContent.replace(/[^0-9]/g, '');
                priceSpan.textContent = `${Translations[this.currentLang]['from']} ${price} ₸`;
            }
            
            const countSpan = card.querySelector('.popular-count');
            if (countSpan) {
                const count = countSpan.textContent.replace(/[^0-9]/g, '');
                countSpan.textContent = `${count} ${Translations[this.currentLang]['trips']}`;
            }
        });
    },
    
    translateReviews() {
        const reviewCards = document.querySelectorAll('.review-card');
        reviewCards.forEach(card => {
            const verifiedBadge = card.querySelector('.verified-badge');
            if (verifiedBadge) {
                verifiedBadge.innerHTML = `<i class="fas fa-check-circle"></i> ${Translations[this.currentLang]['verified_badge']}`;
            }
        });
        
        const reviewFilters = document.getElementById('reviewCompanyFilter');
        if (reviewFilters) {
            const options = reviewFilters.querySelectorAll('option');
            if (options[0]) options[0].textContent = Translations[this.currentLang]['allCompanies'];
        }
        
        const ratingFilter = document.getElementById('reviewRatingFilter');
        if (ratingFilter) {
            const options = ratingFilter.querySelectorAll('option');
            if (options[0]) options[0].textContent = Translations[this.currentLang]['allRatings'];
            if (options[1]) options[1].textContent = Translations[this.currentLang]['rating5'];
            if (options[2]) options[2].textContent = Translations[this.currentLang]['rating4'];
            if (options[3]) options[3].textContent = Translations[this.currentLang]['rating3'];
        }
        
        const sortFilter = document.getElementById('reviewSort');
        if (sortFilter) {
            const options = sortFilter.querySelectorAll('option');
            if (options[0]) options[0].textContent = Translations[this.currentLang]['newest'];
            if (options[1]) options[1].textContent = Translations[this.currentLang]['oldest'];
            if (options[2]) options[2].textContent = Translations[this.currentLang]['highest'];
            if (options[3]) options[3].textContent = Translations[this.currentLang]['lowest'];
        }
        
        const addReviewBtn = document.getElementById('addReviewBtn');
        if (addReviewBtn) {
            addReviewBtn.innerHTML = `<i class="fas fa-plus"></i> <span>${Translations[this.currentLang]['writeReview']}</span>`;
        }
        
        const loadMoreBtn = document.getElementById('loadMoreReviews');
        if (loadMoreBtn) {
            loadMoreBtn.innerHTML = `<span>${Translations[this.currentLang]['loadMore']}</span>`;
        }
    },
    
    translateBonusProgram() {
        const levelCards = document.querySelectorAll('.level-card');
        levelCards.forEach((card, index) => {
            const levels = ['bronze', 'silver', 'gold', 'platinum'];
            const level = levels[index];
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            const small = card.querySelector('small');
            
            if (h3) h3.textContent = Translations[this.currentLang][level];
            if (p) p.innerHTML = `${level === 'platinum' ? '5%' : (index + 1) + '%'} <span>${Translations[this.currentLang]['cashback']}</span>`;
            
            const ranges = ['bronzeRange', 'silverRange', 'goldRange', 'platinumRange'];
            if (small) small.textContent = Translations[this.currentLang][ranges[index]];
        });
        
        const yourBonus = document.querySelector('.bonus-card h3');
        if (yourBonus) {
            yourBonus.innerHTML = `<i class="fas fa-coins"></i> <span>${Translations[this.currentLang]['yourBonus']}</span>`;
        }
        
        const bonusInfo = document.querySelector('.bonus-card p');
        if (bonusInfo) {
            bonusInfo.textContent = Translations[this.currentLang]['bonusInfo'];
        }
    },
    
    translateTripCards() {
        const tripCards = document.querySelectorAll('.trip-card');
        tripCards.forEach(card => {
            const buyBtn = card.querySelector('.buy-btn');
            if (buyBtn) {
                buyBtn.textContent = AppState.auth.isAuthenticated ? 
                    Translations[this.currentLang]['buy_btn'] : 
                    Translations[this.currentLang]['login'];
                
                buyBtn.disabled = !AppState.auth.isAuthenticated;
            }
            
            const small = card.querySelector('small');
            if (small) {
                const seats = small.textContent.replace(/[^0-9]/g, '');
                if (seats) {
                    small.textContent = `${seats} ${Translations[this.currentLang]['seats_short']}`;
                }
            }
        });
    },
    
    translateSearch() {
        const fromLocation = document.getElementById('fromLocation');
        const toLocation = document.getElementById('toLocation');
        const departDate = document.getElementById('departDate');
        const returnDate = document.getElementById('returnDate');
        const findTrips = document.getElementById('searchRouteBtn');
        const passengerBtn = document.getElementById('passengerBtn');
        
        if (fromLocation) fromLocation.placeholder = Translations[this.currentLang]['from'];
        if (toLocation) toLocation.placeholder = Translations[this.currentLang]['to'];
        if (departDate) departDate.placeholder = Translations[this.currentLang]['date'];
        if (returnDate) returnDate.placeholder = Translations[this.currentLang]['returnDate'];
        if (findTrips) findTrips.innerHTML = `<span>${Translations[this.currentLang]['findTrips']}</span>`;
        
        if (passengerBtn) {
            const total = AppState.search.passengers.adults + AppState.search.passengers.children + AppState.search.passengers.infants;
            let passengerWord = '';
            
            if (total === 1) passengerWord = Translations[this.currentLang]['passenger'];
            else if (total <= 4) passengerWord = Translations[this.currentLang]['passengers_few'];
            else passengerWord = Translations[this.currentLang]['passengers_many'];
            
            passengerBtn.innerHTML = `<span id="passengerCount">${total}</span> ${passengerWord}`;
        }
    },
    
    translateProfile() {
        const changePhoto = document.querySelector('[data-i18n="changePhoto"]');
        if (changePhoto) changePhoto.textContent = Translations[this.currentLang]['changePhoto'];
        
        const profileLevel = document.getElementById('profileLevel');
        const profileBonus = document.getElementById('profileBonus');
        const profileTrips = document.getElementById('profileTrips');
        
        if (profileLevel) {
            const levelNames = { 
                bronze: Translations[this.currentLang]['bronze_level'], 
                silver: Translations[this.currentLang]['silver_level'], 
                gold: Translations[this.currentLang]['gold_level'], 
                platinum: Translations[this.currentLang]['platinum_level'] 
            };
            if (AppState.auth.currentUser) {
                profileLevel.textContent = levelNames[AppState.auth.currentUser.level];
            }
        }
        
        Auth.updateLevelProgress();
    },
    
    translateTrips() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        if (tabBtns[0]) tabBtns[0].innerHTML = `<span>${Translations[this.currentLang]['upcoming']}</span>`;
        if (tabBtns[1]) tabBtns[1].innerHTML = `<span>${Translations[this.currentLang]['history']}</span>`;
        if (tabBtns[2]) tabBtns[2].innerHTML = `<span>${Translations[this.currentLang]['bonusHistory']}</span>`;
        if (tabBtns[3]) tabBtns[3].innerHTML = `<span>${Translations[this.currentLang]['settings']}</span>`;
    },
    
    updateUserHeader() {
        const headerUserName = document.getElementById('headerUserName');
        if (headerUserName) {
            if (AppState.auth.isAuthenticated && AppState.auth.currentUser) {
                headerUserName.textContent = AppState.auth.currentUser.name.split(' ')[0];
            } else {
                headerUserName.textContent = Translations[this.currentLang]['login'];
            }
        }
    },
    
    setupLanguageSelector() {
        const langBtn = document.getElementById('languageBtn');
        const langDropdown = document.getElementById('languageDropdown');
        const langOptions = document.querySelectorAll('.language-option');
        
        if (langBtn && langDropdown) {
            langBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                langDropdown.classList.toggle('show');
            });
            
            langOptions.forEach(opt => {
                opt.addEventListener('click', () => {
                    const lang = opt.dataset.lang;
                    this.loadLanguage(lang);
                    langDropdown.classList.remove('show');
                });
            });
            
            document.addEventListener('click', (e) => {
                if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
                    langDropdown.classList.remove('show');
                }
            });
        }
    },
    
    translate(key) {
        return Translations[this.currentLang]?.[key] || key;
    }
};

// ==================== ГЛОБАЛЬНОЕ СОСТОЯНИЕ ====================
const AppState = {
    auth: {
        isAuthenticated: false,
        currentUser: null,
        users: JSON.parse(localStorage.getItem('busgo_users')) || {}
    },
    
    data: {
        trips: [],
        filteredTrips: [],
        reviews: [],
        popularRoutes: [],
        cities: [],
        companies: [],
        busTypes: ['Standard', 'Comfort', 'VIP', 'Luxury'],
        userTickets: JSON.parse(localStorage.getItem('user_tickets')) || {}
    },
    
    search: {
        fromLocation: 'Алматы, Казахстан',
        toLocation: 'Астана, Казахстан',
        fromCoords: [43.2220, 76.8512],
        toCoords: [51.1694, 71.4491],
        departDate: '',
        returnDate: '',
        passengers: {
            adults: 1,
            children: 0,
            infants: 0
        },
        tripType: 'oneway'
    },
    
    ui: {
        currentPage: 'home',
        currentPageNum: 1,
        itemsPerPage: 10,
        map: null,
        routingControl: null,
        reviewsPage: 1,
        reviewsPerPage: 6
    },
    
    purchase: {
        currentTrip: null,
        selectedSeats: [],
        passengers: [],
        paymentMethod: 'card',
        currentStep: 1,
        totalSteps: 4,
        bonusAmount: 0,
        availableBonus: 0
    }
};

// ==================== КОНСТАНТЫ ====================
const CITIES = [
    { id: 'almaty', name: 'Алматы', country: 'Казахстан', coords: [43.2220, 76.8512] },
    { id: 'astana', name: 'Астана', country: 'Казахстан', coords: [51.1694, 71.4491] },
    { id: 'shymkent', name: 'Шымкент', country: 'Казахстан', coords: [42.3178, 69.5901] },
    { id: 'karaganda', name: 'Қарағанды', country: 'Казахстан', coords: [49.8028, 73.0873] },
    { id: 'aktobe', name: 'Ақтөбе', country: 'Казахстан', coords: [50.2839, 57.1667] },
    { id: 'pavlodar', name: 'Павлодар', country: 'Казахстан', coords: [52.2873, 76.9674] },
    { id: 'taraz', name: 'Тараз', country: 'Казахстан', coords: [42.8988, 71.3704] },
    { id: 'uralsk', name: 'Орал', country: 'Казахстан', coords: [51.2278, 51.3866] },
    { id: 'kostanay', name: 'Қостанай', country: 'Казахстан', coords: [53.2195, 63.6283] },
    { id: 'kyzylorda', name: 'Қызылорда', country: 'Казахстан', coords: [44.8488, 65.4823] },
    { id: 'atyrau', name: 'Атырау', country: 'Казахстан', coords: [47.1167, 51.9167] },
    { id: 'semey', name: 'Семей', country: 'Казахстан', coords: [50.4111, 80.2275] },
    { id: 'oskemen', name: 'Өскемен', country: 'Казахстан', coords: [49.9714, 82.6059] },
    { id: 'petropavl', name: 'Петропавл', country: 'Казахстан', coords: [54.8753, 69.1629] },
    { id: 'taldykorgan', name: 'Талдықорған', country: 'Казахстан', coords: [45.0167, 78.3833] },
    { id: 'zhanaozen', name: 'Жаңаөзен', country: 'Казахстан', coords: [43.3333, 52.8500] },
    { id: 'aktau', name: 'Ақтау', country: 'Казахстан', coords: [43.6500, 51.1667] },
    { id: 'kokshetau', name: 'Көкшетау', country: 'Казахстан', coords: [53.2833, 69.3833] },
    { id: 'ekibastuz', name: 'Екібастұз', country: 'Казахстан', coords: [51.6667, 75.3667] },
    { id: 'rudny', name: 'Рудный', country: 'Казахстан', coords: [52.9667, 63.1333] },
    { id: 'zhezkazgan', name: 'Жезқазған', country: 'Казахстан', coords: [47.7833, 67.7667] },
    { id: 'balkhash', name: 'Балқаш', country: 'Казахстан', coords: [46.8333, 74.9667] },
    { id: 'temirtau', name: 'Теміртау', country: 'Казахстан', coords: [50.0500, 72.9667] },
    { id: 'moscow', name: 'Москва', country: 'Россия', coords: [55.7558, 37.6173] },
    { id: 'spb', name: 'Санкт-Петербург', country: 'Россия', coords: [59.9343, 30.3351] },
    { id: 'kazan', name: 'Казань', country: 'Россия', coords: [55.7887, 49.1221] },
    { id: 'novosibirsk', name: 'Новосибирск', country: 'Россия', coords: [55.0302, 82.9204] },
    { id: 'ekaterinburg', name: 'Екатеринбург', country: 'Россия', coords: [56.8389, 60.6057] },
    { id: 'bishkek', name: 'Бишкек', country: 'Кыргызстан', coords: [42.8746, 74.5698] },
    { id: 'osh', name: 'Ош', country: 'Кыргызстан', coords: [40.5286, 72.7947] },
    { id: 'tashkent', name: 'Ташкент', country: 'Узбекистан', coords: [41.2995, 69.2401] },
    { id: 'samarkand', name: 'Самарканд', country: 'Узбекистан', coords: [39.6542, 66.9597] },
    { id: 'dushanbe', name: 'Душанбе', country: 'Таджикистан', coords: [38.5598, 68.7870] },
    { id: 'khujand', name: 'Худжанд', country: 'Таджикистан', coords: [40.2855, 69.6208] },
    { id: 'ashgabat', name: 'Ашхабад', country: 'Туркменистан', coords: [37.9601, 58.3261] }
];

const COMPANIES = [
    { id: 'busline', name: 'BusLine', rating: 4.5, logo: '🚌' },
    { id: 'ecobus', name: 'EcoBus', rating: 4.8, logo: '🌱' },
    { id: 'express', name: 'Express', rating: 4.2, logo: '⚡' },
    { id: 'skyway', name: 'SkyWay', rating: 4.6, logo: '☁️' },
    { id: 'transvip', name: 'TransVIP', rating: 4.9, logo: '👑' },
    { id: 'kaztour', name: 'KazTour', rating: 4.7, logo: '🏔️' },
    { id: 'asiabus', name: 'AsiaBus', rating: 4.3, logo: '🌏' },
    { id: 'sapsan', name: 'Sapsan', rating: 4.8, logo: '🦅' },
    { id: 'talgo', name: 'Talgo', rating: 4.9, logo: '🚆' }
];

const AMENITIES = [
    { id: 'wifi', name: 'Wi-Fi', icon: 'fa-wifi' },
    { id: 'toilet', name: 'Туалет', icon: 'fa-restroom' },
    { id: 'ac', name: 'Кондиционер', icon: 'fa-wind' },
    { id: 'tv', name: 'Телевизор', icon: 'fa-tv' },
    { id: 'charger', name: 'Зарядка', icon: 'fa-battery-three-quarters' },
    { id: 'water', name: 'Вода', icon: 'fa-tint' },
    { id: 'blanket', name: 'Плед', icon: 'fa-tshirt' },
    { id: 'snacks', name: 'Снэки', icon: 'fa-cookie' }
];

// ==================== ХРАНИЛИЩЕ ====================
const Storage = {
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            return false;
        }
    },
    
    load(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    },
    
    saveUser(user) {
        const users = this.load('busgo_users', {});
        users[user.email] = user;
        this.save('busgo_users', users);
    },
    
    getUser(email) {
        const users = this.load('busgo_users', {});
        return users[email] || null;
    },
    
    saveSession(user) {
        this.save('currentUser', user);
        this.save('sessionToken', 'token_' + Date.now());
    },
    
    clearSession() {
        this.remove('currentUser');
        this.remove('sessionToken');
    },
    
    remove(key) {
        localStorage.removeItem(key);
    },
    
    saveUserTickets(email, tickets) {
        const allTickets = this.load('user_tickets', {});
        allTickets[email] = tickets;
        this.save('user_tickets', allTickets);
    },
    
    getUserTickets(email) {
        const allTickets = this.load('user_tickets', {});
        return allTickets[email] || { upcoming: [], history: [] };
    },
    
    saveReviews(reviews) {
        this.save('busgo_reviews', reviews);
    },
    
    addReview(review) {
        const reviews = this.load('busgo_reviews', []);
        reviews.push(review);
        this.save('busgo_reviews', reviews);
        AppState.data.reviews = reviews;
        return review;
    }
};

// ==================== УСТАНОВКА ДАТ ====================
function setDates() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    AppState.search.departDate = `${year}-${month}-${day}`;
    
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const nextYear = nextWeek.getFullYear();
    const nextMonth = String(nextWeek.getMonth() + 1).padStart(2, '0');
    const nextDay = String(nextWeek.getDate()).padStart(2, '0');
    AppState.search.returnDate = `${nextYear}-${nextMonth}-${nextDay}`;
    
    const departInput = document.getElementById('departDate');
    const returnInput = document.getElementById('returnDate');
    if (departInput) departInput.value = AppState.search.departDate;
    if (returnInput) returnInput.value = AppState.search.returnDate;
}

// ==================== БОНУСЫ ====================
const BonusManager = {
    addBonusTransaction(userEmail, type, amount, description) {
        const users = Storage.load('busgo_users', {});
        const user = users[userEmail];
        
        if (!user) return false;
        
        if (!user.bonusHistory) {
            user.bonusHistory = [];
        }
        
        const transaction = {
            id: 'bonus_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            type: type,
            amount: amount,
            description: description,
            date: new Date().toISOString(),
            balance: user.bonus || 0
        };
        
        user.bonusHistory.unshift(transaction);
        
        if (type === 'plus') {
            user.bonus = (user.bonus || 0) + amount;
        } else if (type === 'minus') {
            user.bonus = Math.max(0, (user.bonus || 0) - amount);
        }
        
        users[userEmail] = user;
        Storage.save('busgo_users', users);
        
        if (AppState.auth.currentUser && AppState.auth.currentUser.email === userEmail) {
            AppState.auth.currentUser.bonus = user.bonus;
            AppState.auth.currentUser.bonusHistory = user.bonusHistory;
            Auth.updateUI();
        }
        
        return true;
    },
    
    getUserBonusHistory(email) {
        const users = Storage.load('busgo_users', {});
        const user = users[email];
        return user?.bonusHistory || [];
    },
    
    renderBonusHistory() {
        const user = AppState.auth.currentUser;
        if (!user) return;
        
        const history = this.getUserBonusHistory(user.email);
        const container = document.getElementById('bonusHistory');
        const profileHistoryContainer = document.getElementById('bonusHistoryList');
        const lang = LanguageManager.currentLang;
        
        if (history.length === 0) {
            const emptyHtml = `<p class="empty-state">${Translations[lang]['bonus_history']} ${Translations[lang]['empty']}</p>`;
            if (container) container.innerHTML = emptyHtml;
            if (profileHistoryContainer) profileHistoryContainer.innerHTML = emptyHtml;
            return;
        }
        
        const renderItems = (items) => items.map(item => `
            <div class="bonus-history-item">
                <div class="bonus-history-icon ${item.type}">
                    <i class="fas ${item.type === 'plus' ? 'fa-plus' : 'fa-minus'}"></i>
                </div>
                <div class="bonus-history-content">
                    <div class="bonus-history-title">${item.description}</div>
                    <div class="bonus-history-date">${new Date(item.date).toLocaleString()}</div>
                </div>
                <div class="bonus-history-amount ${item.type}">
                    ${item.type === 'plus' ? '+' : '-'}${item.amount} ₸
                </div>
            </div>
        `).join('');
        
        if (container) container.innerHTML = renderItems(history);
        if (profileHistoryContainer) profileHistoryContainer.innerHTML = renderItems(history);
    }
};

// ==================== ПОДДЕРЖКА (ТОЛЬКО FAQ) ====================
const SupportManager = {
    init() {
        this.setupFaqListeners();
    },
    
    setupFaqListeners() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.removeEventListener('click', this.handleFaqClick);
            question.addEventListener('click', this.handleFaqClick);
        });
    },
    
    handleFaqClick(e) {
        const currentItem = e.currentTarget.closest('.faq-item');
        if (!currentItem) return;
        
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== currentItem && item.classList.contains('active')) {
                item.classList.remove('active');
            }
        });
        
        currentItem.classList.toggle('active');
    }
};

// ==================== АУТЕНТИФИКАЦИЯ ====================
const Auth = {
    init() {
        const user = Storage.load('currentUser');
        const token = Storage.load('sessionToken');
        if (user && token) {
            this.setUser(user);
        }
    },
    
    setUser(user) {
        AppState.auth.isAuthenticated = true;
        AppState.auth.currentUser = user;
        this.updateUI();
        
        const tickets = Storage.getUserTickets(user.email);
        AppState.data.userTickets[user.email] = tickets;
        
        Tickets.renderUserTickets();
        BonusManager.renderBonusHistory();
        
        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.disabled = false;
            btn.textContent = Translations[LanguageManager.currentLang]['buy_btn'] || 'Купить';
        });
        
        const headerUserName = document.getElementById('headerUserName');
        if (headerUserName) {
            headerUserName.textContent = user.name.split(' ')[0];
        }
        
        Render.renderTrips();
    },
    
    login(email, password) {
        const user = Storage.getUser(email);
        
        if (user && user.password === password) {
            const userData = {
                name: user.name,
                email: user.email,
                phone: user.phone || '',
                bonus: user.bonus || 500,
                trips: user.trips || 0,
                level: this.calculateLevel(user.trips || 0),
                avatar: user.avatar || null,
                bonusHistory: user.bonusHistory || []
            };
            
            this.setUser(userData);
            Storage.saveSession(userData);
            UIManager.showNotification(Translations[LanguageManager.currentLang]['welcome'] + ' ' + user.name + '!', 'success');
            
            return { success: true };
        }
        
        UIManager.showNotification(Translations[LanguageManager.currentLang]['login_error'], 'error');
        return { success: false };
    },
    
    register(userData) {
        const { name, email, password, phone } = userData;
        
        if (Storage.getUser(email)) {
            UIManager.showNotification(Translations[LanguageManager.currentLang]['user_exists'], 'error');
            return { success: false };
        }
        
        const newUser = {
            name,
            email,
            password,
            phone: phone || '',
            registered: new Date().toISOString(),
            trips: 0,
            bonus: 500,
            avatar: null,
            bonusHistory: [
                {
                    id: 'bonus_welcome',
                    type: 'plus',
                    amount: 500,
                    description: Translations[LanguageManager.currentLang]['welcome_bonus'],
                    date: new Date().toISOString(),
                    balance: 500
                }
            ]
        };
        
        Storage.saveUser(newUser);
        
        const userDataForSession = {
            name,
            email,
            phone: phone || '',
            bonus: 500,
            trips: 0,
            level: 'bronze',
            avatar: null,
            bonusHistory: newUser.bonusHistory
        };
        
        this.setUser(userDataForSession);
        Storage.saveSession(userDataForSession);
        UIManager.showNotification(Translations[LanguageManager.currentLang]['register_success'], 'success');
        
        return { success: true };
    },
    
    logout() {
        AppState.auth.isAuthenticated = false;
        AppState.auth.currentUser = null;
        Storage.clearSession();
        this.updateUI();
        UIManager.showNotification(Translations[LanguageManager.currentLang]['logout_message'], 'info');
        Tickets.renderUserTickets();
        BonusManager.renderBonusHistory();
        
        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.disabled = true;
            btn.textContent = Translations[LanguageManager.currentLang]['login'] || 'Войти';
        });
        
        const headerUserName = document.getElementById('headerUserName');
        if (headerUserName) {
            headerUserName.textContent = Translations[LanguageManager.currentLang]['login'];
        }
        
        setTimeout(() => {
            window.location.reload();
        }, 500);
    },
    
    calculateLevel(trips) {
        if (trips >= 50) return 'platinum';
        if (trips >= 20) return 'gold';
        if (trips >= 5) return 'silver';
        return 'bronze';
    },
    
    updateUI() {
        const notAuth = document.getElementById('userNotAuth');
        const auth = document.getElementById('userAuth');
        const logoutItem = document.getElementById('burgerLogoutItem');
        const headerUserName = document.getElementById('headerUserName');
        const lang = LanguageManager.currentLang;
        
        if (AppState.auth.isAuthenticated && AppState.auth.currentUser) {
            if (notAuth) notAuth.style.display = 'none';
            if (auth) {
                auth.style.display = 'flex';
                document.getElementById('burgerUserName').textContent = AppState.auth.currentUser.name;
                document.getElementById('burgerUserEmail').textContent = AppState.auth.currentUser.email;
                document.getElementById('burgerUserBonus').textContent = AppState.auth.currentUser.bonus || 0;
                
                this.updateAvatarUI('burger');
            }
            if (logoutItem) logoutItem.style.display = 'block';
            if (headerUserName) headerUserName.textContent = AppState.auth.currentUser.name.split(' ')[0];
            
            this.updateProfileUI();
        } else {
            if (notAuth) notAuth.style.display = 'flex';
            if (auth) auth.style.display = 'none';
            if (logoutItem) logoutItem.style.display = 'none';
            if (headerUserName) headerUserName.textContent = Translations[lang]['login'];
        }
    },
    
    updateProfileUI() {
        if (!AppState.auth.currentUser) return;
        
        const user = AppState.auth.currentUser;
        const lang = LanguageManager.currentLang;
        
        const profileEmail = document.getElementById('profileEmail');
        const profilePhone = document.getElementById('profilePhone');
        const profileName = document.getElementById('profileName');
        const profileEmailInput = document.getElementById('profileEmailInput');
        const profilePhoneInput = document.getElementById('profilePhoneInput');
        const profileLevel = document.getElementById('profileLevel');
        const profileBonus = document.getElementById('profileBonus');
        const profileTrips = document.getElementById('profileTrips');
        const bonusAmount = document.getElementById('bonusAmount');
        
        if (profileEmail) profileEmail.textContent = user.email;
        if (profilePhone) profilePhone.textContent = user.phone || '+7 (777) 123-45-67';
        if (profileName) profileName.value = user.name || '';
        if (profileEmailInput) profileEmailInput.value = user.email || '';
        if (profilePhoneInput) profilePhoneInput.value = user.phone || '';
        
        const levelNames = { 
            bronze: Translations[lang]['bronze_level'] || 'Бронзовый', 
            silver: Translations[lang]['silver_level'] || 'Серебряный', 
            gold: Translations[lang]['gold_level'] || 'Золотой', 
            platinum: Translations[lang]['platinum_level'] || 'Платиновый' 
        };
        if (profileLevel) profileLevel.textContent = levelNames[user.level];
        if (profileBonus) profileBonus.textContent = user.bonus || 0;
        if (profileTrips) profileTrips.textContent = user.trips || 0;
        if (bonusAmount) bonusAmount.textContent = (user.bonus || 0) + ' ₸';
        
        this.updateAvatarUI('profile');
        this.updateLevelProgress();
        
        BonusManager.renderBonusHistory();
    },
    
    updateAvatarUI(location) {
        const user = AppState.auth.currentUser;
        if (!user) return;
        
        if (location === 'burger' || location === 'both') {
            const burgerImg = document.querySelector('#burgerAvatar img');
            const burgerIcon = document.getElementById('burgerAvatarIcon');
            
            if (burgerImg && burgerIcon) {
                if (user.avatar) {
                    burgerImg.src = user.avatar;
                    burgerImg.style.display = 'block';
                    burgerIcon.style.display = 'none';
                } else {
                    burgerImg.style.display = 'none';
                    burgerIcon.style.display = 'block';
                }
            }
        }
        
        if (location === 'profile' || location === 'both') {
            const profileImg = document.getElementById('profileAvatarImg');
            const profileIcon = document.getElementById('profileAvatarIcon');
            
            if (profileImg && profileIcon) {
                if (user.avatar) {
                    profileImg.src = user.avatar;
                    profileImg.style.display = 'block';
                    profileIcon.style.display = 'none';
                } else {
                    profileImg.style.display = 'none';
                    profileIcon.style.display = 'block';
                }
            }
        }
    },
    
    updateLevelProgress() {
        const user = AppState.auth.currentUser;
        if (!user) return;
        
        const lang = LanguageManager.currentLang;
        const trips = user.trips || 0;
        let progress = 0;
        let pointsToNext = 0;
        let nextLevel = '';
        
        if (trips < 5) {
            progress = (trips / 5) * 100;
            pointsToNext = 5 - trips;
            nextLevel = Translations[lang]['silver_level'] || 'Серебряный';
        } else if (trips < 20) {
            progress = ((trips - 5) / 15) * 100;
            pointsToNext = 20 - trips;
            nextLevel = Translations[lang]['gold_level'] || 'Золотой';
        } else if (trips < 50) {
            progress = ((trips - 20) / 30) * 100;
            pointsToNext = 50 - trips;
            nextLevel = Translations[lang]['platinum_level'] || 'Платиновый';
        } else {
            progress = 100;
            pointsToNext = 0;
            nextLevel = Translations[lang]['max_level'] || 'максимальный';
        }
        
        const profileProgress = document.getElementById('profileProgress');
        const profilePoints = document.getElementById('profilePoints');
        const bonusNextLevel = document.getElementById('bonusNextLevel');
        
        if (profileProgress) profileProgress.style.width = progress + '%';
        if (profilePoints) profilePoints.textContent = pointsToNext;
        if (bonusNextLevel) {
            bonusNextLevel.textContent = pointsToNext > 0 ? 
                `${pointsToNext} ${Translations[lang]['trips_to_next']} ${nextLevel}` : 
                Translations[lang]['max_level_reached'];
        }
    },
    
    updateAvatar(file) {
        const user = AppState.auth.currentUser;
        if (!user) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            user.avatar = e.target.result;
            this.updateAvatarUI('both');
            
            const users = Storage.load('busgo_users', {});
            if (users[user.email]) {
                users[user.email].avatar = e.target.result;
                Storage.save('busgo_users', users);
            }
            
            Storage.saveSession(user);
            UIManager.showNotification(Translations[LanguageManager.currentLang]['avatar_updated'], 'success');
        };
        reader.readAsDataURL(file);
    }
};

// ==================== UI МЕНЕДЖЕР ====================
const UIManager = {
    showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <i class="fas ${icons[type]}"></i>
            <span>${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;
        
        document.body.appendChild(notification);
        
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, duration);
    },
    
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    },
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }
};

function closeModal(modalId) {
    UIManager.closeModal(modalId);
}

// ==================== ГЕНЕРАЦИЯ РЕЙСОВ ====================
function generateTripsForRoute(fromCity, toCity, date) {
    const trips = [];
    const numTrips = Math.floor(Math.random() * 20) + 15;
    
    for (let i = 0; i < numTrips; i++) {
        const company = COMPANIES[Math.floor(Math.random() * COMPANIES.length)];
        const busType = AppState.data.busTypes[Math.floor(Math.random() * AppState.data.busTypes.length)];
        
        const hour = Math.floor(Math.random() * 24);
        const minute = Math.floor(Math.random() * 60);
        const departureTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        
        let basePrice = 0;
        if (fromCity && toCity && fromCity.coords && toCity.coords) {
            const distance = calculateDistance(fromCity.coords, toCity.coords);
            basePrice = Math.max(1500, Math.floor(distance * 15));
            const variation = 0.8 + Math.random() * 0.7;
            basePrice = Math.floor(basePrice * variation);
        } else {
            const priceOptions = [1850, 2350, 2900, 3450, 4200, 5800, 7350, 9200, 11800, 15600, 19800, 23500, 28500, 32500, 38900];
            basePrice = priceOptions[Math.floor(Math.random() * priceOptions.length)];
        }
        
        const busTypeMultiplier = {
            'Standard': 1.0,
            'Comfort': 1.3,
            'VIP': 2.0,
            'Luxury': 2.8
        };
        
        basePrice = Math.floor(basePrice * (busTypeMultiplier[busType] || 1.0));
        basePrice = Math.round(basePrice / 50) * 50;
        basePrice = Math.max(1500, basePrice);
        
        const amenities = [];
        AMENITIES.forEach(amenity => {
            if (Math.random() > 0.3) amenities.push(amenity.id);
        });
        
        const duration = Math.floor(calculateDistance(fromCity?.coords || [43.2220, 76.8512], toCity?.coords || [51.1694, 71.4491]) / 60) + Math.floor(Math.random() * 3);
        const arrivalHour = (hour + duration) % 24;
        const arrivalTime = `${arrivalHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        
        const totalSeats = busType === 'VIP' ? 30 : (busType === 'Luxury' ? 20 : 45);
        const availableSeats = Math.floor(Math.random() * totalSeats * 0.8) + 1;
        
        trips.push({
            id: `trip-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
            from: fromCity || { name: 'Алматы', country: 'Казахстан' },
            to: toCity || { name: 'Астана', country: 'Казахстан' },
            company: company,
            busType: busType,
            departureTime: departureTime,
            departureDate: date,
            arrivalTime: arrivalTime,
            duration: duration,
            price: basePrice,
            amenities: amenities,
            totalSeats: totalSeats,
            availableSeats: availableSeats
        });
    }
    
    trips.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    return trips;
}

function calculateDistance(coords1, coords2) {
    const R = 6371;
    const dLat = (coords2[0] - coords1[0]) * Math.PI / 180;
    const dLon = (coords2[1] - coords1[1]) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(coords1[0] * Math.PI / 180) * Math.cos(coords2[0] * Math.PI / 180) * 
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

function generatePopularRoutes() {
    return [
        { from: 'Алматы', to: 'Астана', price: 8500, count: 1245 },
        { from: 'Астана', to: 'Алматы', price: 8500, count: 1198 },
        { from: 'Алматы', to: 'Шымкент', price: 5800, count: 956 },
        { from: 'Алматы', to: 'Ақтөбе', price: 12200, count: 712 },
        { from: 'Қарағанды', to: 'Астана', price: 3800, count: 834 },
        { from: 'Алматы', to: 'Павлодар', price: 9800, count: 489 },
        { from: 'Астана', to: 'Ақтөбе', price: 9100, count: 576 },
        { from: 'Алматы', to: 'Тараз', price: 4200, count: 645 },
        { from: 'Москва', to: 'Санкт-Петербург', price: 18500, count: 2345 },
        { from: 'Бишкек', to: 'Алматы', price: 6500, count: 892 }
    ];
}

// ==================== ОТЗЫВЫ ====================
const ReviewManager = {
    init() {
        this.generateSampleReviews();
        this.updateStats();
        this.renderReviews();
        this.updateCompanyFilters();
    },
    
    generateSampleReviews() {
        AppState.data.reviews = [];
        
        // База данных отзывов на трех языках
        const reviewsDatabase = [
            // Русские отзывы
            {
                lang: 'ru',
                names: [
                    'Алексей Петров', 'Ольга Козлова', 'Елена Смирнова', 'Сергей Морозов', 'Дмитрий Иванов',
                    'Татьяна Соколова', 'Андрей Волков', 'Наталья Павлова', 'Михаил Федоров', 'Ирина Николаева',
                    'Павел Степанов', 'Анна Михайлова', 'Владимир Кузнецов', 'Екатерина Попова', 'Николай Васильев'
                ],
                titles: [
                    'Отличный сервис', 'Прекрасная поездка', 'Всё понравилось', 'Рекомендую', 'Супер!',
                    'Комфортно и чисто', 'Вежливый водитель', 'Цена/качество', 'Буду ездить ещё', 'Доволен полностью'
                ],
                texts: [
                    'Очень комфортный автобус, мягкие кресла, есть розетки и wi-fi. Водитель профессионал, ехали плавно.',
                    'Понравилось обслуживание, автобус прибыл точно по расписанию. В салоне чисто, кондиционер работал отлично.',
                    'Отличная поездка! Всё на высшем уровне. Обязательно воспользуюсь услугами этой компании снова.',
                    'Хорошее соотношение цены и качества. Автобус новый, удобные сиденья, достаточно места для ног.',
                    'Всё прошло замечательно! Единственное пожелание - добавить больше розеток, но в целом всё супер.'
                ],
                pros: [
                    'Чисто, комфортно, вежливый водитель',
                    'Wi-Fi работает отлично, есть розетки',
                    'Новый автобус, удобные кресла',
                    'Приехали точно по расписанию',
                    'Кондиционер работал отлично'
                ],
                cons: [
                    'Не обнаружил',
                    'Нет',
                    'Wi-Fi работал с перебоями',
                    'Было холодно в салоне',
                    'Мало места для ног'
                ]
            },
            
            // Казахские отзывы
            {
                lang: 'kz',
                names: [
                    'Айдар Нұрланов', 'Гүлназ Серікқызы', 'Бауыржан Әбдіров', 'Айжан Мұратқызы', 'Динара Смағұлова',
                    'Ержан Қайратов', 'Меруерт Әлімқызы', 'Нұрлан Сәбитов', 'Айгүл Оспанова', 'Руслан Ермеков',
                    'Жанна Сұлтанқызы', 'Марат Ибрагимов', 'Гүлмира Ахметова', 'Ерлан Бекжанов', 'Сауле Тұрсынбаева'
                ],
                titles: [
                    'Өте жақсы сервис', 'Керемет сапар', 'Бәрі ұнады', 'Ұсынамын', 'Керемет!',
                    'Ыңғайлы әрі таза', 'Сыпайы жүргізуші', 'Баға/сапа', 'Тағы да жүремін', 'Толық қанағаттандым'
                ],
                texts: [
                    'Автобус өте ыңғайлы, жұмсақ орындықтар, розеткалар мен wi-fi бар. Жүргізуші кәсіпқой, тегіс жүрдік.',
                    'Қызмет көрсету ұнады, автобус кесте бойынша дәл келді. Салон таза, кондиционер жақсы жұмыс істеді.',
                    'Тамаша сапар! Бәрі жоғары деңгейде. Бұл компанияның қызметіне тағы да жүгінемін.',
                    'Баға мен сапа арасындағы жақсы арақатынас. Автобус жаңа, орындықтар ыңғайлы, аяққа орын жеткілікті.',
                    'Бәрі тамаша өтті! Тек розеткаларды көбейтуді ұсынар едім, бірақ жалпы бәрі керемет.'
                ],
                pros: [
                    'Таза, ыңғайлы, сыпайы жүргізуші',
                    'Wi-Fi жақсы жұмыс істейді, розеткалар бар',
                    'Жаңа автобус, ыңғайлы орындықтар',
                    'Кесте бойынша дәл келді',
                    'Кондиционер жақсы жұмыс істеді'
                ],
                cons: [
                    'Таппадым',
                    'Жоқ',
                    'Wi-Fi үзіліспен жұмыс істеді',
                    'Салонда суық болды',
                    'Аяққа орын аз'
                ]
            },
            
            // Английские отзывы
            {
                lang: 'en',
                names: [
                    'Alex Johnson', 'Maria Smith', 'John Davis', 'Sarah Wilson', 'Michael Brown',
                    'Emma Taylor', 'David Anderson', 'Lisa Martinez', 'James Thompson', 'Jennifer White',
                    'Robert Garcia', 'Patricia Lee', 'William Clark', 'Linda Lewis', 'Richard Walker'
                ],
                titles: [
                    'Excellent service', 'Great trip', 'Very satisfied', 'Highly recommended', 'Awesome!',
                    'Comfortable and clean', 'Polite driver', 'Value for money', 'Will use again', 'Fully satisfied'
                ],
                texts: [
                    'Very comfortable bus, soft seats, power outlets and wi-fi available. Professional driver, smooth ride.',
                    'Liked the service, bus arrived exactly on time. Clean interior, air conditioning worked perfectly.',
                    'Amazing trip! Everything was top notch. Will definitely use this company again.',
                    'Good value for money. New bus, comfortable seats, enough legroom.',
                    'Everything was great! Only suggestion is to add more power outlets, but overall everything was perfect.'
                ],
                pros: [
                    'Clean, comfortable, polite driver',
                    'Wi-Fi works great, power outlets available',
                    'New bus, comfortable seats',
                    'Arrived exactly on time',
                    'Air conditioning worked perfectly'
                ],
                cons: [
                    'None found',
                    'No',
                    'Wi-Fi was intermittent',
                    'It was cold inside',
                    'Not enough legroom'
                ]
            }
        ];
        
        const companies = ['busline', 'ecobus', 'express', 'skyway', 'transvip', 'kaztour', 'asiabus', 'sapsan', 'talgo'];
        const companyNames = {
            'busline': 'BusLine', 'ecobus': 'EcoBus', 'express': 'Express', 
            'skyway': 'SkyWay', 'transvip': 'TransVIP', 'kaztour': 'KazTour',
            'asiabus': 'AsiaBus', 'sapsan': 'Sapsan', 'talgo': 'Talgo'
        };
        
        // Генерируем отзывы для каждого языка
        for (let langIndex = 0; langIndex < reviewsDatabase.length; langIndex++) {
            const langData = reviewsDatabase[langIndex];
            
            // Создаем по 15 отзывов для каждого языка (всего 45)
            for (let i = 0; i < 15; i++) {
                const company = companies[Math.floor(Math.random() * companies.length)];
                
                // Случайный рейтинг от 3 до 5 с правильным распределением
                const ratingRandom = Math.random();
                let rating;
                if (ratingRandom < 0.6) rating = 5;        // 60% - 5 звезд
                else if (ratingRandom < 0.85) rating = 4;  // 25% - 4 звезды
                else rating = 3;                            // 15% - 3 звезды
                
                // Выбираем случайные данные из базы для этого языка
                const name = langData.names[Math.floor(Math.random() * langData.names.length)];
                const title = langData.titles[Math.floor(Math.random() * langData.titles.length)];
                const text = langData.texts[Math.floor(Math.random() * langData.texts.length)];
                const pros = langData.pros[Math.floor(Math.random() * langData.pros.length)];
                
                // Для минусов: если рейтинг 5, то скорее всего минусов нет
                let cons;
                if (rating === 5) {
                    cons = Math.random() < 0.7 ? langData.cons[0] : langData.cons[1]; // "Не обнаружил" или "Нет"
                } else {
                    cons = langData.cons[Math.floor(Math.random() * langData.cons.length)];
                }
                
                // Создаем отзыв
                const review = {
                    id: `review_${langIndex}_${i}_${Date.now()}`,
                    user: name,
                    userAvatar: null,
                    company: company,
                    companyName: companyNames[company],
                    rating: rating,
                    title: title,
                    text: text,
                    pros: pros,
                    cons: cons,
                    date: new Date(Date.now() - Math.floor(Math.random() * 180) * 86400000).toISOString(), // до 180 дней назад
                    verified: Math.random() < 0.9, // 90% отзывов подтвержденные
                    lang: langData.lang // Сохраняем язык отзыва
                };
                
                AppState.data.reviews.push(review);
            }
        }
        
        // Добавляем несколько смешанных отзывов для разнообразия
        this.addMixedReviews(companies, companyNames);
        
        // Перемешиваем отзывы, чтобы они были в случайном порядке
        AppState.data.reviews = this.shuffleArray(AppState.data.reviews);
    },
    
    // Добавляет отзывы с более разнообразным содержанием
    addMixedReviews(companies, companyNames) {
        const mixedReviews = [
            {
                lang: 'ru',
                user: 'Иван Петров',
                title: 'Долго ехали, но комфортно',
                text: 'Дорога заняла больше времени, чем ожидал, но автобус комфортный, водитель опытный. Сделали дополнительную остановку для отдыха.',
                pros: 'Комфортный автобус, вежливый водитель',
                cons: 'Немного опоздали',
                rating: 4
            },
            {
                lang: 'kz',
                user: 'Айнура Серікбаева',
                title: 'Жүргізушіге ерекше рахмет',
                text: 'Жүргізуші өте мұқият және сыпайы болды. Балалармен саяхаттауға өте ыңғайлы. Тазалық тамаша!',
                pros: 'Таза, балаларға ыңғайлы',
                cons: 'Жоқ',
                rating: 5
            },
            {
                lang: 'en',
                user: 'Thomas Brown',
                title: 'Good experience overall',
                text: 'The bus was modern and clean. WiFi worked most of the time. Would recommend for budget travel.',
                pros: 'Clean, modern, good value',
                cons: 'WiFi could be better',
                rating: 4
            },
            {
                lang: 'ru',
                user: 'Светлана Морозова',
                title: 'Приятно удивлена',
                text: 'Ожидала худшего, но сервис оказался на высоте! Автобус новый, кондиционер работал, водитель аккуратный.',
                pros: 'Новый автобус, приятный персонал',
                cons: 'Не обнаружила',
                rating: 5
            },
            {
                lang: 'kz',
                user: 'Бақытжан Омаров',
                title: 'Орташа деңгей',
                text: 'Автобус ескілеу, бірақ жүргізуші жақсы. Бағасына сай. Тағы жүрер ме екенмін, білмеймін.',
                pros: 'Жүргізуші жақсы',
                cons: 'Автобус ескі',
                rating: 3
            }
        ];
        
        mixedReviews.forEach((review, index) => {
            const company = companies[Math.floor(Math.random() * companies.length)];
            AppState.data.reviews.push({
                id: `mixed_review_${index}_${Date.now()}`,
                user: review.user,
                userAvatar: null,
                company: company,
                companyName: companyNames[company],
                rating: review.rating,
                title: review.title,
                text: review.text,
                pros: review.pros,
                cons: review.cons,
                date: new Date(Date.now() - Math.floor(Math.random() * 90) * 86400000).toISOString(),
                verified: true,
                lang: review.lang
            });
        });
    },
    
    // Перемешивает массив (алгоритм Фишера-Йейтса)
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    },
    
    updateStats() {
        const reviews = AppState.data.reviews;
        const avgRating = reviews.length > 0 
            ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
            : '4.5';
        
        const companiesCount = new Set(reviews.map(r => r.company)).size;
        const lang = LanguageManager.currentLang;
        
        const avgRatingEl = document.getElementById('avgRating');
        const avgStarsEl = document.getElementById('avgStars');
        const totalReviewsEl = document.getElementById('totalReviews');
        const companiesCountEl = document.getElementById('companiesCount');
        
        if (avgRatingEl) avgRatingEl.textContent = avgRating;
        if (avgStarsEl) {
            const rating = parseFloat(avgRating);
            const fullStars = Math.floor(rating);
            const halfStar = rating % 1 >= 0.5 ? 1 : 0;
            avgStarsEl.textContent = '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(5 - fullStars - halfStar);
        }
        if (totalReviewsEl) totalReviewsEl.textContent = '543';
        if (companiesCountEl) companiesCountEl.textContent = companiesCount;
    },
    
    updateCompanyFilters() {
        const lang = LanguageManager.currentLang;
        const companyFilter = document.getElementById('reviewCompanyFilter');
        const reviewCompany = document.getElementById('reviewCompany');
        
        if (companyFilter) {
            const options = [`<option value="all">${Translations[lang]['allCompanies']}</option>`];
            COMPANIES.forEach(c => {
                options.push(`<option value="${c.id}">${c.name}</option>`);
            });
            companyFilter.innerHTML = options.join('');
        }
        
        if (reviewCompany) {
            const options = [`<option value="">${Translations[lang]['selectCompany']}</option>`];
            COMPANIES.forEach(c => {
                options.push(`<option value="${c.id}">${c.name}</option>`);
            });
            reviewCompany.innerHTML = options.join('');
        }
    },
    
    getFilteredReviews() {
        let reviews = [...AppState.data.reviews];
        
        const companyFilter = document.getElementById('reviewCompanyFilter')?.value || 'all';
        const ratingFilter = document.getElementById('reviewRatingFilter')?.value || 'all';
        const sortFilter = document.getElementById('reviewSort')?.value || 'newest';
        
        if (companyFilter !== 'all') {
            reviews = reviews.filter(r => r.company === companyFilter);
        }
        
        if (ratingFilter !== 'all') {
            const minRating = parseInt(ratingFilter);
            reviews = reviews.filter(r => r.rating >= minRating);
        }
        
        reviews.sort((a, b) => {
            switch(sortFilter) {
                case 'newest': return new Date(b.date) - new Date(a.date);
                case 'oldest': return new Date(a.date) - new Date(b.date);
                case 'highest': return b.rating - a.rating;
                case 'lowest': return a.rating - b.rating;
                default: return 0;
            }
        });
        
        return reviews;
    },
    
    renderReviews(loadMore = false) {
        const container = document.getElementById('reviewsGrid');
        if (!container) return;
        
        const filteredReviews = this.getFilteredReviews();
        const totalReviews = filteredReviews.length;
        const lang = LanguageManager.currentLang;
        
        if (!loadMore) {
            AppState.ui.reviewsPage = 1;
        }
        
        const start = 0;
        const end = AppState.ui.reviewsPage * AppState.ui.reviewsPerPage;
        const paginatedReviews = filteredReviews.slice(start, end);
        
        if (paginatedReviews.length === 0) {
            container.innerHTML = `<p class="empty-state">${Translations[lang]['no_results']}</p>`;
        } else {
            container.innerHTML = paginatedReviews.map(review => this.renderReviewCard(review)).join('');
        }
        
        const loadMoreBtn = document.getElementById('loadMoreReviews');
        if (loadMoreBtn) {
            loadMoreBtn.style.display = end < totalReviews ? 'block' : 'none';
        }
    },
    
    renderReviewCard(review) {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const date = new Date(review.date).toLocaleDateString();
        const lang = LanguageManager.currentLang;
        
        // Добавляем индикатор языка отзыва
        let languageBadge = '';
        if (review.lang === 'ru') {
            languageBadge = '<span class="language-badge russian">🇷🇺 Русский</span>';
        } else if (review.lang === 'kz') {
            languageBadge = '<span class="language-badge kazakh">🇰🇿 Қазақша</span>';
        } else if (review.lang === 'en') {
            languageBadge = '<span class="language-badge english">🇬🇧 English</span>';
        }
        
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-user-info">
                        <div class="review-avatar">
                            ${review.user.charAt(0)}
                        </div>
                        <div>
                            <strong>${review.user}</strong>
                            ${review.verified ? `<span class="verified-badge"><i class="fas fa-check-circle"></i> ${Translations[lang]['verified_badge']}</span>` : ''}
                        </div>
                    </div>
                    <span class="review-date">${date}</span>
                </div>
                
                <div class="review-rating">${stars}</div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span class="review-company">${review.companyName}</span>
                    ${languageBadge}
                </div>
                
                <h4 class="review-title">${review.title}</h4>
                <p class="review-text">${review.text}</p>
                
                ${review.pros ? `
                    <div class="review-pros">
                        <i class="fas fa-plus-circle"></i> ${review.pros}
                    </div>
                ` : ''}
                
                ${review.cons && review.cons.toLowerCase() !== 'нет' && review.cons.toLowerCase() !== 'жоқ' && review.cons.toLowerCase() !== 'no' && review.cons !== 'None found' ? `
                    <div class="review-cons">
                        <i class="fas fa-minus-circle"></i> ${review.cons}
                    </div>
                ` : ''}
            </div>
        `;
    },
    
    loadMoreReviews() {
        AppState.ui.reviewsPage++;
        this.renderReviews(true);
    },
    
    openReviewModal() {
        const user = AppState.auth.currentUser;
        const lang = LanguageManager.currentLang;
        
        if (!user) {
            UIManager.showNotification(Translations[lang]['login_to_see'], 'warning');
            UIManager.showModal('authModal');
            return;
        }
        
        const tickets = Storage.getUserTickets(user.email);
        const completedTickets = tickets.history || [];
        
        const tripSelect = document.getElementById('reviewTrip');
        if (tripSelect) {
            if (completedTickets.length === 0) {
                tripSelect.innerHTML = `<option value="">${Translations[lang]['no_past_trips']}</option>`;
            } else {
                let options = `<option value="">${Translations[lang]['selectTrip']}</option>`;
                completedTickets.forEach(ticket => {
                    options += `<option value="${ticket.id}">${ticket.from.name} → ${ticket.to.name} (${ticket.departureDate})</option>`;
                });
                tripSelect.innerHTML = options;
            }
        }
        
        UIManager.showModal('reviewModal');
    },
    
    submitReview(formData) {
        const user = AppState.auth.currentUser;
        if (!user) return false;
        
        const company = COMPANIES.find(c => c.id === formData.company);
        
        const review = {
            id: 'review_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            user: user.name,
            userAvatar: user.avatar || null,
            company: formData.company,
            companyName: company ? company.name : formData.company,
            rating: parseInt(formData.rating),
            title: formData.title,
            text: formData.text,
            pros: formData.pros || '',
            cons: formData.cons || '',
            date: new Date().toISOString(),
            verified: true,
            tripId: formData.tripId,
            lang: 'ru' // По умолчанию новые отзывы на русском (можно изменить)
        };
        
        Storage.addReview(review);
        this.updateStats();
        this.renderReviews();
        
        BonusManager.addBonusTransaction(
            user.email,
            'plus',
            50,
            Translations[LanguageManager.currentLang]['bonus_for_review']
        );
        
        return true;
    }
};

// ==================== РЕНДЕРИНГ ====================
const Render = {
    renderTrips() {
        const container = document.getElementById('tripsList');
        if (!container) return;
        
        const sortBy = document.getElementById('sortTrips')?.value || 'time-asc';
        
        this.sortTrips(AppState.data.filteredTrips, sortBy);
        
        const start = (AppState.ui.currentPageNum - 1) * AppState.ui.itemsPerPage;
        const end = start + AppState.ui.itemsPerPage;
        const paginatedTrips = AppState.data.filteredTrips.slice(start, end);
        const lang = LanguageManager.currentLang;
        
        if (paginatedTrips.length === 0) {
            container.innerHTML = `<p style="text-align: center; padding: 2rem;">${Translations[lang]['no_results']}</p>`;
            this.renderPagination(0);
            return;
        }
        
        container.innerHTML = paginatedTrips.map(trip => this.renderTripCard(trip)).join('');
        
        this.renderPagination(AppState.data.filteredTrips.length);
        
        const tripsCount = document.getElementById('tripsCount');
        if (tripsCount) tripsCount.textContent = AppState.data.filteredTrips.length;
    },
    
    renderTripCard(trip) {
        const lang = LanguageManager.currentLang;
        const isAuth = AppState.auth.isAuthenticated;
        
        return `
            <div class="trip-card" data-trip-id="${trip.id}">
                <div class="trip-info">
                    <div class="trip-time">
                        <div class="departure-time">${trip.departureTime}</div>
                        <div>→ ${trip.arrivalTime}</div>
                        <small>${trip.duration} ${Translations[lang]['hours']}</small>
                    </div>
                    
                    <div class="trip-route">
                        <div><strong>${trip.from.name || trip.from}</strong> → <strong>${trip.to.name || trip.to}</strong></div>
                        <small>${trip.departureDate}</small>
                    </div>
                    
                    <div class="trip-company">
                        <div>${trip.company.name}</div>
                        <small>${trip.busType}</small>
                    </div>
                    
                    <div class="trip-amenities">
                        ${trip.amenities.map(a => {
                            const amenity = AMENITIES.find(am => am.id === a);
                            return amenity ? `<i class="fas ${amenity.icon}" title="${amenity.name}"></i>` : '';
                        }).join('')}
                    </div>
                </div>
                
                <div class="trip-price-block">
                    <div class="current-price">${trip.price.toLocaleString()} ₸</div>
                    <small>${trip.availableSeats} ${Translations[lang]['seats']}</small>
                    <button class="buy-btn" onclick="openPurchaseModal('${trip.id}')" 
                            ${!isAuth ? 'disabled' : ''}>
                        ${isAuth ? Translations[lang]['buy_btn'] : Translations[lang]['login']}
                    </button>
                </div>
            </div>
        `;
    },
    
    sortTrips(trips, sortBy) {
        trips.sort((a, b) => {
            switch(sortBy) {
                case 'time-asc':
                    return a.departureTime.localeCompare(b.departureTime);
                case 'time-desc':
                    return b.departureTime.localeCompare(a.departureTime);
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                default:
                    return 0;
            }
        });
    },
    
    renderPagination(total) {
        const container = document.getElementById('pagination');
        if (!container) return;
        
        const totalPages = Math.ceil(total / AppState.ui.itemsPerPage);
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        
        let html = '';
        
        if (AppState.ui.currentPageNum > 1) {
            html += `<button class="page-btn" data-page="${AppState.ui.currentPageNum - 1}"><i class="fas fa-chevron-left"></i></button>`;
        }
        
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= AppState.ui.currentPageNum - 2 && i <= AppState.ui.currentPageNum + 2)) {
                html += `<button class="page-btn ${i === AppState.ui.currentPageNum ? 'active' : ''}" data-page="${i}">${i}</button>`;
            }
        }
        
        if (AppState.ui.currentPageNum < totalPages) {
            html += `<button class="page-btn" data-page="${AppState.ui.currentPageNum + 1}"><i class="fas fa-chevron-right"></i></button>`;
        }
        
        container.innerHTML = html;
        
        container.querySelectorAll('.page-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const page = parseInt(btn.dataset.page);
                if (!isNaN(page)) {
                    AppState.ui.currentPageNum = page;
                    Render.renderTrips();
                }
            });
        });
    },
    
    renderPopularRoutes() {
        const container = document.getElementById('popularRoutes');
        if (!container) return;
        
        const lang = LanguageManager.currentLang;
        
        container.innerHTML = AppState.data.popularRoutes.map(route => `
            <div class="popular-card" onclick="searchPopularRoute('${route.from}', '${route.to}')">
                <i class="fas fa-route"></i>
                <div class="popular-route">${route.from} → ${route.to}</div>
                <div class="popular-price">${Translations[lang]['from']} ${route.price.toLocaleString()} ₸</div>
                <div class="popular-count">${route.count} ${Translations[lang]['trips']}</div>
            </div>
        `).join('');
    }
};

// ==================== КАРТА ====================
const MapManager = {
    init() {
        if (!document.getElementById('map')) return;
        
        AppState.ui.map = L.map('map', {
            center: [48.0, 68.0],
            zoom: 5,
            zoomControl: false
        });
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap'
        }).addTo(AppState.ui.map);
        
        L.control.zoom({ position: 'topright' }).addTo(AppState.ui.map);
        
        this.drawRoute(AppState.search.fromCoords, AppState.search.toCoords);
    },
    
    drawRoute(fromCoords, toCoords) {
        if (!AppState.ui.map) return;
        
        if (AppState.ui.routingControl) {
            AppState.ui.map.removeControl(AppState.ui.routingControl);
        }
        
        if (typeof L.Routing !== 'undefined' && L.Routing.control) {
            AppState.ui.routingControl = L.Routing.control({
                waypoints: [
                    L.latLng(fromCoords[0], fromCoords[1]),
                    L.latLng(toCoords[0], toCoords[1])
                ],
                routeWhileDragging: true,
                showAlternatives: true,
                fitSelectedRoutes: true,
                lineOptions: {
                    styles: [{ color: '#2563eb', opacity: 0.8, weight: 5 }]
                }
            }).addTo(AppState.ui.map);
        }
        
        this.updateDistance(fromCoords, toCoords);
    },
    
    updateDistance(fromCoords, toCoords) {
        const distance = calculateDistance(fromCoords, toCoords);
        const routeDistance = document.getElementById('routeDistance');
        const lang = LanguageManager.currentLang;
        
        if (routeDistance) {
            routeDistance.innerHTML = `<span>${Translations[lang]['distance']}</span>: ${Math.round(distance)} км`;
        }
    },
    
    reset() {
        if (AppState.ui.map) {
            AppState.ui.map.setView([48.0, 68.0], 5);
        }
    }
};

// ==================== ПОИСК ====================
const Search = {
    initAutocomplete() {
        const fromInput = document.getElementById('fromLocation');
        const toInput = document.getElementById('toLocation');
        const fromSuggestions = document.getElementById('fromSuggestions');
        const toSuggestions = document.getElementById('toSuggestions');
        
        if (fromInput) {
            fromInput.addEventListener('input', () => {
                const query = fromInput.value.toLowerCase();
                if (query.length < 2) {
                    fromSuggestions.classList.remove('active');
                    return;
                }
                
                const matches = CITIES.filter(city => 
                    city.name.toLowerCase().includes(query) || 
                    city.country.toLowerCase().includes(query)
                ).slice(0, 5);
                
                if (matches.length > 0) {
                    fromSuggestions.innerHTML = matches.map(city => 
                        `<div class="suggestion-item" data-city='${JSON.stringify(city)}'>
                            <span class="city-name">${city.name}</span>
                            <span class="country-name">${city.country}</span>
                        </div>`
                    ).join('');
                    fromSuggestions.classList.add('active');
                } else {
                    fromSuggestions.classList.remove('active');
                }
            });
        }
        
        if (toInput) {
            toInput.addEventListener('input', () => {
                const query = toInput.value.toLowerCase();
                if (query.length < 2) {
                    toSuggestions.classList.remove('active');
                    return;
                }
                
                const matches = CITIES.filter(city => 
                    city.name.toLowerCase().includes(query) ||
                    city.country.toLowerCase().includes(query)
                ).slice(0, 5);
                
                if (matches.length > 0) {
                    toSuggestions.innerHTML = matches.map(city => 
                        `<div class="suggestion-item" data-city='${JSON.stringify(city)}'>
                            <span class="city-name">${city.name}</span>
                            <span class="country-name">${city.country}</span>
                        </div>`
                    ).join('');
                    toSuggestions.classList.add('active');
                } else {
                    toSuggestions.classList.remove('active');
                }
            });
        }
        
        if (fromSuggestions) {
            fromSuggestions.addEventListener('click', (e) => {
                const item = e.target.closest('.suggestion-item');
                if (item) {
                    const city = JSON.parse(item.dataset.city);
                    fromInput.value = `${city.name}, ${city.country}`;
                    fromSuggestions.classList.remove('active');
                    AppState.search.fromCoords = city.coords;
                    this.performSearch();
                }
            });
        }
        
        if (toSuggestions) {
            toSuggestions.addEventListener('click', (e) => {
                const item = e.target.closest('.suggestion-item');
                if (item) {
                    const city = JSON.parse(item.dataset.city);
                    toInput.value = `${city.name}, ${city.country}`;
                    toSuggestions.classList.remove('active');
                    AppState.search.toCoords = city.coords;
                    this.performSearch();
                }
            });
        }
        
        const departDate = document.getElementById('departDate');
        if (departDate) {
            departDate.addEventListener('change', (e) => {
                AppState.search.departDate = e.target.value;
                this.performSearch();
            });
        }
    },
    
    swapLocations() {
        const fromInput = document.getElementById('fromLocation');
        const toInput = document.getElementById('toLocation');
        
        if (fromInput && toInput) {
            [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
            [AppState.search.fromCoords, AppState.search.toCoords] = [AppState.search.toCoords, AppState.search.fromCoords];
            
            MapManager.drawRoute(AppState.search.fromCoords, AppState.search.toCoords);
            this.performSearch();
        }
    },
    
    performSearch() {
        const fromInput = document.getElementById('fromLocation');
        const toInput = document.getElementById('toLocation');
        const departDate = document.getElementById('departDate');
        
        if (!fromInput || !toInput || !departDate) return;
        
        const fromValue = fromInput.value;
        const toValue = toInput.value;
        const departValue = departDate.value;
        
        AppState.search.fromLocation = fromValue;
        AppState.search.toLocation = toValue;
        AppState.search.departDate = departValue;
        
        let fromCity = null;
        let toCity = null;
        
        for (const city of CITIES) {
            if (fromValue.includes(city.name)) fromCity = city;
            if (toValue.includes(city.name)) toCity = city;
        }
        
        if (fromCity) AppState.search.fromCoords = fromCity.coords;
        if (toCity) AppState.search.toCoords = toCity.coords;
        
        MapManager.drawRoute(AppState.search.fromCoords, AppState.search.toCoords);
        
        AppState.data.trips = generateTripsForRoute(fromCity, toCity, departValue);
        AppState.data.filteredTrips = [...AppState.data.trips];
        
        this.applyFilters();
        
        AppState.ui.currentPageNum = 1;
        Render.renderTrips();
    },
    
    applyFilters() {
        const timeFrom = document.getElementById('timeFrom');
        const timeTo = document.getElementById('timeTo');
        const priceMin = document.getElementById('priceMin');
        const priceMax = document.getElementById('priceMax');
        const companySelect = document.getElementById('filterCompany');
        
        const timeFromValue = timeFrom ? timeFrom.value : '';
        const timeToValue = timeTo ? timeTo.value : '';
        const priceMinValue = priceMin ? priceMin.value : '';
        const priceMaxValue = priceMax ? priceMax.value : '';
        const selectedCompanies = companySelect ? Array.from(companySelect.selectedOptions).map(opt => opt.value) : [];
        
        AppState.data.filteredTrips = AppState.data.trips.filter(trip => {
            if (timeFromValue && timeToValue) {
                if (trip.departureTime < timeFromValue || trip.departureTime > timeToValue) return false;
            }
            if (priceMinValue && trip.price < parseInt(priceMinValue)) return false;
            if (priceMaxValue && trip.price > parseInt(priceMaxValue)) return false;
            if (selectedCompanies.length > 0 && !selectedCompanies.includes(trip.company.id)) return false;
            return true;
        });
        
        const sortBy = document.getElementById('sortTrips')?.value || 'time-asc';
        Render.sortTrips(AppState.data.filteredTrips, sortBy);
    }
};

// ==================== БИЛЕТЫ ====================
const Tickets = {
    addTicket(trip, passengers, seats) {
        const user = AppState.auth.currentUser;
        if (!user) return null;
        
        const tickets = Storage.getUserTickets(user.email);
        const totalPrice = trip.price * seats.length;
        
        let bonusEarned = 0;
        if (AppState.purchase.paymentMethod === 'card') {
            const level = user.level || 'bronze';
            const bonusPercent = {
                'bronze': 0.01,
                'silver': 0.02,
                'gold': 0.03,
                'platinum': 0.05
            }[level] || 0.01;
            
            bonusEarned = Math.floor(totalPrice * bonusPercent);
        }
        
        const ticket = {
            id: 'ticket_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            tripId: trip.id,
            from: trip.from,
            to: trip.to,
            company: trip.company,
            departureDate: trip.departureDate,
            departureTime: trip.departureTime,
            arrivalTime: trip.arrivalTime,
            duration: trip.duration,
            busType: trip.busType,
            passengers: passengers,
            seats: seats,
            price: totalPrice,
            pricePerSeat: trip.price,
            purchaseDate: new Date().toISOString(),
            status: 'upcoming',
            paymentMethod: AppState.purchase.paymentMethod,
            qrData: `GloBus:${trip.from.name}-${trip.to.name}-${trip.departureDate}-${trip.departureTime}-Места:${seats.join(',')}`
        };
        
        tickets.upcoming.push(ticket);
        
        user.trips = (user.trips || 0) + passengers.length;
        user.bonus = (user.bonus || 0) + bonusEarned;
        user.level = Auth.calculateLevel(user.trips);
        
        if (bonusEarned > 0) {
            BonusManager.addBonusTransaction(
                user.email,
                'plus',
                bonusEarned,
                `Начисление бонусов за поездку ${trip.from.name} → ${trip.to.name}`
            );
        }
        
        Storage.saveUserTickets(user.email, tickets);
        Storage.saveSession(user);
        
        Auth.updateProfileUI();
        this.renderUserTickets();
        
        const earnedBonus = document.getElementById('earnedBonus');
        if (earnedBonus) earnedBonus.textContent = bonusEarned;
        
        return ticket;
    },
    
    renderUserTickets() {
        const user = AppState.auth.currentUser;
        const lang = LanguageManager.currentLang;
        
        if (!user) {
            this.showEmptyStates();
            return;
        }
        
        const tickets = Storage.getUserTickets(user.email);
        
        const upcomingContainer = document.getElementById('upcomingTickets');
        if (upcomingContainer) {
            if (tickets.upcoming && tickets.upcoming.length > 0) {
                upcomingContainer.innerHTML = tickets.upcoming.map(ticket => 
                    this.renderTicketCard(ticket, 'upcoming')).join('');
            } else {
                upcomingContainer.innerHTML = `<p class="empty-state">${Translations[lang]['no_upcoming_trips']}</p>`;
            }
        }
        
        const historyContainer = document.getElementById('historyTickets');
        if (historyContainer) {
            if (tickets.history && tickets.history.length > 0) {
                historyContainer.innerHTML = tickets.history.map(ticket => 
                    this.renderTicketCard(ticket, 'history')).join('');
            } else {
                historyContainer.innerHTML = `<p class="empty-state">${Translations[lang]['no_past_trips']}</p>`;
            }
        }
        
        this.renderTimeline(tickets);
        this.attachTicketClickHandlers();
    },
    
    renderTicketCard(ticket, type) {
        const lang = LanguageManager.currentLang;
        const statusClass = type === 'upcoming' ? 'status-upcoming' : 'status-completed';
        const statusText = type === 'upcoming' ? Translations[lang]['status_upcoming'] : Translations[lang]['status_completed'];
        
        return `
            <div class="ticket-item ${type}" data-ticket-id="${ticket.id}">
                <div class="ticket-info">
                    <h4>${ticket.from.name} → ${ticket.to.name}</h4>
                    <div class="ticket-route">${ticket.company.name} • ${ticket.busType}</div>
                    <div class="ticket-meta">
                        <span><i class="fas fa-clock"></i> ${ticket.departureDate} ${ticket.departureTime}</span>
                        <span><i class="fas fa-chair"></i> ${Translations[lang]['seats']}: ${ticket.seats.join(', ')}</span>
                        <span><i class="fas fa-users"></i> ${ticket.passengers.length} ${Translations[lang]['pass_short']}</span>
                    </div>
                </div>
                <span class="ticket-status ${statusClass}">${statusText}</span>
            </div>
        `;
    },
    
    renderTimeline(tickets) {
        const timeline = document.getElementById('tripsTimeline');
        if (!timeline) return;
        
        const allTickets = [...(tickets.upcoming || []), ...(tickets.history || [])];
        const lang = LanguageManager.currentLang;
        
        if (allTickets.length === 0) {
            timeline.innerHTML = `<p class="empty-state">${Translations[lang]['noTrips']}</p>`;
            return;
        }
        
        allTickets.sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));
        
        timeline.innerHTML = allTickets.map(ticket => {
            const status = ticket.status === 'upcoming' ? Translations[lang]['status_upcoming'] : Translations[lang]['status_completed'];
            const statusClass = ticket.status === 'upcoming' ? 'upcoming' : 'completed';
            
            return `
                <div class="timeline-item ${statusClass}" data-ticket-id="${ticket.id}">
                    <div class="timeline-icon">
                        <i class="fas fa-bus"></i>
                    </div>
                    <div class="timeline-content">
                        <div class="timeline-header">
                            <span class="timeline-title">${ticket.from.name} → ${ticket.to.name}</span>
                            <span class="timeline-status status-${statusClass}">${status}</span>
                        </div>
                        <div class="timeline-details">
                            <span><i class="fas fa-calendar"></i> ${ticket.departureDate}</span>
                            <span><i class="fas fa-clock"></i> ${ticket.departureTime}</span>
                        </div>
                        <div class="timeline-price">${ticket.price.toLocaleString()} ₸</div>
                    </div>
                </div>
            `;
        }).join('');
        
        const totalTrips = allTickets.length;
        const totalHours = allTickets.reduce((sum, t) => sum + (t.duration || 0), 0);
        const totalSpent = allTickets.reduce((sum, t) => sum + t.price, 0);
        
        const totalTripsStat = document.getElementById('totalTripsStat');
        const totalHoursStat = document.getElementById('totalHoursStat');
        const totalSpentStat = document.getElementById('totalSpentStat');
        
        if (totalTripsStat) totalTripsStat.textContent = totalTrips;
        if (totalHoursStat) totalHoursStat.textContent = totalHours + ' ' + Translations[lang]['hours'];
        if (totalSpentStat) totalSpentStat.textContent = totalSpent.toLocaleString() + ' ₸';
        
        this.attachTicketClickHandlers();
    },
    
    attachTicketClickHandlers() {
        document.querySelectorAll('.ticket-item, .timeline-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const ticketId = item.dataset.ticketId;
                if (ticketId) {
                    this.showTicketDetails(ticketId);
                }
            });
        });
    },
    
    showTicketDetails(ticketId) {
        const user = AppState.auth.currentUser;
        const lang = LanguageManager.currentLang;
        
        if (!user) return;
        
        const tickets = Storage.getUserTickets(user.email);
        const allTickets = [...(tickets.upcoming || []), ...(tickets.history || [])];
        const ticket = allTickets.find(t => t.id === ticketId);
        
        if (!ticket) return;
        
        const content = document.getElementById('ticketDetailContent');
        const isUpcoming = ticket.status === 'upcoming';
        
        let passengersHtml = '';
        ticket.passengers.forEach((p, i) => {
            passengersHtml += `
                <div class="passenger-item">
                    <strong>${Translations[lang]['passenger_label']} ${i + 1}:</strong> ${p.lastName} ${p.firstName} ${p.middleName || ''}<br>
                    <small>${Translations[lang]['document_label']}: ${p.docNumber}</small>
                </div>
            `;
        });
        
        content.innerHTML = `
            <div class="ticket-qr" id="qrcode-container">
                <div id="qrcode" style="display: flex; justify-content: center; align-items: center; min-height: 200px;"></div>
            </div>
            
            <div class="ticket-info-grid">
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['route_label']}</span>
                    <span class="ticket-info-value">${ticket.from.name} → ${ticket.to.name}</span>
                </div>
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['date_label']}</span>
                    <span class="ticket-info-value">${ticket.departureDate}</span>
                </div>
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['time_label']}</span>
                    <span class="ticket-info-value">${ticket.departureTime}</span>
                </div>
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['seats_label']}</span>
                    <span class="ticket-info-value">${ticket.seats.join(', ')}</span>
                </div>
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['carrier_label']}</span>
                    <span class="ticket-info-value">${ticket.company.name}</span>
                </div>
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['bus_label']}</span>
                    <span class="ticket-info-value">${ticket.busType}</span>
                </div>
            </div>
            
            <h4>${Translations[lang]['passengers_label']}</h4>
            <div class="passenger-list">
                ${passengersHtml}
            </div>
            
            <div class="ticket-info-grid" style="margin-top: 1rem;">
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['cost_label']}</span>
                    <span class="ticket-info-value">${ticket.price.toLocaleString()} ₸</span>
                </div>
                <div class="ticket-info-item">
                    <span class="ticket-info-label">${Translations[lang]['payment_method_label']}</span>
                    <span class="ticket-info-value">${ticket.paymentMethod === 'card' ? Translations[lang]['card_payment'] : Translations[lang]['cash_payment']}</span>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            this.generateQRCode(ticket);
        }, 200);
        
        const completeBtn = document.getElementById('completeTripBtn');
        if (completeBtn) {
            completeBtn.style.display = isUpcoming ? 'block' : 'none';
            completeBtn.innerHTML = `<i class="fas fa-check-circle"></i> <span>${Translations[lang]['complete']}</span>`;
            completeBtn.onclick = () => this.completeTrip(ticket.id);
        }
        
        const printBtn = document.getElementById('printTicketBtn');
        const pdfBtn = document.getElementById('pdfTicketBtn');
        
        if (printBtn) {
            printBtn.innerHTML = `<i class="fas fa-print"></i> <span>${Translations[lang]['print']}</span>`;
            printBtn.onclick = () => this.printTicket(ticket);
        }
        if (pdfBtn) {
            pdfBtn.innerHTML = `<i class="fas fa-file-pdf"></i> PDF`;
            pdfBtn.onclick = () => this.downloadPDF(ticket);
        }
        
        UIManager.showModal('ticketModal');
    },
    
    generateQRCode(ticket) {
        const qrContainer = document.getElementById('qrcode');
        const lang = LanguageManager.currentLang;
        
        if (!qrContainer) return;
        
        qrContainer.innerHTML = '';
        
        const qrData = ticket.qrData || `GloBus\n${Translations[lang]['ticket']}: ${ticket.id}\n${Translations[lang]['route_label']}: ${ticket.from.name} → ${ticket.to.name}\n${Translations[lang]['date_label']}: ${ticket.departureDate}\n${Translations[lang]['time_label']}: ${ticket.departureTime}\n${Translations[lang]['seats_label']}: ${ticket.seats.join(', ')}`;
        
        try {
            if (typeof qrcode !== 'undefined') {
                const qr = qrcode(0, 'M');
                qr.addData(qrData);
                qr.make();
                
                const img = qr.createImgTag(5);
                qrContainer.innerHTML = img;
                
                const imgElement = qrContainer.querySelector('img');
                if (imgElement) {
                    imgElement.style.width = '200px';
                    imgElement.style.height = '200px';
                    imgElement.style.borderRadius = '8px';
                }
            } else {
                this.createFallbackQR(qrContainer, qrData);
            }
        } catch (e) {
            this.createFallbackQR(qrContainer, qrData);
        }
    },
    
    createFallbackQR(container, data) {
        const lang = LanguageManager.currentLang;
        
        container.innerHTML = `
            <div style="text-align: center; padding: 20px; background: #f8fafc; border-radius: 8px; width: 200px;">
                <p style="margin-bottom: 10px; color: #2563eb; font-weight: 600;">
                    <i class="fas fa-qrcode"></i> ${Translations[lang]['boarding_qr']}
                </p>
                <div style="background: white; padding: 10px; border: 1px solid #2563eb; border-radius: 8px; font-family: monospace; font-size: 10px; word-break: break-all;">
                    ${data}
                </div>
                <p style="margin-top: 10px; color: #64748b; font-size: 11px;">
                    ${Translations[lang]['show_qr_to_driver']}
                </p>
            </div>
        `;
    },
    
    completeTrip(ticketId) {
        const user = AppState.auth.currentUser;
        const lang = LanguageManager.currentLang;
        
        if (!user) return;
        
        const tickets = Storage.getUserTickets(user.email);
        const ticketIndex = tickets.upcoming.findIndex(t => t.id === ticketId);
        
        if (ticketIndex !== -1) {
            const ticket = tickets.upcoming[ticketIndex];
            ticket.status = 'completed';
            tickets.upcoming.splice(ticketIndex, 1);
            tickets.history.push(ticket);
            
            Storage.saveUserTickets(user.email, tickets);
            this.renderUserTickets();
            UIManager.closeModal('ticketModal');
            UIManager.showNotification(Translations[lang]['trip_completed'], 'success');
        }
    },
    
    printTicket(ticket) {
        let qrImageData = '';
        const qrContainer = document.getElementById('qrcode');
        const lang = LanguageManager.currentLang;
        
        if (qrContainer) {
            const img = qrContainer.querySelector('img');
            if (img) {
                qrImageData = img.src;
            }
        }
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>${Translations[lang]['ticket']} ${ticket.from.name} → ${ticket.to.name}</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
                        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2563eb; padding-bottom: 20px; }
                        .header h1 { color: #2563eb; margin: 0; }
                        .header h2 { color: #475569; margin: 10px 0 0; font-weight: normal; }
                        .info { margin: 20px 0; }
                        .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0; }
                        .info-item { padding: 10px; background: #f1f5f9; border-radius: 8px; }
                        .info-label { font-size: 12px; color: #64748b; display: block; margin-bottom: 5px; }
                        .info-value { font-size: 16px; font-weight: 600; color: #0f172a; }
                        .passengers { margin: 20px 0; }
                        .passenger-item { padding: 8px; border-bottom: 1px dashed #e2e8f0; }
                        .qr { text-align: center; margin: 30px 0; padding: 20px; background: #f8fafc; border-radius: 12px; }
                        .footer { text-align: center; margin-top: 30px; color: #64748b; font-size: 12px; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>GloBus</h1>
                        <h2>${Translations[lang]['electronic_ticket']}</h2>
                    </div>
                    
                    <div class="info">
                        <div class="info-grid">
                            <div class="info-item">
                                <span class="info-label">${Translations[lang]['route_label']}</span>
                                <span class="info-value">${ticket.from.name} → ${ticket.to.name}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">${Translations[lang]['date_label']}</span>
                                <span class="info-value">${ticket.departureDate}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">${Translations[lang]['time_label']}</span>
                                <span class="info-value">${ticket.departureTime}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">${Translations[lang]['seats_label']}</span>
                                <span class="info-value">${ticket.seats.join(', ')}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">${Translations[lang]['carrier_label']}</span>
                                <span class="info-value">${ticket.company.name}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">${Translations[lang]['bus_label']}</span>
                                <span class="info-value">${ticket.busType}</span>
                            </div>
                        </div>
                        
                        <h3>${Translations[lang]['passengers_label']}</h3>
                        <div class="passengers">
                            ${ticket.passengers.map((p, i) => `
                                <div class="passenger-item">
                                    <strong>${Translations[lang]['passenger_label']} ${i + 1}:</strong> ${p.lastName} ${p.firstName} ${p.middleName || ''}<br>
                                    <small>${Translations[lang]['document_label']}: ${p.docNumber}</small>
                                </div>
                            `).join('')}
                        </div>
                        
                        <div class="info-item" style="margin-top: 20px;">
                            <span class="info-label">${Translations[lang]['cost_label']}</span>
                            <span class="info-value" style="font-size: 20px; color: #059669;">${ticket.price.toLocaleString()} ₸</span>
                        </div>
                    </div>
                    
                    <div class="qr">
                        <p>${Translations[lang]['boarding_qr']}:</p>
                        ${qrImageData ? `<img src="${qrImageData}" style="width: 200px; height: 200px;">` : `<p>${Translations[lang]['boarding_qr']} ${Translations[lang]['no_results']}</p>`}
                    </div>
                    
                    <div class="footer">
                        <p>${Translations[lang]['thank_you_choice']}</p>
                        <p>${new Date().toLocaleDateString()}</p>
                    </div>
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    },
    
    downloadPDF(ticket) {
        UIManager.showNotification(Translations[LanguageManager.currentLang]['pdf_saved'], 'success');
    },
    
    showEmptyStates() {
        const lang = LanguageManager.currentLang;
        const upcomingContainer = document.getElementById('upcomingTickets');
        const historyContainer = document.getElementById('historyTickets');
        const timelineContainer = document.getElementById('tripsTimeline');
        
        if (upcomingContainer) upcomingContainer.innerHTML = `<p class="empty-state">${Translations[lang]['login_to_see']}</p>`;
        if (historyContainer) historyContainer.innerHTML = `<p class="empty-state">${Translations[lang]['login_to_see']}</p>`;
        if (timelineContainer) timelineContainer.innerHTML = `<p class="empty-state">${Translations[lang]['login_to_see']}</p>`;
    }
};

// ==================== ФУНКЦИИ ПОКУПКИ ====================
function openPurchaseModal(tripId) {
    if (!AppState.auth.isAuthenticated) {
        UIManager.showModal('authModal');
        return;
    }
    
    const trip = AppState.data.trips.find(t => t.id === tripId);
    if (!trip) return;
    
    const user = AppState.auth.currentUser;
    const availableBonus = user ? user.bonus || 0 : 0;
    
    AppState.purchase = {
        currentTrip: trip,
        selectedSeats: [],
        passengers: [],
        paymentMethod: 'card',
        currentStep: 1,
        totalSteps: 4,
        bonusAmount: 0,
        availableBonus: availableBonus
    };
    
    UIManager.showModal('purchaseModal');
    updatePurchaseStep();
}

function updatePurchaseStep() {
    const lang = LanguageManager.currentLang;
    
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === AppState.purchase.currentStep);
        const stepKey = `step${index + 1}`;
        step.textContent = Translations[lang][stepKey] || step.textContent;
    });
    
    document.querySelectorAll('.purchase-step').forEach(step => {
        step.style.display = 'none';
    });
    
    const currentStep = document.getElementById(`step${AppState.purchase.currentStep}`);
    if (currentStep) currentStep.style.display = 'block';
    
    switch(AppState.purchase.currentStep) {
        case 1:
            renderBusScheme();
            updateSelectedSum();
            break;
        case 2:
            renderPassengerForm();
            break;
        case 3:
            renderPaymentStep();
            break;
        case 4:
            renderConfirmationStep();
            break;
    }
    
    const prevBtn = document.getElementById('prevStep');
    if (prevBtn) {
        prevBtn.style.display = AppState.purchase.currentStep > 1 ? 'block' : 'none';
        prevBtn.innerHTML = `<i class="fas fa-chevron-left"></i> <span>${Translations[lang]['back'] || 'Назад'}</span>`;
    }
    
    const nextBtn = document.getElementById('nextStep');
    if (nextBtn) {
        nextBtn.innerHTML = AppState.purchase.currentStep === AppState.purchase.totalSteps ? 
            `<span>${Translations[lang]['confirm_booking'] || 'Подтвердить бронирование'}</span>` : 
            `<span>${Translations[lang]['next'] || 'Далее'}</span> <i class="fas fa-chevron-right"></i>`;
    }
    
    const stepTitles = document.querySelectorAll('.purchase-step h3');
    if (stepTitles[0]) stepTitles[0].innerHTML = `<i class="fas fa-chair"></i> <span>${Translations[lang]['selectSeats'] || 'Выберите места'}</span>`;
    if (stepTitles[1]) stepTitles[1].innerHTML = `<i class="fas fa-users"></i> <span>${Translations[lang]['passengerData'] || 'Данные пассажиров'}</span>`;
    if (stepTitles[2]) stepTitles[2].innerHTML = `<i class="fas fa-credit-card"></i> <span>${Translations[lang]['payment'] || 'Оплата'}</span>`;
    if (stepTitles[3]) stepTitles[3].innerHTML = `<i class="fas fa-check-circle"></i> <span>${Translations[lang]['confirmation'] || 'Подтверждение'}</span>`;
}

function updateSelectedSum() {
    const trip = AppState.purchase.currentTrip;
    const lang = LanguageManager.currentLang;
    
    if (!trip) return;
    
    const count = AppState.purchase.selectedSeats.length;
    const sum = trip.price * count;
    
    const selectedCount = document.getElementById('selectedCount');
    const selectedSum = document.getElementById('selectedSum');
    
    if (selectedCount) selectedCount.textContent = count;
    if (selectedSum) selectedSum.textContent = sum.toLocaleString();
    
    const selectedInfo = document.querySelector('.selected-info');
    if (selectedInfo) {
        selectedInfo.innerHTML = `<span>${Translations[lang]['selectedSeats'] || 'Выбрано мест'}</span>: <span id="selectedCount">${count}</span> • <span>${Translations[lang]['totalAmount'] || 'Сумма'}</span>: <span id="selectedSum">${sum.toLocaleString()}</span> ₸`;
    }
}

function renderBusScheme() {
    const container = document.getElementById('busScheme');
    const trip = AppState.purchase.currentTrip;
    const lang = LanguageManager.currentLang;
    
    if (!container || !trip) return;
    
    const rows = Math.ceil(trip.totalSeats / 4);
    let html = '';
    
    for (let row = 1; row <= rows; row++) {
        html += '<div class="bus-row">';
        html += `<span class="row-number">${row}</span>`;
        html += '<div class="seats">';
        
        for (let col = 1; col <= 4; col++) {
            const seatNumber = (row - 1) * 4 + col;
            if (seatNumber > trip.totalSeats) break;
            
            const isSelected = AppState.purchase.selectedSeats.includes(seatNumber);
            const isOccupied = seatNumber > trip.totalSeats - trip.availableSeats;
            const isVip = trip.busType === 'VIP' && row > rows - 2;
            
            let seatClass = 'seat free';
            if (isSelected) seatClass = 'seat selected';
            else if (isOccupied) seatClass = 'seat occupied';
            else if (isVip) seatClass = 'seat vip';
            
            html += `<div class="${seatClass}" onclick="toggleSeat(${seatNumber})" title="${Translations[lang]['seat']} ${seatNumber}">${seatNumber}</div>`;
        }
        
        html += '</div></div>';
    }
    
    container.innerHTML = html;
    
    const legendItems = document.querySelectorAll('.seat-legend .legend-item span:last-child');
    if (legendItems[0]) legendItems[0].textContent = Translations[lang]['free'] || 'Свободно';
    if (legendItems[1]) legendItems[1].textContent = Translations[lang]['selected'] || 'Выбрано';
    if (legendItems[2]) legendItems[2].textContent = Translations[lang]['occupied'] || 'Занято';
}

function toggleSeat(seatNumber) {
    const index = AppState.purchase.selectedSeats.indexOf(seatNumber);
    const lang = LanguageManager.currentLang;
    
    if (index === -1) {
        if (AppState.purchase.selectedSeats.length < 8) {
            AppState.purchase.selectedSeats.push(seatNumber);
        } else {
            UIManager.showNotification(Translations[lang]['max_seats'] || 'Можно выбрать не более 8 мест', 'warning');
        }
    } else {
        AppState.purchase.selectedSeats.splice(index, 1);
    }
    
    renderBusScheme();
    updateSelectedSum();
}

function renderPassengerForm() {
    const container = document.getElementById('passengerForm');
    const lang = LanguageManager.currentLang;
    
    if (!container) return;
    
    const passengers = AppState.purchase.passengers;
    const seats = AppState.purchase.selectedSeats;
    
    while (passengers.length < seats.length) {
        passengers.push({
            lastName: '', firstName: '', middleName: '',
            birthday: '', docNumber: '', phone: ''
        });
    }
    
    while (passengers.length > seats.length) {
        passengers.pop();
    }
    
    let html = '';
    
    passengers.forEach((passenger, index) => {
        html += `
            <div class="passenger-card">
                <h4>${Translations[lang]['passenger_label'] || 'Пассажир'} ${index + 1} — ${Translations[lang]['seat'] || 'Место'} ${seats[index]}</h4>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>${Translations[lang]['last_name'] || 'Фамилия'} *</label>
                        <input type="text" class="form-input passenger-field" data-field="lastName" data-index="${index}" value="${passenger.lastName || ''}" placeholder="${Translations[lang]['last_name'] || 'Фамилия'}">
                    </div>
                    <div class="form-group">
                        <label>${Translations[lang]['first_name'] || 'Имя'} *</label>
                        <input type="text" class="form-input passenger-field" data-field="firstName" data-index="${index}" value="${passenger.firstName || ''}" placeholder="${Translations[lang]['first_name'] || 'Имя'}">
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>${Translations[lang]['middle_name'] || 'Отчество'}</label>
                        <input type="text" class="form-input passenger-field" data-field="middleName" data-index="${index}" value="${passenger.middleName || ''}" placeholder="${Translations[lang]['middle_name'] || 'Отчество'}">
                    </div>
                    <div class="form-group">
                        <label>${Translations[lang]['birth_date'] || 'Дата рождения'} *</label>
                        <input type="date" class="form-input passenger-field" data-field="birthday" data-index="${index}" value="${passenger.birthday || ''}">
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>${Translations[lang]['document_number'] || 'Номер документа'} *</label>
                        <input type="text" class="form-input passenger-field" data-field="docNumber" data-index="${index}" value="${passenger.docNumber || ''}" placeholder="${Translations[lang]['document_number'] || 'Номер документа'}">
                    </div>
                    <div class="form-group">
                        <label>${Translations[lang]['phone'] || 'Телефон'}</label>
                        <input type="tel" class="form-input passenger-field" data-field="phone" data-index="${index}" value="${passenger.phone || ''}" placeholder="${Translations[lang]['phone'] || 'Телефон'}">
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    document.querySelectorAll('.passenger-field').forEach(input => {
        input.addEventListener('input', (e) => {
            const index = e.target.dataset.index;
            const field = e.target.dataset.field;
            AppState.purchase.passengers[index][field] = e.target.value;
        });
    });
}

function renderPaymentStep() {
    const trip = AppState.purchase.currentTrip;
    const seatsCount = AppState.purchase.selectedSeats.length;
    const basePrice = trip.price * seatsCount;
    const lang = LanguageManager.currentLang;
    
    const paymentTicketPrice = document.getElementById('paymentTicketPrice');
    const paymentTotal = document.getElementById('paymentTotal');
    const availableBonusSpan = document.getElementById('availableBonus');
    const maxBonusAmount = document.getElementById('maxBonusAmount');
    const slider = document.getElementById('bonusSlider');
    const bonusSection = document.getElementById('bonusSection');
    const cardDetails = document.getElementById('cardDetails');
    const cashInfo = document.getElementById('cashInfo');
    
    const useBonusesLabel = document.querySelector('label[for="useBonuses"]');
    if (useBonusesLabel) useBonusesLabel.textContent = Translations[lang]['useBonuses'] || 'Использовать бонусы';
    
    const cardPaymentLabel = document.querySelector('label[for="paymentCard"]');
    if (cardPaymentLabel) cardPaymentLabel.innerHTML = `<i class="fas fa-credit-card"></i> ${Translations[lang]['card_payment'] || 'Банковская карта'}`;
    
    const cashPaymentLabel = document.querySelector('label[for="paymentCash"]');
    if (cashPaymentLabel) cashPaymentLabel.innerHTML = `<i class="fas fa-money-bill-wave"></i> ${Translations[lang]['cash_payment'] || 'Наличные водителю'}`;
    
    if (paymentTicketPrice) paymentTicketPrice.textContent = basePrice.toLocaleString() + ' ₸';
    if (paymentTotal) paymentTotal.textContent = basePrice.toLocaleString() + ' ₸';
    
    const maxBonus = Math.min(AppState.purchase.availableBonus, Math.floor(basePrice * 0.3));
    if (availableBonusSpan) availableBonusSpan.textContent = AppState.purchase.availableBonus.toLocaleString();
    if (maxBonusAmount) maxBonusAmount.textContent = maxBonus.toLocaleString() + ' ₸';
    
    if (slider) {
        slider.max = maxBonus;
        slider.value = 0;
    }
    
    const paymentCard = document.getElementById('paymentCard');
    const paymentCash = document.getElementById('paymentCash');
    
    if (paymentCard) {
        paymentCard.addEventListener('change', () => {
            AppState.purchase.paymentMethod = 'card';
            if (bonusSection) bonusSection.style.display = 'block';
            if (cardDetails) cardDetails.style.display = 'block';
            if (cashInfo) cashInfo.style.display = 'none';
            updatePaymentTotal();
        });
    }
    
    if (paymentCash) {
        paymentCash.addEventListener('change', () => {
            AppState.purchase.paymentMethod = 'cash';
            AppState.purchase.bonusAmount = 0;
            if (slider) slider.value = 0;
            if (bonusSection) bonusSection.style.display = 'none';
            if (cardDetails) cardDetails.style.display = 'none';
            if (cashInfo) cashInfo.style.display = 'block';
            updatePaymentTotal();
        });
    }
    
    if (bonusSection) bonusSection.style.display = 'block';
    if (cardDetails) cardDetails.style.display = 'block';
    if (cashInfo) cashInfo.style.display = 'none';
    
    if (slider) {
        slider.addEventListener('input', (e) => {
            if (AppState.purchase.paymentMethod === 'card') {
                const value = parseInt(e.target.value);
                AppState.purchase.bonusAmount = value;
                updatePaymentTotal();
            }
        });
    }
    
    setupCardInputs();
}

function updatePaymentTotal() {
    const trip = AppState.purchase.currentTrip;
    const seatsCount = AppState.purchase.selectedSeats.length;
    const basePrice = trip.price * seatsCount;
    const finalPrice = AppState.purchase.paymentMethod === 'card' 
        ? basePrice - AppState.purchase.bonusAmount 
        : basePrice;
    
    const paymentTicketPrice = document.getElementById('paymentTicketPrice');
    const paymentBonusRow = document.getElementById('paymentBonusRow');
    const paymentBonusAmount = document.getElementById('paymentBonusAmount');
    const paymentTotal = document.getElementById('paymentTotal');
    
    if (paymentTicketPrice) paymentTicketPrice.textContent = basePrice.toLocaleString() + ' ₸';
    
    if (AppState.purchase.paymentMethod === 'card' && AppState.purchase.bonusAmount > 0) {
        if (paymentBonusRow) paymentBonusRow.style.display = 'flex';
        if (paymentBonusAmount) paymentBonusAmount.textContent = `-${AppState.purchase.bonusAmount.toLocaleString()} ₸`;
    } else {
        if (paymentBonusRow) paymentBonusRow.style.display = 'none';
    }
    
    if (paymentTotal) paymentTotal.textContent = finalPrice.toLocaleString() + ' ₸';
}

function setupCardInputs() {
    const lang = LanguageManager.currentLang;
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvv = document.getElementById('cardCvv');
    const cashInfo = document.getElementById('cashInfo');
    
    if (cardNumber) {
        cardNumber.placeholder = Translations[lang]['cardNumber'] || 'Номер карты';
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 16) value = value.slice(0, 16);
            const parts = [];
            for (let i = 0; i < value.length; i += 4) {
                parts.push(value.slice(i, i + 4));
            }
            e.target.value = parts.join(' ');
        });
    }
    
    if (cardExpiry) {
        cardExpiry.placeholder = Translations[lang]['expiry'] || 'Срок';
        cardExpiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 4) value = value.slice(0, 4);
            if (value.length > 2) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            }
            e.target.value = value;
        });
    }
    
    if (cardCvv) {
        cardCvv.placeholder = 'CVV';
        cardCvv.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }
    
    if (cashInfo) {
        cashInfo.innerHTML = `<i class="fas fa-info-circle"></i> ${Translations[lang]['cashInfo'] || 'При оплате наличными бонусы не начисляются'}`;
    }
}

function renderConfirmationStep() {
    const trip = AppState.purchase.currentTrip;
    const seats = AppState.purchase.selectedSeats;
    const passengers = AppState.purchase.passengers;
    const basePrice = trip.price * seats.length;
    const finalPrice = AppState.purchase.paymentMethod === 'card' 
        ? basePrice - AppState.purchase.bonusAmount 
        : basePrice;
    const lang = LanguageManager.currentLang;
    
    const confirmRoute = document.getElementById('confirmRoute');
    const confirmDateTime = document.getElementById('confirmDateTime');
    const confirmCompany = document.getElementById('confirmCompany');
    const confirmSeats = document.getElementById('confirmSeats');
    const confirmPassengers = document.getElementById('confirmPassengers');
    const confirmPaymentMethod = document.getElementById('confirmPaymentMethod');
    const confirmTotal = document.getElementById('confirmTotal');
    const confirmBonusEarned = document.getElementById('confirmBonusEarned');
    const bonusEarnedAmount = document.getElementById('bonusEarnedAmount');
    
    if (confirmRoute) confirmRoute.textContent = `${trip.from.name} → ${trip.to.name}`;
    if (confirmDateTime) confirmDateTime.textContent = `${trip.departureDate} ${trip.departureTime}`;
    if (confirmCompany) confirmCompany.textContent = trip.company.name;
    if (confirmSeats) confirmSeats.textContent = seats.sort((a, b) => a - b).join(', ');
    if (confirmPassengers) confirmPassengers.textContent = passengers.length;
    if (confirmPaymentMethod) {
        confirmPaymentMethod.textContent = AppState.purchase.paymentMethod === 'card' 
            ? (Translations[lang]['card_payment'] || 'Банковская карта')
            : (Translations[lang]['cash_payment'] || 'Наличные водителю');
    }
    if (confirmTotal) confirmTotal.textContent = finalPrice.toLocaleString() + ' ₸';
    
    if (AppState.purchase.paymentMethod === 'card') {
        const user = AppState.auth.currentUser;
        const level = user?.level || 'bronze';
        const bonusPercent = {
            'bronze': 0.01,
            'silver': 0.02,
            'gold': 0.03,
            'platinum': 0.05
        }[level] || 0.01;
        
        const bonusToEarn = Math.floor(basePrice * bonusPercent);
        if (confirmBonusEarned) {
            confirmBonusEarned.style.display = 'flex';
            if (bonusEarnedAmount) bonusEarnedAmount.textContent = bonusToEarn.toLocaleString() + ' ₸';
        }
    } else {
        if (confirmBonusEarned) confirmBonusEarned.style.display = 'none';
    }
    
    const agreeTermsLabel = document.querySelector('label[for="agreeTerms"]');
    if (agreeTermsLabel) {
        agreeTermsLabel.textContent = Translations[lang]['agreeTerms'] || 'Я согласен с условиями покупки';
    }
}

function selectPaymentMethod(method) {
    const paymentCard = document.getElementById('paymentCard');
    const paymentCash = document.getElementById('paymentCash');
    
    if (method === 'card' && paymentCard) {
        paymentCard.checked = true;
        const event = new Event('change', { bubbles: true });
        paymentCard.dispatchEvent(event);
    } else if (method === 'cash' && paymentCash) {
        paymentCash.checked = true;
        const event = new Event('change', { bubbles: true });
        paymentCash.dispatchEvent(event);
    }
}

// ==================== ИНИЦИАЛИЗАЦИЯ ====================
document.addEventListener('DOMContentLoaded', () => {
    AppState.data.cities = CITIES;
    AppState.data.companies = COMPANIES;
    
    setDates();
    
    const fromCity = CITIES.find(c => c.name === 'Алматы');
    const toCity = CITIES.find(c => c.name === 'Астана');
    AppState.data.trips = generateTripsForRoute(fromCity, toCity, AppState.search.departDate);
    AppState.data.filteredTrips = [...AppState.data.trips];
    
    AppState.data.popularRoutes = generatePopularRoutes();
    
    Auth.init();
    ReviewManager.init();
    SupportManager.init();
    
    setTimeout(() => MapManager.init(), 500);
    
    Render.renderTrips();
    Render.renderPopularRoutes();
    Tickets.renderUserTickets();
    
    Search.initAutocomplete();
    attachEventListeners();
    
    LanguageManager.init();
    
    const sortSelect = document.getElementById('sortTrips');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            AppState.ui.currentPageNum = 1;
            Render.renderTrips();
        });
    }
    
    const authModal = document.getElementById('authModal');
    if (authModal) {
        authModal.classList.remove('show');
    }
    
    // Вкладки авторизации
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const registerFields = document.getElementById('registerFields');
    const regConfirmField = document.getElementById('regConfirmField');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const authModalTitle = document.getElementById('authModalTitle');
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', function() {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            if (registerFields) registerFields.style.display = 'none';
            if (regConfirmField) regConfirmField.style.display = 'none';
            if (authSubmitBtn) authSubmitBtn.innerHTML = `<span>${Translations[LanguageManager.currentLang]['login']}</span>`;
            if (authModalTitle) authModalTitle.textContent = Translations[LanguageManager.currentLang]['login'];
        });
        
        registerTab.addEventListener('click', function() {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            if (registerFields) registerFields.style.display = 'block';
            if (regConfirmField) regConfirmField.style.display = 'block';
            if (authSubmitBtn) authSubmitBtn.innerHTML = `<span>${Translations[LanguageManager.currentLang]['register']}</span>`;
            if (authModalTitle) authModalTitle.textContent = Translations[LanguageManager.currentLang]['register'];
        });
    }
    
    // Форма авторизации
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('authEmail');
            const password = document.getElementById('authPassword');
            
            if (!email || !password) return;
            
            const emailValue = email.value;
            const passwordValue = password.value;
            
            const loginTab = document.getElementById('loginTab');
            const isLogin = loginTab ? loginTab.classList.contains('active') : true;
            
            if (isLogin) {
                Auth.login(emailValue, passwordValue);
                if (AppState.auth.isAuthenticated) {
                    UIManager.closeModal('authModal');
                }
            } else {
                const regName = document.getElementById('regName');
                const regPhone = document.getElementById('regPhone');
                const regConfirm = document.getElementById('regConfirm');
                
                if (!regName || !regPhone || !regConfirm) return;
                
                const name = regName.value;
                const phone = regPhone.value;
                const confirm = regConfirm.value;
                
                if (!name || !phone || !emailValue || !passwordValue || !confirm) {
                    UIManager.showNotification(Translations[LanguageManager.currentLang]['fill_required_fields'], 'error');
                    return;
                }
                
                if (passwordValue !== confirm) {
                    UIManager.showNotification(Translations[LanguageManager.currentLang]['password_mismatch'], 'error');
                    return;
                }
                
                const result = Auth.register({ name, email: emailValue, password: passwordValue, phone });
                if (result.success) {
                    UIManager.closeModal('authModal');
                }
            }
        });
    }
    
    // Кнопка входа в бургер-меню
    const burgerLoginBtn = document.getElementById('burgerLoginBtn');
    if (burgerLoginBtn) {
        burgerLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeBurger();
            UIManager.showModal('authModal');
        });
    }
    
    // Кнопка пользователя в шапке
    const userMenuBtn = document.getElementById('userMenuBtn');
    if (userMenuBtn) {
        userMenuBtn.addEventListener('click', function() {
            if (!AppState.auth.isAuthenticated) {
                UIManager.showModal('authModal');
            } else {
                document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
                const profilePage = document.getElementById('profile-page');
                if (profilePage) profilePage.classList.add('active-page');
                
                document.querySelectorAll('.burger-nav-link').forEach(l => l.classList.remove('active'));
                const profileLink = document.querySelector('[data-page="profile"]');
                if (profileLink) profileLink.classList.add('active');
                
                Auth.updateProfileUI();
            }
        });
    }
});

// ==================== ОБРАБОТЧИКИ ====================
function attachEventListeners() {
    const burgerTrigger = document.getElementById('burgerTrigger');
    const burgerMenu = document.getElementById('burgerMenu');
    const burgerOverlay = document.getElementById('burgerOverlay');
    const burgerClose = document.getElementById('burgerClose');
    
    if (burgerTrigger) {
        burgerTrigger.addEventListener('click', () => {
            if (burgerMenu) burgerMenu.classList.add('open');
            if (burgerOverlay) burgerOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    function closeBurger() {
        if (burgerMenu) burgerMenu.classList.remove('open');
        if (burgerOverlay) burgerOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (burgerClose) burgerClose.addEventListener('click', closeBurger);
    if (burgerOverlay) burgerOverlay.addEventListener('click', closeBurger);
    
    document.querySelectorAll('.burger-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            
            closeBurger();
            
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
            const targetPage = document.getElementById(`${page}-page`);
            if (targetPage) targetPage.classList.add('active-page');
            
            document.querySelectorAll('.burger-nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            AppState.ui.currentPage = page;
            
            if (page === 'home') {
                setTimeout(() => {
                    if (AppState.ui.map) AppState.ui.map.invalidateSize();
                }, 300);
            } else if (page === 'profile' || page === 'trips') {
                Tickets.renderUserTickets();
            } else if (page === 'bonus') {
                Auth.updateProfileUI();
                BonusManager.renderBonusHistory();
            } else if (page === 'reviews') {
                ReviewManager.updateStats();
                ReviewManager.renderReviews();
            } else if (page === 'support') {
                SupportManager.init();
            }
        });
    });
    
    const zoomIn = document.getElementById('zoomIn');
    const zoomOut = document.getElementById('zoomOut');
    const resetMap = document.getElementById('resetMap');
    
    if (zoomIn) zoomIn.addEventListener('click', () => AppState.ui.map?.zoomIn());
    if (zoomOut) zoomOut.addEventListener('click', () => AppState.ui.map?.zoomOut());
    if (resetMap) resetMap.addEventListener('click', () => MapManager.reset());
    
    const searchBtn = document.getElementById('searchRouteBtn');
    const swapBtn = document.getElementById('swapLocations');
    
    if (searchBtn) searchBtn.addEventListener('click', () => Search.performSearch());
    if (swapBtn) swapBtn.addEventListener('click', () => Search.swapLocations());
    
    const passengerBtn = document.getElementById('passengerBtn');
    const passengerDropdown = document.getElementById('passengerDropdown');
    
    if (passengerBtn) {
        passengerBtn.addEventListener('click', () => {
            if (passengerDropdown) passengerDropdown.classList.toggle('active');
        });
    }
    
    document.querySelectorAll('.passenger-decr, .passenger-incr').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const type = btn.dataset.type;
            const isIncr = btn.classList.contains('passenger-incr');
            
            if (isIncr) {
                if (type === 'adults') AppState.search.passengers.adults++;
                if (type === 'children') AppState.search.passengers.children++;
                if (type === 'infants') AppState.search.passengers.infants++;
            } else {
                if (type === 'adults' && AppState.search.passengers.adults > 1) AppState.search.passengers.adults--;
                if (type === 'children' && AppState.search.passengers.children > 0) AppState.search.passengers.children--;
                if (type === 'infants' && AppState.search.passengers.infants > 0) AppState.search.passengers.infants--;
            }
            
            const adultsCount = document.getElementById('adultsCount');
            const childrenCount = document.getElementById('childrenCount');
            const infantsCount = document.getElementById('infantsCount');
            
            if (adultsCount) adultsCount.textContent = AppState.search.passengers.adults;
            if (childrenCount) childrenCount.textContent = AppState.search.passengers.children;
            if (infantsCount) infantsCount.textContent = AppState.search.passengers.infants;
            
            const total = AppState.search.passengers.adults + AppState.search.passengers.children + AppState.search.passengers.infants;
            const lang = LanguageManager.currentLang;
            let passengerWord = '';
            
            if (total === 1) passengerWord = Translations[lang]['passenger'];
            else if (total <= 4) passengerWord = Translations[lang]['passengers_few'];
            else passengerWord = Translations[lang]['passengers_many'];
            
            if (passengerBtn) {
                passengerBtn.innerHTML = `<span id="passengerCount">${total}</span> ${passengerWord}`;
            }
        });
    });
    
    document.addEventListener('click', (e) => {
        if (passengerDropdown && !e.target.closest('.passenger-selector')) {
            passengerDropdown.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.search-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            AppState.search.tripType = tab.dataset.trip;
            const returnDateGroup = document.getElementById('returnDateGroup');
            if (returnDateGroup) {
                returnDateGroup.style.display = AppState.search.tripType === 'roundtrip' ? 'block' : 'none';
            }
        });
    });
    
    const filterToggle = document.getElementById('filterToggle');
    const filtersPanel = document.getElementById('filtersPanel');
    
    if (filterToggle && filtersPanel) {
        filterToggle.addEventListener('click', () => {
            filtersPanel.style.display = filtersPanel.style.display === 'none' ? 'block' : 'none';
        });
    }
    
    const applyFilters = document.getElementById('applyFilters');
    if (applyFilters) {
        applyFilters.addEventListener('click', () => {
            Search.applyFilters();
            AppState.ui.currentPageNum = 1;
            Render.renderTrips();
            if (filtersPanel) filtersPanel.style.display = 'none';
        });
    }
    
    const resetFilters = document.getElementById('resetFilters');
    if (resetFilters) {
        resetFilters.addEventListener('click', () => {
            const timeFrom = document.getElementById('timeFrom');
            const timeTo = document.getElementById('timeTo');
            const priceMin = document.getElementById('priceMin');
            const priceMax = document.getElementById('priceMax');
            const companySelect = document.getElementById('filterCompany');
            
            if (timeFrom) timeFrom.value = '';
            if (timeTo) timeTo.value = '';
            if (priceMin) priceMin.value = '';
            if (priceMax) priceMax.value = '';
            
            if (companySelect) {
                Array.from(companySelect.options).forEach(opt => opt.selected = false);
            }
            
            AppState.data.filteredTrips = [...AppState.data.trips];
            Render.renderTrips();
        });
    }
    
    const burgerLogout = document.getElementById('burgerLogout');
    if (burgerLogout) {
        burgerLogout.addEventListener('click', (e) => {
            e.preventDefault();
            Auth.logout();
            closeBurger();
        });
    }
    
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                UIManager.closeModal(modal.id);
            }
        });
    });
    
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            UIManager.closeModal(e.target.id);
        }
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            const targetTab = document.getElementById(`${tab}-tab`);
            if (targetTab) targetTab.classList.add('active');
            
            if (tab === 'bonus-history') {
                BonusManager.renderBonusHistory();
            }
        });
    });
    
    const profileSettingsForm = document.getElementById('profileSettingsForm');
    if (profileSettingsForm) {
        profileSettingsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const profileName = document.getElementById('profileName');
            const profileEmailInput = document.getElementById('profileEmailInput');
            const profilePhoneInput = document.getElementById('profilePhoneInput');
            
            if (!profileName || !profileEmailInput || !profilePhoneInput) return;
            
            const name = profileName.value;
            const email = profileEmailInput.value;
            const phone = profilePhoneInput.value;
            
            if (AppState.auth.currentUser) {
                AppState.auth.currentUser.name = name;
                AppState.auth.currentUser.email = email;
                AppState.auth.currentUser.phone = phone;
                
                Storage.saveSession(AppState.auth.currentUser);
                Auth.updateUI();
                UIManager.showNotification(Translations[LanguageManager.currentLang]['profile_updated'], 'success');
            }
        });
    }
    
    const avatarEditBtn = document.getElementById('avatarEditBtn');
    const avatarUpload = document.getElementById('avatarUpload');
    
    if (avatarEditBtn && avatarUpload) {
        avatarEditBtn.addEventListener('click', () => {
            avatarUpload.click();
        });
        
        avatarUpload.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                Auth.updateAvatar(e.target.files[0]);
            }
        });
    }
    
    const prevStep = document.getElementById('prevStep');
    const nextStep = document.getElementById('nextStep');
    
    if (prevStep) {
        prevStep.addEventListener('click', () => {
            if (AppState.purchase.currentStep > 1) {
                AppState.purchase.currentStep--;
                updatePurchaseStep();
            }
        });
    }
    
    if (nextStep) {
        nextStep.addEventListener('click', () => {
            if (AppState.purchase.currentStep === AppState.purchase.totalSteps) {
                const agreeTerms = document.getElementById('agreeTerms');
                if (!agreeTerms || !agreeTerms.checked) {
                    UIManager.showNotification(Translations[LanguageManager.currentLang]['agree_terms_required'], 'error');
                    return;
                }
                
                const ticket = Tickets.addTicket(
                    AppState.purchase.currentTrip,
                    AppState.purchase.passengers,
                    AppState.purchase.selectedSeats
                );
                
                if (ticket) {
                    if (AppState.purchase.paymentMethod === 'card' && AppState.purchase.bonusAmount > 0 && AppState.auth.currentUser) {
                        BonusManager.addBonusTransaction(
                            AppState.auth.currentUser.email,
                            'minus',
                            AppState.purchase.bonusAmount,
                            `${Translations[LanguageManager.currentLang]['bonus_spent_for_ticket']} ${ticket.from.name} → ${ticket.to.name}`
                        );
                    }
                    
                    UIManager.closeModal('purchaseModal');
                    UIManager.showModal('successModal');
                    
                    AppState.purchase = {
                        currentTrip: null,
                        selectedSeats: [],
                        passengers: [],
                        paymentMethod: 'card',
                        currentStep: 1,
                        totalSteps: 4,
                        bonusAmount: 0,
                        availableBonus: 0
                    };
                }
            } else {
                if (AppState.purchase.currentStep === 1 && AppState.purchase.selectedSeats.length === 0) {
                    UIManager.showNotification(Translations[LanguageManager.currentLang]['select_seats_error'], 'error');
                    return;
                }
                
                if (AppState.purchase.currentStep === 2) {
                    for (let i = 0; i < AppState.purchase.passengers.length; i++) {
                        const p = AppState.purchase.passengers[i];
                        if (!p.lastName || !p.firstName || !p.birthday || !p.docNumber) {
                            UIManager.showNotification(`${Translations[LanguageManager.currentLang]['fill_passenger_data']} ${i + 1}`, 'error');
                            return;
                        }
                    }
                }
                
                AppState.purchase.currentStep++;
                updatePurchaseStep();
            }
        });
    }
    
    const addReviewBtn = document.getElementById('addReviewBtn');
    if (addReviewBtn) {
        addReviewBtn.addEventListener('click', () => {
            ReviewManager.openReviewModal();
        });
    }
    
    const loadMoreReviews = document.getElementById('loadMoreReviews');
    if (loadMoreReviews) {
        loadMoreReviews.addEventListener('click', () => {
            ReviewManager.loadMoreReviews();
        });
    }
    
    const reviewCompanyFilter = document.getElementById('reviewCompanyFilter');
    const reviewRatingFilter = document.getElementById('reviewRatingFilter');
    const reviewSort = document.getElementById('reviewSort');
    
    [reviewCompanyFilter, reviewRatingFilter, reviewSort].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', () => {
                ReviewManager.updateStats();
                ReviewManager.renderReviews();
            });
        }
    });
    
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        const ratingStars = document.querySelectorAll('#ratingStars i');
        const ratingInput = document.getElementById('reviewRating');
        
        ratingStars.forEach(star => {
            star.addEventListener('mouseenter', () => {
                const rating = star.dataset.rating;
                ratingStars.forEach((s, index) => {
                    if (index < rating) {
                        s.classList.remove('far');
                        s.classList.add('fas');
                    } else {
                        s.classList.remove('fas');
                        s.classList.add('far');
                    }
                });
            });
            
            star.addEventListener('mouseleave', () => {
                const currentRating = ratingInput.value;
                ratingStars.forEach((s, index) => {
                    if (index < currentRating) {
                        s.classList.remove('far');
                        s.classList.add('fas');
                    } else {
                        s.classList.remove('fas');
                        s.classList.add('far');
                    }
                });
            });
            
            star.addEventListener('click', () => {
                const rating = star.dataset.rating;
                ratingInput.value = rating;
                
                ratingStars.forEach((s, index) => {
                    if (index < rating) {
                        s.classList.remove('far');
                        s.classList.add('fas');
                    } else {
                        s.classList.remove('fas');
                        s.classList.add('far');
                    }
                });
            });
        });
        
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const tripId = document.getElementById('reviewTrip').value;
            const company = document.getElementById('reviewCompany').value;
            const rating = document.getElementById('reviewRating').value;
            const title = document.getElementById('reviewTitle').value;
            const text = document.getElementById('reviewText').value;
            const pros = document.getElementById('reviewPros').value;
            const cons = document.getElementById('reviewCons').value;
            
            if (!tripId || !company || rating === '0' || !title || !text) {
                UIManager.showNotification(Translations[LanguageManager.currentLang]['fill_required_fields'], 'error');
                return;
            }
            
            const success = ReviewManager.submitReview({
                tripId,
                company,
                rating: parseInt(rating),
                title,
                text,
                pros,
                cons
            });
            
            if (success) {
                UIManager.closeModal('reviewModal');
                UIManager.showNotification(Translations[LanguageManager.currentLang]['review_published'], 'success');
                reviewForm.reset();
                document.getElementById('reviewRating').value = '0';
                ratingStars.forEach(s => {
                    s.classList.remove('fas');
                    s.classList.add('far');
                });
            }
        });
    }
}

function closeBurger() {
    const burgerMenu = document.getElementById('burgerMenu');
    const burgerOverlay = document.getElementById('burgerOverlay');
    if (burgerMenu) burgerMenu.classList.remove('open');
    if (burgerOverlay) burgerOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function searchPopularRoute(from, to) {
    const fromCity = CITIES.find(c => c.name === from);
    const toCity = CITIES.find(c => c.name === to);
    
    const fromLocation = document.getElementById('fromLocation');
    const toLocation = document.getElementById('toLocation');
    
    if (fromLocation) {
        fromLocation.value = fromCity ? `${fromCity.name}, ${fromCity.country}` : from;
    }
    if (toLocation) {
        toLocation.value = toCity ? `${toCity.name}, ${toCity.country}` : to;
    }
    
    if (fromCity) AppState.search.fromCoords = fromCity.coords;
    if (toCity) AppState.search.toCoords = toCity.coords;
    
    Search.performSearch();
}

window.searchPopularRoute = searchPopularRoute;
window.openPurchaseModal = openPurchaseModal;
window.toggleSeat = toggleSeat;
window.closeModal = closeModal;
window.selectPaymentMethod = selectPaymentMethod;
