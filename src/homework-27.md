# Задача №1

- Будет создан 1 экземпляр т.к. он создаеться в Root Injector а он обший для всего приложения. Он являеться Singleton.

# Задача №2

- Будет создано 2 экземпляра CounterService т.к. до providedIn: 'root' запрос не дойдет поиск начинаеться с низу вверх с Element Injector. Почему два? Потому что первый экземпляр не переиспользуеться т.к обьявлен на уровне компонента.

# Задача №3

- ChildComponent получит экземпляр созданный в ParentComponent т.к поиск зависимоссти будет подниматься снизу верх дойдет до родителя и остановиться.

# Задача №4

- Существует один экземпляр LoggerService, потому что LoggerService зарегистрирован в providers один раз.
useExisting не создаёт новый экземпляр, а добавляет токен 'LOGGER', который ссылается на тот же объект.

# Задача №5

- При первом inject(). Ангуляр вызвает useFactory и создает LoggerService, затем сохраняет его екземпляр и выдает при каждом запросе.

# Задача №6

- В value окажеться масив ['A','B'], т.к. multi: true говорит Angular: «не заменяй значение, а собирай все значения с этим токеном в массив». Без multi: true второй перезаписал бы первый и получилось бы value: 'B'.

# Задача №7

- Вернеться Null , без optional: true вернулась бы ошибка NullInjectorError.

# Задача №8

- Выдаст ошибку NullInjectorError, т.к. self: true запрешает Ангуляр искать сервис выше компонента где он находиться.

# Задача №9

- ChildComponent получит экземпляр сервиса зарегестрированный в ParentComponent, т.к. skipSelf: true говорит пропустить компонент в котором находиться и искать выше.

# Задача №10

- Выдаст ошибку NullInjectorError, т.к. пройдеться по иерархии инжекторов не чего не найдет и выбросит ошибку.

# Задача №11

- Создаётся 1 экземпляр LoggerService при вызове logger1 и сохраняет экземпляр, при вызове logger2 отдаст экземпляр созданный при logger1.

# Задача №12

- 1. 2 экземпляра Root Injector и Element Injector.
  2. HeaderComponent получит локальный экземпляр для HeaderComponent.providers: [LoggerService].
  3. DashboardComponen получит корневой экземпляр providedIn: 'root'.
  4. UserCardComponent получит тоже корневой экземпляр, он найдет его в providedIn: 'root'.
     5 UserCardComponent - DashboardComponent - AppComponent - Root injector.

# Задача №13

- Ишет провайдер А в инжекторе root, проверяет что его екземпляра еше нет во время создания А ишет провайдер В во время создания В ишет провайдер С во время создания С ишет провайдер D во время создания D ишет провайдер LoggerService создает LoggerService в root сохраняет его. Сохраняет D и возвращает его в C. Сохраняет C и возвращает его в B.Сохраняет B и возвращает его в A. Сохраняет A и возвращает результат первого inject(A).

# Задача №14

- Сервисов в памяти нет т.к providedIn: 'root' только регистрирует не создает их зарание.
После вызова inject(UserService) Ангуляр создаст цепочку UserService-ApiService-LoggerService.

# Задача №15

- Всё общее для приложения → root
  Состояние одной страницы → providers маршрута
  Состояние одного компонента → providers компонента
  Готовые настройки → InjectionToken + useValue
  Разная реализация по условию → useFactory

  ApiService - providedIn: 'root'
  AuthService - providedIn: 'root'
  CartService - providedIn: 'root'
  ProductFilterService - providers роутинга
  NotificationService - providedIn: 'root'
  ThemeService - providedIn: 'root'
  DashboardStatisticsService - providers роутинга
  UserTableStateService - providers компонента
  ModalService - providedIn: 'root'
  LoggerService - useFactory
  AppConfig - InjectionToken + useValue
  CurrencyFormatter - providedIn: 'root'
  AnalyticsService - useFactory
