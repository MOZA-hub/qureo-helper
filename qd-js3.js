(function () {
  var E = QB.E, X = QBANK.explain;
  X['js-21'] = [
    E('e', 'اكتب if بتطبع "حر" لو الدرجة أقل من 5 أو أكبر من 35 (درجة حرارة).', 'استخدم ||.', 't < 5 || t > 35', '|| بتكفي إن واحد من الشرطين يتحقق.', 'let t = 40;\nif (t < 5 || t > 35) {\n  console.log("طقس متطرف");\n}'),
    E('e', 'إيه ناتج if (5 > 3 && 2 > 1) ؟', 'الاتنين صح.', 'بيدخل في if.', 'true && true = true.'),
    E('m', 'حوّل: لو الرقم بين 1 و 10 اطبع "داخل" وإلا "خارج".', 'استخدم &&.', 'if (n >= 1 && n <= 10)', 'المتغير n لازم يتحقق فيه الشرطين.', 'let n = 11;\nif (n >= 1 && n <= 10) {\n  console.log("داخل");\n} else {\n  console.log("خارج");\n}'),
    E('m', 'if جوه if أم && ؟ إيه الأبسط لشرطين؟', 'قراءة الكود.', '&& أبسط وأوضح غالبًا.', 'الـ if المتداخلة بتبقى مفيدة لما فيه كود بين الشرطين.'),
    E('h', 'اكتب كود لتصنيف السن: طفل (<13)، مراهق (13-19)، بالغ (20-64)، كبير (65+).', 'else if متتابعة.', 'نبدأ بالأصغر.', 'كل else if بتفترض إن اللي قبلها فشل، فمش محتاجين نكتب الحد الأدنى.', 'let a = 30;\nif (a < 13) console.log("طفل");\nelse if (a < 20) console.log("مراهق");\nelse if (a < 65) console.log("بالغ");\nelse console.log("كبير");')
  ];
  X['js-22'] = [
    E('e', 'إيه ناتج: let i = 0; while... ؟ (لف 3 مرات i++).', 'while.', 'بتزيد i لحد 3.', 'while بتكرر طول ما الشرط true.', 'let i = 0;\nwhile (i < 3) {\n  console.log(i);\n  i++;\n}'),
    E('e', 'اطبع الأرقام من 5 لـ 1 تنازليًا.', 'i--.', 'for (let i = 5; i >= 1; i--)', 'i-- بتنقص 1.', 'for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}'),
    E('m', 'لف على أرقام 1 لـ 10 واطبع بس اللي بتقبل القسمة على 5.', 'if جوه for.', 'i % 5 === 0', 'يطبع 5 و 10.', 'for (let i = 1; i <= 10; i++) {\n  if (i % 5 === 0) console.log(i);\n}'),
    E('m', 'إيه ناتج: let s = 0; for (let i = 1; i <= 4; i++) s += i * i؟', 'مجموع المربعات.', '30', '1+4+9+16 = 30.'),
    E('h', 'اكتب حلقة متداخلة تطبع مثلث نجوم 3 صفوف.', 'for جوه for.', 'الصف i فيه i نجمة.', 'الحلقة الخارجية للصفوف والداخلية للنجوم.', 'for (let i = 1; i <= 3; i++) {\n  let row = "";\n  for (let j = 1; j <= i; j++) row += "*";\n  console.log(row);\n}')
  ];
  X['js-23'] = [
    E('e', 'اكتب دالة بتاخد رقم وترجع ضعفه.', 'return.', 'return n * 2', 'بسيطة بس أساسية.', 'function dbl(n) {\n  return n * 2;\n}'),
    E('e', 'ممكن دالة تستدعي دالة تانية؟', 'آه.', 'آه، وده بيسهل تقسيم المشكلة.', 'كل دالة بتعمل حاجة صغيرة واضحة.'),
    E('m', 'اكتب دالة area(w, h) ودالة perimeter(w, h).', 'دالتين.', 'area = w*h و perimeter = 2*(w+h)', 'نفس الباراميترات لدوال مختلفة.', 'function area(w, h) {\n  return w * h;\n}\nfunction perimeter(w, h) {\n  return 2 * (w + h);\n}'),
    E('m', 'اكتب دالة isAdult(age) بترجع true/false، واستخدمها في if.', 'دالة ترجع boolean.', 'return age >= 18', 'الشرط المنطقي ممكن يتحط كاسم دالة واضح.', 'function isAdult(age) {\n  return age >= 18;\n}\nif (isAdult(20)) console.log("بالغ");'),
    E('h', 'اكتب دالة factorial(n) بحلقة.', 'ضرب متراكم.', 'let r = 1; for (i=2..n) r *= i', 'factorial(5) = 120.', 'function factorial(n) {\n  let r = 1;\n  for (let i = 2; i <= n; i++) r *= i;\n  return r;\n}')
  ];
  X['js-24'] = [
    E('e', 'اكتب شرط للعدد اللي بين -5 و 5.', '&&.', 'n >= -5 && n <= 5', 'مدى مغلق.'),
    E('e', 'إيه ناتج: [1,2,3].length * 2؟', 'العدد × 2.', '6', 'length = 3.'),
    E('m', 'اكتب دالة بترجع مجموع أرقام من 1 لـ n.', 'حلقة أو معادلة.', 'n * (n + 1) / 2', 'الحلقة بتدي نفس الناتج.', 'function sumTo(n) {\n  let s = 0;\n  for (let i = 1; i <= n; i++) s += i;\n  return s;\n}'),
    E('m', 'إيه ناتج: function f(a) { if (a > 0) return "موجب"; return "مش موجب"; } f(0)؟', 'صفر مش موجب.', '"مش موجب"', 'الشرط false فبيكمل للـ return التاني.'),
    E('h', 'اكتب دالة بتدور على رقم جوه مصفوفة وترجع true أو false.', 'حلقة وreturn بدري.', 'if (a[i] === x) return true; ثم return false.', 'return بتوقف الدالة أول ما نلاقي الرقم.', 'function has(a, x) {\n  for (let i = 0; i < a.length; i++) {\n    if (a[i] === x) return true;\n  }\n  return false;\n}')
  ];
  X['js-25'] = [
    E('e', 'استخدم while لطباعة 1 لـ 3.', 'متغير عداد.', 'while (i <= 3) { ... i++ }', 'لو نسيت i++ هتبقى حلقة لا نهائية.', 'let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}'),
    E('e', 'إيه فايدة break؟', 'تخرج.', 'بتخرج من الحلقة فورًا.', 'مفيدة لما نلاقي اللي بندور عليه.'),
    E('m', 'اطبع أرقام 1 لـ 10 وتوقف عند 6.', 'break.', 'if (i === 6) break;', 'بيطبع 1 لـ 5 بس.', 'for (let i = 1; i <= 10; i++) {\n  if (i === 6) break;\n  console.log(i);\n}'),
    E('m', 'إيه الفرق بين break و continue؟', 'واحد يتخطى لفة.', 'break بتوقف الحلقة كلها، continue بتتخطى اللفة الحالية.', 'continue بتروح للفة اللي بعدها.', 'for (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  console.log(i);\n}'),
    E('h', 'اكتب حلقة تقسم رقم على 2 لحد ما يوصل 1 وتعد الخطوات.', 'while.', 'while (n > 1) { n = n / 2; steps++ }', 'لـ 16 الناتج 4 خطوات.', 'let n = 16, steps = 0;\nwhile (n > 1) {\n  n = n / 2;\n  steps++;\n}\nconsole.log(steps);')
  ];
  X['js-26'] = [
    E('e', 'إزاي تعدل عنصر في مصفوفة؟', 'index.', 'a[1] = 99;', 'المصفوفات قابلة للتعديل حتى لو const.'),
    E('e', 'إزاي تضيف عنصر في الأول؟', 'unshift.', 'a.unshift(x)', 'shift بتشيل أول عنصر.'),
    E('m', 'إيه ناتج: let a = [1,2,3]; a.push(4); console.log(a.length)؟', 'push.', '4', 'push زودت عنصر.'),
    E('m', 'استخدم includes وindexOf.', 'تدوير.', 'a.includes(2) true و a.indexOf(2) بترجع 1.', 'indexOf بترجع -1 لو العنصر مش موجود.', 'let a = [5, 6, 7];\nconsole.log(a.includes(6));\nconsole.log(a.indexOf(7));'),
    E('h', 'اكتب كود يعكس مصفوفة من غير reverse().', 'من الآخر.', 'for (i = a.length-1; i >= 0; i--) r.push(a[i])', 'نفس الناتج بس بنفهم اللي بيحصل.', 'let a = [1, 2, 3], r = [];\nfor (let i = a.length - 1; i >= 0; i--) r.push(a[i]);\nconsole.log(r);')
  ];
  X['js-27'] = [
    E('e', 'اعمل مصفوفة فيها 5 أرقام واطبع عناصرها بحلقة.', 'for.', 'for (i < length)', 'الأساس.', 'let a = [3, 6, 9, 12, 15];\nfor (let i = 0; i < a.length; i++) {\n  console.log(a[i]);\n}'),
    E('e', 'إيه ناتج a.length لو a = [] ؟', 'فاضية.', '0', 'مفيش عناصر.'),
    E('m', 'اكتب دالة بترجع عدد الأرقام الزوجية في مصفوفة.', 'عداد.', 'if (a[i] % 2 === 0) c++', 'النتيجة للمصفوفة [1,2,4] هي 2.', 'function evens(a) {\n  let c = 0;\n  for (let i = 0; i < a.length; i++) {\n    if (a[i] % 2 === 0) c++;\n  }\n  return c;\n}'),
    E('m', 'إيه ناتج: [1,2,3].slice(1)؟', 'من فهرس 1.', '[2, 3]', 'slice بترجع نسخة جزئية ومبتغيرش الأصل.'),
    E('h', 'اكتب دالة بترجع مصفوفة جديدة فيها كل عنصر × 2.', 'push في مصفوفة جديدة.', 'r.push(a[i] * 2)', 'المصفوفة الأصلية مبتتغيرش.', 'function doubleAll(a) {\n  let r = [];\n  for (let i = 0; i < a.length; i++) r.push(a[i] * 2);\n  return r;\n}')
  ];
  X['js-28'] = [
    E('e', 'إزاي تلف على مصفوفة بـ for of؟', 'for (const x of arr).', 'for (const x of a) console.log(x);', 'for of بتدي العنصر نفسه مش الفهرس.', 'let a = [1, 2, 3];\nfor (const x of a) {\n  console.log(x);\n}'),
    E('e', 'اجمع عناصر مصفوفة بـ for of.', 'sum += x.', 'sum += x', 'أبسط من for العادية.', 'let sum = 0;\nfor (const x of [4, 5, 6]) sum += x;\nconsole.log(sum);'),
    E('m', 'امتى تفضل for العادية على for of؟', 'محتاج الفهرس.', 'لما تحتاج الفهرس أو تلف بخطوات مختلفة.', 'for of أنسب لما تحتاج العنصر بس.'),
    E('m', 'for of على نص "abc" بيطبع إيه؟', 'النص قابل للتكرار.', 'a ثم b ثم c', 'النصوص بتتلف حرف حرف.', 'for (const ch of "abc") console.log(ch);'),
    E('h', 'اكتب دالة تعد كام مرة ظهر حرف a في نص.', 'for of.', 'if (ch === "a") n++', 'استخدم toLowerCase لو عايز تتجاهل الحروف الكبيرة.', 'function countA(s) {\n  let n = 0;\n  for (const ch of s) {\n    if (ch === "a") n++;\n  }\n  return n;\n}')
  ];
  X['js-29'] = [
    E('e', 'استخدم else if لتقدير: 50 للنجاح.', 'if/else.', 'if (g >= 50) "نجح" else "رسب"', 'أبسط شرط.'),
    E('e', 'إيه ناتج: if (0) {...}؟', 'قيم falsy.', 'مبيتنفذش.', '0 و "" و null و undefined و NaN كلهم false.'),
    E('m', 'ناتج if ("0")؟', 'نص غير فاضي.', 'بيتنفذ.', 'أي نص غير فاضي true حتى "0".', 'if ("0") console.log("اتنفذ");'),
    E('m', 'استخدم ?: (الشرط الثلاثي) لطباعة "زوجي" أو "فردي".', 'cond ? a : b.', 'n % 2 === 0 ? "زوجي" : "فردي"', 'اختصار if-else بسيط.', 'let n = 7;\nlet r = n % 2 === 0 ? "زوجي" : "فردي";\nconsole.log(r);'),
    E('h', 'اكتب دالة تحدد إن كان مثلث صالح (مجموع أي ضلعين > الثالث).', 'ثلاث شروط.', 'a + b > c && a + c > b && b + c > a', 'لازم الثلاثة يتحققوا.', 'function valid(a, b, c) {\n  return a + b > c && a + c > b && b + c > a;\n}')
  ];
  X['js-30'] = [
    E('e', 'إيه ناتج: 5 > 3 && 2 > 4؟', 'false.', 'false', 'واحد منهم false.'),
    E('e', 'اكتب دالة بترجع قيمة مطلقة.', 'if.', 'if (n < 0) return -n; return n;', 'Math.abs بتعمل نفس الشيء.'),
    E('m', 'إيه ناتج الكود: let c = 0; for (let i = 0; i < 5; i++) { if (i === 2) continue; c++; }؟', 'continue.', '4', 'اتخطت لفة واحدة.'),
    E('m', 'اكتب دالة بتحوّل رقم لـ "موجب" أو "سالب" أو "صفر".', '3 حالات.', 'return "موجب" / "سالب" / "صفر"', 'return بيخرج مباشرة فمش لازم else.', 'function sign(n) {\n  if (n > 0) return "موجب";\n  if (n < 0) return "سالب";\n  return "صفر";\n}'),
    E('h', 'اكتب دالة بتحسب مجموع الأرقام الفردية في مصفوفة.', 'filter بسيط.', 'if (x % 2 !== 0) s += x', 'الأعداد السالبة الفردية % 2 بتدي -1 فاستخدم !== 0.', 'function oddSum(a) {\n  let s = 0;\n  for (const x of a) {\n    if (x % 2 !== 0) s += x;\n  }\n  return s;\n}')
  ];
  X['js-31'] = [
    E('e', 'دالة ممكن ياخد باراميتر افتراضي؟ اكتب مثال.', 'name = "ضيف".', 'function hi(n = "ضيف")', 'لو متبعتش قيمة بتتاخد الافتراضية.', 'function hi(n = "ضيف") {\n  console.log("أهلا " + n);\n}\nhi();'),
    E('e', 'إيه ناتج hi() بالدالة اللي فوق؟', 'من غير باراميتر.', '"أهلا ضيف"', 'القيمة الافتراضية.'),
    E('m', 'اكتب دالة بتاخد مصفوفة وترجع أول عنصر.', 'index 0.', 'return a[0]', 'لو المصفوفة فاضية بترجع undefined.'),
    E('m', 'إيه الفرق بين دالة بترجع قيمة ودالة بتغير مصفوفة؟', 'تأثير جانبي.', 'الأولى بترجع ناتج جديد، التانية بتغير الأصل.', 'التغيير في الأصل بنسميه Side effect وممكن يعمل مشاكل.', 'function addItem(a, x) {\n  a.push(x);\n}'),
    E('h', 'اكتب دالة min و max لمصفوفة بترجع كائن فيهم.', 'كائن بسيط.', 'return { min, max }', 'نقدر نرجع أكتر من قيمة في كائن.', 'function range(a) {\n  let min = a[0], max = a[0];\n  for (const x of a) {\n    if (x < min) min = x;\n    if (x > max) max = x;\n  }\n  return { min: min, max: max };\n}')
  ];
  X['js-32'] = [
    E('e', 'إيه هو المخطط الانسيابي (Flowchart)؟', 'رسم للخطوات.', 'رسم بيوضح خطوات الخوارزمية بأشكال وأسهم.', 'بيساعد تفهم المنطق قبل ما تكتب الكود.'),
    E('e', 'إيه شكل القرار (Decision) في المخطط؟', 'معين.', 'معين (Diamond).', 'بيخرج منه سهمين: نعم و لا.'),
    E('m', 'حوّل المخطط ده لكود: ابدأ → ادخل رقم → لو > 0 اطبع موجب وإلا سالب.', 'if else.', 'if (n > 0) موجب else سالب', 'كل معين = if.'),
    E('m', 'ارسم مخطط (وصف) لحلقة تطبع 1 لـ 3.', 'i = 1 ثم شرط.', 'i=1 → i<=3؟ نعم: اطبع i, i++ وارجع للشرط؛ لا: انتهي.', 'السهم الراجع هو الحلقة.'),
    E('h', 'ليه المخطط الانسيابي مفيد قبل الكتابة؟', 'تخطيط.', 'يكشف الأخطاء المنطقية بدري ويوضح الحالات.', 'بنراجع كل المسارات الممكنة.')
  ];
  X['js-33'] = [
    E('e', 'اكتب مصفوفة أسماء وطبع كل اسم بـ for of.', 'for of.', 'for (const n of names)', 'الأبسط.', 'for (const n of ["أ", "ب"]) console.log(n);'),
    E('e', 'إيه ناتج: 10 % 4؟', 'الباقي.', '2', '10 = 2×4 + 2.'),
    E('m', 'اكتب دالة بتعد الحروف في نص من غير المسافات.', 'if (ch !== " ").', 'n++ لما ch !== " "', 'مفيش مسافات.', 'function letters(s) {\n  let n = 0;\n  for (const ch of s) if (ch !== " ") n++;\n  return n;\n}'),
    E('m', 'إيه ناتج: let a = [3,1,2]; a.sort(); console.log(a)؟', 'ترتيب.', '[1, 2, 3]', 'sort بتغير الأصل.'),
    E('h', 'اكتب دالة بتشوف لو مصفوفة مرتبة تصاعديًا.', 'قارن كل عنصر بالتالي.', 'if (a[i] > a[i+1]) return false', 'return true في الآخر.', 'function sorted(a) {\n  for (let i = 0; i < a.length - 1; i++) {\n    if (a[i] > a[i + 1]) return false;\n  }\n  return true;\n}')
  ];
  X['js-34'] = [
    E('e', 'إيه الوسم اللي بيعمل زرار ونموذج؟', 'button و form.', '<button> و <form>.', 'وفي الفورم نستخدم input.'),
    E('e', 'اعمل حقل إدخال نص بـ HTML.', 'input type.', '<input type="text">', 'placeholder بيكتب تلميح جواه.', '<input type="text" placeholder="اسمك">'),
    E('m', 'إزاي تعمل جدول بصفين وعمودين؟', 'table tr td.', '<table><tr><td>..</td></tr></table>', 'tr صف و td خلية.', '<table>\n  <tr><td>1</td><td>2</td></tr>\n  <tr><td>3</td><td>4</td></tr>\n</table>'),
    E('m', 'إيه فايدة وسوم semantic زي header و footer؟', 'معنى.', 'بتوضح معنى المحتوى لمحركات البحث وقارئات الشاشة.', 'أفضل من div الكتير.'),
    E('h', 'إيه الفرق بين div و span؟', 'block و inline.', 'div عنصر block بياخد سطر كامل، span inline.', 'span للتنسيق داخل سطر.')
  ];
  X['js-35'] = [
    E('e', 'إزاي تغير حجم الخط؟', 'font-size.', 'font-size: 18px;', 'px وحدة بالبكسل.'),
    E('e', 'إزاي تضيف حدود للعنصر؟', 'border.', 'border: 1px solid #ccc;', 'سمك ونوع ولون.'),
    E('m', 'اكتب CSS لزرار بحواف دايرية ولون أخضر.', 'border-radius.', 'border-radius: 10px; background: green;', 'الحواف بتتحكم بـ border-radius.', 'button {\n  background: green;\n  color: white;\n  border-radius: 10px;\n}'),
    E('m', 'إيه عمل :hover؟', 'مؤشر الماوس.', 'بيطبق الستايل لما المؤشر يكون على العنصر.', 'button:hover { background: darkgreen; }'),
    E('h', 'اكتب CSS بيخلي الصفحة responsive للموبايل.', 'media query.', '@media (max-width: 600px) { ... }', 'بنغير التصميم حسب عرض الشاشة.', '@media (max-width: 600px) {\n  .row {\n    flex-direction: column;\n  }\n}')
  ];
  X['js-36'] = [
    E('e', 'إيه الفرق بين let و const؟', 'ثابت.', 'let ممكن يتغير و const لأ.', 'استخدم const افتراضيًا.'),
    E('e', 'اكتب شرط مركب بـ ||.', 'أو.', 'a || b', 'واحد كفاية.'),
    E('m', 'اكتب دالة بتجمع الأرقام من 1 لـ n بـ while.', 'while.', 'while (i <= n)', 'نفس ناتج for.', 'function sum(n) {\n  let s = 0, i = 1;\n  while (i <= n) {\n    s += i;\n    i++;\n  }\n  return s;\n}'),
    E('m', 'ناتج: typeof [] ؟', 'object.', '"object"', 'استخدم Array.isArray.'),
    E('h', 'اكتب دالة تحسب عدد الكلمات في جملة (مفصولة بمسافة).', 'split.', 's.split(" ").length', 'split بتحول النص لمصفوفة.', 'function words(s) {\n  return s.trim().split(" ").length;\n}')
  ];
  X['js-37'] = [
    E('e', 'اكتب switch لتحويل رقم اليوم 1 لـ "سبت".', 'case.', 'case 1: "سبت"', 'كل case لازم break.'),
    E('e', 'إيه دور default؟', 'الباقي.', 'بتتنفذ لو مفيش case مناسب.', 'زي else.'),
    E('m', 'ناتج switch من غير break؟', 'fall through.', 'بتكمل للـ case اللي بعده.', 'ده أشهر خطأ في switch.', 'switch (1) {\n  case 1: console.log("أ");\n  case 2: console.log("ب");\n}'),
    E('m', 'اكتب switch على نص "red" و "green".', 'switch(color).', 'case "red": ...', 'switch بتستخدم === للمقارنة.', 'switch (c) {\n  case "red":\n    console.log("وقف");\n    break;\n  case "green":\n    console.log("امشي");\n    break;\n  default:\n    console.log("انتبه");\n}'),
    E('h', 'اكتب switch(true) لتصنيف درجة.', 'case بشرط.', 'case g >= 90:', 'مفيش مقارنة بـ === فاستخدم true.', 'switch (true) {\n  case g >= 90:\n    r = "أ"; break;\n  case g >= 80:\n    r = "ب"; break;\n  default:\n    r = "ج";\n}')
  ];
  X['js-38'] = [
    E('e', 'إيه ناتج 17 % 5؟', 'الباقي.', '2', '17 = 3×5 + 2.'),
    E('e', 'إزاي تعرف إن رقم يقبل القسمة على 7؟', 'باقي صفر.', 'n % 7 === 0', 'الباقي صفر.'),
    E('m', 'اكتب كود بيعرف الساعة بعد 30 ساعة من دلوقتي (الساعة 5).', 'باقي 24.', '(5 + 30) % 24 = 11', 'المودولو مفيد لدورات زي الأيام والساعات.', 'console.log((5 + 30) % 24);'),
    E('m', 'ناتج -7 % 3؟', 'سالب.', '-1', 'الإشارة بتتبع المقسوم.'),
    E('h', 'اكتب دالة تجمع أرقام رقم (مثال 123 → 6).', 'n % 10 و Math.floor(n/10).', 'while (n > 0) { s += n % 10; n = Math.floor(n / 10); }', 'نفصل آخر خانة كل مرة.', 'function digitSum(n) {\n  let s = 0;\n  while (n > 0) {\n    s += n % 10;\n    n = Math.floor(n / 10);\n  }\n  return s;\n}')
  ];
  X['js-39'] = [
    E('e', 'إيه ناتج 5 !== "5"؟', 'اختلاف النوع.', 'true', '!== مقارنة النوع والقيمة.'),
    E('e', 'اكتب if بتفحص رقم فردي بـ %.', 'باقي 1.', 'n % 2 === 1', 'للسالب استخدم !== 0.'),
    E('m', 'اكتب switch لـ 3 حالات والاستخدام default.', 'switch.', 'case 1,2,3 + default', 'أسهل من else if كتير.'),
    E('m', 'ناتج for (let i = 0; i < 10; i += 3) console.log(i)؟', 'خطوة 3.', '0 3 6 9', 'كل لفة بتزيد 3.'),
    E('h', 'اكتب دالة بتحدد لو سنة كبيسة وترجع نص.', 'مثل الدرس السابق.', 'return leap ? "كبيسة" : "عادية"', 'استخدم الشرط الثلاثي.', 'function leap(y) {\n  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? "كبيسة" : "عادية";\n}')
  ];
  X['js-40'] = [
    E('e', 'إيه فايدة const؟', 'ثبات.', 'بتمنع إعادة تعيين المتغير بالغلط.', 'استخدمها للثوابت.'),
    E('e', 'إيه ناتج 3 != "3"؟', '!= مقارنة بدون نوع.', 'false', '!= بتتجاهل النوع، و !== لأ.'),
    E('m', 'اكتب const لـ PI واستخدمها في مساحة دايرة.', 'r * r * PI.', 'const PI = 3.14', 'نكتب الثوابت بحروف كبيرة.', 'const PI = 3.14;\nfunction area(r) {\n  return PI * r * r;\n}'),
    E('m', 'هل const obj = {a:1}; obj.a = 2; خطأ؟', 'الكائن نفسه.', 'مش خطأ.', 'const بتثبت المرجع مش المحتوى.'),
    E('h', 'إيه الفرق بين == و === مع null و undefined؟', 'null == undefined.', 'null == undefined = true لكن === = false.', 'استخدم === دايمًا.')
  ];
  X['js-41'] = [
    E('e', 'اكتب while بتضاعف رقم لحد ما يعدي 100 (يبدأ من 1).', 'while.', 'while (n <= 100) n *= 2;', 'الناتج 128.', 'let n = 1;\nwhile (n <= 100) n *= 2;\nconsole.log(n);'),
    E('e', 'إيه الفرق بين while و do...while؟', 'مرة على الأقل.', 'do...while بتنفذ مرة قبل فحص الشرط.', 'مفيدة في القوائم.'),
    E('m', 'ناتج: let i = 10; do { console.log(i); i++; } while (i < 5);', 'مرة واحدة.', 'بيطبع 10 مرة واحدة.', 'الفحص بعد التنفيذ.'),
    E('m', 'اكتب while بتعد عدد أرقام رقم.', 'قسمة على 10.', 'while (n > 0) { n = Math.floor(n/10); c++ }', '12345 → 5.', 'let n = 12345, c = 0;\nwhile (n > 0) {\n  n = Math.floor(n / 10);\n  c++;\n}'),
    E('h', 'إيه الخطأ في: let i = 0; while (i < 5) { console.log(i); } ؟', 'مفيش i++.', 'حلقة لا نهائية.', 'لازم i تتغير جوه الحلقة.')
  ];
  X['js-42'] = [
    E('e', 'إيه ناتج: let i = 0; while (i < 3) i++; console.log(i)؟', '3.', '3', 'بتفضل تزيد لحد ما الشرط يفشل.'),
    E('e', 'اكتب دالة بتضاعف مصفوفة بـ for of.', 'push.', 'r.push(x * 2)', 'نفس الفكرة.'),
    E('m', 'إيه ناتج: for (let i = 0; i < 3; i++) { for (let j = 0; j < 2; j++) c++ }؟', '3 × 2.', '6', 'الحلقة الداخلية بتتكرر لكل لفة خارجية.'),
    E('m', 'اكتب دالة بتجمع الأعداد الزوجية بس.', 'filter.', 'if (x % 2 === 0)', 'تجميع بشرط.', 'function sumEven(a) {\n  let s = 0;\n  for (const x of a) if (x % 2 === 0) s += x;\n  return s;\n}'),
    E('h', 'اكتب دالة لاختبار عدد أولي.', 'قسمة لحد الجذر.', 'for (i=2; i*i<=n; i++) if (n % i === 0) return false', 'n >= 2 لازم.', 'function isPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}')
  ];
})();
