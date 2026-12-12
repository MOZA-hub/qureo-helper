(function () {
  var E = QB.E, X = QBANK.explain;
  X['js-11'] = [
    E('e', 'إيه ناتج: let n = 0; for (let i = 0; i < 3; i++) n += 2; console.log(n)؟', 'تلات لفات.', '6', 'n بيزيد 2 في كل لفة × 3 لفات = 6.'),
    E('e', 'اكتب شرط يتحقق إن رقم موجب وزوجي.', 'استخدم &&.', 'n > 0 && n % 2 === 0', 'الشرطين لازم يتحققوا مع بعض.'),
    E('m', 'إيه ناتج: let x = 7; if (x > 5 && x < 7) console.log("أ"); else console.log("ب");', 'x مش أقل من 7.', '"ب"', 'x < 7 false، فالـ && كلها false ويدخل else.'),
    E('m', 'اكتب حلقة تطبع الأرقام الزوجية من 2 لـ 10.', 'زوّد i بـ 2.', 'for (let i = 2; i <= 10; i += 2)', 'i += 2 بتخلي الزيادة 2 بدل 1.', 'for (let i = 2; i <= 10; i += 2) {\n  console.log(i);\n}'),
    E('h', 'اكتب كود يعد الأرقام من 1 لـ 20 اللي بتقبل القسمة على 3.', 'لفة وشرط جواها.', 'لفة من 1 لـ 20 وفيها if (i % 3 === 0) count++.', 'الناتج 6: (3, 6, 9, 12, 15, 18).', 'let count = 0;\nfor (let i = 1; i <= 20; i++) {\n  if (i % 3 === 0) count++;\n}\nconsole.log(count);')
  ];
  X['js-12'] = [
    E('e', 'يعني إيه دالة (Function)؟', 'كود بتديله اسم.', 'مجموعة أوامر بنديها اسم ونستدعيها كل ما نحتاجها.', 'بدل ما نكرر نفس الكود، نكتبه مرة جوه دالة وننادي عليها.'),
    E('e', 'اكتب دالة بتطبع "مرحبا" واستدعيها.', 'function ثم الاسم.', 'function hi() { console.log("مرحبا"); } hi();', 'التعريف لوحده مبينفذش حاجة، لازم الاستدعاء hi().', 'function hi() {\n  console.log("مرحبا");\n}\nhi();'),
    E('m', 'اكتب دالة بتاخد اسم وتطبع "أهلا ب" + الاسم.', 'باراميتر.', 'function greet(name) {...}', 'name هو باراميتر، والقيمة اللي بنبعتها وقت الاستدعاء اسمها argument.', 'function greet(name) {\n  console.log("أهلا " + name);\n}\ngreet("منى");'),
    E('m', 'هل greet("علي") و greet("منى") بيطبعوا نفس الحاجة؟', 'الباراميتر بيتغير.', 'لا، كل واحدة بتطبع اسم مختلف.', 'الدالة نفسها واحدة، بس الاسم المبعوت بيغير الناتج.'),
    E('h', 'إيه المشكلة لو استدعيت دالة قبل تعريفها بـ let f = function() {}؟', 'بتتعرّف وقت التنفيذ.', 'هيطلع خطأ Cannot access before initialization.', 'الدوال بـ function declaration بتتحمل قبل التنفيذ، لكن اللي متخزنة في let ملهاش الميزة دي.', 'f();\nlet f = function () {};')
  ];
  X['js-13'] = [
    E('e', 'اكتب دالة بتجمع رقمين وتبعت الناتج.', 'استخدم return.', 'function add(a, b) { return a + b; }', 'return بترجع قيمة نقدر نستخدمها بعد كده، وبتوقف الدالة.', 'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));'),
    E('e', 'إيه الفرق بين اللي بيطبع جوه الدالة واللي بيعمل return؟', 'الاستخدام بعد كده.', 'return بترجع القيمة للكود اللي نادى عليها، وconsole.log بتعرضها بس.', 'مع return ممكن نخزن الناتج في متغير أو نستخدمه في حساب تاني.'),
    E('m', 'إيه ناتج: function f(x) { return x * 2; console.log("خلصت"); } console.log(f(4));', 'return بتوقف.', '8 ومبيطبعش "خلصت".', 'أي كود بعد return مبيتنفذش.'),
    E('m', 'لو دالة مفيهاش return إيه اللي بترجعه؟', 'قيمة خاصة.', 'undefined', 'من غير return الدالة بترجع undefined.', 'function f() {}\nconsole.log(f());'),
    E('h', 'اكتب دالة max(a, b) بترجع الأكبر.', 'if جوه الدالة.', 'if (a > b) return a; return b;', 'مفيش داعي لـ else لأن return بتخرج من الدالة.', 'function max(a, b) {\n  if (a > b) return a;\n  return b;\n}\nconsole.log(max(4, 9));')
  ];
  X['js-14'] = [
    E('e', 'إيه ناتج: function sq(n) { return n * n; } console.log(sq(5));', 'ربع الرقم.', '25', 'sq(5) بترجع 5 × 5.'),
    E('e', 'اكتب دالة isEven(n) بترجع true لو الرقم زوجي.', 'باقي القسمة.', 'return n % 2 === 0;', 'التعبير بيرجع true أو false مباشرة.', 'function isEven(n) {\n  return n % 2 === 0;\n}'),
    E('m', 'استخدم دالة f(x) = x + 1 مرتين على 3.', 'الناتج داخل في دالة تانية.', 'f(f(3)) = 5', 'f(3) = 4 ثم f(4) = 5.', 'function f(x) {\n  return x + 1;\n}\nconsole.log(f(f(3)));'),
    E('m', 'اكتب دالة بتاخد 3 درجات وترجع المتوسط.', 'اجمع وقسم.', '(a + b + c) / 3', 'الأقواس لازم عشان القسمة متتنفذش على c بس.', 'function avg(a, b, c) {\n  return (a + b + c) / 3;\n}'),
    E('h', 'اكتب دالة بتحول درجة مئوية لفهرنهايت (C × 9/5 + 32).', 'معادلة.', 'return c * 9 / 5 + 32;', '100 مئوية = 212 فهرنهايت.', 'function toF(c) {\n  return c * 9 / 5 + 32;\n}\nconsole.log(toF(100));')
  ];
  X['js-15'] = [
    E('e', 'اذكر 3 أنواع بيانات أساسية في JavaScript.', 'نص، رقم، منطقي.', 'String و Number و Boolean.', 'وفيه كمان undefined و null و object.'),
    E('e', 'إيه ناتج typeof 42 و typeof "42"؟', 'typeof بتقول النوع.', '"number" و "string"', 'علامات التنصيص بتخلي القيمة نص.', 'console.log(typeof 42);\nconsole.log(typeof "42");'),
    E('m', 'إيه الفرق بين undefined و null؟', 'واحد مفيش قيمة اتحطت.', 'undefined = المتغير اتعرّف ومتحطتلوش قيمة، و null = قيمة فاضية بنحطها بإيدينا.', 'let x; بتخلي x undefined.', 'let x;\nlet y = null;\nconsole.log(x, y);'),
    E('m', 'إيه ناتج typeof true و typeof [1,2]؟', 'المصفوفة object.', '"boolean" و "object"', 'المصفوفات نوعها object، وبنستخدم Array.isArray للتفرقة.'),
    E('h', 'إيه ناتج 0.1 + 0.2 === 0.3؟ وليه؟', 'الأرقام العشرية.', 'false', 'الكمبيوتر بيخزن العشرية بالتقريب فالناتج 0.30000000000000004.', 'console.log(0.1 + 0.2);')
  ];
  X['js-16'] = [
    E('e', 'اعمل مصفوفة فيها 3 أسماء واطبع أول اسم.', 'الفهرس بيبدأ من 0.', 'let n = ["أ","ب","ج"]; console.log(n[0]);', 'أول عنصر index = 0.', 'let n = ["أحمد", "منى", "علي"];\nconsole.log(n[0]);'),
    E('e', 'إزاي تعرف عدد عناصر المصفوفة؟', 'خاصية.', 'arr.length', 'length بترجع العدد، وآخر عنصر index = length - 1.'),
    E('m', 'إزاي تضيف عنصر في الآخر وتشيل آخر عنصر؟', 'push و pop.', 'arr.push(x) و arr.pop()', 'push بتضيف في الآخر، pop بتشيل وترجع العنصر.', 'let a = [1, 2];\na.push(3);\na.pop();'),
    E('m', 'إيه ناتج: let a = [5,6,7]; console.log(a[a.length - 1])؟', 'آخر عنصر.', '7', 'a.length = 3 فالفهرس 2.'),
    E('h', 'اكتب كود يجمع كل أرقام مصفوفة باستخدام for.', 'لف على الفهارس.', 'sum += a[i]', 'الفهرس من 0 لحد length - 1.', 'let a = [1, 2, 3];\nlet sum = 0;\nfor (let i = 0; i < a.length; i++) {\n  sum += a[i];\n}\nconsole.log(sum);')
  ];
  X['js-17'] = [
    E('e', 'إيه ناتج typeof "hi"؟', 'نص.', '"string"', 'أي حاجة بين تنصيص هي string.'),
    E('e', 'اكتب مصفوفة فيها 4 أرقام وطبع آخر رقم.', 'length - 1.', 'a[a.length - 1]', 'ده بيشتغل مهما كان حجم المصفوفة.'),
    E('m', 'ناتج function f(a, b) { return a + b; } console.log(f("1", 2));', 'نص + رقم.', '"12"', 'واحد منهم نص فبيلزق.'),
    E('m', 'لو a = [1,2,3] وكتبنا a[5] إيه ناتجها؟', 'خارج المصفوفة.', 'undefined', 'مفيش عنصر في الفهرس ده ومفيش خطأ.'),
    E('h', 'اكتب دالة بتاخد مصفوفة أرقام وترجع أكبر رقم.', 'متغير max.', 'let max = a[0]; for ... if (a[i] > max) max = a[i];', 'نبدأ بأول عنصر ونقارن بالباقي.', 'function maxOf(a) {\n  let max = a[0];\n  for (let i = 1; i < a.length; i++) {\n    if (a[i] > max) max = a[i];\n  }\n  return max;\n}')
  ];
  X['js-18'] = [
    E('e', 'إيه وظيفة HTML في صفحة الويب؟', 'الهيكل.', 'بتحدد محتوى وهيكل الصفحة (عناوين، فقرات، صور).', 'CSS للشكل و JavaScript للتفاعل.'),
    E('e', 'اكتب عنوان رئيسي وفقرة بـ HTML.', 'h1 و p.', '<h1>عنوان</h1><p>فقرة</p>', 'كل عنصر بيتفتح بـ <tag> ويتقفل بـ </tag>.', '<h1>عنوان</h1>\n<p>فقرة</p>'),
    E('m', 'إزاي تعمل رابط وصورة؟', 'a و img.', '<a href="url">نص</a> و <img src="pic.png" alt="وصف">', 'alt مهمة لو الصورة مظهرتش ولأصحاب الإعاقة البصرية.', '<a href="https://example.com">رابط</a>\n<img src="pic.png" alt="صورة">'),
    E('m', 'إزاي تعمل قايمة نقطية فيها عنصرين؟', 'ul و li.', '<ul><li>أ</li><li>ب</li></ul>', 'ul قايمة غير مرتبة، ol مرتبة بأرقام.', '<ul>\n  <li>أ</li>\n  <li>ب</li>\n</ul>'),
    E('h', 'إيه الفرق بين id و class؟', 'واحد فريد.', 'id لعنصر واحد بس (فريد)، class لمجموعة عناصر.', 'في CSS نستخدم #id و .class، وفي JS getElementById.', '<p id="a" class="note">نص</p>')
  ];
  X['js-19'] = [
    E('e', 'إزاي تخلي لون كل الفقرات أحمر؟', 'selector ثم خاصية.', 'p { color: red; }', 'selector p بيحدد العنصر وبين {} الخصائص.', 'p {\n  color: red;\n}'),
    E('e', 'إزاي تستهدف class اسمه note؟', 'نقطة.', '.note { ... }', '. للـ class و # للـ id.'),
    E('m', 'إيه الفرق بين margin و padding؟', 'جوه وبره.', 'padding مسافة جوه العنصر، margin مسافة بره.', 'padding بين المحتوى والحدود، margin بين العناصر.', '.box {\n  padding: 10px;\n  margin: 20px;\n}'),
    E('m', 'اكتب CSS بيخلي الخلفية رمادي فاتح والنص وسط.', 'background-color و text-align.', 'background-color: #eee; text-align: center;', 'الألوان ممكن تتكتب hex أو اسم.', '.card {\n  background-color: #eee;\n  text-align: center;\n}'),
    E('h', 'إزاي ترتب عنصرين جنب بعض بـ flexbox؟', 'display flex.', 'display: flex; على الأب.', 'الأب بيبقى flex container والأبناء بيترتبوا في صف.', '.row {\n  display: flex;\n  gap: 10px;\n}')
  ];
  X['js-20'] = [
    E('e', 'حدد الوسم اللي بيعمل فقرة والوسم اللي بيعمل عنوان.', 'p و h1.', 'p للفقرة، h1 للعنوان.', 'اتعلمناهم في HTML.'),
    E('e', 'إزاي تغير لون النص في CSS؟', 'color.', 'color: blue;', 'color لون النص، background-color لون الخلفية.'),
    E('m', 'إيه ناتج: [10,20,30].length؟', 'عدد العناصر.', '3', 'length بترجع العدد.'),
    E('m', 'لو const arr = []; arr.push(1); هل ده خطأ؟', 'const بتثبت المتغير مش المحتوى.', 'لا، مش خطأ.', 'const مبتمنعش تعديل محتوى المصفوفة، بس تمنع إعادة تعيين المتغير نفسه.', 'const arr = [];\narr.push(1);'),
    E('h', 'اكتب دالة بترجع عدد الحروف الكبيرة في نص.', 'لف على النص.', 'if (c === c.toUpperCase() && c !== c.toLowerCase()) count++', 'النص زي المصفوفة نقدر نمسك حرفه بالفهرس.', 'function countUpper(s) {\n  let n = 0;\n  for (let i = 0; i < s.length; i++) {\n    let c = s[i];\n    if (c === c.toUpperCase() && c !== c.toLowerCase()) n++;\n  }\n  return n;\n}')
  ];
})();
