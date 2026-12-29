'use strict';

(function() {
  var Marzipano = window.Marzipano;

  if (window.vkBridge) {
    window.vkBridge.send('VKWebAppInit').catch(function() {});
  }

  var bowser = window.bowser;
  var screenfull = window.screenfull;
  var data = window.APP_DATA;

  var panoElement = document.querySelector('#pano');
  var sceneNameElement = document.querySelector('#titleBar .sceneName');
  var sceneListElement = document.querySelector('#sceneList');
  var sceneElements = document.querySelectorAll('#sceneList .scene');
  var sceneListToggleElement = document.querySelector('#sceneListToggle');
  var autorotateToggleElement = document.querySelector('#autorotateToggle');
  var fullscreenToggleElement = document.querySelector('#fullscreenToggle');

  // Определение типа экрана
  if (window.matchMedia) {
    var mql = window.matchMedia(
      '(max-width: 500px), (max-height: 500px)'
    );

    function setMode() {
      if (mql.matches) {
        document.body.classList.remove('desktop');
        document.body.classList.add('mobile');
      } else {
        document.body.classList.remove('mobile');
        document.body.classList.add('desktop');
      }
    }

    setMode();

    if (mql.addEventListener) {
      mql.addEventListener('change', setMode);
    } else {
      mql.addListener(setMode);
    }
  } else {
    document.body.classList.add('desktop');
  }

  // Определение сенсорного управления
  document.body.classList.add('no-touch');

  window.addEventListener('touchstart', function() {
    document.body.classList.remove('no-touch');
    document.body.classList.add('touch');
  }, { passive: true });

  if (bowser && bowser.msie && parseFloat(bowser.version) < 11) {
    document.body.classList.add('tooltip-fallback');
  }

  // Создание просмотрщика панорам
  var viewerOpts = {
    controls: {
      mouseViewMode: data.settings.mouseViewMode
    }
  };

  var viewer = new Marzipano.Viewer(
    panoElement,
    viewerOpts
  );

  // Внутренние пути к папкам с фотографиями
  var SCENE_FOLDERS = {
    '0-': 'Entrance Hall',
    '1-': 'Portal',
    '2--': 'Main Exhibition Hall',
    '3--': 'Side Room',
    '4--': 'Mezzanine - Start',
    '5--': 'Mezzanine - Middle',
    '6--': 'Mezzanine - End'
  };

  // Подсказки для специальных интерактивных точек
  var HOVER_LABELS = {
    'portreti': 'Завести патефон',
    '1 Lpage': 'Листаемый стенд (левый)',
    '1 Rpage': 'Листаемый стенд (правый)'
  };
  // Русские описания экспонатов
  // Английские названия используются только для поиска фотографий

  var EXHIBIT_DATA = {
    'Entrance Hall': {

      "Vladimir Lenin's Meeting with Social Democrats in Ufa(1)": {
        title: '«Встреча В. И. Ленина с социал-демократами в Уфе. Февраль 1900 г.»',
        desc: 'А. Моравов, 1936 г. Копия'
      },

      "Vladimir Lenin's Meeting with Social Democrats in Ufa(2)": {
        title: '«Встреча В. И. Ленина с социал-демократами в Уфе. Лето 1900 года»',
        desc: 'Герасимов К. И., 1947 г. Холст, масло'
      },

      'Meeting of Vladimir Lenin and Nadezhda Krupskaya with Alexander Tsyurupa, Agent of the Iskra Newspaper': {
        title: 'Встреча В. И. Ленина и Н. К. Крупской с агентом газеты «Искра» А. Д. Цюрупой',
        desc: 'Автор: Н. А. Иванов. 1984 г.'
      },

      "Vladimir Lenin's Arrival in Ufa": {
        title: 'Приезд В. И. Ленина в Уфу. Лето 1900 года',
        desc: 'Автор: Н. А. Иванов. 1984 г.'
      },

      'Model of the paddle steamer Ost, on which Vladimir Lenin, Anna Ulyanova-Yelizarova, and Maria Ulyanova arrived in Ufa': {
        title: 'Макет парохода «Ост»',
        desc: 'Макет парохода «Ост», на котором 28 (13) июня 1900 г. в Уфу приехали В. И. Ленин, А. И. Ульянова-Елизарова и М. А. Ульянова. Полистирол, клей, краска. 1984 г.\n\nМакет парохода «Ост» сделал простой уфимский моряк-речник Минансаф Исламович Исрафилов. Он окончил речное училище в Затоне, всю жизнь ходил на пароходах, а выйдя на пенсию, увлёкся судомоделизмом. Профильного художественного образования у него не было, всё делал по наитию. Кроме парохода, он подарил музею макет крейсера «Аврора»'
      },

      'Diorama of the house in the village of Shushenskoye where Vladimir Lenin lived during his exile': {
        title: 'Макет дома в с. Шушенское, в котором жил В. И. Ленин во время ссылки',
        desc: ''
      },

      'Architectural model of the old Ufa railway station, where Vladimir Lenin and Nadezhda Krupskaya arrived on the Irkutsk–Moscow express train(0)': {
        title: '',
        desc: 'Первый каменный вокзал Уфы открыли в 1888 году одновременно с запуском железнодорожного моста через реку Белую, что впервые связало город с железнодорожной сетью страны. Почти восемьдесят лет это здание служило главными железнодорожными воротами города и принимало составы Транссибирской магистрали, пока в 1967 году его не снесли из-за возросшего потока пассажиров. Сегодня на месте исторического вокзала стоит современный вокзальный комплекс со стеклянным куполом и крытым переходом над путями'
      },

      'Mosaic Panel. Vladimir Lenin Lived and Worked Here': {
        title: 'Панно. Мозаика. «Здесь жил и работал В. И. Ленин». 1985 г.',
        desc: 'Это мозаичное панно с портретом В. И. Ленина и географией его жизни (от Шушенского до Уфы) создал уфимский художник, фронтовик Анатолий Никитович Романов. Не имея академического образования и проработав всю жизнь простым заводским оформителем, он изобрёл собственную технику мозаики: сам собирал на реках Башкирии ракушки, вручную колол их, сортировал перламутр по оттенкам и в сочетании со смальтой выкладывал изображение из тысяч мельчайших фрагментов, благодаря чему работа обретает живую глубину.\n\nВ той же самой «ракушечной» технике он позже создал целый иконостас из 15 мозаичных икон для храма Спаса Нерукотворного в селе Ауструм'
      },

      'Sculpture. League of Struggle for the Emancipation of the Working Class': {
        title: 'Скульптура «Союз борьбы за освобождение рабочего класса»',
        desc: 'Автор: В. Е. Цигаль'
      },

      'Book Display To Children About Lenin': {
        title: 'Выставка «Детям о Ленине»',
        desc: ''
      },

      'Display Case Dedicated to the Publication and Clandestine Delivery of the Newspaper Iskra(0)': {
        title: '',
        desc: 'Витрина, посвящённая изданию и нелегальной доставке газеты «Искра» (1900–1903 гг.)'
      },

      'Display Case Dedicated to the Publication and Clandestine Delivery of the Newspaper Iskra(1)': {
        title: 'Схема доставки газеты «Искра» в Уфу',
        desc: ''
      },

      'Display Case Dedicated to the Publication and Clandestine Delivery of the Newspaper Iskra(2)': {
        title: '',
        desc: 'Газету «Искра» ввозили в Российскую империю тайно, используя всевозможные уловки для обмана таможенного досмотра. Подпольщики провозили тиражи на себе под одеждой, зашивали листы за подкладку, использовали чемоданы с двойным дном и даже прятали газету внутри детских кубиков'
      },

      'Display Case Dedicated to the Publication and Clandestine Delivery of the Newspaper Iskra(3)': {
        title: '',
        desc: 'Макет типографии в Лейпциге, где печаталась газета «Искра»'
      },

      'Interior Detail(0)': {
        title: 'Стол и стулья венские',
        desc: 'г. Радом, Россия (Польша). Фирма «Jacob & Josef Kohn». 1900–1914 гг. Бук, гнутая древесина'
      },

      'Interior Detail(1)': {
        title: '',
        desc: 'Старинная чугунная герметическая печная дверца конца XIX — начала XX века, вмонтированная в белую изразцовую печь. Подобные изделия являются классическим образцом уральского художественного чугунного литья, которое славилось высокой детализацией рельефа и прочностью'
      },

      'Interior Detail(2)': {
        title: '',
        desc: 'Старинная чугунная прочистная печная дверца конца XIX — начала XX века с комбинированным геометрическим и растительным узором'
      }

    },
    'Main Exhibition Hall': {

      'Mosaic Panel. Vladimir Lenin': {
        title: 'Панно. Мозаика. В. И. Ленин',
        desc: 'Автор: А. Н. Романов, 1986 г.'
      },

      'Painting. Vladimir Lenin on the Tribune': {
        title: 'Картина. В. И. Ленин на трибуне',
        desc: 'Автор: Н. Куприянов, 1985 г.'
      },

      'Portrait of Vladimir Lenin by the Soviet artist Ivan Kosmin': {
        title: 'Портрет В. И. Ленина. 1923 г.',
        desc: 'Автор: И. В. Космин (1882–1973 гг.)'
      },

      'Portrait of Nadezhda Krupskaya. First Floor': {
        title: 'Портрет Надежды Константиновны Крупской. 1900 г.',
        desc: 'Автор: Н. Куприянов, 1990 г.'
      },

      'Painting. Vladimir Lenin (Ulyanov), Chairman of the Council of People\'s Commissars': {
        title: 'Картина. В. И. Ленин (Ульянов) — председатель СНК',
        desc: 'Автор: Н. Филатов, 1985 г.'
      },


      'Mosaic Panel. Vladimir Lenin Lived and Worked Here': {
        title: 'Панно. Мозаика. «Здесь жил и работал В. И. Ленин». 1985 г.',
        desc: 'Это мозаичное панно с портретом В. И. Ленина и географией его жизни (от Шушенского до Уфы) создал уфимский художник, фронтовик Анатолий Никитович Романов. Не имея академического образования и проработав всю жизнь простым заводским оформителем, он изобрёл собственную технику мозаики: сам собирал на реках Башкирии ракушки, вручную колол их, сортировал перламутр по оттенкам и в сочетании со смальтой выкладывал изображение из тысяч мельчайших фрагментов, благодаря чему работа обретает живую глубину.\n\nВ той же самой «ракушечной» технике он позже создал целый иконостас из 15 мозаичных икон для храма Спаса Нерукотворного в селе Ауструм'
      },

      'Sculpture. League of Struggle for the Emancipation of the Working Class': {
        title: 'Скульптура «Союз борьбы за освобождение рабочего класса»',
        desc: 'Автор: В. Е. Цигаль'
      },

      'Meeting of Vladimir Lenin and Nadezhda Krupskaya with Iskra Agent Alexander Tsyurupa': {
        title: 'Встреча В. И. Ленина и Н. К. Крупской с агентом газеты «Искра» А. Д. Цюрупой',
        desc: 'Автор: Н. А. Иванов. 1984 г.'
      },

      'Arrival of Vladimir Lenin in Ufa. Summer 1900': {
        title: 'Приезд В. И. Ленина в Уфу. Лето 1900 года',
        desc: 'Автор: Н. А. Иванов. 1984 г.'
      },

      'Dress, coat, jacket(0)': {
        title: 'Одежда Н. К. Крупской',
        desc: 'Слева:\nПлатье отрезное, с длинными рукавами, на манжетах, с двумя пуговицами, отложным воротником, накладными карманами, в мелкую полоску, 1938 г.\nпальто демисезонное, чёрное, драповое, 1938 г.\nСправа:\nЖакет, сарафан серо-голубого цвета в мелкую клетку, Н. К. Крупской, 1938 г.'
      },

      'Dress, coat, jacket(1)': {
        title: '',
        desc: 'Интересный факт: на снимке Надежда Константиновна Крупская запечатлена в кругу пионеров в том самом платье, что хранится в этой витрине'
      },

      "Exhibition Dedicated to Commemorative Medals and Badges Marking Vladimir Lenin's Birth Anniversaries": {
        title: 'Выставка, посвящённая памятным медалям и значкам к годовщинам со дня рождения В. И. Ленина',
        desc: ''
      },

      'Exhibition Dedicated to Komsomol Day(0)': {
        title: 'Выставка, посвящённая Дню комсомола',
        desc: ''
      },

      'Exhibition Dedicated to Medals and Badges Bearing the Name of Vladimir Lenin': {
        title: 'Выставка, посвящённая медалям и значкам, носящим имя В. И. Ленина',
        desc: ''
      },

      'Exhibition Dedicated to Nadezhda Krupskaya and Her Contribution to the Establishment of the Young Pioneer Organization(0)': {
        title: 'Выставка, посвящённая личности Надежды Константиновны Крупской и её вкладу в создание пионерской организации',
        desc: ''
      },

      'Exhibition Vladimir Lenin and the October Revolution(0)': {
        title: 'Выставка «Ленин и Октябрьская революция 1917 г.»',
        desc: ''
      },

      'Exhibition Vladimir Lenin and the October Revolution': {
        title: '',
        desc: 'Выставка «Ленин и Октябрьская революция 1917 г.»'
      },

      "Exhibition Vladimir Lenin's Birthday": {
        title: 'Выставка «День рождения В. И. Ленина»',
        desc: ''
      },

      'Longcase Clock': {
        title: 'Часы напольные',
        desc: 'Германия. Фирма «Embee». Конец XIX в.\nДуб, стекло, сталь'
      },

      'Delegate Questionnaire of the 10th Congress of the Russian Communist Party (Bolsheviks), Handwritten by Vladimir Lenin': {
        title: '',
        desc: 'Анкета делегата X Всероссийского съезда РКП(б), собственноручно заполненная Владимиром Ильичом Лениным 7 марта 1921 года'
      },

      'Bust of Nadezhda Krupskaya': {
        title: 'Надежда Константиновна Крупская',
        desc: 'Надежда Константиновна Крупская — величайший педагог XX века, первый доктор педагогических наук нашей страны, которая всю свою жизнь посвятила народному образованию. Именно она была инициатором появления в стране яслей и детских садов. Система же школьного образования при Н. К. Крупской стала доступной для всех граждан; к тому же за два десятилетия качество образования, методика преподавания и системность обучения в совокупности определили одну из самых лучших систем общего образования в мире XX века'
      },

      'Sculpture. Vladimir Lenin and Nadezhda Krupskaya': {
        title: 'Скульптура «В. И. Ленин и Н. К. Крупская»',
        desc: 'Автор: А. С. Посядо. 1986 г.'
      },

      'Sculpture. Vladimir Lenin and the October Revolution(1)': {
        title: 'В. И. Ленин и Октябрь. Бронза, литьё. 1985 г. (анфас)',
        desc: 'Автор: А. Г. Кнорре (1928–2002)'
      },

      'Sculpture. Vladimir Lenin and the October Revolution(2)': {
        title: 'Левый профиль',
        desc: ''
      },

      'Sculpture. Vladimir Lenin Signing the Decree on the Formation of the Bashkir ASSR': {
        title: 'Скульптура «В. И. Ленин подписывает декрет об образовании Башкирской АССР»',
        desc: 'Автор: Л. Озолина. 1985 г.'
      },

      'Sculpture. Vladimir Lenin': {
        title: 'Владимир Ильич Ленин. Гипс. 1947 г.',
        desc: 'Автор: М. Г. Манизер (1891–1966)'
      },

      'Upright Piano(0)': {
        title: 'Пианино. Дерево, металл',
        desc: 'Дрезден, Германия. Фирма «Rönisch». 1900–1910 гг.'
      },

      'Upright Piano(1)': {
        title: 'Макет паровоза 293, на котором В. И. Ленин прибыл в Петроград 3 апреля 1917 г.',
        desc: ''
      },

      'Upright Piano(2)': {
        title: 'Патефон. Передан в дар Раисом Абзалетдиновичем Сахабутдиновым (Дюртюлинское МО БРО ПП КПРФ)',
        desc: ''
      },

      'Vladimir Lenin and Nadezhda Krupskaya in Ufa': {
        title: 'Картина «В. И. Ленин и Н. К. Крупская в Уфе»',
        desc: 'Автор: Н. А. Иванов. Город Уфа. 1984 г.'
      },

      'Young Pioneer Corner(0)': {
        title: '',
        desc: 'Уголок пионерии'
      }

    },
    'Side Room': {

      'Architectural Model of House No. 58 on Moskovskaya Street in Simbirsk, Where the Ulyanov Family Lived': {
        title: 'Макет дома № 58 по ул. Московской в г. Симбирске (ныне г. Ульяновск, ул. Ленина), где жила семья Ульяновых в 1878–1887 гг.',
        desc: ''
      },

      'Archival Photograph. The Ulyanov Family': {
        title: 'Семья Ульяновых. 1879 год',
        desc: ''
      },

      'Archival Photographs of Old Ufa': {
        title: 'Старая Уфа',
        desc: 'Фотограф Аполлоний Александрович Зирах'
      },

      'Exhibition The Beauty and Power of the Native Language, Dedicated to Bashkir Language Day(0)': {
        title: 'Выставка «Красота и сила родного языка», посвящённая Дню башкирского языка',
        desc: 'Совместная выставка с Союзом театральных деятелей Республики Башкортостан'
      },

      'Model of the Cruiser Aurora': {
        title: 'Макет крейсера «Аврора»',
        desc: 'Автор: М. И. Исрафилов. г. Уфа, 1970-е гг.'
      },

      'Painting. 2nd Congress of the Russian Social Democratic Labour Party': {
        title: 'Картина «II съезд РСДРП». 1903 г.',
        desc: 'Автор: Виноградов. 1960 г.'
      },

      'Sculpture. Vladimir Lenin': {
        title: 'Скульптура «В. И. Ленин»',
        desc: 'Б. Д. Фузеев. Уфа, 1985 г.'
      },

      'Sculpture. Volodya Ulyanov as a Gymnasium Student': {
        title: 'Володя Ульянов-гимназист. Гипс. Копия. В. Е. Цигаль',
        desc: 'Памятник установлен в г. Ульяновске на Привокзальной площади в 1954 г.'
      },

      'Sculpture. Volodya Ulyanov at the Age of Four': {
        title: 'Володя Ульянов в четырёхлетнем возрасте',
        desc: 'Копия. Гипс'
      },

      "Vladimir Lenin's Brothers and Sisters": {
        title: 'Братья и сёстры Ульяновы',
        desc: 'Верхний ряд (слева направо):\nАнна Ильинична Ульянова (1864–1935); Александр Ильич Ульянов (1866–1887); Владимир Ильич Ульянов (Ленин) (1870–1924)\n\nНижний ряд (слева направо):\nОльга Ильинична Ульянова (1871–1891); Дмитрий Ильич Ульянов (1874–1943); Мария Ильинична Ульянова (1878–1937)'
      },

      "Vladimir Lenin's Parents": {
        title: 'Родители В. И. Ленина:',
        desc: 'Илья Николаевич Ульянов (1831–1886)\nМария Александровна Ульянова (1835–1916)'
      },

      "Vladimir Lenin's Student Years": {
        title: 'Учёба В. И. Ленина в Симбирской гимназии и Казанском университете',
        desc: ''
      }

    },
    'Mezzanine - Start': {

      'Household Items(0)': {
        title: '',
        desc: 'Мраморная раковина'
      },

      'Household Items(1)': {
        title: '',
        desc: 'Таз под рукомойник из меди и керосиновая лампа'
      },

      'Household Items(2)': {
        title: '',
        desc: 'Предметы быта'
      },

      'Household Items(3)': {
        title: '',
        desc: 'Металлический эмалированный кувшин'
      },

      'Kitchenware': {
        title: '',
        desc: 'Печная утварь'
      },

      'Plates': {
        title: '',
        desc: 'Тарелки, принадлежавшие семье Чоглоковых'
      },

      'Samovar(0)': {
        title: '',
        desc: 'Этот жаровой самовар изготовлен в Туле на фабрике М. Слиозберга (в обиходе — Слюзберга) в 1910–1917 годах.\n\nОн выполнен из никелированной латуни в самом практичном фасоне «банка» и отличается фирменной ступенчатой крышкой, а также фигурной веткой крана'
      },

      'Samovar(1)': {
        title: '',
        desc: 'Выбитые на корпусе печати — это фирменное клеймо завода, Государственный герб, дававшийся как высший знак одобрения властей, и оттиски медалей, которые фабрика получила за победы на промышленных и торговых выставках'
      },

      'Tea Service': {
        title: '',
        desc: 'Чайный сервиз, принадлежавший семье Чоглоковых.\n\nМосква. Предприятие «Товарищество М. С. Кузнецова».\n\nКонец XIX — начало XX вв. Фарфор'
      }

    },
    'Mezzanine - Middle': {

      'Blouse and Skirt(1)': {
        title: 'Одежда Н. К. Крупской:',
        desc: 'Блуза. Крепдешин.\nЮбка.'
      },

      'Blouse and Skirt(0)': {
        title: '',
        desc: 'Блуза (крепдешин) и юбка Н. К. Крупской'
      },

      'Dutch Stove(0)': {
        title: 'Отопительная печь-голландка',
        desc: 'Рельефная топочная дверца уральского художественного литья (конец XIX века, выпускалась, в частности, на Каслинском и Кусинском заводах) с популярным сюжетом «Пожарное депо»: здание с каланчой в обрамлении гирлянд и птиц по бокам'
      },

      'Dutch Stove(1)': {
        title: '',
        desc: 'В центре створки размещена рельефная распустившаяся роза, по периметру — растительный орнамент (рокайльные завитки и листья), а внизу — ряд из семи вертикальных прорезей (душников) для подачи воздуха в топку, поскольку у классических «голландок» часто не было отдельного поддувала.\n\nПозже этот же рисунок перешёл и в раннесоветское печное литьё'
      },

      'Painting. Vladimir Lenin Among His Family': {
        title: 'Картина «В. И. Ленин среди родных». Лето 1900 г.',
        desc: 'Автор: К. Герасимов. 1955 г.'
      },

      'Whatnot Stand(1)': {
        title: 'Этажерка',
        desc: 'Уфа. Конец XIX — начало XX вв. Дерево, лак.\nКустарное производство'
      },

      'Whatnot Stand(0)': {
        title: '',
        desc: 'Этажерка.\n\nУфа. Конец XIX — начало XX вв. Дерево, лак.\n\nКустарное производство'
      }

    },
    'Mezzanine - End': {

      "Books from Vladimir Lenin's Personal Collection(1)": {
        title: 'Книги из личной коллекции В. И. Ленина',
        desc: 'Нижняя полка (справа налево):\n' +
          'Н. Некрасов. Стихотворения. Т. I, ч. I, издание VI. СПб., 1873, 277 с.;\n' +
          'Н. Добролюбов. Собрание сочинений. Т. 3, издание V. СПб., 1896, 548 с.;\n' +
          'В. Белинский. Избранные произведения в 15 томах. Т. 3, издательство Б. К. Фукса;\n' +
          'М. Задер. История Германии (на немецком языке). Т. 1, 562, 564 с.;\n' +
          'М. Задер. История Германии (на немецком языке). Т. 2, 562, 564 с.;\n' +
          'Н. Костомаров. Русская история в описаниях её главнейших деятелей. Выпуск I. СПб., 1873, 737 с.;\n' +
          'Д. Иловайский. Сочинения. История России. Т. 2. Московско-Литовский период, или Собиратели России. М., 1884.\n' +
          'Средняя полка (справа налево):\n' +
          'А. Конан-Дойль. Полное собрание сочинений. Михей Кларк: исторический роман. Перевод с предисловием Н. Д. Облеухова. Т. 2, кн. 5–6. СПб.: Книгоиздательство П. П. Сойкина, 1909, 503 с.;\n' +
          'А. Конан-Дойль. Полное собрание сочинений. Вокруг красной лампы. Т. 3, кн. 9–10. СПб.: Книгоиздательство П. П. Сойкина, 1909, 237 с.;\n' +
          'Ч. Ветринский (Вас. Е. Чешихин). Н. А. Некрасов в воспоминаниях современников, письмах и несобранных произведениях. М., 1911, XII, 303 с.;\n' +
          'Н. Добролюбов. Собрание сочинений. Т. 4. СПб., 1896, 674 с.;\n' +
          'Шарль Сеньобос. Политическая история современной Европы. Эволюция партий и политических форм. 1814–1826. Т. I. СПб., 1898'
      },

      "Books from Vladimir Lenin's Personal Collection(2)": {
        title: 'Репродукция фотографии. Н. К. Крупская с матерью Елизаветой Васильевной',
        desc: 'Конец 1890-х гг. (около 1898 г.)'
      },

      'Desk at the End of the Mezzanine(0)': {
        title: '',
        desc: 'Письменный стол конца XIX — начала XX века с воссозданной обстановкой мемориальной комнаты В. И. Ленина и Н. К. Крупской периода её уфимской ссылки (1900–1901 гг.)'
      },

      'Desk at the End of the Mezzanine(1)': {
        title: 'Письмо В. И. Ленина матери М. А. Ульяновой. 2 июля 1900 г. (из Уфы в Подольск)',
        desc: 'Дорогая мамаша! К сожалению, должен сообщить тебе, что наше свидание несколько откладывается: я хочу съездить к товарищу в Сибирь, и потому раньше как 20-го или 21-го июля (вероятнее, однако, 20-го) проезжать через Подольск не буду. А затем мне останется только собрать вещи, выправить паспорта и можно ехать дальше. Если вещей ещё нет, очень прошу Митю принять самые энергичные меры, до собственной поездки включительно. Наши все здоровы и шлют приветы.\n\nКрепко обнимаю тебя, моя дорогая, и шлю привет всем нашим.\n\nТвой В. У.\nПодпись'
      },

      'Desk at the End of the Mezzanine(2)': {
        title: '',
        desc: 'На фотографии представлена первая полоса дореволюционной газеты «Уфимскія губернскія вѣдомости» (выпуск № 126 от четверга, 15 июня 1900 года)'
      },

      'Desk at the End of the Mezzanine(3)': {
        title: 'Чернильница с перьевой ручкой',
        desc: ''
      },

      'Desk at the End of the Mezzanine(4)': {
        title: 'Пресс-папье для промокания чернил',
        desc: ''
      },

      'Desk at the End of the Mezzanine(5)': {
        title: 'Настольная керосиновая лампа',
        desc: ''
      },

      'Desk at the End of the Mezzanine(6)': {
        title: 'Выдвижной ящик с замком',
        desc: ''
      },
      'Hanging Lamp': {
        title: 'Люстра подвесная (переделанная из керосиновой лампы)',
        desc: 'Конец XIX — начало XX века. Металл, литьё; стекло молочное'
      },

      'Kitchen Table at the End of the Mezzanine(0)': {
        title: '',
        desc: 'Фрагмент воссозданной мемориальной обстановки столовой мезонина рубежа XIX–XX веков'
      },

      'Kitchen Table at the End of the Mezzanine(1)': {
        title: '',
        desc: 'Гранёный стеклянный графин на фарфоровом блюдце рубежа XIX–XX веков'
      },

      'Kitchen Table at the End of the Mezzanine(3)': {
        title: '',
        desc: 'Портрет Владимира Ильича Ульянова (Ленина), сделанный в феврале 1900 года в Москве в фотоателье Юлия Мебиуса после возвращения из сибирской ссылки. Репродукция фото'
      },

      'Kitchen Table at the End of the Mezzanine(4)': {
        title: '',
        desc: 'Портрет Надежды Константиновны Крупской, сделанный в 1895 году в Санкт-Петербурге в период её революционной работы в «Союзе борьбы за освобождение рабочего класса». Репродукция фото'
      },

      'Mirror': {
        title: 'Спасибо, что прошли виртуальный тур до конца!',
        desc: 'Меня зовут Руслан Хайрулин, я автор этого проекта. Если у вас появились вопросы о том, как создавался тур, или вы хотите заказать разработку похожего решения для своего пространства, буду рад пообщаться:\n\nПочта: fistahsax@gmail.com\nТелефон: +7 (908) 353-91-86'
      },

      "Nadezhda Krupskaya's Wall Clock": {
        title: 'Личные часики-ходики Н. К. Крупской, подаренные ею к открытию музея 21 января 1941 года',
        desc: ''
      },

      'Portrait at the End of the Mezzanine. Nadezhda Krupskaya': {
        title: 'Портрет Н. К. Крупской',
        desc: '1900 год. Художник Н. А. Мамаев.\n1974 год'
      },

      'Vase-Shaped Table Kerosene Lamp(1)': {
        title: 'Лампа керосиновая настольная вазообразная',
        desc: ''
      },

      'Wallpaper Fragment': {
        title: '',
        desc: 'В старинном доме уфимских дворян Петра Николаевича и Прасковьи Ивановны Чоглоковых (Чуглоковых), которому уже 157 лет, сохранился удивительный артефакт — подлинный фрагмент старинных обоев. Недавно его загадку помогла раскрыть гостья из Москвы, студентка МГИМО и будущий дипломат.\n\nПобывав в одном из музеев Англии, она увидела точно такой же образец. Оказалось, что на рубеже XIX–XX веков (около 1900 года) эти обои производили на единственной в своём роде фабрике во Франции, где трудились исключительно женщины. Так небольшой кусочек бумаги связал уфимский особняк с европейскими музеями и редким французским производством позапрошлого века'
      }

    }
  };
  // ==========================================
  // ПАТЕФОН
  // ==========================================

  var gramophoneAudio = new Audio('media/portreti.mp3');
  gramophoneAudio.loop = false;
  gramophoneAudio.preload = 'auto';

  var gramophonePlayer =
    document.getElementById('gramophonePlayer');

  var gramophoneToggleBtn =
    document.getElementById('gramophoneToggle');

  var gramophoneCloseBtn =
    document.getElementById('gramophoneClose');

  // Обновление кнопки воспроизведения
  function updateGramophoneButton() {
    if (!gramophoneToggleBtn) return;

    if (gramophoneAudio.paused) {
      gramophoneToggleBtn.innerHTML = '&#9654;';
      gramophoneToggleBtn.setAttribute(
        'aria-label',
        'Воспроизвести'
      );
    } else {
      gramophoneToggleBtn.innerHTML = '&#10074;&#10074;';
      gramophoneToggleBtn.setAttribute(
        'aria-label',
        'Пауза'
      );
    }
  }

  // Открытие патефона
  function openGramophone() {
    if (gramophonePlayer) {
      gramophonePlayer.classList.add('open');
      gramophonePlayer.setAttribute(
        'aria-hidden',
        'false'
      );
    }

    gramophoneAudio.pause();
    gramophoneAudio.currentTime = 0;

    var playPromise = gramophoneAudio.play();

    if (playPromise && playPromise.catch) {
      playPromise.catch(function() {
        updateGramophoneButton();
      });
    }

    updateGramophoneButton();
  }

  // Закрытие патефона
  function closeGramophone() {
    gramophoneAudio.pause();
    gramophoneAudio.currentTime = 0;

    if (gramophonePlayer) {
      gramophonePlayer.classList.remove('open');
      gramophonePlayer.setAttribute(
        'aria-hidden',
        'true'
      );
    }

    updateGramophoneButton();
  }

  // Кнопка воспроизведения и паузы
  if (gramophoneToggleBtn) {
    gramophoneToggleBtn.addEventListener(
      'click',
      function() {
        if (gramophoneAudio.paused) {
          var playPromise = gramophoneAudio.play();

          if (playPromise && playPromise.catch) {
            playPromise.catch(function() {
              updateGramophoneButton();
            });
          }
        } else {
          gramophoneAudio.pause();
        }

        updateGramophoneButton();
      }
    );
  }

  // Кнопка закрытия
  if (gramophoneCloseBtn) {
    gramophoneCloseBtn.addEventListener(
      'click',
      closeGramophone
    );
  }

  // Синхронизация кнопки с состоянием аудио
  gramophoneAudio.addEventListener(
    'play',
    updateGramophoneButton
  );

  gramophoneAudio.addEventListener(
    'pause',
    updateGramophoneButton
  );

  // Завершение композиции
  gramophoneAudio.addEventListener(
    'ended',
    function() {
      updateGramophoneButton();
    }
  );

  updateGramophoneButton();
  // ==========================================
  // ОКНО ЭКСПОНАТОВ И ФОТОГРАФИЙ
  // ==========================================

  var modal = document.getElementById('exhibitModal');

  var backdrop = modal
    ? modal.querySelector('.exhibit-backdrop')
    : null;

  var closeBtn = document.getElementById('exhibitClose');
  var prevBtn = document.getElementById('exhibitPrev');
  var nextBtn = document.getElementById('exhibitNext');

  var imgEl = document.getElementById('exhibitImage');
  var loaderEl = document.getElementById('exhibitLoader');
  var counterEl = document.getElementById('exhibitCounter');

  var captionEl = document.getElementById('exhibitCaption');
  var titleEl = document.getElementById('exhibitTitle');
  var descEl = document.getElementById('exhibitDesc');

  // Текущее состояние галереи
  var currentGallery = [];
  var currentIndex = 0;

  // Защита от запоздавших ответов загрузки
  var loadToken = 0;

  // Кэш найденных путей к фотографиям
  var imageCache = Object.create(null);

  // Кэш уже загруженных изображений
  var loadedImages = Object.create(null);

  // Состояние увеличения
  var zoomScale = 1;
  var zoomX = 0;
  var zoomY = 0;

  var dragging = false;
  var dragX = 0;
  var dragY = 0;

  var touches = null;

  // Удаление HTML-тегов из служебного текста
  function stripHtml(str) {
    if (!str) return '';

    return String(str)
      .replace(/<[^>]*>/g, '')
      .trim();
  }

  // ==========================================
  // ПОИСК ФОТОГРАФИЙ
  // ==========================================

  function probeImage(basePath, callback) {

    // Если путь уже найден, повторно его не ищем
    if (
      Object.prototype.hasOwnProperty.call(
        imageCache,
        basePath
      )
    ) {
      callback(imageCache[basePath]);
      return;
    }

    // Поддерживаем исходные расширения файлов
    var extensions = [
      '.jpg',
      '.JPG',
      '.png',
      '.PNG',
      '.jpeg',
      '.JPEG'
    ];

    // Для двух папок мезонина допускаем различие дефиса и тире
    // в имени каталога на диске. Остальные помещения не затрагиваем.
    var paths = [basePath];
    if (basePath.indexOf('media/Mezzanine - Start/') === 0 ||
        basePath.indexOf('media/Mezzanine - Middle/') === 0) {
      paths.push(basePath.replace('Mezzanine - ', 'Mezzanine – '));
      paths.push(basePath.replace('Mezzanine - ', 'Mezzanine — '));
    }
    var index = 0;

    function tryNext() {

      // Проверены все расширения во всех допустимых вариантах пути.
      if (index >= paths.length * extensions.length) {
        imageCache[basePath] = null;
        callback(null);
        return;
      }

      var url = encodeURI(
        paths[Math.floor(index / extensions.length)] +
        extensions[index % extensions.length]
      );

      index++;

      var testImage = new Image();

      testImage.onload = function() {
        imageCache[basePath] = url;
        loadedImages[url] = testImage;
        callback(url);
      };

      testImage.onerror = function() {
        tryNext();
      };

      testImage.src = url;
    }

    tryNext();
  }

  // ==========================================
  // ИНТЕРАКТИВНАЯ КНИГА В ПОРТАЛЕ
  // ==========================================

  function buildPortalFlipbook(side) {

    var items = [];

    var total = side === 'left' ? 12 : 10;

    var suffix = side === 'left'
      ? 'Lpage'
      : 'Rpage';

    var folder =
      'media/Portal/Interpretive Flipbook(' +
      side +
      ')/';

    for (var i = 1; i <= total; i++) {

      items.push({
        basePath: folder + i + ' ' + suffix,
        title: '',
        desc: ''
      });

    }

    return items;
  }
  // ==========================================
  // УВЕЛИЧЕНИЕ ФОТОГРАФИЙ
  // ==========================================

  // Ограничение значения
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  // Ограничение перемещения увеличенной фотографии
  function limitZoomPosition() {
    if (!imgEl || zoomScale <= 1) {
      zoomX = 0;
      zoomY = 0;
      return;
    }

    var imageWidth = imgEl.offsetWidth;
    var imageHeight = imgEl.offsetHeight;

    var maxX = imageWidth * (zoomScale - 1) / 2;
    var maxY = imageHeight * (zoomScale - 1) / 2;

    zoomX = clamp(zoomX, -maxX, maxX);
    zoomY = clamp(zoomY, -maxY, maxY);
  }

  // Применение увеличения
  function applyZoom() {
    if (!imgEl) return;

    limitZoomPosition();

    imgEl.style.transform =
      'translate(' + zoomX + 'px, ' + zoomY + 'px) ' +
      'scale(' + zoomScale + ')';

    imgEl.style.cursor =
      zoomScale > 1 ? 'grab' : 'zoom-in';
  }

  // Сброс увеличения
  function resetZoom() {
    zoomScale = 1;
    zoomX = 0;
    zoomY = 0;

    dragging = false;
    touches = null;

    if (imgEl) {
      imgEl.style.transform = '';
      imgEl.style.cursor = 'zoom-in';
    }
  }

  // Изменение масштаба
  function setZoom(nextScale) {
    zoomScale = clamp(nextScale, 1, 6);

    if (zoomScale <= 1) {
      zoomScale = 1;
      zoomX = 0;
      zoomY = 0;
    }

    applyZoom();
  }

  // ==========================================
  // УПРАВЛЕНИЕ МЫШЬЮ И ПАЛЬЦАМИ
  // ==========================================

  if (imgEl) {

    imgEl.style.transformOrigin = 'center center';
    imgEl.style.touchAction = 'none';
    imgEl.style.cursor = 'zoom-in';

    // Увеличение колёсиком мыши
    imgEl.addEventListener(
      'wheel',
      function(event) {

        if (
          !modal ||
          !modal.classList.contains('open') ||
          modal.classList.contains('text-only')
        ) {
          return;
        }

        event.preventDefault();

        var factor = event.deltaY < 0
          ? 1.15
          : 1 / 1.15;

        setZoom(zoomScale * factor);

      },
      { passive: false }
    );

    var imageDragMoved = false;
    var lastImagePointerType = '';
    var imageDragStartX = 0;
    var imageDragStartY = 0;

    // Начало перемещения мышью
    imgEl.addEventListener(
      'pointerdown',
      function(event) {

        lastImagePointerType = event.pointerType;
        if (event.pointerType === 'touch') return;
        if (zoomScale <= 1) return;

        event.preventDefault();

        dragging = true;
        imageDragMoved = false;
        imageDragStartX = event.clientX;
        imageDragStartY = event.clientY;

        dragX = event.clientX - zoomX;
        dragY = event.clientY - zoomY;

        imgEl.style.cursor = 'grabbing';

        if (imgEl.setPointerCapture) {
          imgEl.setPointerCapture(event.pointerId);
        }
      }
    );

    // Перемещение фотографии мышью
    imgEl.addEventListener(
      'pointermove',
      function(event) {

        if (!dragging) return;

        if (Math.abs(event.clientX - imageDragStartX) > 3 ||
            Math.abs(event.clientY - imageDragStartY) > 3) imageDragMoved = true;
        zoomX = event.clientX - dragX;
        zoomY = event.clientY - dragY;

        applyZoom();
        imgEl.style.cursor = 'grabbing';
      }
    );

    // Завершение перемещения
    function stopImageDragging() {
      dragging = false;

      imgEl.style.cursor =
        zoomScale > 1 ? 'grab' : 'zoom-in';
    }

    imgEl.addEventListener(
      'pointerup',
      stopImageDragging
    );

    imgEl.addEventListener(
      'pointercancel',
      stopImageDragging
    );

    imgEl.addEventListener(
      'lostpointercapture',
      stopImageDragging
    );

    // Начало касания
    imgEl.addEventListener(
      'touchstart',
      function(event) {

        if (event.touches.length === 2) {

          var a = event.touches[0];
          var b = event.touches[1];

          touches = {
            distance: Math.hypot(
              a.clientX - b.clientX,
              a.clientY - b.clientY
            ),
            scale: zoomScale
          };

        } else if (
          event.touches.length === 1 &&
          zoomScale > 1
        ) {

          touches = {
            x: event.touches[0].clientX - zoomX,
            y: event.touches[0].clientY - zoomY
          };
        }

      },
      { passive: true }
    );

    // Масштабирование двумя пальцами
    // и перемещение одним пальцем
    imgEl.addEventListener(
      'touchmove',
      function(event) {

        if (!touches) return;

        if (
          event.touches.length === 2 &&
          touches.distance
        ) {

          event.preventDefault();

          var a = event.touches[0];
          var b = event.touches[1];

          var distance = Math.hypot(
            a.clientX - b.clientX,
            a.clientY - b.clientY
          );

          setZoom(
            touches.scale *
            distance /
            touches.distance
          );

        } else if (
          event.touches.length === 1 &&
          zoomScale > 1 &&
          touches.x !== undefined
        ) {

          event.preventDefault();

          zoomX =
            event.touches[0].clientX - touches.x;

          zoomY =
            event.touches[0].clientY - touches.y;

          applyZoom();
        }

      },
      { passive: false }
    );

    // Завершение касания
    imgEl.addEventListener(
      'touchend',
      function() {
        touches = null;
      }
    );

    imgEl.addEventListener(
      'touchcancel',
      function() {
        touches = null;
      }
    );

    // Один щелчок мышью: увеличение в точке нажатия, второй сбрасывает масштаб.
    // Сенсорные жесты не изменяются.
    imgEl.addEventListener('click', function(event) {
      if ((event.pointerType || lastImagePointerType) !== 'mouse' || dragging) return;
      if (imageDragMoved) { imageDragMoved = false; return; }
      if (!modal || !modal.classList.contains('open')) return;
      event.preventDefault();
      if (zoomScale > 1) {
        resetZoom();
        return;
      }
      var rect = imgEl.getBoundingClientRect();
      zoomX = -(event.clientX - rect.left - rect.width / 2);
      zoomY = -(event.clientY - rect.top - rect.height / 2);
      setZoom(2);
    });

  }
  // ==========================================
    // Индивидуальное оформление описаний без изменения общих стилей.
    function applyCaptionLayout(item) {
      if (!captionEl || !descEl) return;
      var path = item && item.basePath || '';
      var isLetter = path.indexOf('Desk at the End of the Mezzanine(1)') !== -1;
      var isBooks = path.indexOf('Books from Vladimir Lenin\'s Personal Collection(1)') !== -1;
      var isClothing = path.indexOf('Dress, coat, jacket(0)') !== -1;
      var isFamily = path.indexOf('Brothers and Sisters') !== -1 || path.indexOf('Parents') !== -1;
      var specialLeft = isLetter || isBooks || isClothing || isFamily;
      captionEl.classList.toggle('align-left', specialLeft || ((item && item.desc || '').length > 260));
      descEl.style.textAlign = specialLeft ? 'left' : '';
      descEl.style.textIndent = isLetter ? '1.5em' : '0';
      descEl.style.whiteSpace = 'pre-line';
    }
  // ОТОБРАЖЕНИЕ ЭКСПОНАТОВ
  // ==========================================

  var activeRequest = 0;

  // Открытие карточки без фотографии
  function showTextCard(title, text) {
    if (!modal) return;

    ++loadToken;
    ++activeRequest;

    currentGallery = [];
    currentIndex = 0;

    resetZoom();

    if (imgEl) {
      imgEl.onload = null;
      imgEl.onerror = null;
      imgEl.removeAttribute('src');
      imgEl.style.opacity = '1';
    }

    if (loaderEl) {
      loaderEl.classList.remove('visible');
    }

    if (prevBtn) {
      prevBtn.classList.remove('visible');
    }

    if (nextBtn) {
      nextBtn.classList.remove('visible');
    }

    if (counterEl) {
      counterEl.classList.remove('visible');
    }

    if (titleEl) {
      titleEl.textContent = title || '';
    }

    if (descEl) {
      descEl.textContent = text || '';
      descEl.style.textIndent = '0';
      descEl.style.textAlign = '';
    }

    if (captionEl) {
      captionEl.classList.add('visible');
      captionEl.classList.toggle(
        'align-left',
        (text || '').length > 260
      );
    }

    modal.classList.add('text-only', 'open');
    modal.setAttribute('aria-hidden', 'false');
  }

  // ==========================================
  // ОТОБРАЖЕНИЕ ФОТОГРАФИИ В ГАЛЕРЕЕ
  // ==========================================

  function renderSlide(index) {

    if (!modal || !currentGallery.length) return;

    if (
      index < 0 ||
      index >= currentGallery.length
    ) {
      return;
    }

    currentIndex = index;

    var item = currentGallery[index];
    var token = ++loadToken;

    resetZoom();

    // Hide previous slide information until the new image is ready.
    if (prevBtn) prevBtn.classList.remove('visible');
    if (nextBtn) nextBtn.classList.remove('visible');
    if (counterEl) counterEl.classList.remove('visible');
    if (captionEl) captionEl.classList.remove('visible');

    // Сразу обновляем стрелки
    if (prevBtn) {
      prevBtn.classList.toggle(
        'visible',
        false
      );
    }

    if (nextBtn) {
      nextBtn.classList.toggle(
        'visible',
        false
      );
    }

    // Счётчик фотографий
    if (counterEl) {
      counterEl.textContent =
        (index + 1) + ' / ' + currentGallery.length;

      counterEl.classList.toggle(
        'visible',
        false
      );
    }

    // Сразу обновляем русское описание
    var title = item.title || '';
    var desc = item.desc || '';

    if (titleEl) {
      titleEl.textContent = title;
    }

    if (descEl) {
      descEl.textContent = desc;
    }

    if (captionEl) {
      captionEl.classList.toggle(
        'visible',
        false
      );

      captionEl.classList.toggle(
        'align-left',
        desc.length > 260
      );
    }

    applyCaptionLayout(item);

    // Подготавливаем область фотографии
    if (imgEl) {
      imgEl.onload = null;
      imgEl.onerror = null;
      imgEl.style.opacity = '0';
      imgEl.removeAttribute('src');
    }

    if (loaderEl) {
      loaderEl.classList.add('visible');
    }

    function revealLoadedSlide() {
      if (token !== loadToken) return;
      if (imgEl) imgEl.style.opacity = '1';
      if (prevBtn) prevBtn.classList.toggle('visible', currentIndex > 0);
      if (nextBtn) nextBtn.classList.toggle('visible', currentIndex < currentGallery.length - 1);
      if (counterEl) {
        counterEl.textContent = (currentIndex + 1) + ' / ' + currentGallery.length;
        counterEl.classList.toggle('visible', currentGallery.length > 1);
      }
      if (captionEl) captionEl.classList.toggle('visible', Boolean(title || desc));
      if (loaderEl) loaderEl.classList.remove('visible');
    }

    // Поиск исходного изображения
    probeImage(item.basePath, function(url) {

      // Игнорируем результат старой загрузки
      if (token !== loadToken) return;

      if (!url) {

        if (loaderEl) {
          loaderEl.classList.remove('visible');
        }

        // Если фотографии нет, но описание есть,
        // показываем текстовую карточку
        if (title || desc) {
          showTextCard(title, desc);
        } else {
          closeModal();
        }

        return;
      }

      if (!imgEl) return;

      // Обработчик успешной загрузки
      imgEl.onload = function() {

        if (token !== loadToken) return;

        revealLoadedSlide();
      };

      // Обработчик ошибки изображения
      imgEl.onerror = function() {

        if (token !== loadToken) return;

        if (loaderEl) {
          loaderEl.classList.remove('visible');
        }

        if (title || desc) {
          showTextCard(title, desc);
        } else {
          closeModal();
        }
      };

      imgEl.src = url;

      // Изображение уже может находиться в кэше
      if (imgEl.complete && imgEl.naturalWidth > 0) {

        revealLoadedSlide();
      }

    });
  }

  // ==========================================
  // ОТКРЫТИЕ ГАЛЕРЕИ
  // ==========================================

  function openModalWithItems(items) {

    if (!modal || !items || !items.length) {
      return;
    }

    ++activeRequest;

    currentGallery = items;
    currentIndex = 0;

    modal.classList.remove('text-only');
    modal.classList.add('open');

    modal.setAttribute(
      'aria-hidden',
      'false'
    );

    renderSlide(0);
  }

  // ==========================================
  // ЗАКРЫТИЕ ОКНА
  // ==========================================

  function closeModal() {

    if (!modal) return;

    ++activeRequest;
    ++loadToken;

    modal.classList.remove(
      'open',
      'text-only'
    );

    modal.setAttribute(
      'aria-hidden',
      'true'
    );

    currentGallery = [];
    currentIndex = 0;

    resetZoom();

    if (imgEl) {
      imgEl.onload = null;
      imgEl.onerror = null;
      imgEl.removeAttribute('src');
    }

    if (loaderEl) {
      loaderEl.classList.remove('visible');
    }
  }

  // ==========================================
  // КНОПКИ И УПРАВЛЕНИЕ ГАЛЕРЕЕЙ
  // ==========================================

  if (closeBtn) {
    closeBtn.addEventListener(
      'click',
      closeModal
    );
  }

  if (backdrop) {
    backdrop.addEventListener(
      'click',
      closeModal
    );
  }

  if (prevBtn) {
    prevBtn.addEventListener(
      'click',
      function() {
        renderSlide(currentIndex - 1);
      }
    );
  }

  if (nextBtn) {
    nextBtn.addEventListener(
      'click',
      function() {
        renderSlide(currentIndex + 1);
      }
    );
  }

  // Управление клавиатурой
  document.addEventListener(
    'keydown',
    function(event) {

      if (
        !modal ||
        !modal.classList.contains('open')
      ) {
        return;
      }

      if (event.key === 'Escape') {
        closeModal();
      }

      if (event.key === 'ArrowLeft') {
        renderSlide(currentIndex - 1);
      }

      if (event.key === 'ArrowRight') {
        renderSlide(currentIndex + 1);
      }
    }
  );
  // ==========================================
  // ОПРЕДЕЛЕНИЕ ЭКСПОНАТА
  // ==========================================

  function hotspotKey(hotspot) {

    var title = stripHtml(hotspot.title);
    var text = stripHtml(hotspot.text);

    // Английское название может находиться в title
    if (
      title &&
      title !== 'Title' &&
      !/[а-яА-ЯёЁ]/.test(title)
    ) {
      return title;
    }

    return text;
  }

  // ==========================================
  // СОЗДАНИЕ ЭЛЕМЕНТА ГАЛЕРЕИ
  // ==========================================

  function makeGalleryItem(folder, name, catalog) {

    var entry = catalog[name] || {};

    return {
      basePath: 'media/' + folder + '/' + name,
      title: entry.title || '',
      desc: entry.desc || ''
    };
  }

  // ==========================================
  // ОБРАБОТКА НАЖАТИЯ НА ЗНАЧОК i
  // ==========================================

  function handleExhibitClick(sceneId, hotspot) {

    var rawTitle = stripHtml(hotspot.title);
    var rawText = stripHtml(hotspot.text);
    var key = hotspotKey(hotspot);

    // Отменяем предыдущий поиск фотографий
    var request = ++activeRequest;

    // ------------------------------------------
    // ЭКСКУРСОВОД И ПРИВЕТСТВИЕ
    // ------------------------------------------

    if (
      rawTitle === 'Экскурсовод' ||
      rawTitle.indexOf('Добро пожаловать') === 0
    ) {
      showTextCard(rawTitle, rawText);
      return;
    }

    // ------------------------------------------
    // ДВА ВЕНСКИХ СТУЛА
    // ------------------------------------------

    if (rawTitle === 'Стул венский') {
      showTextCard(rawTitle, rawText);
      return;
    }

    // ------------------------------------------
    // ПАТЕФОН
    // ------------------------------------------

    if (key === 'portreti') {
      openGramophone();
      return;
    }

    // ------------------------------------------
    // ИНТЕРАКТИВНАЯ КНИГА
    // ------------------------------------------

    if (sceneId === '1-') {

      if (
        key.indexOf('Lpage') !== -1 ||
        key.indexOf('left') !== -1
      ) {
        openModalWithItems(
          buildPortalFlipbook('left')
        );
        return;
      }

      if (
        key.indexOf('Rpage') !== -1 ||
        key.indexOf('right') !== -1
      ) {
        openModalWithItems(
          buildPortalFlipbook('right')
        );
        return;
      }
    }

    // ------------------------------------------
    // ПАПКА ПОМЕЩЕНИЯ
    // ------------------------------------------

    var folder = SCENE_FOLDERS[sceneId];

    if (!folder) return;

    var catalog = EXHIBIT_DATA[folder] || {};

    // ------------------------------------------
    // ДВЕ ОТДЕЛЬНЫЕ КАРТИНЫ В ПРИХОЖЕЙ
    // ------------------------------------------

    if (
      sceneId === '0-' &&
      (
        key === "Vladimir Lenin's Meeting with Social Democrats in Ufa(1)" ||
        key === "Vladimir Lenin's Meeting with Social Democrats in Ufa(2)"
      )
    ) {

      var separateItem = makeGalleryItem(
        folder,
        key,
        catalog
      );

      probeImage(
        separateItem.basePath,
        function(url) {

          if (request !== activeRequest) return;

          if (url) {
            openModalWithItems([separateItem]);
          }
        }
      );

      return;
    }

    // ------------------------------------------
    // ПОИСК НУМЕРОВАННОЙ ГАЛЕРЕИ
    // ------------------------------------------
    var match = key.match(/^(.*)\((\d+)\)$/);

    if (match) {

      var baseName = match[1];
      var selectedNumber = parseInt(match[2], 10);

      var selectedItem = makeGalleryItem(
        folder,
        key,
        catalog
      );

      // Сначала открываем выбранную фотографию
      probeImage(
        selectedItem.basePath,
        function(selectedUrl) {

          if (request !== activeRequest) return;

          if (!selectedUrl) {

            var missing = catalog[key] || {};

            if (missing.title || missing.desc) {
              showTextCard(
                missing.title || '',
                missing.desc || ''
              );
            }

            return;
          }

          var gallery = [selectedItem];
          var galleryNumbers = [selectedNumber];

          openModalWithItems(gallery);

          var galleryRequest = activeRequest;
          var highestKnown = selectedNumber;

          // Находим номера фотографий в каталоге
          var escapedBase = baseName.replace(
            /[.*+?^${}()|[\]\\]/g,
            '\\$&'
          );

          var namePattern = new RegExp(
            '^' + escapedBase + '\\((\\d+)\\)$'
          );

          Object.keys(catalog).forEach(
            function(name) {

              var numbered = name.match(namePattern);

              if (numbered) {
                highestKnown = Math.max(
                  highestKnown,
                  parseInt(numbered[1], 10)
                );
              }
            }
          );

          var misses = 0;

          // Ищем остальные фотографии
          function discover(number) {

            if (galleryRequest !== activeRequest) {
              return;
            }

            if (number > 100) return;

            // Не прекращаем поиск на первом пропуске
            if (
              number > highestKnown &&
              misses >= 2
            ) {
              return;
            }

            if (number === selectedNumber) {
              discover(number + 1);
              return;
            }

            var name =
              baseName + '(' + number + ')';

            var candidate = makeGalleryItem(
              folder,
              name,
              catalog
            );

            probeImage(
              candidate.basePath,
              function(url) {

                if (
                  galleryRequest !== activeRequest ||
                  currentGallery !== gallery
                ) {
                  return;
                }

                if (url) {

                  misses = 0;

                  // Сохраняем правильный порядок
                  var insertAt = 0;

                  while (
                    insertAt < galleryNumbers.length &&
                    galleryNumbers[insertAt] < number
                  ) {
                    insertAt++;
                  }

                  galleryNumbers.splice(
                    insertAt,
                    0,
                    number
                  );

                  gallery.splice(
                    insertAt,
                    0,
                    candidate
                  );

                  // Сохраняем выбранную фотографию
                  if (insertAt <= currentIndex) {
                    currentIndex++;
                  }

                  // Обновляем стрелки
                  if (prevBtn) {
                    prevBtn.classList.toggle(
                      'visible',
                      currentIndex > 0 && imgEl && imgEl.style.opacity === '1'
                    );
                  }

                  if (nextBtn) {
                    nextBtn.classList.toggle(
                      'visible',
                      currentIndex < gallery.length - 1 && imgEl && imgEl.style.opacity === '1'
                    );
                  }

                  // Обновляем счётчик
                  if (counterEl) {

                    counterEl.textContent =
                      (currentIndex + 1) +
                      ' / ' +
                      gallery.length;

                    counterEl.classList.toggle(
                      'visible',
                      gallery.length > 1 && imgEl && imgEl.style.opacity === '1'
                    );
                  }

                } else {

                  misses++;
                }

                discover(number + 1);
              }
            );
          }

          discover(0);
        }
      );

      return;
    }

    // ------------------------------------------
    // ОДИНОЧНАЯ ФОТОГРАФИЯ
    // ------------------------------------------

    var item = makeGalleryItem(
      folder,
      key,
      catalog
    );

    probeImage(
      item.basePath,
      function(url) {

        if (request !== activeRequest) return;

        if (url) {

          openModalWithItems([item]);

        } else {

          // Если фотография отсутствует,
          // но есть русское описание
          var entry = catalog[key] || {};

          if (entry.title || entry.desc) {
            showTextCard(
              entry.title,
              entry.desc
            );
          }
        }
      }
    );
  }
  // ==========================================
  // СОЗДАНИЕ ПАНОРАМ
  // ==========================================

  var scenes = data.scenes.map(function(sceneData) {

    // Папка с исходными тайлами панорамы
    var urlPrefix = 'tiles';

    // Источник изображения
    var source = Marzipano.ImageUrlSource.fromString(
      urlPrefix +
      '/' +
      sceneData.id +
      '/{z}/{f}/{y}/{x}.jpg',
      {
        cubeMapPreviewUrl:
          urlPrefix +
          '/' +
          sceneData.id +
          '/preview.jpg'
      }
    );

    // Геометрия панорамы
    var geometry = new Marzipano.CubeGeometry(
      sceneData.levels
    );

    // Ограничения обзора
    var limiter = Marzipano.RectilinearView.limit.traditional(
      sceneData.faceSize,
      100 * Math.PI / 180,
      120 * Math.PI / 180
    );

    // Начальное направление камеры
    var view = new Marzipano.RectilinearView(
      sceneData.initialViewParameters,
      limiter
    );

    // Создание сцены
    var scene = viewer.createScene({
      source: source,
      geometry: geometry,
      view: view,
      pinFirstLevel: true
    });

    // ==========================================
    // ПЕРЕХОДЫ МЕЖДУ ПОМЕЩЕНИЯМИ
    // ==========================================

    sceneData.linkHotspots.forEach(
      function(hotspot) {

        var element = createLinkHotspotElement(
          hotspot
        );

        scene.hotspotContainer().createHotspot(
          element,
          {
            yaw: hotspot.yaw,
            pitch: hotspot.pitch
          }
        );
      }
    );

    // ==========================================
    // ИНФОРМАЦИОННЫЕ ЗНАЧКИ i
    // ==========================================

    sceneData.infoHotspots.forEach(
      function(hotspot) {

        var element = createInfoHotspotElement(
          sceneData.id,
          hotspot
        );

        scene.hotspotContainer().createHotspot(
          element,
          {
            yaw: hotspot.yaw,
            pitch: hotspot.pitch
          }
        );
      }
    );

    // Возвращаем созданную сцену
    return {
      data: sceneData,
      scene: scene,
      view: view
    };

  });
  // ==========================================
  // АВТОМАТИЧЕСКОЕ ВРАЩЕНИЕ
  // ==========================================

  var autorotate = Marzipano.autorotate({
    yawSpeed: 0.03,
    targetPitch: 0,
    targetFov: Math.PI / 2
  });

  // Начальное состояние автовращения
  if (
    data.settings.autorotateEnabled &&
    autorotateToggleElement
  ) {
    autorotateToggleElement.classList.add('enabled');
  }

  // Кнопка включения и выключения вращения
  if (autorotateToggleElement) {
    autorotateToggleElement.addEventListener(
      'click',
      toggleAutorotate
    );
  }

  // ==========================================
  // ПОЛНОЭКРАННЫЙ РЕЖИМ
  // ==========================================

  if (
    screenfull &&
    screenfull.enabled &&
    data.settings.fullscreenButton
  ) {

    document.body.classList.add(
      'fullscreen-enabled'
    );

    if (fullscreenToggleElement) {

      fullscreenToggleElement.addEventListener(
        'click',
        function() {
          screenfull.toggle();
        }
      );

      screenfull.on('change', function() {

        fullscreenToggleElement.classList.toggle(
          'enabled',
          screenfull.isFullscreen
        );

      });
    }

  } else {

    document.body.classList.add(
      'fullscreen-disabled'
    );

  }

  // ==========================================
  // МЕНЮ ПОМЕЩЕНИЙ
  // ==========================================

  if (sceneListToggleElement) {

    sceneListToggleElement.addEventListener(
      'click',
      toggleSceneList
    );

  }

  // На компьютере меню открыто изначально
  if (
    !document.body.classList.contains('mobile')
  ) {
    showSceneList();
  }

  // Подключение кнопок помещений
  scenes.forEach(function(scene) {

    var selector =
      '#sceneList .scene[data-id="' +
      scene.data.id +
      '"]';

    var element = document.querySelector(selector);

    if (!element) return;

    element.addEventListener(
      'click',
      function() {

        switchScene(scene);

        // На телефоне закрываем меню
        // после выбора помещения
        if (
          document.body.classList.contains('mobile')
        ) {
          hideSceneList();
        }

      }
    );

  });

  // ==========================================
  // КНОПКИ УПРАВЛЕНИЯ ПАНОРАМОЙ
  // ==========================================

  var viewUpElement =
    document.querySelector('#viewUp');

  var viewDownElement =
    document.querySelector('#viewDown');

  var viewLeftElement =
    document.querySelector('#viewLeft');

  var viewRightElement =
    document.querySelector('#viewRight');

  var viewInElement =
    document.querySelector('#viewIn');

  var viewOutElement =
    document.querySelector('#viewOut');

  // Исходные параметры управления
  var velocity = 0.7;
  var friction = 3;

  var controls = viewer.controls();

  // Вверх
  if (viewUpElement) {
    controls.registerMethod(
      'upElement',
      new Marzipano.ElementPressControlMethod(
        viewUpElement,
        'y',
        -velocity,
        friction
      ),
      true
    );
  }

  // Вниз
  if (viewDownElement) {
    controls.registerMethod(
      'downElement',
      new Marzipano.ElementPressControlMethod(
        viewDownElement,
        'y',
        velocity,
        friction
      ),
      true
    );
  }

  // Влево
  if (viewLeftElement) {
    controls.registerMethod(
      'leftElement',
      new Marzipano.ElementPressControlMethod(
        viewLeftElement,
        'x',
        -velocity,
        friction
      ),
      true
    );
  }

  // Вправо
  if (viewRightElement) {
    controls.registerMethod(
      'rightElement',
      new Marzipano.ElementPressControlMethod(
        viewRightElement,
        'x',
        velocity,
        friction
      ),
      true
    );
  }

  // Приближение панорамы
  if (viewInElement) {
    controls.registerMethod(
      'inElement',
      new Marzipano.ElementPressControlMethod(
        viewInElement,
        'zoom',
        -velocity,
        friction
      ),
      true
    );
  }

  // Отдаление панорамы
  if (viewOutElement) {
    controls.registerMethod(
      'outElement',
      new Marzipano.ElementPressControlMethod(
        viewOutElement,
        'zoom',
        velocity,
        friction
      ),
      true
    );
  }
  // ==========================================
  // БЕЗОПАСНОЕ ОТОБРАЖЕНИЕ НАЗВАНИЙ
  // ==========================================

  function sanitize(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // ==========================================
  // ПЕРЕКЛЮЧЕНИЕ ПОМЕЩЕНИЙ
  // ==========================================

  function switchScene(scene) {

    if (!scene) return;

    // Останавливаем вращение
    stopAutorotate();

    // Восстанавливаем начальный обзор помещения
    scene.view.setParameters(
      scene.data.initialViewParameters
    );

    // Переключаем панораму
    scene.scene.switchTo();

    // Возобновляем вращение, если оно включено
    startAutorotate();

    // Обновляем название и меню
    updateSceneName(scene);
    updateSceneList(scene);
  }

  // ==========================================
  // НАЗВАНИЕ ТЕКУЩЕГО ПОМЕЩЕНИЯ
  // ==========================================

  function updateSceneName(scene) {

    if (!sceneNameElement || !scene) return;

    sceneNameElement.textContent =
      scene.data.name || '';
  }

  // ==========================================
  // ВЫДЕЛЕНИЕ ПОМЕЩЕНИЯ В МЕНЮ
  // ==========================================

  function updateSceneList(scene) {

    if (!scene) return;

    for (
      var i = 0;
      i < sceneElements.length;
      i++
    ) {

      var element = sceneElements[i];

      var isCurrent =
        element.getAttribute('data-id') ===
        scene.data.id;

      element.classList.toggle(
        'current',
        isCurrent
      );
    }
  }

  // ==========================================
  // ОТКРЫТИЕ МЕНЮ ПОМЕЩЕНИЙ
  // ==========================================

  function showSceneList() {

    if (sceneListElement) {
      sceneListElement.classList.add('enabled');
    }

    if (sceneListToggleElement) {
      sceneListToggleElement.classList.add('enabled');
    }
  }

  // ==========================================
  // ЗАКРЫТИЕ МЕНЮ ПОМЕЩЕНИЙ
  // ==========================================

  function hideSceneList() {

    if (sceneListElement) {
      sceneListElement.classList.remove('enabled');
    }

    if (sceneListToggleElement) {
      sceneListToggleElement.classList.remove('enabled');
    }
  }

  // ==========================================
  // ПЕРЕКЛЮЧЕНИЕ СОСТОЯНИЯ МЕНЮ
  // ==========================================

  function toggleSceneList() {

    if (!sceneListElement) return;

    if (
      sceneListElement.classList.contains('enabled')
    ) {
      hideSceneList();
    } else {
      showSceneList();
    }
  }

  // ==========================================
  // ЗАПУСК АВТОМАТИЧЕСКОГО ВРАЩЕНИЯ
  // ==========================================

  function startAutorotate() {

    if (!autorotateToggleElement) return;

    if (
      !autorotateToggleElement.classList.contains(
        'enabled'
      )
    ) {
      return;
    }

    viewer.startMovement(autorotate);

    viewer.setIdleMovement(
      3000,
      autorotate
    );
  }

  // ==========================================
  // ОСТАНОВКА АВТОМАТИЧЕСКОГО ВРАЩЕНИЯ
  // ==========================================

  function stopAutorotate() {

    viewer.stopMovement();

    viewer.setIdleMovement(Infinity);
  }

  // ==========================================
  // ВКЛЮЧЕНИЕ И ВЫКЛЮЧЕНИЕ АВТОВРАЩЕНИЯ
  // ==========================================

  function toggleAutorotate() {

    if (!autorotateToggleElement) return;

    if (
      autorotateToggleElement.classList.contains(
        'enabled'
      )
    ) {

      autorotateToggleElement.classList.remove(
        'enabled'
      );

      stopAutorotate();

    } else {

      autorotateToggleElement.classList.add(
        'enabled'
      );

      startAutorotate();
    }
  }
  // ==========================================
  // СТРЕЛКИ ПЕРЕХОДА МЕЖДУ ПОМЕЩЕНИЯМИ
  // ==========================================

  function createLinkHotspotElement(hotspot) {

    var wrapper = document.createElement('div');

    wrapper.classList.add(
      'hotspot',
      'link-hotspot'
    );

    // Значок перехода
    var icon = document.createElement('img');

    icon.src = 'img/link.png';
    icon.classList.add('link-hotspot-icon');
    icon.alt = 'Перейти в другое помещение';

    // Сохраняем исходный угол поворота стрелки
    icon.style.transform =
      'rotate(' + hotspot.rotation + 'rad)';

    // Переход по нажатию
    wrapper.addEventListener(
      'click',
      function(event) {

        event.stopPropagation();

        var targetScene = findSceneById(
          hotspot.target
        );

        if (targetScene) {
          switchScene(targetScene);
        }
      }
    );

    // Подсказка с названием помещения
    var tooltip = document.createElement('div');

    tooltip.classList.add(
      'hotspot-tooltip',
      'link-hotspot-tooltip'
    );

    var targetData = findSceneDataById(
      hotspot.target
    );

    tooltip.textContent = targetData
      ? targetData.name
      : '';

    wrapper.appendChild(icon);
    wrapper.appendChild(tooltip);

    stopTouchAndScrollEventPropagation(wrapper);

    return wrapper;
  }

  // ==========================================
  // ИНФОРМАЦИОННЫЕ ЗНАЧКИ i
  // ==========================================

  function createInfoHotspotElement(sceneId, hotspot) {

    var wrapper = document.createElement('div');

    wrapper.classList.add(
      'hotspot',
      'info-hotspot'
    );

    var header = document.createElement('div');

    header.classList.add(
      'info-hotspot-header'
    );

    // Обёртка значка
    var iconWrapper = document.createElement('div');

    iconWrapper.classList.add(
      'info-hotspot-icon-wrapper'
    );

    // Сам значок i
    var icon = document.createElement('img');

    icon.src = 'img/info.png';
    icon.classList.add('info-hotspot-icon');
    icon.alt = 'Информация об экспонате';

    iconWrapper.appendChild(icon);
    header.appendChild(iconWrapper);

    // ==========================================
    // РУССКИЕ ПОДСКАЗКИ
    // ==========================================

    var cleanTitle = stripHtml(hotspot.title);
    var keyName = hotspotKey(hotspot);

    var hoverText = '';

    // Патефон
    if (keyName === 'portreti') {

      hoverText = 'Завести патефон';

    // Экскурсовод и приветствие
    } else if (
      cleanTitle === 'Экскурсовод' ||
      cleanTitle.indexOf('Добро пожаловать') === 0
    ) {

      hoverText = cleanTitle;

    // Венские стулья
    } else if (cleanTitle === 'Стул венский') {

      hoverText = 'Стул венский';

    // Интерактивная книга
    } else if (
      keyName.indexOf('Lpage') !== -1
    ) {

      hoverText = 'Листаемый стенд (левый)';

    } else if (
      keyName.indexOf('Rpage') !== -1
    ) {

      hoverText = 'Листаемый стенд (правый)';
    }

    // Создаём подсказку только при наличии текста
    if (hoverText) {

      var tooltip = document.createElement('div');

      tooltip.classList.add(
        'info-hotspot-tooltip'
      );

      tooltip.textContent =
        hoverText.length > 52
          ? hoverText.slice(0, 49) + '...'
          : hoverText;

      header.appendChild(tooltip);
    }

    // ==========================================
    // НАЖАТИЕ НА ЗНАЧОК i
    // ==========================================

    header.addEventListener(
      'click',
      function(event) {

        event.stopPropagation();

        handleExhibitClick(
          sceneId,
          hotspot
        );
      }
    );

    wrapper.appendChild(header);

    stopTouchAndScrollEventPropagation(wrapper);

    return wrapper;
  }

  // ==========================================
  // ЗАЩИТА УПРАВЛЕНИЯ ПАНОРАМОЙ
  // ==========================================

  function stopTouchAndScrollEventPropagation(element) {

    var eventList = [
      'touchstart',
      'touchmove',
      'touchend',
      'touchcancel',
      'wheel',
      'mousewheel'
    ];

    eventList.forEach(function(eventName) {

      element.addEventListener(
        eventName,
        function(event) {
          event.stopPropagation();
        }
      );

    });
  }

  // ==========================================
  // ПОИСК СОЗДАННОЙ ПАНОРАМЫ ПО ID
  // ==========================================

  function findSceneById(id) {

    for (var i = 0; i < scenes.length; i++) {

      if (scenes[i].data.id === id) {
        return scenes[i];
      }
    }

    return null;
  }

  // ==========================================
  // ПОИСК ДАННЫХ ПОМЕЩЕНИЯ
  // ==========================================

  function findSceneDataById(id) {

    for (
      var i = 0;
      i < data.scenes.length;
      i++
    ) {

      if (data.scenes[i].id === id) {
        return data.scenes[i];
      }
    }

    return null;
  }

  // ==========================================
  // ЗАПУСК ВИРТУАЛЬНОГО ТУРА
  // ==========================================

  if (scenes.length > 0) {
    switchScene(scenes[0]);
  }

})();
