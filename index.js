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

  // Approved exhibit descriptions.
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Mosaic Panel. Vladimir Lenin Lived and Worked Here"]) EXHIBIT_DATA[folder]["Mosaic Panel. Vladimir Lenin Lived and Worked Here"] = {"title": "Панно. Мозаика. «Здесь жил и работал В. И. Ленин». 1985 г.", "desc": "Это мозаичное панно с портретом В. И. Ленина и географией его жизни (от Шушенского до Уфы) создал уфимский художник, фронтовик Анатолий Никитович Романов. Не имея академического образования и проработав всю жизнь простым заводским оформителем, он изобрёл собственную технику мозаики: сам собирал на реках Башкирии ракушки, вручную колол их, сортировал перламутр по оттенкам и в сочетании со смальтой выкладывал изображение из тысяч мельчайших фрагментов, благодаря чему работа обретает живую глубину. В той же самой «ракушечной» технике он позже создал целый иконостас из 15 мозаичных икон для храма Спаса Нерукотворного в селе Ауструм"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Interior Detail(0)"]) EXHIBIT_DATA[folder]["Interior Detail(0)"] = {"title": "Стол и стулья венские", "desc": "г. Радом, Россия (Польша). Фирма «Jacob & Josef Kohn». 1900–1914 гг. Бук, гнутая древесина"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Kitchenware"]) EXHIBIT_DATA[folder]["Kitchenware"] = {"title": "", "desc": "Старинная кухонная утварь конца XIX — первой половины XX века"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Plates"]) EXHIBIT_DATA[folder]["Plates"] = {"title": "", "desc": "Фаянсовое блюдо и фарфоровые тарелки, принадлежавшие семье Чоглоковых"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Tea Service"]) EXHIBIT_DATA[folder]["Tea Service"] = {"title": "", "desc": "Чайный сервиз, принадлежавший семье Чоглоковых. Москва. Предприятие «Товарищество М. С. Кузнецова». Конец XIX — начало XX вв. Фарфор"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Blouse and Skirt(0)"]) EXHIBIT_DATA[folder]["Blouse and Skirt(0)"] = {"title": "", "desc": "Блуза Н. К. Крупской. Крепдешин. Юбка Н. К. Крупской"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Dutch Stove(0)"]) EXHIBIT_DATA[folder]["Dutch Stove(0)"] = {"title": "Отопительная печь «голландка»", "desc": "Рельефная топочная дверца уральского художественного литья (конец XIX века, выпускалась, в частности, на Каслинском и Кусинском заводах) с популярным сюжетом «Пожарное депо» — здание с каланчой в обрамлении гирлянд и птиц по бокам"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Dutch Stove(1)"]) EXHIBIT_DATA[folder]["Dutch Stove(1)"] = {"title": "", "desc": "В центре створки размещена рельефная распустившаяся роза, по периметру — растительный орнамент (рокайльные завитки и листья), а внизу — ряд из семи вертикальных прорезей (душников) для подачи воздуха в топку, поскольку у классических «голландок» часто не было отдельного поддувала. Позже этот же рисунок перешёл и в раннесоветское печное литьё"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Painting. Vladimir Lenin Among His Family"]) EXHIBIT_DATA[folder]["Painting. Vladimir Lenin Among His Family"] = {"title": "Картина «В. И. Ленин среди родных». Лето 1900 г.", "desc": "Автор: Герасимов К. 1955 г."}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Whatnot Stand(0)"]) EXHIBIT_DATA[folder]["Whatnot Stand(0)"] = {"title": "Этажерка", "desc": "Уфа. Конец XIX — начало XX вв. Дерево, лак. Кустарное производство"}; });
  Object.keys(EXHIBIT_DATA).forEach(function(folder) { if (EXHIBIT_DATA[folder]["Mirror"]) EXHIBIT_DATA[folder]["Mirror"] = {"title": "Спасибо, что прошли виртуальный тур до конца!", "desc": "Проект был создан Хайрулиным Русланом, студентом 3 курса ИИГУ, под руководством доктора философских наук, профессора Лукмановой Рушаны Хусаиновны. Если у вас возникли вопросы, буду рад пообщаться:\\nПочта: fistahsax@gmail.com\\nТелефон: +7 (908) 353-91-86"}; });
  var currentGallery = [];
  var currentIndex = 0;
  var loadToken = 0;

  function stripHtml(str) {
    if (!str) return '';
    return str.replace(/<[^>]*>/g, '').trim();
  }

  // Catalog keys are internal file identifiers, never visitor-facing captions.
  var imageCache = Object.create(null);
  var activeRequest = 0;
  var zoomScale = 1, zoomX = 0, zoomY = 0;
  var dragging = false, dragX = 0, dragY = 0;
  var touches = null;

  var pendingImages = Object.create(null);
  function probeImage(basePath, callback) {
    if (Object.prototype.hasOwnProperty.call(imageCache, basePath)) {
      callback(imageCache[basePath]); return;
    }
    if (pendingImages[basePath]) { pendingImages[basePath].push(callback); return; }
    pendingImages[basePath] = [callback];
    var extensions = ['.jpg', '.JPG', '.png', '.PNG', '.jpeg', '.JPEG'];
    var index = 0;
    function finish(url) {
      imageCache[basePath] = url;
      var callbacks = pendingImages[basePath]; delete pendingImages[basePath];
      callbacks.forEach(function(fn) { fn(url); });
    }
    function attempt() {
      if (index >= extensions.length) { finish(null); return; }
      var url = encodeURI(basePath + extensions[index++]);
      var image = new Image();
      image.onload = function() { finish(url); };
      image.onerror = attempt;
      image.src = url;
    }
    attempt();
  }
  function preloadNeighbors() {
    [currentIndex - 1, currentIndex + 1].forEach(function(i) {
      if (i >= 0 && i < currentGallery.length) probeImage(currentGallery[i].basePath, function() {});
    });
  }

  function buildPortalFlipbook(side) {
    var items = [], total = side === 'left' ? 12 : 10;
    var suffix = side === 'left' ? 'Lpage' : 'Rpage';
    var folder = 'media/Portal/Interpretive Flipbook(' + side + ')/';
    for (var i = 1; i <= total; i++) {
      items.push({ basePath: folder + i + ' ' + suffix, title: '', desc: '' });
    }
    return items;
  }

  function resetZoom() {
    zoomScale = 1; zoomX = 0; zoomY = 0;
    if (imgEl) imgEl.style.transform = '';
  }
  function applyZoom() {
    if (imgEl && imgEl.parentElement) {
      var viewport = imgEl.parentElement.getBoundingClientRect();
      var natural = imgEl.getBoundingClientRect();
      var baseWidth = natural.width / (zoomScale || 1);
      var baseHeight = natural.height / (zoomScale || 1);
      var limitX = Math.max(0, (baseWidth * zoomScale - viewport.width) / 2);
      var limitY = Math.max(0, (baseHeight * zoomScale - viewport.height) / 2);
      zoomX = Math.max(-limitX, Math.min(limitX, zoomX));
      zoomY = Math.max(-limitY, Math.min(limitY, zoomY));
    }
    if (imgEl) imgEl.style.transform = 'translate(' + zoomX + 'px,' + zoomY + 'px) scale(' + zoomScale + ')';
  }
  function setZoom(next) {
    zoomScale = Math.max(1, Math.min(6, next));
    if (zoomScale === 1) { zoomX = 0; zoomY = 0; }
    applyZoom();
  }
  if (imgEl) {
    imgEl.style.transformOrigin = 'center center';
    imgEl.style.touchAction = 'none';
    imgEl.style.cursor = 'grab';
    imgEl.addEventListener('wheel', function(event) {
      if (!modal.classList.contains('open') || modal.classList.contains('text-only')) return;
      event.preventDefault();
      setZoom(zoomScale * (event.deltaY < 0 ? 1.15 : 1 / 1.15));
    }, { passive: false });
    imgEl.addEventListener('pointerdown', function(event) {
      if (event.pointerType === 'touch' || zoomScale <= 1) return;
      dragging = true; dragX = event.clientX - zoomX; dragY = event.clientY - zoomY;
      imgEl.setPointerCapture(event.pointerId);
    });
    imgEl.addEventListener('pointermove', function(event) {
      if (!dragging) return;
      zoomX = event.clientX - dragX; zoomY = event.clientY - dragY; applyZoom();
    });
    imgEl.addEventListener('pointerup', function() { dragging = false; });
    imgEl.addEventListener('pointercancel', function() { dragging = false; });
    imgEl.addEventListener('touchstart', function(event) {
      if (event.touches.length === 2) {
        var a = event.touches[0], b = event.touches[1];
        touches = { distance: Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY), scale: zoomScale };
      } else if (event.touches.length === 1 && zoomScale > 1) {
        touches = { x: event.touches[0].clientX - zoomX, y: event.touches[0].clientY - zoomY };
      }
    }, { passive: true });
    imgEl.addEventListener('touchmove', function(event) {
      if (!touches) return;
      if (event.touches.length === 2 && touches.distance) {
        event.preventDefault();
        var a = event.touches[0], b = event.touches[1];
        setZoom(touches.scale * Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY) / touches.distance);
      } else if (event.touches.length === 1 && zoomScale > 1 && touches.x !== undefined) {
        event.preventDefault();
        zoomX = event.touches[0].clientX - touches.x;
        zoomY = event.touches[0].clientY - touches.y;
        applyZoom();
      }
    }, { passive: false });
    imgEl.addEventListener('touchend', function() { touches = null; });
  }

  function showTextCard(title, text) {
    ++loadToken;
    currentGallery = []; currentIndex = 0; resetZoom();
    if (imgEl) { imgEl.removeAttribute('src'); imgEl.style.opacity = '1'; }
    if (loaderEl) loaderEl.classList.remove('visible');
    if (prevBtn) prevBtn.classList.remove('visible');
    if (nextBtn) nextBtn.classList.remove('visible');
    if (counterEl) counterEl.classList.remove('visible');
    if (titleEl) titleEl.textContent = title || '';
    if (descEl) descEl.textContent = text || '';
    if (captionEl) captionEl.classList.add('visible');
    modal.classList.add('text-only', 'open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderSlide(index) {
    if (!currentGallery.length || index < 0 || index >= currentGallery.length) return;
    currentIndex = index;
    var item = currentGallery[index], token = ++loadToken;
    resetZoom();
    if (imgEl) { imgEl.style.opacity = '0'; }
    if (loaderEl) loaderEl.classList.add('visible');
    if (prevBtn) prevBtn.classList.toggle('visible', index > 0);
    if (nextBtn) nextBtn.classList.toggle('visible', index < currentGallery.length - 1);
    if (counterEl) {
      counterEl.textContent = (index + 1) + ' / ' + currentGallery.length;
      counterEl.classList.toggle('visible', currentGallery.length > 1);
    }
    var title = item.title || '', desc = item.desc || '';
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (captionEl) {
      captionEl.classList.toggle('visible', Boolean(title || desc));
      captionEl.classList.toggle('align-left', desc.length > 260);
    }
    preloadNeighbors();
    probeImage(item.basePath, function(url) {
      if (token !== loadToken) return;
      if (loaderEl) loaderEl.classList.remove('visible');
      if (!url) {
        if (imgEl) imgEl.removeAttribute('src');
        closeModal();
        return;
      }
      if (imgEl) {
        imgEl.onload = function() { if (token === loadToken) imgEl.style.opacity = '1'; };
        imgEl.onerror = function() {
          if (token !== loadToken) return;
          closeModal();
        };
        imgEl.src = url;
        if (imgEl.complete && imgEl.naturalWidth) imgEl.style.opacity = '1';
      }
    });
  }

  function openModalWithItems(items, selectedIndex) {
    if (!modal || !items || !items.length) return;
    modal.classList.remove('text-only');
    currentGallery = items;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    renderSlide(selectedIndex || 0);
  }
  function closeModal() {
    if (!modal) return;
    ++activeRequest; ++loadToken;
    modal.classList.remove('open', 'text-only');
    modal.setAttribute('aria-hidden', 'true');
    currentGallery = []; resetZoom();
    if (imgEl) imgEl.removeAttribute('src');
  }
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', function() { renderSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function() { renderSlide(currentIndex + 1); });
  document.addEventListener('keydown', function(event) {
    if (!modal || !modal.classList.contains('open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (event.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });

  function hotspotKey(hotspot) {
    var title = stripHtml(hotspot.title);
    var text = stripHtml(hotspot.text);
    return title && title !== 'Title' && title !== '<br>' && !/[а-яА-ЯёЁ]/.test(title) ? title : text;
  }
  function handleExhibitClick(sceneId, hotspot) {
    var rawTitle = stripHtml(hotspot.title);
    var rawText = stripHtml(hotspot.text);
    var key = hotspotKey(hotspot);
    if (rawTitle === 'Экскурсовод' || rawTitle.indexOf('Добро пожаловать') === 0) {
      showTextCard(rawTitle, sceneId === '5--' ? "В июне Ленин вновь приехал в Уфу и провёл здесь около трёх недель. Комнаты располагались в мезонине, а хозяйка Прасковья Чоглокова занимала первый этаж. Здесь Ленин проводил встречи с революционерами, обсуждая планы подпольной работы. Собрания проходили под угрозой появления жандармов. В случае опасности гостей мог предупредить звон колокольчика с первого этажа, а через окна можно было незаметно покинуть дом. Однако подтверждений подобных побегов нет" : rawText);
      return;
    }
    if (key === 'portreti') { openGramophone(); return; }
    if (sceneId === '1-') {
      if (key.indexOf('Lpage') !== -1 || key.indexOf('left') !== -1) {
        openModalWithItems(buildPortalFlipbook('left')); return;
      }
      if (key.indexOf('Rpage') !== -1 || key.indexOf('right') !== -1) {
        openModalWithItems(buildPortalFlipbook('right')); return;
      }
    }
    var folder = SCENE_FOLDERS[sceneId] || '';
    var catalog = EXHIBIT_DATA[folder] || {};
    var match = key.match(/^(.*)\((\d+)\)$/);
    if (match) {
      var base = match[1];
      var keys = Object.keys(catalog).filter(function(name) {
        var m = name.match(/^(.*)\((\d+)\)$/);
        return m && m[1] === base;
      }).sort(function(a,b) { return Number(a.match(/\((\d+)\)$/)[1]) - Number(b.match(/\((\d+)\)$/)[1]); });
      // These are independent works, not pages of a single gallery.
      if (base === 'Vladimir Lenin\'s Meeting with Social Democrats in Ufa') keys = [key];
      if (keys.indexOf(key) < 0) keys.push(key);
      var items = keys.map(function(name) {
        var entry = catalog[name] || {};
        return {basePath:'media/' + folder + '/' + name, title:entry.title || '', desc:entry.desc || ''};
      });
      openModalWithItems(items, Math.max(0, keys.indexOf(key)));
      return;
    }
    var entry = catalog[key] || {};
    if (/Стул венский|Johann Kohn|Jacob & Josef Kohn/i.test(rawText) ||
        (sceneId === '6--' && /Радом|Гнутье/.test(rawText))) {
      showTextCard('Стул венский', 'г. Радом, Польша. Фирма «Jacob & Josef Kohn». 1900–1914 гг. Бук, гнутая древесина');
      return;
    }
    openModalWithItems([{basePath:'media/' + folder + '/' + key,
      title:entry.title || '', desc:entry.desc || ''}]);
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
    var keyName = hotspotKey(hotspot);
    var hoverText = '';
    if (keyName === 'portreti') hoverText = 'Завести патефон';
    else if (cleanTitle === 'Экскурсовод' || cleanTitle.indexOf('Добро пожаловать') === 0) hoverText = cleanTitle;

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
