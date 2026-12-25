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

  if (window.matchMedia) {
    var setMode = function() {
      if (mql.matches) {
        document.body.classList.remove('desktop');
        document.body.classList.add('mobile');
      } else {
        document.body.classList.remove('mobile');
        document.body.classList.add('desktop');
      }
    };
    var mql = matchMedia("(max-width: 500px), (max-height: 500px)");
    setMode();
    mql.addListener(setMode);
  } else {
    document.body.classList.add('desktop');
  }

  document.body.classList.add('no-touch');
  window.addEventListener('touchstart', function() {
    document.body.classList.remove('no-touch');
    document.body.classList.add('touch');
  });

  if (bowser.msie && parseFloat(bowser.version) < 11) {
    document.body.classList.add('tooltip-fallback');
  }

  var viewerOpts = {
    controls: {
      mouseViewMode: data.settings.mouseViewMode
    }
  };

  var viewer = new Marzipano.Viewer(panoElement, viewerOpts);

  var SCENE_FOLDERS = {
    '0-': 'Entrance Hall',
    '1-': 'Portal',
    '2--': 'Main Exhibition Hall',
    '3--': 'Side Room',
    '4--': 'Mezzanine - Start',
    '5--': 'Mezzanine - Middle',
    '6--': 'Mezzanine - End'
  };

    var HOVER_LABELS = {
    'portreti': 'Завести патефон',
    '1 Lpage': 'Листаемый стенд (левый)',
    '1 Rpage': 'Листаемый стенд (правый)'
  };


  var EXHIBIT_DATA = {
    'Entrance Hall': {
'Meeting of Vladimir Lenin and Nadezhda Krupskaya with Alexander Tsyurupa, Agent of the Iskra Newspaper': {
  title: 'Встреча В.И. Ленина и Н.К. Крупской с агентом газеты «Искра» А.Д. Цюрупой',
  desc: 'Автор: Н.А. Иванов. 1984 г.'
},

"Vladimir Lenin's Arrival in Ufa": {
  title: 'Приезд В.И. Ленина в Уфу. Лето 1900 года',
  desc: 'Автор: Н.А. Иванов. 1984 г.'
},

'Mosaic Panel. Vladimir Lenin Lived and Worked Here': {
  title: 'Панно. Мозаика. «Здесь жил и работал В.И. Ленин». 1985 г.',
  desc: 'Автор: А.Н. Романов'
},

'Sculpture. League of Struggle for the Emancipation of the Working Class': {
  title: 'Скульптура. «Союз борьбы за освобождение рабочего класса»',
  desc: 'Автор: В.Е. Цигаль'
},
      'Architectural model of the old Ufa railway station and the historical building of the V.I. Lenin House Museum in Ufa(0)': {
        title: '',
        desc: 'Старый железнодорожный вокзал г. Уфы и историческое здание Дома-музея В.И. Ленина (начало XX в.)'
      },
      'Display Case Dedicated to the Publication and Clandestine Delivery of the Newspaper Iskra(0)': {
        title: '',
        desc: 'Витрина, посвящённая изданию и нелегальной доставке газеты «Искра» (1900–1903 гг.)'
      },
      'Interior Detail(0)': {
        title: '',
        desc: 'Фрагмент исторического интерьера прихожей начала XX века'
      }
    },

    'Main Exhibition Hall': {
      'Mosaic Panel. Vladimir Lenin Lived and Worked Here': {
        title: 'Панно. Мозаика. «Здесь жил и работал В.И. Ленин». 1985 г.',
        desc: 'Автор: А.Н. Романов'
      },
      'Sculpture. League of Struggle for the Emancipation of the Working Class': {
        title: 'Скульптура. «Союз борьбы за освобождение рабочего класса»',
        desc: 'Автор: В.Е. Цигаль'
      },
      'Meeting of Vladimir Lenin and Nadezhda Krupskaya with Iskra Agent Alexander Tsyurupa': {
        title: 'Встреча В.И. Ленина и Н.К. Крупской с агентом газеты «Искра» А.Д. Цюрупой',
        desc: 'Автор: Н.А. Иванов. 1984 г.'
      },
      'Arrival of Vladimir Lenin in Ufa. Summer 1900': {
        title: 'Приезд В.И. Ленина в Уфу. Лето 1900 года',
        desc: 'Автор: Н.А. Иванов. 1984 г.'
      },
      'Dress, coat, jacket(0)': {
        title: '',
        desc: 'Платье, пальто и сарафан Н.К. Крупской'
      },
      'Dress, coat, jacket(1)': {
        title: '',
        desc: 'Интересный факт: на снимке Надежда Константиновна Крупская запечатлена в кругу пионеров в том самом платье, что хранится в этой витрине'
      },
      'Exhibition Dedicated to Commemorative Medals and Badges Marking Vladimir Lenin\'s Birth Anniversaries': {
        title: '',
        desc: 'Выставка, посвящённая памятным медалям и значкам к годовщинам со дня рождения В. И. Ленина'
      },
      'Exhibition Dedicated to Komsomol Day(0)': {
        title: '',
        desc: 'Выставка, посвящённая Дню Комсомола'
      },
      'Exhibition Dedicated to Medals and Badges Bearing the Name of Vladimir Lenin': {
        title: '',
        desc: 'Выставка, посвящённая медалям и значкам, носящим имя В. И. Ленина'
      },
      'Exhibition Dedicated to Nadezhda Krupskaya and Her Contribution to the Establishment of the Young Pioneer Organization(0)': {
        title: '',
        desc: 'Выставка, посвящённая личности Надежды Константиновны Крупской и её вкладу в создание пионерской организации'
      },
      'Exhibition Vladimir Lenin and the October Revolution(0)': {
        title: '',
        desc: 'Выставка «Ленин и Октябрьская революция 1917 г.»'
      },
      'Exhibition Vladimir Lenin and the October Revolution': {
        title: '',
        desc: 'Выставка «Ленин и Октябрьская революция 1917 г.»'
      },
      'Exhibition Vladimir Lenin\'s Birthday': {
        title: '',
        desc: 'Выставка «День рождения В.И. Ленина»'
      }
      ,
      'Longcase Clock': {
        title: '',
        desc: 'Часы напольные.\nГермания. Фирма «Embee». Конец XIX в.\nДуб, стекло, сталь'
      },
      'Mosaic Panel. Vladimir Lenin': {
        title: 'Панно. Мозаика. «В.И.Ленин»',
        desc: 'Автор. А.Н. Романов, 1986 г.'
      },
      'Painting. Vladimir Lenin (Ulyanov), Chairman of the Council of People\'s Commissars': {
        title: 'Картина. «В.И. Ленин (Ульянов) Председатель СНК»',
        desc: 'Автор Н. Филатов. 1985 г.'
      },
      'Painting. Vladimir Lenin on the Tribune': {
        title: 'Картина. «В.И. Ленин на трибуне»',
        desc: 'Автор Н. Куприянов. 1985 г.'
      },
      'Portrait of Nadezhda Krupskaya. First Floor': {
        title: 'Портрет Н.К. Крупской 1900 г.',
        desc: 'Автор Н. Куприянов 1990 г.'
      },
      'Portrait of Vladimir Lenin by the Soviet artist Ivan Kosmin': {
        title: 'Портрет В. И. Ленина',
        desc: 'Автор И.В. Космин 1953 г. Копия'
      },
      'Sculpture. Vladimir Lenin and Nadezhda Krupskaya': {
        title: 'Скульптура. «В.И.Ленин и Н.К.Крупская»',
        desc: 'Автор А.С.Посядо, 1986 г.'
      },
      'Sculpture. Vladimir Lenin and the October Revolution(1)': {
        title: 'В.И.Ленин и Октябрь. Бронза, литье. 1985 г. (анфас)',
        desc: 'Автор: Кнорре А.Г. (1928-2002)'
      },
      'Sculpture. Vladimir Lenin and the October Revolution(2)': {
        title: '',
        desc: '(левый профиль)'
      },
      'Sculpture. Vladimir Lenin Signing the Decree on the Formation of the Bashkir ASSR': {
        title: 'Скульптура. «В.И.Ленин подписывает декрет об образовании Башкирской АССР»',
        desc: 'Автор: Л.Озолина. 1985 г.'
      },
      'Sculpture. Vladimir Lenin': {
        title: 'Владимир Ильич Ленин. Гипс. 1947 г.',
        desc: 'Автор: Манизер М.Г. (1891 – 1966)'
      },
      'Upright Piano(0)': {
        title: 'Пианино. Дерево, металл',
        desc: 'Дрезден, Германия. Фирма «Rönisch». 1900 – 1910 г.г'
      },
      'Upright Piano(1)': {
        title: '',
        desc: 'Макет паровоза 293, на котором В.И. Ленин прибыл в Петроград 3 апреля 1917 г.'
      },
      'Upright Piano(2)': {
        title: '',
        desc: 'Патефон. Передан в дар Сахабутдиновым Раисом Абзалетдиновичем (Дюртюлинское МО БРО ПП КПРФ)'
      },
      'Vladimir Lenin and Nadezhda Krupskaya in Ufa': {
        title: 'Картина «В.И. Ленин и Н.К. Крупская в Уфе»',
        desc: 'Автор: Иванов Н.А. Город Уфа. 1984 г.'
      },
      'Young Pioneer Corner(0)': {
        title: '',
        desc: 'Уголок пионерии'
      }
    }
    ,
    'Side Room': {
      'Architectural Model of House No. 58 on Moskovskaya Street in Simbirsk, Where the Ulyanov Family Lived': {
        title: '',
        desc: 'Макет дома № 58 по ул.Московской в г.Симбирске (ныне г.Ульяновск, ул.Ленина), где жила семья Ульяновых в 1878- 1887 гг.'
      },
      'Archival Photograph. The Ulyanov Family': {
        title: '',
        desc: 'Семья Ульяновых. 1879 год'
      },
      'Archival Photographs of Old Ufa': {
        title: 'Старая Уфа',
        desc: 'Фотограф Аполлоний Александрович Зирах'
      },
      'Exhibition The Beauty and Power of the Native Language, Dedicated to Bashkir Language Day(0)': {
        title: 'Выставка Красота и сила родного языка, посвящена Дню башкирского языка',
        desc: 'Совместная выставка с Союзом театральных деятелей Республики Башкортостан'
      },
      'Model of the Cruiser Aurora': {
        title: 'Макет «Крейсер Аврора»',
        desc: 'Автор Исрафилов М.И. г.Уфа, 1970-е гг.'
      },
      'Painting. 2nd Congress of the Russian Social Democratic Labour Party': {
        title: 'Картина. II съезд РСДРП. 1903 г.',
        desc: 'Автор: Виноградов, 1960 г.'
      },
      'Sculpture. Vladimir Lenin': {
        title: 'Скульптура. В.И.Ленин',
        desc: 'Фузеев Б.Д. Уфа, 1985 г.'
      },
      'Sculpture. Volodya Ulyanov as a Gymnasium Student': {
        title: 'Володя Ульянов-гимназист. Гипс. Копия. Цигаль В.Е',
        desc: 'Памятник установлен в г. Ульяновске на Привокзальной площади в 1954 г.'
      },
      'Sculpture. Volodya Ulyanov at the Age of Four': {
        title: 'Володя Ульянов в 4-х летнем возрасте',
        desc: 'Копия. Гипс'
      },
      'Vladimir Lenin\'s Brothers and Sisters': {
        title: '',
        desc: 'Верхний ряд (слева направо):\nАнна Ильинична Ульянова (1864–1935); Александр Ильич Ульянов (1866–1887); Владимир Ильич Ульянов (Ленин) (1870–1924)\nНижний ряд (слева направо):\nОльга Ильинична Ульянова (1871–1891); Дмитрий Ильич Ульянов (1874–1943); Мария Ильинична Ульянова (1878–1937)'
      },
      'Vladimir Lenin\'s Parents': {
        title: '',
        desc: 'Родители В.И. Ленина:\nИлья Николаевич Ульянов (1831–1886)\nМария Александровна Ульянова (1835–1916)'
      },
      'Vladimir Lenin\'s Student Years': {
        title: '',
        desc: 'Учёба В. И. Ленина в Симбирской гимназии и Казанском университете'
      }
    }
    ,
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
        desc: 'предметы быта'
      },
      'Household Items(3)': {
        title: '',
        desc: 'металлический эмалированный кувшин'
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
        desc: 'Этот жаровой самовар изготовлен в Туле на фабрике М. Слиозберга (в обиходе — Слюзберга) в 1910–1917 годах. Он выполнен из никелированной латуни в самом практичном фасоне «банка» и отличается фирменной ступенчатой крышкой, а также фигурной веткой крана'
      },
      'Samovar(1)': {
        title: '',
        desc: 'Выбитые на корпусе печати — это фирменное клеймо завода, Государственный герб, дававшийся как высший знак одобрения властей, и оттиски медалей, которые фабрика получила за победы на промышленных и торговых выставках'
      },
      'Tea Service': {
        title: '',
        desc: 'Чайный сервиз принадлежавший семье Чоглоковых.\nМосква. Предприятие «Товарищество М.С. Кузнецова».\nКон. XIX-нач. ХХ в.в. Фарфор'
      }
    },

    'Mezzanine - Middle': {
      'Blouse and Skirt(0)': {
        title: '',
        desc: 'Блуза (крепдешин) и юбка Н. К. Крупской'
      },
      'Dutch Stove(0)': {
        title: 'Отопительная печь голландка',
        desc: 'Рельефная топочная дверца уральского художественного литья (конец XIX века, выпускалась, в частности, на Каслинском и Кусинском заводах) с популярным сюжетом «Пожарное депо» — здание с каланчой в обрамлении гирлянд и птиц по бокам'
      },
      'Dutch Stove(1)': {
        title: '',
        desc: 'В центре створки размещена рельефная распустившаяся роза, по периметру — растительный орнамент (рокайльные завитки и листья), а внизу — ряд из семи вертикальных прорезей (душников) для подачи воздуха в топку, поскольку у классических «голландок» часто не было отдельного поддувала. Позже этот же рисунок перешёл и в раннесоветское печное литьё'
      },
      'Painting. Vladimir Lenin Among His Family': {
        title: 'Картина «В.И. Ленин среди родных». Лето 1900 г.',
        desc: 'Автор: Герасимов К. 1955 г.'
      },
      'Whatnot Stand(0)': {
        title: '',
        desc: 'Этажерка.\nУфа. Кон. XIX-нач. ХХ в.в. Дерево, лак.\nКустарное производство'
      }
    }
    ,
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
        desc: 'предметы быта'
      },
      'Household Items(3)': {
        title: '',
        desc: 'металлический эмалированный кувшин'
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
        desc: 'Этот жаровой самовар изготовлен в Туле на фабрике М. Слиозберга (в обиходе — Слюзберга) в 1910–1917 годах. Он выполнен из никелированной латуни в самом практичном фасоне «банка» и отличается фирменной ступенчатой крышкой, а также фигурной веткой крана'
      },
      'Samovar(1)': {
        title: '',
        desc: 'Выбитые на корпусе печати — это фирменное клеймо завода, Государственный герб, дававшийся как высший знак одобрения властей, и оттиски медалей, которые фабрика получила за победы на промышленных и торговых выставках'
      },
      'Tea Service': {
        title: '',
        desc: 'Чайный сервиз принадлежавший семье Чоглоковых.\nМосква. Предприятие «Товарищество М.С. Кузнецова».\nКон. XIX-нач. ХХ в.в. Фарфор'
      }
    }
  ,
    'Mezzanine - Middle': {
      'Blouse and Skirt(0)': {
        title: '',
        desc: 'Блуза (крепдешин) и юбка Н. К. Крупской'
      },
      'Dutch Stove(0)': {
        title: 'Отопительная печь голландка',
        desc: 'Рельефная топочная дверца уральского художественного литья (конец XIX века, выпускалась, в частности, на Каслинском и Кусинском заводах) с популярным сюжетом «Пожарное депо» — здание с каланчой в обрамлении гирлянд и птиц по бокам'
      },
      'Dutch Stove(1)': {
        title: '',
        desc: 'В центре створки размещена рельефная распустившаяся роза, по периметру — растительный орнамент (рокайльные завитки и листья), а внизу — ряд из семи вертикальных прорезей (душников) для подачи воздуха в топку, поскольку у классических «голландок» часто не было отдельного поддувала. Позже этот же рисунок перешёл и в раннесоветское печное литьё'
      },
      'Painting. Vladimir Lenin Among His Family': {
        title: 'Картина «В.И. Ленин среди родных». Лето 1900 г.',
        desc: 'Автор: Герасимов К. 1955 г.'
      },
      'Whatnot Stand(0)': {
        title: '',
        desc: 'Этажерка.\nУфа. Кон. XIX-нач. ХХ в.в. Дерево, лак.\nКустарное производство'
      }
    }
    ,
    'Mezzanine - End': {
      'Books from Vladimir Lenin\'s Personal Collection(1)': {
        title: 'Книги из личной коллекции В.И. Ленина',
        desc: 'Нижняя полка (справа налево): Н. Некрасов Стихотворения. т I, ч I, издание VI, СПб, 1873, 277 с.; Н. Добролюбов. Собрание сочинений. т 3, издание V, СПб, 1896, 548 с.; В. Белинский Избранные произведения. в 15-ти томах т 3, изд Фукса Б. К.; М. Задер. История Германии (на немец. яз.) т 1. 562, 564 с.; М. Задер. История Германии (на немец. яз.) т 2. 562, 564 с.; Н. Костомаров Русская история в описаниях ее главнейших деятелей. Выпуск I, СПб, 1873, 737 с.; Д. Иловайский. Сочинения. История России. т 2. Московско-Литовский период или собиратели России. М, 1884.\nСредняя полка (справа налево):\nКонан-Дойль А. Полное собрание сочинений. Михей Кларк: Исторический роман. Пер. с предисл. Н. Д. Облеухова. Т. 2, кн. 5–6. СПб.: Книгоизд-во П. П. Сойкина, 1909. 503 с.; Конан-Дойль А. Полное собрание сочинений. Вокруг красной лампы. Т. 3, кн. 9–10. СПб.: Книгоизд-во П. П. Сойкина, 1909. 237 с.; Книга. Ч. Ветринский (Вас. Е. Чешихин). Н. А. Некрасов в воспоминаниях современников, письмах и несобранных произведениях. М., 1911. XII, 303 с.; Н. Добролюбов. Собрание сочинений. т 4, СПб, 1896, 674 с.; Шарль Сеньобос. Политическая история современной Европы Эволюция партии и политических форм. 1814-1826, т I, СПб, 1898'
      },
      'Books from Vladimir Lenin\'s Personal Collection(2)': {
        title: 'Репродукция фотографии. Н. К. Крупская с матерью Елизаветой Васильевной',
        desc: 'Конец 1890-х гг. (около 1898 г.)'
      },
      'Desk at the End of the Mezzanine(0)': {
        title: '',
        desc: 'Письменный стол конца XIX — начала XX века с воссозданной обстановкой мемориальной комнаты В. И. Ленина и Н. К. Крупской периода её уфимской ссылки (1900–1901 гг.)'
      },
      'Desk at the End of the Mezzanine(1)': {
        title: 'Письмо В. И. Ленина матери М. А. Ульяновой. 2 июля 1900 г. (из Уфы в Подольск)',
        desc: 'Дорогая мамаша! К сожалению, должен сообщить тебе, что наше свидание несколько откладывается: я хочу съездить к товарищу в Сибирь, и потому раньше как 20-го или 21-го июля (вероятнее, однако, 20-го) проезжать через Подольск не буду. А затем мне останется только собрать вещи, выправить паспорта и можно ехать дальше. Если вещей ещё нет, очень прошу Митю принять самые энергичные меры, до собственной поездки включительно. Наши все здоровы и шлют приветы.\nКрепко обнимаю тебя, моя дорогая, и шлю привет всем нашим.\nТвой В. У.'
      },
      'Desk at the End of the Mezzanine(2)': {
        title: '',
        desc: 'На фотографии представлена первая полоса дореволюционной газеты «Уфимскія губернскія вѣдомости» (выпуск № 126 от четверга, 15 июня 1900 года)'
      },
      'Desk at the End of the Mezzanine(3)': {
        title: '',
        desc: 'Чернильница с перьевой ручкой'
      },
      'Desk at the End of the Mezzanine(4)': {
        title: '',
        desc: 'пресс-папье для промокания чернил'
      },
      'Desk at the End of the Mezzanine(5)': {
        title: '',
        desc: 'Настольная керосиновая лампа'
      }
      ,
      'Desk at the End of the Mezzanine(6)': {
        title: '',
        desc: 'выдвижной ящик с замком'
      },
      'Hanging Lamp': {
        title: 'Люстра подвесная (переделанная из керосиновой лампы)',
        desc: 'Конец XIX — начало XX века. Металл, литье; стекло молочное'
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
        desc: 'Меня зовут Руслан Хайрулин — я автор этого проекта. Если у вас появились вопросы о том, как создавался тур, или вы хотите заказать разработку похожего решения для своего пространства, буду рад пообщаться:\nПочта: fistahsax@gmail.com\nТелефон: +7 (908) 353-91-86'
      },
      'Nadezhda Krupskaya\'s Wall Clock': {
        title: '',
        desc: 'личные часики-ходики Н.К. Крупской подаренные ею к открытию музея 21 января 1941 года'
      },
      'Portrait at the End of the Mezzanine. Nadezhda Krupskaya': {
        title: '',
        desc: 'Портрет. Н.К. Крупская 1900 год.\nХудожник Н.А. Мамаев.\n1974 год'
      },
      'Vase-Shaped Table Kerosene Lamp(1)': {
        title: '',
        desc: 'Лампа керосиновая настольная вазообразная'
      },
      'Wallpaper Fragment': {
        title: '',
        desc: 'В старинном доме уфимских дворян Петра Николаевича и Прасковьи Ивановны Чоглоковых (Чуглоковых), которому уже 157 лет, сохранился удивительный артефакт — подлинный фрагмент старинных обоев. Недавно его загадку помогла раскрыть гостья из Москвы, студентка МГИМО и будущий дипломат.\nПобывав в одном из музеев Англии, она увидела точно такой же образец. Оказалось, что на рубеже XIX–XX веков (около 1900 года) эти обои производили на единственной в своём роде фабрике во Франции, где трудились исключительно женщины. Так небольшой кусочек бумаги связал уфимский особняк с европейскими музеями и редким французским производством позапрошлого века'
      }
    }
  };
 var gramophoneAudio = new Audio('media/portreti.mp3');
  gramophoneAudio.loop = false;

  var gramophonePlayer = document.getElementById('gramophonePlayer');
  var gramophoneToggleBtn = document.getElementById('gramophoneToggle');
  var gramophoneCloseBtn = document.getElementById('gramophoneClose');

  function openGramophone() {
    if (gramophonePlayer) {
      gramophonePlayer.classList.add('open');
      gramophonePlayer.setAttribute('aria-hidden', 'false');
    }
    gramophoneAudio.currentTime = 0;
    gramophoneAudio.play().catch(function() {});
    if (gramophoneToggleBtn) {
      gramophoneToggleBtn.innerHTML = '&#10074;&#10074;';
    }
  }

  function closeGramophone() {
    gramophoneAudio.pause();
    gramophoneAudio.currentTime = 0;
    if (gramophonePlayer) {
      gramophonePlayer.classList.remove('open');
      gramophonePlayer.setAttribute('aria-hidden', 'true');
    }
  }

  if (gramophoneToggleBtn) {
    gramophoneToggleBtn.addEventListener('click', function() {
      if (gramophoneAudio.paused) {
        gramophoneAudio.play().catch(function() {});
        gramophoneToggleBtn.innerHTML = '&#10074;&#10074;';
      } else {
        gramophoneAudio.pause();
        gramophoneToggleBtn.innerHTML = '&#9654;';
      }
    });
  }

  if (gramophoneCloseBtn) {
    gramophoneCloseBtn.addEventListener('click', closeGramophone);
  }

  gramophoneAudio.addEventListener('ended', function() {
    if (gramophoneToggleBtn) {
      gramophoneToggleBtn.innerHTML = '&#9654;';
    }
  });
var modal = document.getElementById('exhibitModal');
  var backdrop = modal ? modal.querySelector('.exhibit-backdrop') : null;
  var closeBtn = document.getElementById('exhibitClose');
  var prevBtn = document.getElementById('exhibitPrev');
  var nextBtn = document.getElementById('exhibitNext');
  var imgEl = document.getElementById('exhibitImage');
  var loaderEl = document.getElementById('exhibitLoader');
  var counterEl = document.getElementById('exhibitCounter');
  var captionEl = document.getElementById('exhibitCaption');
  var titleEl = document.getElementById('exhibitTitle');
  var descEl = document.getElementById('exhibitDesc');

  var currentGallery = [];
  var currentIndex = 0;
  var loadToken = 0;

  function stripHtml(str) {
    if (!str) return '';
    return str.replace(/<[^>]*>/g, '').trim();
  }

  function probeImage(basePath, callback) {
    var exts = ['.jpg', '.JPG', '.png', '.PNG', '.jpeg', '.JPEG'];
    var idx = 0;
    function tryNext() {
      if (idx >= exts.length) {
        callback(null);
        return;
      }
      var url = encodeURI(basePath + exts[idx]);
      idx++;
      var probe = new Image();
      probe.onload = function() {
        callback(url);
      };
      probe.onerror = tryNext;
      probe.src = url;
    }
    tryNext();
  }

  function buildPortalFlipbook(side) {
    var items = [];
    var total = side === 'left' ? 12 : 10;
    var suffix = side === 'left' ? 'Lpage' : 'Rpage';
    var folder = side === 'left'
      ? 'media/Portal/Interpretive Flipbook(left)/'
      : 'media/Portal/Interpretive Flipbook(right)/';
    for (var i = 1; i <= total; i++) {
      items.push({
        basePath: folder + i + ' ' + suffix,
        title: '',
        desc: ''
      });
    }
    return items;
  }
function renderSlide(index) {
    if (!currentGallery.length) return;
    currentIndex = index;
    var item = currentGallery[currentIndex];
    var token = ++loadToken;

    if (loaderEl) loaderEl.classList.add('visible');
    if (imgEl) imgEl.style.opacity = '0.35';

    if (prevBtn) {
      prevBtn.classList.toggle('visible', currentGallery.length > 1 && currentIndex > 0);
    }
    if (nextBtn) {
      nextBtn.classList.toggle('visible', currentGallery.length > 1 && currentIndex < currentGallery.length - 1);
    }
    if (counterEl) {
      if (currentGallery.length > 1) {
        counterEl.textContent = (currentIndex + 1) + ' / ' + currentGallery.length;
        counterEl.classList.add('visible');
      } else {
        counterEl.classList.remove('visible');
      }
    }

    var titleText = item.title || '';
    var descText = item.desc || '';
    if (titleEl) titleEl.textContent = titleText;
    if (descEl) descEl.textContent = descText;

    if (captionEl) {
      var hasText = Boolean(titleText || descText);
      captionEl.classList.toggle('visible', hasText);
      captionEl.classList.toggle('align-left', descText.length > 260);
    }

    probeImage(item.basePath, function(resolvedUrl) {
      if (token !== loadToken) return;
      if (loaderEl) loaderEl.classList.remove('visible');
      if (resolvedUrl && imgEl) {
        imgEl.src = resolvedUrl;
        imgEl.style.opacity = '1';
      }
    });
  }

  function openModalWithItems(items) {
    if (!modal || !items.length) return;
    currentGallery = items;
modal.classList.remove('text-only');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    renderSlide(0);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    currentGallery = [];
    if (imgEl) imgEl.src = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      if (currentIndex > 0) renderSlide(currentIndex - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      if (currentIndex < currentGallery.length - 1) renderSlide(currentIndex + 1);
    });
  }

  document.addEventListener('keydown', function(e) {
    if (!modal || !modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && currentIndex > 0) renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight' && currentIndex < currentGallery.length - 1) renderSlide(currentIndex + 1);
  });
    function openGuideText(title, text) {
  if (!modal) return;

  loadToken++;
  currentGallery = [];
  currentIndex = 0;

  if (imgEl) {
    imgEl.src = '';
    imgEl.style.opacity = '1';
  }

  if (loaderEl) loaderEl.classList.remove('visible');
  if (prevBtn) prevBtn.classList.remove('visible');
  if (nextBtn) nextBtn.classList.remove('visible');
  if (counterEl) counterEl.classList.remove('visible');

  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = text;

  if (captionEl) {
    captionEl.classList.add('visible');
    captionEl.classList.add('align-left');
  }

  modal.classList.add('text-only');
  modal.classList.add('open');
modal.setAttribute('aria-hidden', 'false');
}

function handleExhibitClick(sceneId, hotspot) {
  var rawTitle = stripHtml(hotspot.title);
    var rawText = stripHtml(hotspot.text);
if (
  rawTitle === 'Экскурсовод' ||
  rawTitle === 'Добро пожаловать в дом-музей им. В.И. Ленина!'
) {
  openGuideText(rawTitle, rawText);
  return;
}
    var hasValidTitle = rawTitle && rawTitle !== 'Title' && !/[а-яА-ЯёЁ]/.test(rawTitle);
    var keyName = hasValidTitle ? rawTitle : rawText;

    if (keyName === 'portreti') {
      openGramophone();
      return;
    }

    if (sceneId === '1-') {
      if (keyName.indexOf('Lpage') !== -1 || keyName.indexOf('left') !== -1) {
        openModalWithItems(buildPortalFlipbook('left'));
        return;
      }
      if (keyName.indexOf('Rpage') !== -1 || keyName.indexOf('right') !== -1) {
        openModalWithItems(buildPortalFlipbook('right'));
        return;
      }
    }

    var folderName = SCENE_FOLDERS[sceneId] || '';
    var folderDict = EXHIBIT_DATA[folderName] || {};
    var seriesMatch = keyName.match(/^(.*)\((\d+)\)$/);

    if (seriesMatch) {
      var baseName = seriesMatch[1];
      var startIdx = parseInt(seriesMatch[2], 10);
      var collected = [];

      var discoverNext = function(idx) {
        var key = baseName + '(' + idx + ')';
        var entry = folderDict[key];
        var basePath = 'media/' + folderName + '/' + key;

        probeImage(basePath, function(resolvedUrl) {
          if (!resolvedUrl) {
            if (!collected.length) {
              collected.push({
                basePath: basePath,
                title: entry ? entry.title : '',
                desc: entry ? entry.desc : ''
              });
            }
            openModalWithItems(collected);
            return;
          }
          collected.push({
            basePath: basePath,
            title: entry ? entry.title : '',
            desc: entry ? entry.desc : ''
          });
          discoverNext(idx + 1);
        });
      };

      discoverNext(startIdx);
      return;
    }

    var singleEntry = folderDict[keyName];
    var fallbackTitle = (rawTitle && rawTitle !== 'Title') ? rawTitle : '';
    var fallbackDesc = rawText || '';

    openModalWithItems([{
      basePath: 'media/' + folderName + '/' + keyName,
      title: singleEntry ? singleEntry.title : fallbackTitle,
      desc: singleEntry ? singleEntry.desc : fallbackDesc
    }]);
  }

  var scenes = data.scenes.map(function(sceneData) {
    var urlPrefix = "tiles";
    var source = Marzipano.ImageUrlSource.fromString(
      urlPrefix + "/" + sceneData.id + "/{z}/{f}/{y}/{x}.jpg",
      { cubeMapPreviewUrl: urlPrefix + "/" + sceneData.id + "/preview.jpg" }
    );
    var geometry = new Marzipano.CubeGeometry(sceneData.levels);
    var limiter = Marzipano.RectilinearView.limit.traditional(sceneData.faceSize, 100 * Math.PI / 180, 120 * Math.PI / 180);
    var view = new Marzipano.RectilinearView(sceneData.initialViewParameters, limiter);

    var scene = viewer.createScene({
      source: source,
      geometry: geometry,
      view: view,
      pinFirstLevel: true
    });

    sceneData.linkHotspots.forEach(function(hotspot) {
      var element = createLinkHotspotElement(hotspot);
      scene.hotspotContainer().createHotspot(element, { yaw: hotspot.yaw, pitch: hotspot.pitch });
    });

    sceneData.infoHotspots.forEach(function(hotspot) {
      var element = createInfoHotspotElement(sceneData.id, hotspot);
      scene.hotspotContainer().createHotspot(element, { yaw: hotspot.yaw, pitch: hotspot.pitch });
    });

    return {
      data: sceneData,
      scene: scene,
      view: view
    };
  });

  var autorotate = Marzipano.autorotate({
    yawSpeed: 0.03,
    targetPitch: 0,
    targetFov: Math.PI / 2
  });
  if (data.settings.autorotateEnabled) {
    autorotateToggleElement.classList.add('enabled');
  }

  autorotateToggleElement.addEventListener('click', toggleAutorotate);

  if (screenfull.enabled && data.settings.fullscreenButton) {
    document.body.classList.add('fullscreen-enabled');
    fullscreenToggleElement.addEventListener('click', function() {
      screenfull.toggle();
    });
    screenfull.on('change', function() {
      if (screenfull.isFullscreen) {
        fullscreenToggleElement.classList.add('enabled');
      } else {
        fullscreenToggleElement.classList.remove('enabled');
      }
    });
  } else {
    document.body.classList.add('fullscreen-disabled');
  }

  sceneListToggleElement.addEventListener('click', toggleSceneList);

  if (!document.body.classList.contains('mobile')) {
    showSceneList();
  }

  scenes.forEach(function(scene) {
    var el = document.querySelector('#sceneList .scene[data-id="' + scene.data.id + '"]');
    el.addEventListener('click', function() {
      switchScene(scene);
      if (document.body.classList.contains('mobile')) {
        hideSceneList();
      }
    });
  });
  var viewUpElement = document.querySelector('#viewUp');
  var viewDownElement = document.querySelector('#viewDown');
  var viewLeftElement = document.querySelector('#viewLeft');
  var viewRightElement = document.querySelector('#viewRight');
  var viewInElement = document.querySelector('#viewIn');
  var viewOutElement = document.querySelector('#viewOut');

  var velocity = 0.7;
  var friction = 3;

  var controls = viewer.controls();
  controls.registerMethod('upElement',    new Marzipano.ElementPressControlMethod(viewUpElement,     'y', -velocity, friction), true);
  controls.registerMethod('downElement',  new Marzipano.ElementPressControlMethod(viewDownElement,   'y',  velocity, friction), true);
  controls.registerMethod('leftElement',  new Marzipano.ElementPressControlMethod(viewLeftElement,   'x', -velocity, friction), true);
  controls.registerMethod('rightElement', new Marzipano.ElementPressControlMethod(viewRightElement,  'x',  velocity, friction), true);
  controls.registerMethod('inElement',    new Marzipano.ElementPressControlMethod(viewInElement,   'zoom', -velocity, friction), true);
  controls.registerMethod('outElement',   new Marzipano.ElementPressControlMethod(viewOutElement,  'zoom',  velocity, friction), true);

  function sanitize(s) {
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;');
  }

  function switchScene(scene) {
    stopAutorotate();
    scene.view.setParameters(scene.data.initialViewParameters);
    scene.scene.switchTo();
    startAutorotate();
    updateSceneName(scene);
    updateSceneList(scene);
  }

  function updateSceneName(scene) {
    sceneNameElement.innerHTML = sanitize(scene.data.name);
  }

  function updateSceneList(scene) {
    for (var i = 0; i < sceneElements.length; i++) {
      var el = sceneElements[i];
      if (el.getAttribute('data-id') === scene.data.id) {
        el.classList.add('current');
      } else {
        el.classList.remove('current');
      }
    }
  }

  function showSceneList() {
    sceneListElement.classList.add('enabled');
    sceneListToggleElement.classList.add('enabled');
  }

  function hideSceneList() {
    sceneListElement.classList.remove('enabled');
    sceneListToggleElement.classList.remove('enabled');
  }

  function toggleSceneList() {
    sceneListElement.classList.toggle('enabled');
    sceneListToggleElement.classList.toggle('enabled');
  }

  function startAutorotate() {
    if (!autorotateToggleElement.classList.contains('enabled')) {
      return;
    }
    viewer.startMovement(autorotate);
    viewer.setIdleMovement(3000, autorotate);
  }

  function stopAutorotate() {
    viewer.stopMovement();
    viewer.setIdleMovement(Infinity);
  }

  function toggleAutorotate() {
    if (autorotateToggleElement.classList.contains('enabled')) {
      autorotateToggleElement.classList.remove('enabled');
      stopAutorotate();
    } else {
      autorotateToggleElement.classList.add('enabled');
      startAutorotate();
    }
  }

  function createLinkHotspotElement(hotspot) {
    var wrapper = document.createElement('div');
    wrapper.classList.add('hotspot');
    wrapper.classList.add('link-hotspot');

    var icon = document.createElement('img');
    icon.src = 'img/link.png';
    icon.classList.add('link-hotspot-icon');

    var transformProperties = ['-ms-transform', '-webkit-transform', 'transform'];
    for (var i = 0; i < transformProperties.length; i++) {
      var property = transformProperties[i];
      icon.style[property] = 'rotate(' + hotspot.rotation + 'rad)';
    }

    wrapper.addEventListener('click', function() {
      switchScene(findSceneById(hotspot.target));
    });

    stopTouchAndScrollEventPropagation(wrapper);

    var tooltip = document.createElement('div');
    tooltip.classList.add('hotspot-tooltip');
    tooltip.classList.add('link-hotspot-tooltip');
    tooltip.innerHTML = findSceneDataById(hotspot.target).name;

    wrapper.appendChild(icon);
    wrapper.appendChild(tooltip);

    return wrapper;
  }

  function createInfoHotspotElement(sceneId, hotspot) {
    var wrapper = document.createElement('div');
    wrapper.classList.add('hotspot');
    wrapper.classList.add('info-hotspot');

    var header = document.createElement('div');
    header.classList.add('info-hotspot-header');

    var iconWrapper = document.createElement('div');
    iconWrapper.classList.add('info-hotspot-icon-wrapper');
    var icon = document.createElement('img');
    icon.src = 'img/info.png';
    icon.classList.add('info-hotspot-icon');
    iconWrapper.appendChild(icon);

    header.appendChild(iconWrapper);

        var cleanTitle = stripHtml(hotspot.title);
    var cleanText = stripHtml(hotspot.text);
    var hasValidTitle = cleanTitle && cleanTitle !== 'Title' && !/[а-яА-ЯёЁ]/.test(cleanTitle);
    var keyName = hasValidTitle ? cleanTitle : cleanText;

    var folderName = SCENE_FOLDERS[sceneId] || '';
    var dictEntry = (EXHIBIT_DATA[folderName] || {})[keyName];
   var hoverText = '';

if (keyName === 'portreti') {
  hoverText = 'Завести патефон';
} else if (
  cleanTitle === 'Экскурсовод' ||
  cleanTitle === 'Добро пожаловать в дом-музей им. В.И. Ленина!'
) {
  hoverText = cleanTitle;
}


    if (hoverText) {
      var tooltip = document.createElement('div');
      tooltip.classList.add('info-hotspot-tooltip');
      tooltip.textContent = hoverText.length > 52 ? hoverText.slice(0, 49) + '...' : hoverText;
      header.appendChild(tooltip);
    }

    header.addEventListener('click', function() {
      handleExhibitClick(sceneId, hotspot);
    });

    wrapper.appendChild(header);
    stopTouchAndScrollEventPropagation(wrapper);

    return wrapper;
  }

  function stopTouchAndScrollEventPropagation(element) {
    var eventList = ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'wheel', 'mousewheel'];
    for (var i = 0; i < eventList.length; i++) {
      element.addEventListener(eventList[i], function(event) {
        event.stopPropagation();
      });
    }
  }

  function findSceneById(id) {
    for (var i = 0; i < scenes.length; i++) {
      if (scenes[i].data.id === id) {
        return scenes[i];
      }
    }
    return null;
  }

  function findSceneDataById(id) {
    for (var i = 0; i < data.scenes.length; i++) {
      if (data.scenes[i].id === id) {
        return data.scenes[i];
      }
    }
    return null;
  }

  switchScene(scenes[0]);
})();
