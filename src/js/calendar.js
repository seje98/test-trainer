import 'pikaday/css/pikaday.css'
import '../styles/components/_pikaday.scss'
import Pikaday from "pikaday";

let dateField = document.querySelector('.js-birth-date-input')

dateField.value = formatDate(new Date());

new Pikaday({
  field: dateField,
  format: 'DD.MM.YYYY',
  firstDay: 1,
  i18n: {
    previousMonth: 'Пред. месяц',
    nextMonth: 'След. месяц',
    months: [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
    ],
    weekdays: [
      'Воскресенье', 'Понедельник', 'Вторник', 'Среда', 
      'Четверг', 'Пятница', 'Суббота',
    ],
    weekdaysShort: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  },
  onSelect: function(date) {
    dateField.value = formatDate(date);
  }
});

function formatDate(date) {
  return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
}