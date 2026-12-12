(function () {
  var E = QB.E, X = QBANK.explain;
  X['js-43'] = [
    E('e', 'اكتب الدالة السهمية اللي بتجمع رقمين.', 'السهم =>.', 'const add = (a, b) => a + b;', 'من غير {} القيمة بتترجع تلقائيًا.', 'const add = (a, b) => a + b;\nconsole.log(add(2, 3));'),
    E('e', 'إيه الفرق في الكتابة بين function ودالة سهمية؟', 'اختصار.', 'السهمية أقصر ومتحتاجش كلمة function.', 'مناسبة للدوال الصغيرة.'),
    E('m', 'اكتب دالة سهمية بباراميتر واحد وبتضاعفه.', 'من غير أقواس.', 'const d = n => n * 2;', 'باراميتر واحد ممكن من غير أقواس.', 'const d = n => n * 2;'),
    E('m', 'اكتب سهمية بجسم فيه أكتر من سطر.', '{} و return.', 'const f = (a) => { let r = a * 2; return r; };', 'مع {} لازم return.', 'const f = (a) => {\n  let r = a * 2;\n  return r;\n};'),
    E('h', 'استخدم map مع دالة سهمية لتربيع مصفوفة.', 'arr.map.', 'a.map(x => x * x)', 'map بترجع مصفوفة جديدة.', 'console.log([1, 2, 3].map(x => x * x));')
  ];
  X['js-44'] = [
    E('e', 'يعني إيه Scope؟', 'نطاق.', 'المكان اللي المتغير شغال فيه.', 'متغير let جوه {} مش مرئي بره.'),
    E('e', 'إيه ناتج: { let x = 1; } console.log(x)؟', 'خارج النطاق.', 'خطأ x is not defined.', 'let و const نطاقهم البلوك.'),
    E('m', 'إيه الفرق بين متغير global ومتغير local؟', 'بره وجوه.', 'global متاح في كل الكود، local جوه الدالة بس.', 'قلل المتغيرات global.'),
    E('m', 'ناتج: let a = 1; function f() { let a = 2; } f(); console.log(a)؟', 'shadowing.', '1', 'a جوه الدالة متغير تاني.'),
    E('h', 'ليه الـ var أخطر من let؟', 'نطاق الدالة.', 'var نطاقه الدالة مش البلوك وبيتحمل لفوق (hoisting).', 'استخدم let/const.')
  ];
  X['js-45'] = [
    E('e', 'اعمل كائن لشخص فيه name و age واطبع name.', 'object.', 'let p = { name: "منى", age: 17 }; p.name', 'نقطة للدخول على الخاصية.', 'let p = { name: "منى", age: 17 };\nconsole.log(p.name);'),
    E('e', 'إزاي تضيف خاصية جديدة للكائن؟', 'p.city = ...', 'p.city = "القاهرة";', 'مفيش مشكلة.'),
    E('m', 'اكتب كائن فيه دالة greet بتطبع اسمه.', 'this.', 'greet() { console.log(this.name); }', 'this بتشير للكائن نفسه.', 'let p = {\n  name: "علي",\n  greet() {\n    console.log("أنا " + this.name);\n  }\n};\np.greet();'),
    E('m', 'إيه الفرق بين p.name و p["name"]؟', 'نفس الحاجة.', 'نفس النتيجة، والثانية مفيدة لو الاسم في متغير.', 'let k = "name"; p[k].'),
    E('h', 'إيه ناتج: let a = {x:1}; let b = a; b.x = 5; console.log(a.x)؟', 'مرجع.', '5', 'الكائنات بتتنسخ بالمرجع، a و b نفس الكائن.')
  ];
  X['js-46'] = [
    E('e', 'اعمل مصفوفة فيها كائنين لطلاب.', 'array of objects.', '[{name:"أ"},{name:"ب"}]', 'شائع في البيانات.', 'let s = [{ name: "أ", g: 80 }, { name: "ب", g: 90 }];'),
    E('e', 'إزاي تطبع اسم الطالب الأول؟', 'index ثم نقطة.', 's[0].name', 'فهرس ثم خاصية.'),
    E('m', 'اجمع درجات كل الطلاب.', 'for of.', 'sum += st.g', 'الناتج 170.', 'let sum = 0;\nfor (const st of s) sum += st.g;'),
    E('m', 'استخدم filter لاختيار الطلاب اللي درجتهم >= 85.', 'filter.', 's.filter(x => x.g >= 85)', 'بترجع مصفوفة جديدة.', 'let top = s.filter(x => x.g >= 85);'),
    E('h', 'اكتب كود يجيب اسم الطالب صاحب أعلى درجة.', 'max.', 'قارن g.', 'نحتفظ بأعلى كائن.', 'let best = s[0];\nfor (const x of s) if (x.g > best.g) best = x;\nconsole.log(best.name);')
  ];
  X['js-47'] = [
    E('e', 'يعني إيه JSON؟', 'نص بصيغة معينة.', 'صيغة نصية لتبادل البيانات تشبه الكائنات.', 'المفاتيح لازم بين "".'),
    E('e', 'إزاي تحول كائن لنص JSON؟', 'stringify.', 'JSON.stringify(obj)', 'العكس parse.'),
    E('m', 'حوّل النص \'{"a":1}\' لكائن.', 'JSON.parse.', 'JSON.parse(text)', 'بعدها text.a بتدي 1.', 'let o = JSON.parse(\'{"a":1}\');\nconsole.log(o.a);'),
    E('m', 'ليه {a:1} مش JSON صحيح؟', 'المفاتيح.', 'لأن المفتاح لازم يكون بين تنصيص "a".', 'JSON أصرم من الكائنات.'),
    E('h', 'إيه اللي بيحصل لو JSON.parse لنص غلط؟', 'خطأ.', 'بيرمي SyntaxError وممكن نمسكه بـ try/catch.', 'try { JSON.parse(t) } catch (e) {}')
  ];
  X['js-48'] = [
    E('e', 'إزاي تخزن اسم في localStorage؟', 'setItem.', 'localStorage.setItem("name", "منى")', 'بتفضل بعد قفل الصفحة.'),
    E('e', 'إزاي تقرأ القيمة؟', 'getItem.', 'localStorage.getItem("name")', 'لو مفيش بترجع null.'),
    E('m', 'ليه نستخدم JSON مع localStorage للكائنات؟', 'نصوص بس.', 'لأنه بيخزن نصوص بس.', 'stringify قبل الحفظ، parse بعد القراءة.', 'localStorage.setItem("u", JSON.stringify({ a: 1 }));\nlet u = JSON.parse(localStorage.getItem("u"));'),
    E('m', 'إزاي تمسح عنصر أو كله؟', 'removeItem و clear.', 'removeItem(key) و clear()', 'clear بتمسح الكل.'),
    E('h', 'إيه حدود localStorage؟', 'حجم وأمان.', 'حوالي 5MB، ومش مكان آمن للأسرار.', 'أي سكريبت في الصفحة يقدر يقرأه.')
  ];
  X['js-49'] = [
    E('e', 'إزاي تمسك عنصر id="t"؟', 'getElementById.', 'document.getElementById("t")', 'أو querySelector("#t").'),
    E('e', 'إزاي تغير نصه؟', 'textContent.', 'el.textContent = "جديد"', 'الأمان أعلى من innerHTML.'),
    E('m', 'الفرق بين textContent و innerHTML؟', 'HTML.', 'innerHTML بيفسر الوسوم، textContent بيعرض نص خام.', 'مع مدخلات المستخدم استخدم textContent.'),
    E('m', 'إزاي تغير ستايل عنصر؟', 'style.', 'el.style.color = "red"', 'أو classList.add.'),
    E('h', 'إيه الفرق بين querySelector و querySelectorAll؟', 'واحد أو كل.', 'الأولى أول عنصر والتانية كل العناصر.', 'الثانية بترجع قايمة نلف عليها.')
  ];
  X['js-50'] = [
    E('e', 'إزاي تنفذ دالة لما الزرار يتضغط؟', 'addEventListener.', 'btn.addEventListener("click", fn)', 'الحدث click.', 'btn.addEventListener("click", () => {\n  alert("تم");\n});'),
    E('e', 'اذكر 3 أحداث شائعة.', 'click input submit.', 'click و input و submit.', 'وفيه keydown و change.'),
    E('m', 'إزاي تقرأ قيمة حقل input؟', 'value.', 'input.value', 'دايمًا نص.'),
    E('m', 'ليه event.preventDefault() في submit؟', 'منع الإرسال.', 'عشان الصفحة متتعملهاش reload.', 'form.addEventListener("submit", e => e.preventDefault())'),
    E('h', 'اكتب كود عداد: كل ضغطة تزود الرقم.', 'متغير وتحديث.', 'count++; el.textContent = count;', 'متغير خارج الدالة يحتفظ بالقيمة.', 'let c = 0;\nbtn.onclick = () => {\n  c++;\n  out.textContent = c;\n};')
  ];
  X['js-51'] = [
    E('e', 'إزاي تعمل عنصر li جديد؟', 'createElement.', 'document.createElement("li")', 'لسه مش في الصفحة.'),
    E('e', 'إزاي تضيفه لـ ul؟', 'appendChild.', 'ul.appendChild(li)', 'أو append.'),
    E('m', 'اكتب كود يضيف عنصر لكل اسم في مصفوفة.', 'for of.', 'createElement ثم textContent ثم append', 'ننشئ عنصر لكل اسم.', 'for (const n of names) {\n  const li = document.createElement("li");\n  li.textContent = n;\n  ul.append(li);\n}'),
    E('m', 'إزاي تحذف عنصر؟', 'remove.', 'el.remove()', 'أبسط من removeChild.'),
    E('h', 'ليه ننشئ عناصر بدل innerHTML += ؟', 'أداء وأمان.', 'innerHTML += بيعيد بناء كل المحتوى وفيه خطر XSS.', 'createElement أأمن وأسرع.')
  ];
  X['js-52'] = [
    E('e', 'إزاي تتأكد إن حقل مش فاضي؟', 'trim.', 'if (input.value.trim() === "")', 'trim بيشيل المسافات.'),
    E('e', 'إيه ناتج Number("abc")؟', 'NaN.', 'NaN', 'isNaN بتفحصها.'),
    E('m', 'تحقق إن العمر رقم بين 1 و 120.', 'ركب الشروط.', 'age >= 1 && age <= 120', 'بعد تحويله بـ Number.', 'let age = Number(input.value);\nif (isNaN(age) || age < 1 || age > 120) {\n  msg.textContent = "عمر غير صحيح";\n}'),
    E('m', 'اعرض رسالة خطأ تحت الحقل.', 'عنصر p.', 'msg.textContent = "..."', 'بنسيب عنصر مخصص للرسالة.'),
    E('h', 'تحقق من إيميل بسيط.', 'includes.', 'v.includes("@") && v.includes(".")', 'الفحص الكامل بـ regex.', 'function okEmail(v) {\n  return v.includes("@") && v.includes(".");\n}')
  ];
  X['js-53'] = [
    E('e', 'إزاي تخلي الآلة الحاسبة تجمع رقمين من حقلين؟', 'Number(value).', 'Number(a.value) + Number(b.value)', 'بدونها بتلزق.'),
    E('e', 'إزاي تعرض الناتج؟', 'textContent.', 'out.textContent = r', 'الأبسط.'),
    E('m', 'ازاي تتعامل مع القسمة على صفر؟', 'شرط.', 'if (b === 0) رسالة', 'JS بتدي Infinity.'),
    E('m', 'اكتب دالة calc(op, a, b) بـ switch.', 'switch.', 'case "+": return a + b', 'default بترجع رسالة.', 'function calc(op, a, b) {\n  switch (op) {\n    case "+": return a + b;\n    case "-": return a - b;\n    case "*": return a * b;\n    case "/": return b === 0 ? "خطأ" : a / b;\n  }\n}'),
    E('h', 'إيه تحسن تضيفه للآلة؟', 'تجربة.', 'سجل العمليات وتنظيف الحقول والتحقق.', 'نخزن السجل في localStorage.')
  ];
  X['js-54'] = [
    E('e', 'إزاي تخزن مهام في مصفوفة؟', 'push.', 'tasks.push(text)', 'نعيد رسم القايمة بعد التغيير.'),
    E('e', 'إزاي تعرض كل المهام؟', 'for of.', 'لف وأنشئ li.', 'نمسح القايمة الأول.'),
    E('m', 'إزاي تحذف مهمة؟', 'filter أو splice.', 'tasks.splice(i, 1)', 'بعدها نعيد الرسم.', 'tasks.splice(i, 1);\nrender();'),
    E('m', 'إزاي تحفظ المهام بعد إغلاق الصفحة؟', 'localStorage.', 'JSON.stringify ثم setItem', 'نقرأها عند فتح الصفحة.', 'localStorage.setItem("t", JSON.stringify(tasks));'),
    E('h', 'اكتب مهمة بكائن فيها text و done.', 'done boolean.', '{ text, done: false }', 'نقلب done عند الضغط.', 'tasks.push({ text: t, done: false });')
  ];
})();
