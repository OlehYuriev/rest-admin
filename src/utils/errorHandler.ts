import { toast } from 'src/components/snackbar';

export const handleError = (error: any) => {
  // Перевірка на наявність об'єкта response в помилці
  const { response } = error;
  if (response) {
    const errorMessage = response.data?.message || null;
    switch (true) {
      /* zone and table */
      case Array.isArray(errorMessage) &&
        errorMessage.some((msg: string) =>
          msg.includes('seats must be a number conforming to the specified constraints')
        ):
        toast.error('Встановіть кількість місць у всіх столах.');
        break;
      case errorMessage?.includes('File images type is not matching:'):
        toast.error('Тип файла повинен бути .svg');
        break;
      /* ********* */

      /* payment */

      case errorMessage?.includes('Merchant already exists'):
        toast.error(
          'Токен LiqPay некоректний. Перевірте правильність введених даних або зверніться до служби підтримки LiqPay.'
        );
        break;
      case errorMessage?.includes('Credentials is not valid'):
        toast.error(
          'Токен LiqPay некоректний. Перевірте правильність введених даних або зверніться до служби підтримки LiqPay.'
        );
        break;
      /* ********* */

      case errorMessage?.includes(
        'duplicate key value violates unique constraint "IDX_RESTAURANT_MAIN_DISH"'
      ):
        toast.error('Головна страва вже існує');
        break;
      case errorMessage?.includes('duplicate key value violates unique constraint'):
        toast.error('Профіль вже існує.');
        break;
      case errorMessage?.includes('category_id must be a UUID'):
        toast.error('Категорія не повинна бути порожньою.');
        break;
      case errorMessage?.includes('card must be longer than or equal to 16 characters'):
        toast.error('Картка має  дорівнювати 16 символам');
        break;
      case errorMessage?.includes('invalid input syntax for type time: ""'):
        toast.error('Час не може бути порожнім');
        break;
      case errorMessage?.includes('invalid input syntax for type integer:'):
        toast.error('Введіть ціле число');
        break;
      /* integration */

      case errorMessage?.includes(
        'administrator_phone: Цей номер телефону вже зареєстровано в системі'
      ):
        toast.error('Цей номер телефону вже зареєстровано в системі');
        break;
      case errorMessage?.includes(
        'administrator_phone: Необхідно заповнити "Телефон адміністратора".'
      ):
        toast.error('Необхідно заповнити "Телефон адміністратора".');
        break;
      case errorMessage?.includes('each value in weights must be an integer number'):
        toast.error('Детальна вага повина бути цілим числом');
        break;
      case errorMessage?.includes('Restaurant already exists'):
        toast.error('Заклад вже існує');
        break;
      case errorMessage?.includes('(intermediate value) is not iterable'):
        toast.error('Невірний токен');
        break;
      case errorMessage?.includes('Restaurant not found. Either wrong restaurant name.'):
        toast.error('Назва закладу повинна бути як в Poster');
        break;
      case errorMessage?.includes("This admin's restaurant already exists"):
        toast.error('Такий ресторан вже існує');
        break;
      /* ********* */

      /* reservation */
      case errorMessage?.includes('Table is not available'):
        toast.error('Заклад не працює в ці години');
        break;
      case errorMessage?.includes('Reservation time is in the past'):
        toast.error('Час бронювання в минулому');
        break;
      case errorMessage?.includes('Table is already reserved'):
        toast.error('На цей час столик вже зайнятий');
        break;
      case errorMessage?.includes('duration must be one of the following values: '):
        toast.error('Змініть тривалість');
        break;

      /* ***** */
      case errorMessage?.includes('Priorities should be unique'):
        toast.error('Порядок сортування має бути унікальними');
        break;

      case errorMessage?.includes('Вагова позиція не може бути опублікована!'):
        toast.error('Вагова позиція не може бути опублікована!');
        break;

      case errorMessage?.includes('Страва не може бути опублікована так як вона прибрана в Poster'):
        toast.error('Страва не може бути опублікована так як вона прибрана в Poster');
        break;
      case errorMessage?.includes('search must be shorter than or equal to 30 characters'):
        toast.error('Пошук має бути коротшим або дорівнювати 30 символам');
        break;

      case response.status === 401: // Unauthorized
        toast.error('Необхідна авторизація. Будь ласка, увійдіть у систему.');
        break;
      case response.status === 403: // Access Denied
        toast.error('Доступ заборонено. Ви не маєте прав для цього дії.');
        break;
      case response.status === 404: // Not Found
        toast.error('Запитувана сторінка не знайдена.');
        break;
      case response.status === 500: // Server Error
        toast.error('Виникла помилка на сервері. Спробуйте пізніше.');
        break;
      default:
        toast.error(`Невідома помилка: ${response.status}`);
        break;
    }
  } else {
    toast.error("Немає з'єднання з сервером або мережеві проблеми.");
  }
};
