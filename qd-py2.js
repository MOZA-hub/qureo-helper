(function () {
  var E = QB.E, X = QBANK.explain;
  X['py-16'] = [
    E('e', 'اعمل قايمة أرقام واطبع أول عنصر.', 'index 0.', 'a = [1,2,3]; print(a[0])', 'الفهرس بيبدأ 0.', 'a = [1, 2, 3]\nprint(a[0])'),
    E('e', 'إزاي تضيف عنصر؟', 'append.', 'a.append(4)', 'في الآخر.'),
    E('m', 'ناتج [1,2,3,4][1:3]؟', 'slice.', '[2, 3]', 'النهاية مش مشمولة.'),
    E('m', 'إزاي تشيل عنصر بالقيمة وبالفهرس؟', 'remove و pop.', 'a.remove(2) و a.pop(0)', 'pop بترجع العنصر.'),
    E('h', 'اكتب list comprehension لمربعات 1 لـ 5.', '[x for ...].', '[x*x for x in range(1,6)]', 'بدل حلقة كاملة.', 'print([x * x for x in range(1, 6)])')
  ];
  X['py-17'] = [
    E('e', 'إيه الفرق بين list و tuple؟', 'ثابت.', 'tuple مينفعش يتغير بعد ما يتعمل.', 'بتتكتب بأقواس عادية.'),
    E('e', 'إزاي تعمل set؟', '{}.', 's = {1,2,3}', 'مفيش تكرار.'),
    E('m', 'شيل التكرار من [1,2,2,3].', 'set.', 'list(set(a)) = [1,2,3]', 'الترتيب ممكن يتغير.', 'print(list(set([1, 2, 2, 3])))'),
    E('m', 'ناتج {1,2} | {2,3}؟', 'اتحاد.', '{1,2,3}', '& تقاطع.'),
    E('h', 'ليه الـ set أسرع في البحث (in)؟', 'hash.', 'لأنه بيستخدم hash table.', 'x in set أسرع من x in list.')
  ];
  X['py-18'] = [
    E('e', 'اعمل قاموس لشخص.', 'مفتاح: قيمة.', 'p = {"name": "منى", "age": 17}', 'أقواس {}.', 'p = {"name": "منى", "age": 17}\nprint(p["name"])'),
    E('e', 'إزاي تضيف مفتاح جديد؟', 'p[key] = v.', 'p["city"] = "القاهرة"', 'بيتضاف أو يتعدل.'),
    E('m', 'الفرق بين p["x"] و p.get("x")؟', 'KeyError.', 'الأولى بتطلع KeyError لو مش موجود والتانية بترجع None.', 'get ممكن ياخد قيمة افتراضية.'),
    E('m', 'لف على المفاتيح والقيم.', 'items.', 'for k, v in p.items():', 'بتدي المفتاح والقيمة.', 'for k, v in p.items():\n    print(k, v)'),
    E('h', 'اعد تكرار كل حرف في نص بقاموس.', 'counter.', 'd[ch] = d.get(ch, 0) + 1', 'نمط شائع.', 'd = {}\nfor ch in "banana":\n    d[ch] = d.get(ch, 0) + 1\nprint(d)')
  ];
  X['py-19'] = [
    E('e', 'اكتب دالة بتطبع مرحبا.', 'def.', 'def hi():\n    print("مرحبا")', 'def ثم الاسم ونقطتين.', 'def hi():\n    print("مرحبا")\nhi()'),
    E('e', 'اكتب دالة بتاخد اسم.', 'باراميتر.', 'def greet(name):', 'نفس JS.'),
    E('m', 'ناتج دالة من غير return؟', 'None.', 'None', 'نفس undefined.'),
    E('m', 'إزاي تكتب docstring؟', 'ثلاث تنصيص.', '"""وصف"""', 'أول سطر في الدالة.', 'def f():\n    """بتعمل كذا"""'),
    E('h', 'ليه نقسم الكود لدوال؟', 'إعادة استخدام.', 'علشان نكرر أقل ونختبر ونفهم بسهولة.', 'كل دالة تعمل حاجة واحدة.')
  ];
  X['py-20'] = [
    E('e', 'اكتب دالة بترجع مجموع رقمين.', 'return.', 'def add(a, b): return a + b', 'return بترجع.', 'def add(a, b):\n    return a + b'),
    E('e', 'باراميتر افتراضي؟', 'b=1.', 'def f(a, b=1):', 'الافتراضي آخر الباراميترات.'),
    E('m', 'ترجع أكتر من قيمة.', 'tuple.', 'return a, b', 'بترجع tuple.', 'def f():\n    return 1, 2\nx, y = f()'),
    E('m', 'إيه *args؟', 'عدد غير محدد.', 'بتاخد أي عدد من الـ arguments كـ tuple.', 'def s(*a): return sum(a).', 'def s(*a):\n    return sum(a)\nprint(s(1, 2, 3))'),
    E('h', 'إيه ناتج دالة بتعدل قايمة معدية لها؟', 'mutable.', 'بتتعدل القايمة الأصلية.', 'القوائم بتتبعت كمرجع.', 'def f(a):\n    a.append(1)\nx = []\nf(x)\nprint(x)')
  ];
  X['py-21'] = [
    E('e', 'إزاي تفتح ملف للقراءة؟', 'open.', 'f = open("a.txt")', 'ولازم تقفله.', 'with open("a.txt") as f:\n    print(f.read())'),
    E('e', 'ليه with أحسن؟', 'close تلقائي.', 'بتقفل الملف تلقائي.', 'حتى لو حصل خطأ.'),
    E('m', 'إزاي تكتب في ملف؟', '"w".', 'open("a.txt", "w")', '"a" للإضافة.', 'with open("a.txt", "w") as f:\n    f.write("مرحبا")'),
    E('m', 'اقرأ ملف سطر سطر.', 'for line.', 'for line in f:', 'كل line فيه \\n.', 'with open("a.txt") as f:\n    for line in f:\n        print(line.strip())'),
    E('h', 'إيه الفرق بين "w" و "a"؟', 'مسح.', '"w" بيمسح المحتوى و "a" بيضيف.', 'احذر من "w".')
  ];
  X['py-22'] = [
    E('e', 'إزاي تمسك خطأ؟', 'try except.', 'try: ... except: ...', 'نفس try/catch.', 'try:\n    n = int("abc")\nexcept ValueError:\n    print("غلط")'),
    E('e', 'اكتب try/except لقسمة على صفر.', 'ZeroDivisionError.', 'except ZeroDivisionError', 'نحدد نوع الخطأ.', 'try:\n    print(5 / 0)\nexcept ZeroDivisionError:\n    print("مينفعش")'),
    E('m', 'إيه دور finally؟', 'دايمًا.', 'بتتنفذ في كل الأحوال.', 'للتنظيف.'),
    E('m', 'ازاي تطلب رقم لحد ما يكتب صح؟', 'while + try.', 'while True: try: ... break', 'لو خطأ بيكرر.', 'while True:\n    try:\n        n = int(input())\n        break\n    except ValueError:\n        print("رقم من فضلك")'),
    E('h', 'ليه مش بنستخدم except فاضية؟', 'بتخفي الأخطاء.', 'لأنها بتمسك كل حاجة وتصعّب اكتشاف الأخطاء.', 'حدد النوع.')
  ];
  X['py-23'] = [
    E('e', 'إزاي تستورد مكتبة math؟', 'import.', 'import math', 'math.sqrt(16) = 4.0.', 'import math\nprint(math.sqrt(16))'),
    E('e', 'إيه فايدة random؟', 'عشوائي.', 'بتدي أرقام عشوائية.', 'random.randint(1, 6).'),
    E('m', 'اكتب from import.', 'from.', 'from math import pi', 'نستخدم pi مباشرة.'),
    E('m', 'إزاي تعمل ملف module؟', 'ملف .py.', 'أي ملف py ممكن نستورده.', 'import mymodule.'),
    E('h', 'إيه pip؟', 'مدير الحزم.', 'أداة لتثبيت مكتبات خارجية.', 'pip install requests.')
  ];
  X['py-24'] = [
    E('e', 'اكتب قايمة وجمع عناصرها بـ sum.', 'sum.', 'sum([1,2,3]) = 6', 'max و min كمان.'),
    E('e', 'ناتج len({"a":1,"b":2})؟', 'عدد المفاتيح.', '2', 'نفس len.'),
    E('m', 'اكتب دالة بترجع أكبر رقم في قايمة.', 'max.', 'return max(a)', 'أو حلقة.', 'def biggest(a):\n    return max(a)'),
    E('m', 'اكتب try/except حول int(input()).', 'ValueError.', 'except ValueError', 'مراجعة.'),
    E('h', 'اكتب كود يحسب متوسط قايمة.', 'sum/len.', 'sum(a) / len(a)', 'لو القايمة فاضية خطأ.', 'def avg(a):\n    return sum(a) / len(a)')
  ];
  X['py-25'] = [
    E('e', 'اقترح مشروع بسيط بـ Python.', 'تخمين.', 'لعبة تخمين رقم أو آلة حاسبة.', 'بتجمع input وif وwhile.'),
    E('e', 'اكتب لعبة تخمين: رقم سري 7.', 'while.', 'while g != 7: ...', 'نكرر لحد ما يصيب.', 'secret = 7\ng = 0\nwhile g != secret:\n    g = int(input("خمّن: "))\nprint("برافو")'),
    E('m', 'ضيف تلميحات "أكبر" و "أصغر".', 'if.', 'if g > secret: print("أصغر")', 'التلميح بيقلل المحاولات.'),
    E('m', 'ضيف عداد محاولات.', 'متغير.', 'tries += 1', 'اطبعه في الآخر.'),
    E('h', 'اجعل الرقم عشوائي من 1 لـ 100.', 'random.', 'secret = random.randint(1, 100)', 'import random.', 'import random\nsecret = random.randint(1, 100)')
  ];
})();
