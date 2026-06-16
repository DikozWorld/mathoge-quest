export const TASKS = [
  { id: 1, title: "Числа и вычисления", category: "apply", difficulty: 1, description: "Действия с числами", answer: null },
  { id: 2, title: "Приближённые вычисления", category: "apply", difficulty: 1, description: "Округление и оценка", answer: null },
  { id: 3, title: "Степени и корни", category: "apply", difficulty: 1, description: "Степени и корни", answer: null },
  { id: 4, title: "Стандартный вид", category: "apply", difficulty: 1, description: "Научная запись чисел", answer: null },
  { id: 5, title: "Задачи на проценты", category: "apply", difficulty: 2, description: "Проценты и пропорции", answer: null },
  { id: 6, title: "Дроби", category: "algebra", difficulty: 2, description: "Действия с дробями", answer: null, hasTheory: true },
  { id: 7, title: "Числовые выражения", category: "algebra", difficulty: 2, description: "Упрощение выражений", answer: null },
  { id: 8, title: "Степени с отрицательным показателем", category: "algebra", difficulty: 2, description: "Отрицательные степени", answer: null },
  { id: 9, title: "Уравнения", category: "algebra", difficulty: 2, description: "Линейные уравнения", answer: null, hasTheory: true },
  { id: 10, title: "Неравенства", category: "algebra", difficulty: 2, description: "Числовые неравенства", answer: null },
  { id: 11, title: "Функции и графики", category: "algebra", difficulty: 3, description: "Линейные функции", answer: null },
  { id: 12, title: "Задачи на движение", category: "apply", difficulty: 3, description: "Скорость, путь, время", answer: null },
  { id: 13, title: "Алгебраические дроби", category: "algebra", difficulty: 3, description: "Дроби с переменными", answer: null },
  { id: 14, title: "Квадратные уравнения", category: "algebra", difficulty: 3, description: "Решение квадратных уравнений", answer: null },
  { id: 15, title: "Планиметрия: треугольники", category: "geometry", difficulty: 2, description: "Свойства треугольников", answer: null },
  { id: 16, title: "Планиметрия: четырёхугольники", category: "geometry", difficulty: 2, description: "Параллелограмм, трапеция", answer: null },
  { id: 17, title: "Окружность и круг", category: "geometry", difficulty: 2, description: "Свойства окружности", answer: null },
  { id: 18, title: "Площади фигур", category: "geometry", difficulty: 3, description: "Вычисление площадей", answer: null },
  { id: 19, title: "Теорема Пифагора", category: "geometry", difficulty: 3, description: "Применение теоремы", answer: null },
  { id: 20, title: "Системы уравнений", category: "algebra", difficulty: 4, description: "Системы линейных уравнений", answer: null },
  { id: 21, title: "Задачи на оптимизацию", category: "algebra", difficulty: 4, description: "Квадратная функция", answer: null },
  { id: 22, title: "Прогрессии", category: "algebra", difficulty: 4, description: "Арифметическая и геометрическая", answer: null },
  { id: 23, title: "Стереометрия: тела вращения", category: "geometry", difficulty: 4, description: "Цилиндр, конус, шар", answer: null },
  { id: 24, title: "Координатная плоскость", category: "geometry", difficulty: 4, description: "Координаты в геометрии", answer: null },
  { id: 25, title: "Геометрические доказательства", category: "geometry", difficulty: 5, description: "Комплексные геометрические задачи", answer: null },
];

export const THEORY_SLIDES = {
  6: [
    {
      type: "theory",
      title: "Дроби: основы",
      content: "Дробь — это число вида a/b, где a — числитель, b — знаменатель (b ≠ 0). Дробь показывает, сколько частей из b взято.",
      formula: "a/b = a ÷ b",
    },
    {
      type: "question",
      question: "Чему равно: 1/2 + 1/4 = ?",
      options: ["3/6", "3/4", "2/6", "1/3"],
      correct: 1,
      explanation: "Приводим к общему знаменателю: 2/4 + 1/4 = 3/4",
    },
    {
      type: "theory",
      title: "Умножение дробей",
      content: "При умножении дробей умножаем числители и знаменатели отдельно.",
      formula: "(a/b) × (c/d) = (a×c)/(b×d)",
    },
    {
      type: "question",
      question: "Чему равно: (2/3) × (3/4) = ?",
      options: ["5/7", "6/12 = 1/2", "2/4", "3/6"],
      correct: 1,
      explanation: "2×3 = 6, 3×4 = 12, получаем 6/12 = 1/2",
    },
    {
      type: "theory",
      title: "Деление дробей",
      content: "Деление на дробь — это умножение на обратную дробь.",
      formula: "(a/b) ÷ (c/d) = (a/b) × (d/c)",
    },
    {
      type: "question",
      question: "Чему равно: (3/4) ÷ (3/8) = ?",
      options: ["1/2", "9/32", "2", "3/2"],
      correct: 2,
      explanation: "Переворачиваем вторую дробь: (3/4) × (8/3) = 24/12 = 2",
    },
  ],
  9: [
    {
      type: "theory",
      title: "Линейное уравнение",
      content: "Линейное уравнение имеет вид ax + b = c. Решить уравнение — значит найти значение x.",
      formula: "ax + b = c → x = (c - b) / a",
    },
    {
      type: "question",
      question: "Решите: 2x + 6 = 14",
      options: ["x = 4", "x = 10", "x = 3", "x = 7"],
      correct: 0,
      explanation: "2x = 14 - 6 = 8, значит x = 8/2 = 4",
    },
    {
      type: "theory",
      title: "Уравнения с дробями",
      content: "Если уравнение содержит дроби, умножаем обе части на общий знаменатель, чтобы убрать дроби.",
      formula: "x/3 + 1 = 2 | ×3 → x + 3 = 6 → x = 3",
    },
    {
      type: "question",
      question: "Решите: x/4 - 2 = 1",
      options: ["x = 8", "x = 12", "x = 4", "x = 6"],
      correct: 1,
      explanation: "x/4 = 3, умножаем на 4: x = 12",
    },
  ],
};

export const ARENA_QUESTIONS = [
  { id: 1, question: "Вычислите: 3⁴ − 5² + 2³", answer: "67", hint: "81 - 25 + 8" },
  { id: 2, question: "Решите уравнение: 3x − 7 = 14", answer: "7", hint: "3x = 21" },
  { id: 3, question: "Найдите 30% от числа 80", answer: "24", hint: "80 × 0.3" },
  { id: 4, question: "Упростите: (2/3 + 1/6) × 6", answer: "5", hint: "4/6 + 1/6 = 5/6, × 6 = 5" },
  { id: 5, question: "Периметр прямоугольника 8×5. Чему он равен?", answer: "26", hint: "2 × (8+5)" },
  { id: 6, question: "Скорость 60 км/ч, время 2.5 ч. Расстояние?", answer: "150", hint: "60 × 2.5" },
];

export const BOSSES = [
  {
    id: 1,
    name: "Циклоп-Трапеция",
    emoji: "👁️",
    hp: 5,
    topic: "Геометрия",
    unlockAfter: [15, 16, 17],
    description: "Повелитель четырёхугольников из тёмных измерений",
    color: "#7C3AED",
    questions: [
      { question: "Площадь трапеции с основаниями 6 и 10, высотой 4", answer: "32" },
      { question: "Диагональ прямоугольника 5×12?", answer: "13" },
      { question: "Угол ромба 60°. Сумма углов ромба?", answer: "360" },
    ],
  },
  {
    id: 2,
    name: "Дракон Квадратного Уравнения",
    emoji: "🐉",
    hp: 5,
    topic: "Алгебра",
    unlockAfter: [13, 14, 20],
    description: "Огнедышащий страж алгебраических тайн",
    color: "#DC2626",
    questions: [
      { question: "x² - 5x + 6 = 0. Найдите наибольший корень", answer: "3" },
      { question: "Сумма корней: x² + 7x - 8 = 0", answer: "-7" },
      { question: "Дискриминант: 2x² + 3x - 2 = 0", answer: "25" },
    ],
  },
];

export const ACHIEVEMENTS = [
  { id: 1, name: "Укротитель дробей", icon: "⚔️", desc: "Пройди задание №6", unlocked: false },
  { id: 2, name: "Решатель уравнений", icon: "🔮", desc: "Пройди задание №9", unlocked: false },
  { id: 3, name: "Стрик 3 дня", icon: "🔥", desc: "Заходи 3 дня подряд", unlocked: true },
  { id: 4, name: "Первый бой", icon: "🏟️", desc: "Сыграй на арене", unlocked: false },
  { id: 5, name: "Победитель босса", icon: "💀", desc: "Победи первого босса", unlocked: false },
  { id: 6, name: "Квест завершён", icon: "🏆", desc: "Пройди все 25 заданий", unlocked: false },
];
