(function () {
  var E = QB.E, X = QBANK.explain;
  X['js-43'] = [
    E('e', 'اكتب الدالة السهمية اللي بتجمع رقمين.', 'السهم =>.', 'const add = (a, b) => a + b;', 'الدالة السهمية صيغة أقصر للدوال. لو الجسم تعبير واحد من غير {} فالقيمة بترجع تلقائيًا من غير كلمة return. بتتخزن عادةً في const.', 'const add = (a, b) => a + b;\nconsole.log(add(2, 3)); // 5'),
    E('e', 'إيه الفرق في الكتابة بين function والدالة السهمية؟', 'اختصار.', 'السهمية أقصر ومبتحتاجش كلمة function.', 'function add(a, b) { return a + b; } هي نفسها (a, b) => a + b. السهمية مناسبة للدوال الصغيرة والـ callbacks. لكنها مش بتتحمل (hoisting) زي function declaration.'),
    E('m', 'اكتب دالة سهمية بباراميتر واحد بتضاعفه.', 'ممكن من غير أقواس.', 'const d = n => n * 2;', 'باراميتر واحد ممكن يتكتب من غير أقواس. أكتر من واحد أو من غير باراميترات لازم أقواس ().', 'const d = n => n * 2;\nconst hi = () => "مرحبا";\nconsole.log(d(4), hi()); // 8 مرحبا'),
    E('m', 'اكتب سهمية بجسم فيه أكتر من سطر.', 'محتاج {} وreturn.', 'const f = (a) => { let r = a * 2; return r; };', 'لما تستخدم {} لازم return صريحة وإلا بترجع undefined. غلطة شائعة مع السهمية.', 'const f = (a) => {\n  let r = a * 2;\n  return r;\n};\nconsole.log(f(5)); // 10'),
    E('h', 'استخدم map مع دالة سهمية لتربيع مصفوفة.', 'arr.map.', 'a.map(x => x * x)', 'map بتنفذ الدالة على كل عنصر وبترجع مصفوفة جديدة من النتايج ومبتغيرش الأصل. دي واحدة من أقوى استخدامات الدوال السهمية.', 'console.log([1, 2, 3].map(x => x * x)); // [1, 4, 9]')
  ];
  X['js-44'] = [
    E('e', 'يعني إيه Scope؟', 'نطاق.', 'المكان اللي المتغير شغال فيه.', 'let و const نطاقهم البلوك {} اللي اتعرّفوا فيه. بره البلوك مش مرئيين. النطاق بيمنع تعارض الأسماء ويحمي المتغيرات من التعديل بالغلط.'),
    E('e', 'إيه ناتج: { let x = 1; } console.log(x)؟', 'خارج النطاق.', 'جوه البلوك بيطبع 1، وبره البلوك بيطلع خطأ x is not defined.', 'x معرّف جوه البلوك بس. الكود بعد البلوك مش شايفه. لو عايز تستخدمه بره، عرّفه بره البلوك.', '{\n  let x = 1;\n  console.log(x);   // 1 جوه البلوك\n}\ntry {\n  console.log(x);   // بره البلوك\n} catch (e) {\n  console.log(e.message);   // x is not defined\n}'),
    E('m', 'إيه الفرق بين متغير global ومتغير local؟', 'برّه وجوّه.', 'global متاح في كل الكود، local متاح جوه الدالة أو البلوك بس.', 'المتغيرات العامة سهلة الوصول لكن بتعمل تعارضات ومشاكل. الأفضل تخلي المتغيرات في أضيق نطاق ممكن.'),
    E('m', 'ناتج: let a = 1; function f() { let a = 2; } f(); console.log(a)؟', 'shadowing.', '1.', 'a جوه الدالة متغير منفصل بيخفي a العام (shadowing) جوه الدالة بس. التعديل عليه مبيأثرش على الخارجي. تجنب نفس الاسم عشان الكود ميتلخبطش.', 'let a = 1;\nfunction f() {\n  let a = 2;\n}\nf();\nconsole.log(a); // 1'),
    E('h', 'ليه var أخطر من let؟', 'نطاق الدالة.', 'var نطاقه الدالة مش البلوك، وبيتحمل لفوق (hoisting) بقيمة undefined.', 'ده بيسبب سلوك غريب: متغير var جوه if بيبقى مرئي بره. ولذلك لازم تستخدم let و const في الكود الحديث. هتشوف var في أكواد قديمة فاعرف إنه موجود.', 'if (true) {\n  var a = 1;\n  let b = 2;\n}\nconsole.log(a); // 1 (بيتسرب)\n// console.log(b); // خطأ')
  ];
  X['js-45'] = [
    E('e', 'اعمل كائن لشخص فيه name و age واطبع name.', 'object بأقواس {}.', 'let p = { name: "منى", age: 17 }; console.log(p.name);', 'الكائن بيجمع بيانات مرتبطة في خصائص (key: value). بنوصل للقيمة بنقطة. أحسن من متغيرات منفصلة لأن البيانات مجمعة في حتة واحدة.', 'let p = { name: "منى", age: 17 };\nconsole.log(p.name); // منى'),
    E('e', 'إزاي تضيف خاصية جديدة للكائن؟', 'p.city = ...', 'p.city = "القاهرة";', 'بتحط اسم الخاصية الجديدة وقيمتها وبتتضاف فورًا. نفس الصيغة بتعدّل خاصية موجودة. وبتشيل خاصية بـ delete p.city.', 'p.city = "القاهرة";\nconsole.log(p); // { name, age, city }'),
    E('m', 'اكتب كائن فيه دالة greet بتطبع اسمه.', 'استخدم this.', 'greet() { console.log(this.name); }', 'دالة جوه كائن اسمها method. this بتشير للكائن اللي استدعاها فبتوصل لخصائصه. انتبه: مع الدوال السهمية this بتتصرف مختلف فاستخدم الدالة العادية للـ methods.', 'let p = {\n  name: "علي",\n  greet() {\n    console.log("أنا " + this.name);\n  }\n};\np.greet(); // أنا علي'),
    E('m', 'إيه الفرق بين p.name و p["name"]؟', 'نفس الحاجة.', 'نفس النتيجة، والتانية مفيدة لو اسم الخاصية في متغير.', 'p["name"] بتسمح بأسماء ديناميكية: let k = "name"; p[k]. وبتشتغل مع أسماء فيها مسافة أو شرطة. النقطة أنضف في الحالة العادية.', 'let k = "name";\nconsole.log(p[k]); // نفس p.name'),
    E('h', 'إيه ناتج: let a = {x:1}; let b = a; b.x = 5; console.log(a.x)؟', 'الكائنات بتتنسخ كمرجع.', '5.', 'a و b بيشيروا لنفس الكائن في الذاكرة، فتعديل واحد بيظهر في التاني. عكس الأرقام اللي بتتنسخ بالقيمة. لعمل نسخة مستقلة استخدم { ...a } أو structuredClone(a).', 'let a = { x: 1 };\nlet b = a;\nb.x = 5;\nconsole.log(a.x); // 5\nlet c = { ...a };\nc.x = 9;\nconsole.log(a.x); // 5')
  ];
  X['js-46'] = [
    E('e', 'اعمل مصفوفة فيها كائنين لطلاب.', 'مصفوفة من كائنات.', '[{name:"أ", g:80}, {name:"ب", g:90}]', 'ده الشكل الأشهر للبيانات: قايمة من العناصر وكل عنصر كائن بخصائص. بيشبه جدول: كل كائن صف وكل خاصية عمود.', 'let s = [{ name: "أ", g: 80 }, { name: "ب", g: 90 }];'),
    E('e', 'إزاي تطبع اسم الطالب الأول؟', 'فهرس ثم خاصية.', 's[0].name', 'نبدأ بالفهرس للوصول للكائن وبعدين النقطة للخاصية. وعدد الطلاب هو s.length.'),
    E('m', 'اجمع درجات كل الطلاب.', 'for of.', 'sum += st.g', 'نلف على الكائنات ونجمع الخاصية g. لو عايز متوسط اقسم على s.length. الناتج لـ (80, 90) هو 170 والمتوسط 85.', 'let sum = 0;\nfor (const st of s) sum += st.g;\nconsole.log(sum / s.length); // متوسط'),
    E('m', 'استخدم filter لاختيار الطلاب اللي درجتهم >= 85.', 'filter.', 's.filter(x => x.g >= 85)', 'filter بترجع مصفوفة جديدة بالعناصر اللي حققت الشرط. لو مفيش حد بترجع مصفوفة فاضية.', 'let top = s.filter(x => x.g >= 85);\nconsole.log(top.length);'),
    E('h', 'اكتب كود يجيب اسم الطالب صاحب أعلى درجة.', 'احتفظ بأعلى كائن.', 'let best = s[0]; قارن g.', 'نفس خوارزمية أكبر رقم لكن بنحتفظ بالكائن كله مش الرقم بس. لو فيه تعادل بيرجع أول واحد. لو المصفوفة فاضية s[0] هيبقى undefined فتأكد قبلها.', 'let best = s[0];\nfor (const x of s) {\n  if (x.g > best.g) best = x;\n}\nconsole.log(best.name);')
  ];
  X['js-47'] = [
    E('e', 'يعني إيه JSON؟', 'نص بصيغة معينة.', 'صيغة نصية لتبادل البيانات تشبه شكل الكائنات.', 'بتتستخدم لتخزين البيانات وإرسالها بين المواقع والسيرفرات. المفاتيح والنصوص لازم بين تنصيص مزدوج. مفيش دوال أو undefined جواها.'),
    E('e', 'إزاي تحول كائن لنص JSON والعكس؟', 'stringify و parse.', 'JSON.stringify(obj) و JSON.parse(text).', 'stringify: كائن ← نص (للتخزين أو الإرسال). parse: نص ← كائن (بعد القراءة). الاتنين أساس التعامل مع localStorage والـ APIs.', 'let s = JSON.stringify({ a: 1 });\nconsole.log(s);              // {"a":1}\nconsole.log(JSON.parse(s).a); // 1'),
    E('m', 'حوّل النص {"a":1} لكائن واقرأ a.', 'JSON.parse.', 'JSON.parse(text).a', 'بعد parse بقى كائن عادي نوصل لخصائصه بالنقطة. لو النص مش JSON صحيح هتطلع SyntaxError فاحميها بـ try/catch.', 'let o = JSON.parse(\'{"a":1}\');\nconsole.log(o.a); // 1'),
    E('m', 'ليه {a:1} مش JSON صحيح؟', 'المفاتيح.', 'لأن المفتاح لازم يكون بين تنصيص مزدوج "a".', 'JSON أصرم من كائنات JavaScript: ممنوع الفاصلة الأخيرة والتنصيص المفرد والتعليقات. استخدم أدوات مراجعة JSON لو جالك خطأ parse.'),
    E('h', 'إيه اللي بيحصل لو JSON.parse لنص غلط وإزاي تتعامل معاه؟', 'try/catch.', 'بيطلع SyntaxError وبنمسكه بـ try/catch.', 'أي بيانات جاية من برّه (مستخدم، ملف، سيرفر) ممكن تبقى غلط، فلازم تحميها. try/catch بتخلي البرنامج يكمل ويعرض رسالة بدل ما يقف.', 'try {\n  let o = JSON.parse("{bad");\n} catch (e) {\n  console.log("بيانات غير صالحة");\n}')
  ];
  X['js-48'] = [
    E('e', 'إزاي تخزن اسم في localStorage؟', 'setItem.', 'localStorage.setItem("name", "منى")', 'localStorage بتخزن بيانات في المتصفح وبتفضل بعد قفل الصفحة والمتصفح. بتخزن نصوص بس (مفتاح وقيمة).', 'localStorage.setItem("name", "منى");'),
    E('e', 'إزاي تقرأ القيمة؟', 'getItem.', 'localStorage.getItem("name")', 'لو المفتاح مش موجود بترجع null فاحسب حسابها. دايمًا اتأكد قبل ما تستخدم القيمة.', 'let n = localStorage.getItem("name");\nconsole.log(n ?? "مفيش اسم");'),
    E('m', 'إزاي تخزن كائن في localStorage؟', 'JSON.', 'JSON.stringify قبل الحفظ وJSON.parse بعد القراءة.', 'لأنها بتخزن نصوص فقط. لو خزنت كائن مباشرة هتتحول لـ "[object Object]" وتضيع البيانات.', 'localStorage.setItem("u", JSON.stringify({ a: 1 }));\nlet u = JSON.parse(localStorage.getItem("u"));'),
    E('m', 'إزاي تمسح عنصر أو كل البيانات؟', 'removeItem و clear.', 'removeItem(key) للواحد و clear() للكل.', 'clear بتمسح كل بيانات الموقع في المتصفح، فاستخدمها بحذر. الأمان: المستخدم نفسه يقدر يمسح البيانات من المتصفح فمتعتمدش عليها كمصدر وحيد.'),
    E('h', 'إيه حدود localStorage؟', 'حجم وأمان.', 'حوالي 5MB، ومش مكان آمن للأسرار.', 'أي سكريبت في الصفحة يقدر يقرأها، فمتخزنش باسوردات أو بيانات حساسة. وهي خاصة بكل جهاز ومتصفح فمتتشاركش بين أجهزة المستخدم.')
  ];
  X['js-49'] = [
    E('e', 'إزاي تمسك عنصر id="t" في JavaScript؟', 'getElementById.', 'document.getElementById("t")', 'DOM هو تمثيل الصفحة كشجرة كائنات. بنمسك العنصر ونتحكم فيه. querySelector("#t") بتعمل نفس الشيء وبتقبل أي CSS selector.', 'const el = document.getElementById("t");\nconst el2 = document.querySelector("#t");'),
    E('e', 'إزاي تغير نص العنصر؟', 'textContent.', 'el.textContent = "جديد"', 'textContent بتحط النص كما هو. بتتجنب innerHTML لو النص جاي من مستخدم لأنها بتفسر HTML وده ممكن يفتح ثغرة أمنية.', 'el.textContent = "جديد";'),
    E('m', 'إيه الفرق بين textContent و innerHTML؟', 'تفسير الوسوم.', 'innerHTML بيفسر الوسوم HTML وtextContent بيعرض نص خام.', 'مع innerHTML لو المستخدم كتب <script> ممكن يتنفذ (XSS). مع مدخلات المستخدم استخدم textContent دايمًا.', 'el.textContent = "<b>مرحبا</b>"; // بيطلع كنص\nel.innerHTML = "<b>مرحبا</b>";     // بيطلع بخط عريض'),
    E('m', 'إزاي تغير ستايل عنصر؟', 'style أو classList.', 'el.style.color = "red" أو el.classList.add("active").', 'تغيير الـ class أنضف لأن الستايل بيفضل في CSS. style بتكتب inline وبتستخدم camelCase للخصائص (backgroundColor).', 'el.style.color = "red";\nel.classList.add("active");'),
    E('h', 'إيه الفرق بين querySelector و querySelectorAll؟', 'واحد أو كل.', 'الأولى بترجع أول عنصر مطابق والتانية بترجع كل العناصر.', 'querySelectorAll بترجع NodeList بنلف عليها بـ forEach أو for of. لو مفيش عنصر querySelector بترجع null فاتأكد قبل ما تستخدمها وإلا هيطلع خطأ.', 'document.querySelectorAll(".note").forEach(el => {\n  el.style.color = "blue";\n});')
  ];
  X['js-50'] = [
    E('e', 'إزاي تنفذ دالة لما الزرار يتضغط؟', 'addEventListener.', 'btn.addEventListener("click", fn)', 'بنربط حدث click بدالة بتتنفذ كل مرة يضغط عليه. ده أساس أي تفاعل في الصفحة.', 'btn.addEventListener("click", () => {\n  alert("تم");\n});'),
    E('e', 'اذكر 3 أحداث شائعة.', 'click input submit.', 'click و input و submit.', 'input بيحصل مع كل حرف بيتكتب، change لما القيمة تتأكد، submit لما النموذج يتبعت، keydown لضغطة مفتاح.'),
    E('m', 'إزاي تقرأ قيمة حقل input؟', 'value.', 'input.value', 'دايمًا نص حتى لو رقم، فحوّلها بـ Number() قبل الحساب. وفاضية لو المستخدم مكتبش حاجة.', 'const v = Number(input.value);'),
    E('m', 'ليه نستخدم event.preventDefault() مع submit؟', 'منع السلوك الافتراضي.', 'عشان الصفحة متتعملهاش reload عند الإرسال.', 'النموذج بيبعت البيانات ويحدّث الصفحة تلقائيًا. preventDefault بتوقف ده فتقدر تتحكم في البيانات بنفسك.', 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  // اتعامل مع البيانات\n});'),
    E('h', 'اكتب كود عداد: كل ضغطة تزود الرقم المعروض.', 'متغير بره الدالة.', 'count++; out.textContent = count;', 'المتغير لازم يكون بره دالة الحدث عشان يحتفظ بقيمته بين الضغطات. لو عرفته جوه الدالة هيتصفر كل مرة.', 'let c = 0;\nbtn.addEventListener("click", () => {\n  c++;\n  out.textContent = c;\n});')
  ];
  X['js-51'] = [
    E('e', 'إزاي تعمل عنصر li جديد وتضيفه لـ ul؟', 'createElement ثم append.', 'document.createElement("li") ثم ul.append(li).', 'العنصر الجديد بيتعمل في الذاكرة لحد ما تضيفه للصفحة. بتحط نصه بـ textContent وبعدين append أو appendChild.', 'const li = document.createElement("li");\nli.textContent = "جديد";\nul.append(li);'),
    E('e', 'إزاي تحذف عنصر؟', 'remove.', 'el.remove()', 'أبسط طريقة. العنصر بيختفي من الصفحة. لو عايز تفضي حاوية كاملة: container.innerHTML = "" أو replaceChildren().'),
    E('m', 'اكتب كود يضيف عنصر لكل اسم في مصفوفة.', 'حلقة + createElement.', 'for of + createElement + append', 'بنعمل عنصر لكل اسم. لو هتحدّث القايمة كتير امسحها الأول عشان متتكررش العناصر.', 'for (const n of names) {\n  const li = document.createElement("li");\n  li.textContent = n;\n  ul.append(li);\n}'),
    E('m', 'إزاي تستخدم classList؟', 'add remove toggle.', 'el.classList.add("a") و remove و toggle.', 'toggle بتضيف الـ class لو مش موجود وبتشيله لو موجود، مفيدة للأزرار والقوايم المفتوحة والمغلقة.', 'btn.addEventListener("click", () => {\n  menu.classList.toggle("open");\n});'),
    E('h', 'ليه createElement أفضل من innerHTML += ؟', 'أداء وأمان.', 'لأن innerHTML += بيعيد بناء كل المحتوى وبيفتح ثغرة XSS.', 'كل مرة بتعمل innerHTML += كل العناصر القديمة بتتمسح وتتبني من جديد (وبتفقد الأحداث المربوطة بيها). createElement بتضيف عنصر جديد بس وأأمن مع مدخلات المستخدم.')
  ];
  X['js-52'] = [
    E('e', 'إزاي تتأكد إن حقل مش فاضي؟', 'trim.', 'if (input.value.trim() === "")', 'trim بتشيل المسافات من الأطراف فنفرق بين «فاضي» و«مسافات بس». ده من أهم فحوصات النماذج.', 'if (input.value.trim() === "") {\n  msg.textContent = "املا الحقل";\n}'),
    E('e', 'إيه ناتج Number("abc")؟ وإزاي تفحصه؟', 'NaN.', 'NaN، ونفحصه بـ isNaN.', 'NaN هي القيمة الوحيدة اللي مش بتساوي نفسها (NaN === NaN بتدي false) فلازم Number.isNaN. اتحقق بعد التحويل وقبل الحساب.', 'let n = Number("abc");\nconsole.log(Number.isNaN(n)); // true'),
    E('m', 'تحقق إن العمر رقم بين 1 و 120.', 'مجموعة شروط.', 'isNaN(age) || age < 1 || age > 120 يعني غلط.', 'بنفحص الحالات الغلط الأول ونعرض رسالة. هنا بنجمع الشروط بـ || عشان أي واحد منهم كفاية لرفض القيمة.', 'let age = Number(input.value);\nif (isNaN(age) || age < 1 || age > 120) {\n  msg.textContent = "عمر غير صحيح";\n}'),
    E('m', 'إزاي تعرض رسالة خطأ تحت الحقل؟', 'عنصر مخصص.', 'msg.textContent = "..."', 'بنسيب عنصر مخصص (p) فاضي تحت الحقل ونملاه بالرسالة ونمسحها لما القيمة تبقى صح. ده أنضف من alert لأنه مبيقطعش المستخدم.'),
    E('h', 'اكتب دالة تتحقق من إيميل بسيط.', 'includes.', 'v.includes("@") && v.includes(".")', 'ده فحص مبدئي بس. التحقق الكامل بيستخدم regex، والأهم إن السيرفر هو اللي يتحقق في النهاية لأن فحص المتصفح ممكن يتخطاه أي حد.', 'function okEmail(v) {\n  return v.includes("@") && v.includes(".");\n}\nconsole.log(okEmail("a@b.com")); // true')
  ];
  X['js-53'] = [
    E('e', 'إزاي تخلي الآلة الحاسبة تجمع رقمين من حقلين؟', 'Number(value).', 'Number(a.value) + Number(b.value)', 'قيم الحقول نصوص، فمن غير Number هتلزق ("2" + "3" = "23"). حوّل الأول بعدين اجمع.', 'const r = Number(a.value) + Number(b.value);'),
    E('e', 'إزاي تعرض الناتج في الصفحة؟', 'textContent.', 'out.textContent = r', 'بنحط الناتج في عنصر مخصص. لو الناتج عشري كتير استخدم toFixed(2) للتنسيق.'),
    E('m', 'إزاي تتعامل مع القسمة على صفر؟', 'شرط.', 'if (b === 0) رسالة خطأ.', 'JavaScript مبتطلعش خطأ مع القسمة على صفر، بترجع Infinity، وده ناتج مش مفيد للمستخدم. فحص b === 0 قبل القسمة وعرض رسالة واضحة.', 'if (b === 0) {\n  out.textContent = "مينفعش قسمة على صفر";\n}'),
    E('m', 'اكتب دالة calc(op, a, b) بـ switch.', 'case لكل عملية.', 'case "+": return a + b', 'switch مناسبة هنا لإن العمليات قيم محددة. default بترجع رسالة للعملية غير المعروفة.', 'function calc(op, a, b) {\n  switch (op) {\n    case "+": return a + b;\n    case "-": return a - b;\n    case "*": return a * b;\n    case "/": return b === 0 ? "خطأ" : a / b;\n    default: return "عملية غير معروفة";\n  }\n}'),
    E('h', 'إيه التحسينات اللي تضيفها للآلة؟', 'جرّب تفكر.', 'سجل العمليات والتحقق من المدخلات ومسح الحقول.', 'نخزن السجل في مصفوفة ونعرضه بقايمة ونحفظه في localStorage. ونتحقق إن الحقول أرقام صحيحة قبل الحساب. الهدف إنك تدمج كل الدروس السابقة في مشروع واحد.')
  ];
  X['js-54'] = [
    E('e', 'إزاي تخزن مهام في مصفوفة؟', 'push.', 'tasks.push(text)', 'كل مهمة عنصر في المصفوفة. بعد أي تغيير نعيد رسم القايمة في الصفحة عشان تتزامن مع البيانات.', 'const tasks = [];\ntasks.push("ذاكر JS");'),
    E('e', 'إزاي تعرض كل المهام في الصفحة؟', 'مسح ثم رسم.', 'نمسح القايمة ونلف على المصفوفة وننشئ li لكل مهمة.', 'دالة render بتتنادى بعد أي تعديل: بتمسح ul وبتبنيه من جديد من المصفوفة. المصفوفة هي مصدر الحقيقة والصفحة بس عرض لها.', 'function render() {\n  ul.innerHTML = "";\n  for (const t of tasks) {\n    const li = document.createElement("li");\n    li.textContent = t;\n    ul.append(li);\n  }\n}'),
    E('m', 'إزاي تحذف مهمة؟', 'splice أو filter.', 'tasks.splice(i, 1) ثم render().', 'splice بتشيل عنصر من فهرس معين. بعدها لازم render عشان الصفحة تتحدث. بديل: tasks = tasks.filter((_, j) => j !== i).', 'tasks.splice(i, 1);\nrender();'),
    E('m', 'إزاي تحفظ المهام بعد إغلاق الصفحة؟', 'localStorage.', 'JSON.stringify ثم setItem، وعند الفتح getItem ثم JSON.parse.', 'نحفظ بعد كل تعديل ونقرأ مرة واحدة عند بداية الصفحة. لو مفيش بيانات محفوظة نبدأ بمصفوفة فاضية.', 'localStorage.setItem("t", JSON.stringify(tasks));\nconst saved = JSON.parse(localStorage.getItem("t") || "[]");'),
    E('h', 'إزاي تمثل مهمة فيها نص وحالة «تمت» أو لا؟', 'كائن.', '{ text: t, done: false }', 'كائن بخصائص أفضل من نص بس لأن نقدر نضيف حالة وتاريخ وغيره. نقلب done لما المستخدم يضغط على المهمة ونعمل render. ده هو شكل بيانات حقيقي لتطبيقات المهام.', 'tasks.push({ text: t, done: false });\ntasks[0].done = true;')
  ];
})();
