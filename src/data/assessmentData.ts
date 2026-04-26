// 测评数据类型定义
export interface Question {
  id: number;
  type: 'single' | 'multiple' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  difficulty: '初级' | '中级' | '高级';
  category: string;
  timeLimit: number;
  questions: Question[];
}

// 初级测评数据
export const beginnerAssessment: Assessment = {
  id: '1',
  title: 'Python基础与数据分析入门测评',
  description: '测试Python基础语法和数据分析入门知识的掌握程度',
  difficulty: '初级',
  category: 'Python基础',
  timeLimit: 90,
  questions: [
    // 单选题 (30道)
    {
      id: 1,
      type: 'single',
      question: 'Python中以下哪个是正确的变量命名？',
      options: ['123abc', 'abc123', '-abc', 'abc-123'],
      correctAnswer: 'abc123',
      explanation: '变量名不能以数字开头，不能包含连字符，可以包含字母、数字和下划线。'
    },
    {
      id: 2,
      type: 'single',
      question: 'Python中如何定义一个函数？',
      options: ['function my_func()', 'def my_func():', 'func my_func():', 'def my_func()'],
      correctAnswer: 'def my_func():',
      explanation: 'Python使用def关键字定义函数，函数名后需要括号，冒号表示函数体的开始。'
    },
    {
      id: 3,
      type: 'single',
      question: 'Python中以下哪个是列表？',
      options: ['{1, 2, 3}', '[1, 2, 3]', '(1, 2, 3)', '1, 2, 3'],
      correctAnswer: '[1, 2, 3]',
      explanation: 'Python中列表使用方括号[]表示，元组使用圆括号()表示，集合使用花括号{}表示。'
    },
    {
      id: 4,
      type: 'single',
      question: 'Python中以下哪个是正确的注释方式？',
      options: ['// 这是注释', '# 这是注释', '/* 这是注释 */', '<!-- 这是注释 -->'],
      correctAnswer: '# 这是注释',
      explanation: 'Python使用#符号进行单行注释，没有多行注释的专用语法。'
    },
    {
      id: 5,
      type: 'single',
      question: 'Python中以下哪个是正确的条件语句？',
      options: ['if x = 5:', 'if x == 5:', 'if x === 5:', 'if x equals 5:'],
      correctAnswer: 'if x == 5:',
      explanation: 'Python使用==进行等于比较，=是赋值操作符。'
    },
    {
      id: 6,
      type: 'single',
      question: 'Python中以下哪个是正确的循环语句？',
      options: ['for i in range(10):', 'for i from 0 to 9:', 'loop i from 0 to 9:', 'for i = 0; i < 10; i++:'],
      correctAnswer: 'for i in range(10):',
      explanation: 'Python的for循环使用in关键字遍历可迭代对象，range()函数生成数字序列。'
    },
    {
      id: 7,
      type: 'single',
      question: 'Python中以下哪个是正确的导入语句？',
      options: ['import pandas', 'include pandas', 'using pandas', 'require pandas'],
      correctAnswer: 'import pandas',
      explanation: 'Python使用import语句导入模块。'
    },
    {
      id: 8,
      type: 'single',
      question: 'Python中以下哪个是正确的字符串拼接方式？',
      options: ['str1 + str2', 'str1 . str2', 'str1 & str2', 'str1 concat str2'],
      correctAnswer: 'str1 + str2',
      explanation: 'Python使用+运算符拼接字符串。'
    },
    {
      id: 9,
      type: 'single',
      question: 'Python中以下哪个是正确的列表添加元素的方法？',
      options: ['list.add(1)', 'list.append(1)', 'list.push(1)', 'list.insert(1)'],
      correctAnswer: 'list.append(1)',
      explanation: 'Python列表使用append()方法添加元素到末尾。'
    },
    {
      id: 10,
      type: 'single',
      question: 'Python中以下哪个是正确的字典访问方式？',
      options: ['dict[key]', 'dict.key', 'dict(key)', 'dict.getkey(key)'],
      correctAnswer: 'dict[key]',
      explanation: 'Python字典使用方括号[]访问键对应的值。'
    },
    {
      id: 11,
      type: 'single',
      question: 'Python中以下哪个是正确的布尔值？',
      options: ['true, false', 'True, False', 'TRUE, FALSE', '1, 0'],
      correctAnswer: 'True, False',
      explanation: 'Python的布尔值是True和False，首字母大写。'
    },
    {
      id: 12,
      type: 'single',
      question: 'Python中以下哪个是正确的空值？',
      options: ['null', 'None', 'nil', 'undefined'],
      correctAnswer: 'None',
      explanation: 'Python使用None表示空值。'
    },
    {
      id: 13,
      type: 'single',
      question: 'Python中以下哪个是正确的异常处理语句？',
      options: ['try-except', 'try-catch', 'try-finally', 'error-handle'],
      correctAnswer: 'try-except',
      explanation: 'Python使用try-except语句处理异常。'
    },
    {
      id: 14,
      type: 'single',
      question: 'Python中以下哪个是正确的文件打开方式？',
      options: ['open("file.txt")', 'file.open("file.txt")', 'open_file("file.txt")', 'read_file("file.txt")'],
      correctAnswer: 'open("file.txt")',
      explanation: 'Python使用open()函数打开文件。'
    },
    {
      id: 15,
      type: 'single',
      question: 'Python中以下哪个是正确的类定义方式？',
      options: ['class MyClass:', 'def class MyClass:', 'class MyClass()', 'class MyClass {}'],
      correctAnswer: 'class MyClass:',
      explanation: 'Python使用class关键字定义类，类名后需要冒号。'
    },
    {
      id: 16,
      type: 'single',
      question: 'Pandas库中，以下哪个函数用于读取CSV文件？',
      options: ['read_csv()', 'load_csv()', 'import_csv()', 'fetch_csv()'],
      correctAnswer: 'read_csv()',
      explanation: 'Pandas提供了read_csv()函数用于读取CSV文件。'
    },
    {
      id: 17,
      type: 'single',
      question: 'NumPy库中，以下哪个函数用于创建数组？',
      options: ['array()', 'create_array()', 'make_array()', 'new_array()'],
      correctAnswer: 'array()',
      explanation: 'NumPy使用array()函数创建数组。'
    },
    {
      id: 18,
      type: 'single',
      question: 'Matplotlib库中，以下哪个函数用于绘制折线图？',
      options: ['plot()', 'line()', 'graph()', 'chart()'],
      correctAnswer: 'plot()',
      explanation: 'Matplotlib使用plot()函数绘制折线图。'
    },
    {
      id: 19,
      type: 'single',
      question: 'Pandas中，以下哪个方法用于查看数据的前几行？',
      options: ['head()', 'top()', 'first()', 'preview()'],
      correctAnswer: 'head()',
      explanation: 'Pandas的head()方法用于查看数据的前几行，默认显示前5行。'
    },
    {
      id: 20,
      type: 'single',
      question: 'Pandas中，以下哪个方法用于计算数据的平均值？',
      options: ['mean()', 'average()', 'avg()', 'median()'],
      correctAnswer: 'mean()',
      explanation: 'Pandas的mean()方法用于计算数据的平均值。'
    },
    {
      id: 21,
      type: 'single',
      question: 'Pandas中，以下哪个方法用于处理缺失值？',
      options: ['dropna()', 'remove_null()', 'clean_data()', 'filter_na()'],
      correctAnswer: 'dropna()',
      explanation: 'Pandas的dropna()方法用于删除包含缺失值的行或列。'
    },
    {
      id: 22,
      type: 'single',
      question: 'Pandas中，以下哪个方法用于对数据进行分组？',
      options: ['groupby()', 'split()', 'partition()', 'segment()'],
      correctAnswer: 'groupby()',
      explanation: 'Pandas的groupby()方法用于对数据进行分组。'
    },
    {
      id: 23,
      type: 'single',
      question: 'Python中，以下哪个是正确的列表切片语法？',
      options: ['list[1:5]', 'list(1,5)', 'list{1:5}', 'list[1,5]'],
      correctAnswer: 'list[1:5]',
      explanation: 'Python使用[start:end]语法进行列表切片，包含start索引，不包含end索引。'
    },
    {
      id: 24,
      type: 'single',
      question: 'Python中，以下哪个是正确的三元运算符？',
      options: ['x if condition else y', 'if condition x else y', 'condition ? x : y', 'x ? condition : y'],
      correctAnswer: 'x if condition else y',
      explanation: 'Python的三元运算符语法是：value_if_true if condition else value_if_false。'
    },
    {
      id: 25,
      type: 'single',
      question: 'Python中，以下哪个是正确的lambda函数定义？',
      options: ['lambda x: x*2', 'lambda(x): x*2', 'lambda x, y: x+y', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Python的lambda函数可以接受多个参数，语法为lambda 参数: 表达式。'
    },
    {
      id: 26,
      type: 'single',
      question: 'Python中，以下哪个是正确的列表推导式？',
      options: ['[x for x in range(10)]', 'for x in range(10): x', 'list(x for x in range(10))', 'all of the above'],
      correctAnswer: '[x for x in range(10)]',
      explanation: 'Python的列表推导式语法是：[表达式 for 变量 in 可迭代对象]。'
    },
    {
      id: 27,
      type: 'single',
      question: 'Python中，以下哪个是正确的集合操作？',
      options: ['set1 & set2', 'set1 and set2', 'set1 intersection set2', 'set1 * set2'],
      correctAnswer: 'set1 & set2',
      explanation: 'Python使用&运算符计算集合的交集。'
    },
    {
      id: 28,
      type: 'single',
      question: 'Python中，以下哪个是正确的字符串格式化方式？',
      options: ['f"Hello, {name}"', '"Hello, %s" % name', '"Hello, {0}".format(name)', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Python支持多种字符串格式化方式，包括f-string、%格式化和format()方法。'
    },
    {
      id: 29,
      type: 'single',
      question: 'Python中，以下哪个是正确的模块导入方式？',
      options: ['import pandas as pd', 'from pandas import DataFrame', 'from pandas import *', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Python支持多种模块导入方式，包括整体导入、部分导入和别名导入。'
    },
    {
      id: 30,
      type: 'single',
      question: 'Python中，以下哪个是正确的文件关闭方式？',
      options: ['file.close()', 'close(file)', 'with open("file.txt") as f:', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Python可以使用close()方法关闭文件，也可以使用with语句自动关闭文件。'
    },
    // 多选题 (20道)
    {
      id: 31,
      type: 'multiple',
      question: '以下哪些是Python的内置数据类型？',
      options: ['int', 'float', 'str', 'list', 'dict', 'set'],
      correctAnswer: ['int', 'float', 'str', 'list', 'dict', 'set'],
      explanation: 'Python的内置数据类型包括int（整数）、float（浮点数）、str（字符串）、list（列表）、dict（字典）、set（集合）等。'
    },
    {
      id: 32,
      type: 'multiple',
      question: '以下哪些是Python的算术运算符？',
      options: ['+', '-', '*', '/', '%', '**'],
      correctAnswer: ['+', '-', '*', '/', '%', '**'],
      explanation: 'Python的算术运算符包括+（加）、-（减）、*（乘）、/（除）、%（取模）、**（幂）等。'
    },
    {
      id: 33,
      type: 'multiple',
      question: '以下哪些是Python的比较运算符？',
      options: ['==', '!=', '<', '>', '<=', '>='],
      correctAnswer: ['==', '!=', '<', '>', '<=', '>='],
      explanation: 'Python的比较运算符包括==（等于）、!=（不等于）、<（小于）、>（大于）、<=（小于等于）、>=（大于等于）等。'
    },
    {
      id: 34,
      type: 'multiple',
      question: '以下哪些是Python的逻辑运算符？',
      options: ['and', 'or', 'not', '&&', '||', '!'],
      correctAnswer: ['and', 'or', 'not'],
      explanation: 'Python的逻辑运算符包括and（与）、or（或）、not（非），而&&、||、!是其他语言的逻辑运算符。'
    },
    {
      id: 35,
      type: 'multiple',
      question: '以下哪些是Python的赋值运算符？',
      options: ['=', '+=', '-=', '*=', '/=', '%='],
      correctAnswer: ['=', '+=', '-=', '*=', '/=', '%='],
      explanation: 'Python的赋值运算符包括=（简单赋值）、+=（加赋值）、-=（减赋值）、*=（乘赋值）、/=（除赋值）、%=（取模赋值）等。'
    },
    {
      id: 36,
      type: 'multiple',
      question: '以下哪些是Pandas的主要数据结构？',
      options: ['Series', 'DataFrame', 'Array', 'Panel', 'Matrix'],
      correctAnswer: ['Series', 'DataFrame', 'Panel'],
      explanation: 'Pandas的主要数据结构包括Series（一维标签化数组）、DataFrame（二维标签化数据结构）和Panel（三维数据结构）。'
    },
    {
      id: 37,
      type: 'multiple',
      question: '以下哪些是NumPy的主要功能？',
      options: ['多维数组', '数学函数', '线性代数', '傅里叶变换', '随机数生成'],
      correctAnswer: ['多维数组', '数学函数', '线性代数', '傅里叶变换', '随机数生成'],
      explanation: 'NumPy提供了多维数组、数学函数、线性代数、傅里叶变换、随机数生成等功能。'
    },
    {
      id: 38,
      type: 'multiple',
      question: '以下哪些是Matplotlib的图表类型？',
      options: ['折线图', '柱状图', '饼图', '散点图', '热力图'],
      correctAnswer: ['折线图', '柱状图', '饼图', '散点图', '热力图'],
      explanation: 'Matplotlib支持多种图表类型，包括折线图、柱状图、饼图、散点图、热力图等。'
    },
    {
      id: 39,
      type: 'multiple',
      question: '以下哪些是Python的循环语句？',
      options: ['for', 'while', 'do-while', 'foreach'],
      correctAnswer: ['for', 'while'],
      explanation: 'Python的循环语句包括for和while，没有do-while和foreach。'
    },
    {
      id: 40,
      type: 'multiple',
      question: '以下哪些是Python的条件语句？',
      options: ['if', 'elif', 'else', 'switch', 'case'],
      correctAnswer: ['if', 'elif', 'else'],
      explanation: 'Python的条件语句包括if、elif和else，没有switch和case。'
    },
    {
      id: 41,
      type: 'multiple',
      question: '以下哪些是Python的异常类型？',
      options: ['Exception', 'TypeError', 'ValueError', 'ZeroDivisionError', 'FileNotFoundError'],
      correctAnswer: ['Exception', 'TypeError', 'ValueError', 'ZeroDivisionError', 'FileNotFoundError'],
      explanation: 'Python的异常类型包括Exception（通用异常）、TypeError（类型错误）、ValueError（值错误）、ZeroDivisionError（除零错误）、FileNotFoundError（文件未找到错误）等。'
    },
    {
      id: 42,
      type: 'multiple',
      question: '以下哪些是Python的内置函数？',
      options: ['print()', 'len()', 'type()', 'range()', 'input()'],
      correctAnswer: ['print()', 'len()', 'type()', 'range()', 'input()'],
      explanation: 'Python的内置函数包括print()（打印）、len()（长度）、type()（类型）、range()（范围）、input()（输入）等。'
    },
    {
      id: 43,
      type: 'multiple',
      question: '以下哪些是列表的方法？',
      options: ['append()', 'extend()', 'insert()', 'remove()', 'pop()'],
      correctAnswer: ['append()', 'extend()', 'insert()', 'remove()', 'pop()'],
      explanation: '列表的方法包括append()（添加元素）、extend()（扩展列表）、insert()（插入元素）、remove()（删除元素）、pop()（弹出元素）等。'
    },
    {
      id: 44,
      type: 'multiple',
      question: '以下哪些是字典的方法？',
      options: ['get()', 'keys()', 'values()', 'items()', 'update()'],
      correctAnswer: ['get()', 'keys()', 'values()', 'items()', 'update()'],
      explanation: '字典的方法包括get()（获取值）、keys()（获取键）、values()（获取值）、items()（获取键值对）、update()（更新字典）等。'
    },
    {
      id: 45,
      type: 'multiple',
      question: '以下哪些是字符串的方法？',
      options: ['upper()', 'lower()', 'strip()', 'split()', 'join()'],
      correctAnswer: ['upper()', 'lower()', 'strip()', 'split()', 'join()'],
      explanation: '字符串的方法包括upper()（转大写）、lower()（转小写）、strip()（去除空白）、split()（分割）、join()（连接）等。'
    },
    {
      id: 46,
      type: 'multiple',
      question: '以下哪些是Pandas的常用函数？',
      options: ['read_csv()', 'to_csv()', 'groupby()', 'merge()', 'pivot_table()'],
      correctAnswer: ['read_csv()', 'to_csv()', 'groupby()', 'merge()', 'pivot_table()'],
      explanation: 'Pandas的常用函数包括read_csv()（读取CSV文件）、to_csv()（写入CSV文件）、groupby()（分组）、merge()（合并）、pivot_table()（数据透视表）等。'
    },
    {
      id: 47,
      type: 'multiple',
      question: '以下哪些是数据预处理的步骤？',
      options: ['数据清洗', '数据转换', '数据集成', '数据规约', '特征工程'],
      correctAnswer: ['数据清洗', '数据转换', '数据集成', '数据规约', '特征工程'],
      explanation: '数据预处理的步骤包括数据清洗、数据转换、数据集成、数据规约、特征工程等。'
    },
    {
      id: 48,
      type: 'multiple',
      question: '以下哪些是数据分析的方法？',
      options: ['描述性分析', '推断性分析', '预测性分析', '规范性分析', '探索性分析'],
      correctAnswer: ['描述性分析', '推断性分析', '预测性分析', '规范性分析', '探索性分析'],
      explanation: '数据分析的方法包括描述性分析、推断性分析、预测性分析、规范性分析、探索性分析等。'
    },
    {
      id: 49,
      type: 'multiple',
      question: '以下哪些是数据可视化的最佳实践？',
      options: ['使用适当的图表类型', '添加清晰的标题和标签', '保持图表简洁', '使用一致的颜色方案', '避免使用3D效果'],
      correctAnswer: ['使用适当的图表类型', '添加清晰的标题和标签', '保持图表简洁', '使用一致的颜色方案', '避免使用3D效果'],
      explanation: '数据可视化的最佳实践包括使用适当的图表类型、添加清晰的标题和标签、保持图表简洁、使用一致的颜色方案、避免使用3D效果等。'
    },
    {
      id: 50,
      type: 'multiple',
      question: '以下哪些是Python的编程规范？',
      options: ['使用4个空格缩进', '使用有意义的变量名', '适当添加注释', '遵循PEP 8规范', '使用驼峰命名法'],
      correctAnswer: ['使用4个空格缩进', '使用有意义的变量名', '适当添加注释', '遵循PEP 8规范'],
      explanation: 'Python的编程规范包括使用4个空格缩进、使用有意义的变量名、适当添加注释、遵循PEP 8规范等，而驼峰命名法不是Python的标准命名规范（Python使用蛇形命名法）。'
    },
    // 判断题 (10道)
    {
      id: 51,
      type: 'true-false',
      question: 'Python是一种解释型语言。',
      correctAnswer: 'True',
      explanation: 'Python是一种解释型语言，代码不需要编译，可以直接运行。'
    },
    {
      id: 52,
      type: 'true-false',
      question: 'Python的缩进是可选的。',
      correctAnswer: 'False',
      explanation: 'Python的缩进是强制性的，用于表示代码块的开始和结束。'
    },
    {
      id: 53,
      type: 'true-false',
      question: 'Python中的列表是不可变的。',
      correctAnswer: 'False',
      explanation: 'Python中的列表是可变的，可以添加、删除和修改元素。'
    },
    {
      id: 54,
      type: 'true-false',
      question: 'Python中的字符串是不可变的。',
      correctAnswer: 'True',
      explanation: 'Python中的字符串是不可变的，不能直接修改字符串的内容。'
    },
    {
      id: 55,
      type: 'true-false',
      question: 'Pandas是Python中用于数据分析的库。',
      correctAnswer: 'True',
      explanation: 'Pandas是Python中用于数据分析的强大库，提供了DataFrame等数据结构。'
    },
    {
      id: 56,
      type: 'true-false',
      question: 'NumPy是Python中用于数值计算的库。',
      correctAnswer: 'True',
      explanation: 'NumPy是Python中用于数值计算的核心库，提供了多维数组和数学函数。'
    },
    {
      id: 57,
      type: 'true-false',
      question: 'Matplotlib是Python中用于数据可视化的库。',
      correctAnswer: 'True',
      explanation: 'Matplotlib是Python中用于数据可视化的基础库，提供了各种图表类型。'
    },
    {
      id: 58,
      type: 'true-false',
      question: 'Python中的字典是有序的。',
      correctAnswer: 'True',
      explanation: '在Python 3.7+中，字典是有序的，保持插入顺序。'
    },
    {
      id: 59,
      type: 'true-false',
      question: 'Python中的集合是有序的。',
      correctAnswer: 'False',
      explanation: 'Python中的集合是无序的，不保持插入顺序。'
    },
    {
      id: 60,
      type: 'true-false',
      question: 'Python中的函数可以返回多个值。',
      correctAnswer: 'True',
      explanation: 'Python中的函数可以返回多个值，实际上是返回一个元组。'
    }
  ]
};

// 中级测评数据
export const intermediateAssessment: Assessment = {
  id: '2',
  title: '数据分析与可视化中级测评',
  description: '测试数据分析和数据可视化的中级知识和技能',
  difficulty: '中级',
  category: '数据分析',
  timeLimit: 120,
  questions: [
    // 单选题 (30道)
    {
      id: 1,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于计算数据的相关系数？',
      options: ['corr()', 'correlation()', 'cov()', 'corrcoef()'],
      correctAnswer: 'corr()',
      explanation: 'Pandas的corr()方法用于计算数据的相关系数。'
    },
    {
      id: 2,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于对数据进行排序？',
      options: ['sort()', 'order()', 'sort_values()', 'arrange()'],
      correctAnswer: 'sort_values()',
      explanation: 'Pandas的sort_values()方法用于对数据进行排序。'
    },
    {
      id: 3,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于对数据进行分组聚合？',
      options: ['groupby()', 'aggregate()', 'agg()', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Pandas的groupby()方法用于分组，aggregate()和agg()方法用于聚合。'
    },
    {
      id: 4,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于合并两个DataFrame？',
      options: ['merge()', 'join()', 'concat()', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Pandas提供了merge()、join()和concat()等方法用于合并DataFrame。'
    },
    {
      id: 5,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于处理缺失值？',
      options: ['dropna()', 'fillna()', 'interpolate()', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Pandas提供了dropna()（删除缺失值）、fillna()（填充缺失值）和interpolate()（插值）等方法处理缺失值。'
    },
    {
      id: 6,
      type: 'single',
      question: '在NumPy中，以下哪个函数用于创建全0数组？',
      options: ['zeros()', 'empty()', 'ones()', 'full()'],
      correctAnswer: 'zeros()',
      explanation: 'NumPy的zeros()函数用于创建全0数组。'
    },
    {
      id: 7,
      type: 'single',
      question: '在NumPy中，以下哪个函数用于创建单位矩阵？',
      options: ['eye()', 'identity()', 'diag()', 'all of the above'],
      correctAnswer: 'eye()',
      explanation: 'NumPy的eye()函数用于创建单位矩阵。'
    },
    {
      id: 8,
      type: 'single',
      question: '在Matplotlib中，以下哪个函数用于创建子图？',
      options: ['subplot()', 'subplots()', 'figure()', 'axes()'],
      correctAnswer: 'subplot()',
      explanation: 'Matplotlib的subplot()函数用于创建子图。'
    },
    {
      id: 9,
      type: 'single',
      question: '在Matplotlib中，以下哪个函数用于创建柱状图？',
      options: ['bar()', 'hist()', 'plot()', 'scatter()'],
      correctAnswer: 'bar()',
      explanation: 'Matplotlib的bar()函数用于创建柱状图。'
    },
    {
      id: 10,
      type: 'single',
      question: '在Matplotlib中，以下哪个函数用于创建散点图？',
      options: ['scatter()', 'plot()', 'line()', 'point()'],
      correctAnswer: 'scatter()',
      explanation: 'Matplotlib的scatter()函数用于创建散点图。'
    },
    {
      id: 11,
      type: 'single',
      question: '在Seaborn中，以下哪个函数用于创建热力图？',
      options: ['heatmap()', 'corrplot()', 'matrixplot()', 'heatmap_plot()'],
      correctAnswer: 'heatmap()',
      explanation: 'Seaborn的heatmap()函数用于创建热力图。'
    },
    {
      id: 12,
      type: 'single',
      question: '在Seaborn中，以下哪个函数用于创建箱线图？',
      options: ['boxplot()', 'box()', 'box_graph()', 'box_chart()'],
      correctAnswer: 'boxplot()',
      explanation: 'Seaborn的boxplot()函数用于创建箱线图。'
    },
    {
      id: 13,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于将列转换为日期时间类型？',
      options: ['to_datetime()', 'parse_date()', 'convert_to_date()', 'date_format()'],
      correctAnswer: 'to_datetime()',
      explanation: 'Pandas的to_datetime()方法用于将列转换为日期时间类型。'
    },
    {
      id: 14,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于对时间序列数据进行重采样？',
      options: ['resample()', 'sample()', 'reindex()', 'reshape()'],
      correctAnswer: 'resample()',
      explanation: 'Pandas的resample()方法用于对时间序列数据进行重采样。'
    },
    {
      id: 15,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于计算滚动窗口统计量？',
      options: ['rolling()', 'window()', 'rolling_window()', 'moving()'],
      correctAnswer: 'rolling()',
      explanation: 'Pandas的rolling()方法用于计算滚动窗口统计量。'
    },
    {
      id: 16,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于计算指数加权移动平均？',
      options: ['ewm()', 'exponential()', 'weighted()', 'moving_average()'],
      correctAnswer: 'ewm()',
      explanation: 'Pandas的ewm()方法用于计算指数加权移动平均。'
    },
    {
      id: 17,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于创建数据透视表？',
      options: ['pivot_table()', 'pivot()', 'table()', 'cross_table()'],
      correctAnswer: 'pivot_table()',
      explanation: 'Pandas的pivot_table()方法用于创建数据透视表。'
    },
    {
      id: 18,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于创建交叉表？',
      options: ['crosstab()', 'cross()', 'table()', 'pivot()'],
      correctAnswer: 'crosstab()',
      explanation: 'Pandas的crosstab()方法用于创建交叉表。'
    },
    {
      id: 19,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于计算数据的描述性统计量？',
      options: ['describe()', 'summary()', 'stats()', 'describe_stats()'],
      correctAnswer: 'describe()',
      explanation: 'Pandas的describe()方法用于计算数据的描述性统计量。'
    },
    {
      id: 20,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于计算数据的唯一值？',
      options: ['unique()', 'distinct()', 'unique_values()', 'distinct_values()'],
      correctAnswer: 'unique()',
      explanation: 'Pandas的unique()方法用于计算数据的唯一值。'
    },
    {
      id: 21,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于计算数据的频率？',
      options: ['value_counts()', 'count()', 'frequency()', 'count_values()'],
      correctAnswer: 'value_counts()',
      explanation: 'Pandas的value_counts()方法用于计算数据的频率。'
    },
    {
      id: 22,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于对数据进行分箱？',
      options: ['cut()', 'bin()', 'bucket()', 'group()'],
      correctAnswer: 'cut()',
      explanation: 'Pandas的cut()方法用于对数据进行分箱。'
    },
    {
      id: 23,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于对数据进行离散化？',
      options: ['qcut()', 'quantile()', 'discretize()', 'bin()'],
      correctAnswer: 'qcut()',
      explanation: 'Pandas的qcut()方法用于基于分位数对数据进行离散化。'
    },
    {
      id: 24,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于替换数据中的值？',
      options: ['replace()', 'substitute()', 'change()', 'swap()'],
      correctAnswer: 'replace()',
      explanation: 'Pandas的replace()方法用于替换数据中的值。'
    },
    {
      id: 25,
      type: 'single',
      question: '在Pandas中，以下哪个方法用于应用函数到数据？',
      options: ['apply()', 'map()', 'applymap()', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Pandas提供了apply()、map()和applymap()等方法用于应用函数到数据。'
    },
    {
      id: 26,
      type: 'single',
      question: '在Matplotlib中，以下哪个方法用于添加图表标题？',
      options: ['title()', 'label()', 'header()', 'caption()'],
      correctAnswer: 'title()',
      explanation: 'Matplotlib的title()方法用于添加图表标题。'
    },
    {
      id: 27,
      type: 'single',
      question: '在Matplotlib中，以下哪个方法用于添加坐标轴标签？',
      options: ['xlabel()和ylabel()', 'xlable()和ylable()', 'x_axis()和y_axis()', 'axis_label()'],
      correctAnswer: 'xlabel()和ylabel()',
      explanation: 'Matplotlib的xlabel()和ylabel()方法用于添加坐标轴标签。'
    },
    {
      id: 28,
      type: 'single',
      question: '在Matplotlib中，以下哪个方法用于添加图例？',
      options: ['legend()', 'label()', 'key()', 'guide()'],
      correctAnswer: 'legend()',
      explanation: 'Matplotlib的legend()方法用于添加图例。'
    },
    {
      id: 29,
      type: 'single',
      question: '在Matplotlib中，以下哪个方法用于保存图表？',
      options: ['savefig()', 'save()', 'export()', 'write()'],
      correctAnswer: 'savefig()',
      explanation: 'Matplotlib的savefig()方法用于保存图表。'
    },
    {
      id: 30,
      type: 'single',
      question: '在Matplotlib中，以下哪个方法用于显示图表？',
      options: ['show()', 'display()', 'render()', 'draw()'],
      correctAnswer: 'show()',
      explanation: 'Matplotlib的show()方法用于显示图表。'
    },
    // 多选题 (20道)
    {
      id: 31,
      type: 'multiple',
      question: '以下哪些是Pandas的数据处理功能？',
      options: ['数据清洗', '数据转换', '数据聚合', '数据可视化', '数据存储'],
      correctAnswer: ['数据清洗', '数据转换', '数据聚合', '数据存储'],
      explanation: 'Pandas提供了数据清洗、数据转换、数据聚合和数据存储等功能，数据可视化主要由Matplotlib和Seaborn提供。'
    },
    {
      id: 32,
      type: 'multiple',
      question: '以下哪些是NumPy的数组操作？',
      options: ['索引和切片', '形状操作', '广播', '连接和分割', '排序'],
      correctAnswer: ['索引和切片', '形状操作', '广播', '连接和分割', '排序'],
      explanation: 'NumPy提供了索引和切片、形状操作、广播、连接和分割、排序等数组操作。'
    },
    {
      id: 33,
      type: 'multiple',
      question: '以下哪些是Matplotlib的图表类型？',
      options: ['折线图', '柱状图', '饼图', '散点图', '热力图', '箱线图'],
      correctAnswer: ['折线图', '柱状图', '饼图', '散点图', '热力图', '箱线图'],
      explanation: 'Matplotlib支持多种图表类型，包括折线图、柱状图、饼图、散点图、热力图、箱线图等。'
    },
    {
      id: 34,
      type: 'multiple',
      question: '以下哪些是Seaborn的优势？',
      options: ['更美观的默认样式', '更高级的统计图表', '与Pandas无缝集成', '更简单的API', '更丰富的颜色方案'],
      correctAnswer: ['更美观的默认样式', '更高级的统计图表', '与Pandas无缝集成', '更简单的API', '更丰富的颜色方案'],
      explanation: 'Seaborn的优势包括更美观的默认样式、更高级的统计图表、与Pandas无缝集成、更简单的API、更丰富的颜色方案等。'
    },
    {
      id: 35,
      type: 'multiple',
      question: '以下哪些是时间序列分析的方法？',
      options: ['移动平均', '指数平滑', 'ARIMA模型', '季节性分解', '趋势分析'],
      correctAnswer: ['移动平均', '指数平滑', 'ARIMA模型', '季节性分解', '趋势分析'],
      explanation: '时间序列分析的方法包括移动平均、指数平滑、ARIMA模型、季节性分解、趋势分析等。'
    },
    {
      id: 36,
      type: 'multiple',
      question: '以下哪些是数据可视化的原则？',
      options: ['准确性', '清晰性', '简洁性', '美观性', '有效性'],
      correctAnswer: ['准确性', '清晰性', '简洁性', '美观性', '有效性'],
      explanation: '数据可视化的原则包括准确性、清晰性、简洁性、美观性、有效性等。'
    },
    {
      id: 37,
      type: 'multiple',
      question: '以下哪些是Pandas的IO功能？',
      options: ['读取CSV文件', '读取Excel文件', '读取JSON文件', '读取SQL数据库', '写入文件'],
      correctAnswer: ['读取CSV文件', '读取Excel文件', '读取JSON文件', '读取SQL数据库', '写入文件'],
      explanation: 'Pandas提供了读取CSV文件、Excel文件、JSON文件、SQL数据库和写入文件等IO功能。'
    },
    {
      id: 38,
      type: 'multiple',
      question: '以下哪些是NumPy的数学函数？',
      options: ['三角函数', '指数和对数函数', '统计函数', '线性代数函数', '随机数生成'],
      correctAnswer: ['三角函数', '指数和对数函数', '统计函数', '线性代数函数', '随机数生成'],
      explanation: 'NumPy提供了三角函数、指数和对数函数、统计函数、线性代数函数、随机数生成等数学函数。'
    },
    {
      id: 39,
      type: 'multiple',
      question: '以下哪些是数据预处理的技术？',
      options: ['标准化', '归一化', '独热编码', '特征选择', '特征提取'],
      correctAnswer: ['标准化', '归一化', '独热编码', '特征选择', '特征提取'],
      explanation: '数据预处理的技术包括标准化、归一化、独热编码、特征选择、特征提取等。'
    },
    {
      id: 40,
      type: 'multiple',
      question: '以下哪些是描述性统计量？',
      options: ['均值', '中位数', '众数', '方差', '标准差', '四分位数'],
      correctAnswer: ['均值', '中位数', '众数', '方差', '标准差', '四分位数'],
      explanation: '描述性统计量包括均值、中位数、众数、方差、标准差、四分位数等。'
    },
    {
      id: 41,
      type: 'multiple',
      question: '以下哪些是Pandas的索引类型？',
      options: ['RangeIndex', 'Int64Index', 'DatetimeIndex', 'TimedeltaIndex', 'PeriodIndex'],
      correctAnswer: ['RangeIndex', 'Int64Index', 'DatetimeIndex', 'TimedeltaIndex', 'PeriodIndex'],
      explanation: 'Pandas的索引类型包括RangeIndex（默认整数索引）、Int64Index（整数索引）、DatetimeIndex（日期时间索引）、TimedeltaIndex（时间差索引）、PeriodIndex（周期索引）等。'
    },
    {
      id: 42,
      type: 'multiple',
      question: '以下哪些是Matplotlib的样式设置？',
      options: ['颜色', '线型', '标记', '线宽', '字体'],
      correctAnswer: ['颜色', '线型', '标记', '线宽', '字体'],
      explanation: 'Matplotlib的样式设置包括颜色、线型、标记、线宽、字体等。'
    },
    {
      id: 43,
      type: 'multiple',
      question: '以下哪些是Seaborn的图表类型？',
      options: ['relplot', 'catplot', 'displot', 'jointplot', 'pairplot'],
      correctAnswer: ['relplot', 'catplot', 'displot', 'jointplot', 'pairplot'],
      explanation: 'Seaborn的图表类型包括relplot（关系图）、catplot（分类图）、displot（分布图）、jointplot（联合分布图）、pairplot（配对图）等。'
    },
    {
      id: 44,
      type: 'multiple',
      question: '以下哪些是Pandas的时间序列功能？',
      options: ['日期时间索引', '时间重采样', '滚动窗口', '时区处理', '时间差计算'],
      correctAnswer: ['日期时间索引', '时间重采样', '滚动窗口', '时区处理', '时间差计算'],
      explanation: 'Pandas的时间序列功能包括日期时间索引、时间重采样、滚动窗口、时区处理、时间差计算等。'
    },
    {
      id: 45,
      type: 'multiple',
      question: '以下哪些是数据质量评估的指标？',
      options: ['完整性', '准确性', '一致性', '时效性', '相关性'],
      correctAnswer: ['完整性', '准确性', '一致性', '时效性', '相关性'],
      explanation: '数据质量评估的指标包括完整性、准确性、一致性、时效性、相关性等。'
    },
    {
      id: 46,
      type: 'multiple',
      question: '以下哪些是数据可视化的工具？',
      options: ['Matplotlib', 'Seaborn', 'Plotly', 'Bokeh', 'Altair'],
      correctAnswer: ['Matplotlib', 'Seaborn', 'Plotly', 'Bokeh', 'Altair'],
      explanation: '数据可视化的工具包括Matplotlib、Seaborn、Plotly、Bokeh、Altair等。'
    },
    {
      id: 47,
      type: 'multiple',
      question: '以下哪些是Pandas的聚合函数？',
      options: ['sum()', 'mean()', 'median()', 'min()', 'max()', 'count()'],
      correctAnswer: ['sum()', 'mean()', 'median()', 'min()', 'max()', 'count()'],
      explanation: 'Pandas的聚合函数包括sum()（求和）、mean()（平均值）、median()（中位数）、min()（最小值）、max()（最大值）、count()（计数）等。'
    },
    {
      id: 48,
      type: 'multiple',
      question: '以下哪些是NumPy的数组属性？',
      options: ['shape', 'ndim', 'size', 'dtype', 'itemsize'],
      correctAnswer: ['shape', 'ndim', 'size', 'dtype', 'itemsize'],
      explanation: 'NumPy的数组属性包括shape（形状）、ndim（维度）、size（元素个数）、dtype（数据类型）、itemsize（每个元素的字节大小）等。'
    },
    {
      id: 49,
      type: 'multiple',
      question: '以下哪些是数据可视化的交互功能？',
      options: ['缩放', '平移', '悬停信息', '点击事件', '数据筛选'],
      correctAnswer: ['缩放', '平移', '悬停信息', '点击事件', '数据筛选'],
      explanation: '数据可视化的交互功能包括缩放、平移、悬停信息、点击事件、数据筛选等。'
    },
    {
      id: 50,
      type: 'multiple',
      question: '以下哪些是Pandas的字符串方法？',
      options: ['str.upper()', 'str.lower()', 'str.strip()', 'str.split()', 'str.contains()'],
      correctAnswer: ['str.upper()', 'str.lower()', 'str.strip()', 'str.split()', 'str.contains()'],
      explanation: 'Pandas的字符串方法包括str.upper()（转大写）、str.lower()（转小写）、str.strip()（去除空白）、str.split()（分割）、str.contains()（包含）等。'
    },
    // 判断题 (10道)
    {
      id: 51,
      type: 'true-false',
      question: 'Pandas的DataFrame是二维数据结构。',
      correctAnswer: 'True',
      explanation: 'Pandas的DataFrame是二维标签化数据结构，类似于Excel表格。'
    },
    {
      id: 52,
      type: 'true-false',
      question: 'NumPy的数组只能存储同一种数据类型。',
      correctAnswer: 'True',
      explanation: 'NumPy的数组要求所有元素必须是同一类型，这样才能进行高效的数值计算。'
    },
    {
      id: 53,
      type: 'true-false',
      question: 'Matplotlib是Python中唯一的数据可视化库。',
      correctAnswer: 'False',
      explanation: 'Python中有多种数据可视化库，除了Matplotlib，还有Seaborn、Plotly、Bokeh、Altair等。'
    },
    {
      id: 54,
      type: 'true-false',
      question: 'Pandas的merge()方法只能基于列进行合并。',
      correctAnswer: 'False',
      explanation: 'Pandas的merge()方法可以基于列或索引进行合并。'
    },
    {
      id: 55,
      type: 'true-false',
      question: 'Seaborn是基于Matplotlib构建的高级数据可视化库。',
      correctAnswer: 'True',
      explanation: 'Seaborn是基于Matplotlib构建的高级数据可视化库，提供了更美观的默认样式和更高级的统计图表。'
    },
    {
      id: 56,
      type: 'true-false',
      question: 'Pandas的groupby()操作返回的是一个GroupBy对象。',
      correctAnswer: 'True',
      explanation: 'Pandas的groupby()操作返回的是一个GroupBy对象，需要调用聚合函数才能得到结果。'
    },
    {
      id: 57,
      type: 'true-false',
      question: 'NumPy的数组比Python的列表运行速度更快。',
      correctAnswer: 'True',
      explanation: 'NumPy的数组在内存中是连续存储的，并且使用C语言实现，因此运行速度比Python的列表更快。'
    },
    {
      id: 58,
      type: 'true-false',
      question: 'Matplotlib的图表默认是交互式的。',
      correctAnswer: 'False',
      explanation: 'Matplotlib的图表默认是静态的，需要使用特定的后端或库（如Plotly）来创建交互式图表。'
    },
    {
      id: 59,
      type: 'true-false',
      question: 'Pandas的DataFrame可以直接进行数学运算。',
      correctAnswer: 'True',
      explanation: 'Pandas的DataFrame支持元素级的数学运算，可以直接对DataFrame进行加减乘除等操作。'
    },
    {
      id: 60,
      type: 'true-false',
      question: 'Seaborn的所有图表都可以直接使用Pandas的DataFrame作为输入。',
      correctAnswer: 'True',
      explanation: 'Seaborn与Pandas无缝集成，可以直接使用Pandas的DataFrame作为输入。'
    }
  ]
};

// 高级测评数据
export const advancedAssessment: Assessment = {
  id: '3',
  title: '高级数据分析与机器学习测评',
  description: '测试高级数据分析和机器学习的知识和技能',
  difficulty: '高级',
  category: '机器学习',
  timeLimit: 150,
  questions: [
    // 单选题 (30道)
    {
      id: 1,
      type: 'single',
      question: '以下哪个是监督学习算法？',
      options: ['线性回归', 'K-means聚类', '主成分分析(PCA)', 't-SNE'],
      correctAnswer: '线性回归',
      explanation: '线性回归是监督学习算法，K-means聚类、PCA和t-SNE是无监督学习算法。'
    },
    {
      id: 2,
      type: 'single',
      question: '以下哪个是分类算法？',
      options: ['逻辑回归', '线性回归', '岭回归', 'Lasso回归'],
      correctAnswer: '逻辑回归',
      explanation: '逻辑回归是分类算法，线性回归、岭回归和Lasso回归是回归算法。'
    },
    {
      id: 3,
      type: 'single',
      question: '以下哪个是聚类算法？',
      options: ['K-means', '决策树', '随机森林', '支持向量机'],
      correctAnswer: 'K-means',
      explanation: 'K-means是聚类算法，决策树、随机森林和支持向量机是分类/回归算法。'
    },
    {
      id: 4,
      type: 'single',
      question: '以下哪个是降维算法？',
      options: ['主成分分析(PCA)', '线性回归', 'K-means', '随机森林'],
      correctAnswer: '主成分分析(PCA)',
      explanation: '主成分分析(PCA)是降维算法，线性回归是回归算法，K-means是聚类算法，随机森林是分类/回归算法。'
    },
    {
      id: 5,
      type: 'single',
      question: '在Scikit-learn中，以下哪个函数用于将数据分为训练集和测试集？',
      options: ['train_test_split()', 'split_data()', 'data_split()', 'split_train_test()'],
      correctAnswer: 'train_test_split()',
      explanation: 'Scikit-learn的train_test_split()函数用于将数据分为训练集和测试集。'
    },
    {
      id: 6,
      type: 'single',
      question: '在Scikit-learn中，以下哪个类用于线性回归？',
      options: ['LinearRegression', 'LogisticRegression', 'DecisionTreeRegressor', 'RandomForestRegressor'],
      correctAnswer: 'LinearRegression',
      explanation: 'Scikit-learn的LinearRegression类用于线性回归。'
    },
    {
      id: 7,
      type: 'single',
      question: '在Scikit-learn中，以下哪个类用于逻辑回归？',
      options: ['LogisticRegression', 'LinearRegression', 'DecisionTreeClassifier', 'RandomForestClassifier'],
      correctAnswer: 'LogisticRegression',
      explanation: 'Scikit-learn的LogisticRegression类用于逻辑回归。'
    },
    {
      id: 8,
      type: 'single',
      question: '在Scikit-learn中，以下哪个类用于K-means聚类？',
      options: ['KMeans', 'KMeansCluster', 'KMeansClustering', 'KMeansAlgorithm'],
      correctAnswer: 'KMeans',
      explanation: 'Scikit-learn的KMeans类用于K-means聚类。'
    },
    {
      id: 9,
      type: 'single',
      question: '在Scikit-learn中，以下哪个类用于主成分分析？',
      options: ['PCA', 'PrincipalComponentAnalysis', 'PCAnalysis', 'ComponentAnalysis'],
      correctAnswer: 'PCA',
      explanation: 'Scikit-learn的PCA类用于主成分分析。'
    },
    {
      id: 10,
      type: 'single',
      question: '以下哪个是模型评估的指标？',
      options: ['准确率(Accuracy)', '均方误差(MSE)', 'F1分数', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '准确率(Accuracy)、均方误差(MSE)和F1分数都是模型评估的指标。'
    },
    {
      id: 11,
      type: 'single',
      question: '在分类问题中，以下哪个指标用于评估模型性能？',
      options: ['准确率(Accuracy)', '精确率(Precision)', '召回率(Recall)', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '准确率(Accuracy)、精确率(Precision)和召回率(Recall)都是分类问题中评估模型性能的指标。'
    },
    {
      id: 12,
      type: 'single',
      question: '在回归问题中，以下哪个指标用于评估模型性能？',
      options: ['均方误差(MSE)', '平均绝对误差(MAE)', 'R平方值', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '均方误差(MSE)、平均绝对误差(MAE)和R平方值都是回归问题中评估模型性能的指标。'
    },
    {
      id: 13,
      type: 'single',
      question: '以下哪个是模型选择的方法？',
      options: ['交叉验证', '网格搜索', '随机搜索', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '交叉验证、网格搜索和随机搜索都是模型选择的方法。'
    },
    {
      id: 14,
      type: 'single',
      question: '以下哪个是防止过拟合的方法？',
      options: ['正则化', '增加数据量', '特征选择', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '正则化、增加数据量和特征选择都是防止过拟合的方法。'
    },
    {
      id: 15,
      type: 'single',
      question: '以下哪个是集成学习方法？',
      options: ['随机森林', '梯度提升机(GBM)', 'XGBoost', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '随机森林、梯度提升机(GBM)和XGBoost都是集成学习方法。'
    },
    {
      id: 16,
      type: 'single',
      question: '以下哪个是特征工程的方法？',
      options: ['特征选择', '特征提取', '特征构建', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '特征选择、特征提取和特征构建都是特征工程的方法。'
    },
    {
      id: 17,
      type: 'single',
      question: '以下哪个是处理不平衡数据的方法？',
      options: ['过采样', '欠采样', 'SMOTE', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '过采样、欠采样和SMOTE都是处理不平衡数据的方法。'
    },
    {
      id: 18,
      type: 'single',
      question: '以下哪个是时间序列预测的方法？',
      options: ['ARIMA', 'Prophet', 'LSTM', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'ARIMA、Prophet和LSTM都是时间序列预测的方法。'
    },
    {
      id: 19,
      type: 'single',
      question: '以下哪个是自然语言处理的库？',
      options: ['NLTK', 'spaCy', 'TextBlob', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'NLTK、spaCy和TextBlob都是自然语言处理的库。'
    },
    {
      id: 20,
      type: 'single',
      question: '以下哪个是深度学习的库？',
      options: ['TensorFlow', 'PyTorch', 'Keras', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'TensorFlow、PyTorch和Keras都是深度学习的库。'
    },
    {
      id: 21,
      type: 'single',
      question: '在Scikit-learn中，以下哪个函数用于交叉验证？',
      options: ['cross_val_score()', 'cross_validate()', 'KFold()', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: 'Scikit-learn的cross_val_score()、cross_validate()和KFold()都用于交叉验证。'
    },
    {
      id: 22,
      type: 'single',
      question: '在Scikit-learn中，以下哪个函数用于网格搜索？',
      options: ['GridSearchCV', 'RandomizedSearchCV', 'BayesianOptimization', 'all of the above'],
      correctAnswer: 'GridSearchCV',
      explanation: 'Scikit-learn的GridSearchCV函数用于网格搜索，RandomizedSearchCV用于随机搜索，BayesianOptimization不是Scikit-learn的内置函数。'
    },
    {
      id: 23,
      type: 'single',
      question: '以下哪个是聚类算法的评估指标？',
      options: ['轮廓系数(Silhouette Score)', 'Davies-Bouldin指数', 'Calinski-Harabasz指数', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '轮廓系数(Silhouette Score)、Davies-Bouldin指数和Calinski-Harabasz指数都是聚类算法的评估指标。'
    },
    {
      id: 24,
      type: 'single',
      question: '以下哪个是降维算法的评估指标？',
      options: ['解释方差比', '重构误差', '特征重要性', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '解释方差比、重构误差和特征重要性都是降维算法的评估指标。'
    },
    {
      id: 25,
      type: 'single',
      question: '以下哪个是特征选择的方法？',
      options: ['相关性分析', '决策树特征重要性', 'LASSO回归', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '相关性分析、决策树特征重要性和LASSO回归都是特征选择的方法。'
    },
    {
      id: 26,
      type: 'single',
      question: '以下哪个是集成学习的基本思想？',
      options: ['组合多个弱学习器', '使用单个强学习器', '减少模型复杂度', '增加模型复杂度'],
      correctAnswer: '组合多个弱学习器',
      explanation: '集成学习的基本思想是组合多个弱学习器来构建一个强学习器。'
    },
    {
      id: 27,
      type: 'single',
      question: '以下哪个是梯度提升机的基本思想？',
      options: ['逐步添加弱学习器，每个学习器都试图纠正之前的错误', '并行训练多个决策树，然后取平均', '使用深度神经网络进行特征学习', '使用遗传算法优化模型参数'],
      correctAnswer: '逐步添加弱学习器，每个学习器都试图纠正之前的错误',
      explanation: '梯度提升机的基本思想是逐步添加弱学习器，每个学习器都试图纠正之前的错误。'
    },
    {
      id: 28,
      type: 'single',
      question: '以下哪个是深度学习的优势？',
      options: ['自动特征学习', '处理大规模数据', '捕捉复杂的非线性关系', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '深度学习的优势包括自动特征学习、处理大规模数据、捕捉复杂的非线性关系等。'
    },
    {
      id: 29,
      type: 'single',
      question: '以下哪个是自然语言处理的任务？',
      options: ['文本分类', '情感分析', '命名实体识别', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '文本分类、情感分析和命名实体识别都是自然语言处理的任务。'
    },
    {
      id: 30,
      type: 'single',
      question: '以下哪个是强化学习的应用？',
      options: ['游戏AI', '机器人控制', '推荐系统', 'all of the above'],
      correctAnswer: 'all of the above',
      explanation: '游戏AI、机器人控制和推荐系统都是强化学习的应用。'
    },
    // 多选题 (20道)
    {
      id: 31,
      type: 'multiple',
      question: '以下哪些是监督学习算法？',
      options: ['线性回归', '逻辑回归', '决策树', '随机森林', 'K-means聚类'],
      correctAnswer: ['线性回归', '逻辑回归', '决策树', '随机森林'],
      explanation: '线性回归、逻辑回归、决策树和随机森林都是监督学习算法，K-means聚类是无监督学习算法。'
    },
    {
      id: 32,
      type: 'multiple',
      question: '以下哪些是无监督学习算法？',
      options: ['K-means聚类', '层次聚类', 'DBSCAN', '主成分分析(PCA)', '线性回归'],
      correctAnswer: ['K-means聚类', '层次聚类', 'DBSCAN', '主成分分析(PCA)'],
      explanation: 'K-means聚类、层次聚类、DBSCAN和主成分分析(PCA)都是无监督学习算法，线性回归是监督学习算法。'
    },
    {
      id: 33,
      type: 'multiple',
      question: '以下哪些是集成学习算法？',
      options: ['随机森林', '梯度提升机(GBM)', 'XGBoost', 'LightGBM', 'CatBoost'],
      correctAnswer: ['随机森林', '梯度提升机(GBM)', 'XGBoost', 'LightGBM', 'CatBoost'],
      explanation: '随机森林、梯度提升机(GBM)、XGBoost、LightGBM和CatBoost都是集成学习算法。'
    },
    {
      id: 34,
      type: 'multiple',
      question: '以下哪些是深度学习框架？',
      options: ['TensorFlow', 'PyTorch', 'Keras', 'MXNet', 'Caffe'],
      correctAnswer: ['TensorFlow', 'PyTorch', 'Keras', 'MXNet', 'Caffe'],
      explanation: 'TensorFlow、PyTorch、Keras、MXNet和Caffe都是深度学习框架。'
    },
    {
      id: 35,
      type: 'multiple',
      question: '以下哪些是模型评估的指标？',
      options: ['准确率(Accuracy)', '精确率(Precision)', '召回率(Recall)', 'F1分数', 'AUC-ROC'],
      correctAnswer: ['准确率(Accuracy)', '精确率(Precision)', '召回率(Recall)', 'F1分数', 'AUC-ROC'],
      explanation: '准确率(Accuracy)、精确率(Precision)、召回率(Recall)、F1分数和AUC-ROC都是模型评估的指标。'
    },
    {
      id: 36,
      type: 'multiple',
      question: '以下哪些是防止过拟合的方法？',
      options: ['正则化', 'Dropout', 'Early Stopping', '数据增强', '增加模型复杂度'],
      correctAnswer: ['正则化', 'Dropout', 'Early Stopping', '数据增强'],
      explanation: '正则化、Dropout、Early Stopping和数据增强都是防止过拟合的方法，增加模型复杂度会导致过拟合。'
    },
    {
      id: 37,
      type: 'multiple',
      question: '以下哪些是特征工程的方法？',
      options: ['特征选择', '特征提取', '特征构建', '特征标准化', '特征编码'],
      correctAnswer: ['特征选择', '特征提取', '特征构建', '特征标准化', '特征编码'],
      explanation: '特征选择、特征提取、特征构建、特征标准化和特征编码都是特征工程的方法。'
    },
    {
      id: 38,
      type: 'multiple',
      question: '以下哪些是时间序列分析的方法？',
      options: ['ARIMA', 'Prophet', 'LSTM', 'SARIMA', 'Holt-Winters'],
      correctAnswer: ['ARIMA', 'Prophet', 'LSTM', 'SARIMA', 'Holt-Winters'],
      explanation: 'ARIMA、Prophet、LSTM、SARIMA和Holt-Winters都是时间序列分析的方法。'
    },
    {
      id: 39,
      type: 'multiple',
      question: '以下哪些是自然语言处理的技术？',
      options: ['词袋模型', 'TF-IDF', 'Word2Vec', 'BERT', 'GPT'],
      correctAnswer: ['词袋模型', 'TF-IDF', 'Word2Vec', 'BERT', 'GPT'],
      explanation: '词袋模型、TF-IDF、Word2Vec、BERT和GPT都是自然语言处理的技术。'
    },
    {
      id: 40,
      type: 'multiple',
      question: '以下哪些是计算机视觉的任务？',
      options: ['图像分类', '目标检测', '语义分割', '图像生成', '人脸识别'],
      correctAnswer: ['图像分类', '目标检测', '语义分割', '图像生成', '人脸识别'],
      explanation: '图像分类、目标检测、语义分割、图像生成和人脸识别都是计算机视觉的任务。'
    },
    {
      id: 41,
      type: 'multiple',
      question: '以下哪些是聚类算法？',
      options: ['K-means', '层次聚类', 'DBSCAN', 'OPTICS', 'Mean Shift'],
      correctAnswer: ['K-means', '层次聚类', 'DBSCAN', 'OPTICS', 'Mean Shift'],
      explanation: 'K-means、层次聚类、DBSCAN、OPTICS和Mean Shift都是聚类算法。'
    },
    {
      id: 42,
      type: 'multiple',
      question: '以下哪些是降维算法？',
      options: ['主成分分析(PCA)', '线性判别分析(LDA)', 't-SNE', 'UMAP', 'Isomap'],
      correctAnswer: ['主成分分析(PCA)', '线性判别分析(LDA)', 't-SNE', 'UMAP', 'Isomap'],
      explanation: '主成分分析(PCA)、线性判别分析(LDA)、t-SNE、UMAP和Isomap都是降维算法。'
    },
    {
      id: 43,
      type: 'multiple',
      question: '以下哪些是处理不平衡数据的方法？',
      options: ['过采样', '欠采样', 'SMOTE', 'ADASYN', 'Class Weighting'],
      correctAnswer: ['过采样', '欠采样', 'SMOTE', 'ADASYN', 'Class Weighting'],
      explanation: '过采样、欠采样、SMOTE、ADASYN和Class Weighting都是处理不平衡数据的方法。'
    },
    {
      id: 44,
      type: 'multiple',
      question: '以下哪些是模型选择的方法？',
      options: ['交叉验证', '网格搜索', '随机搜索', '贝叶斯优化', '留一验证'],
      correctAnswer: ['交叉验证', '网格搜索', '随机搜索', '贝叶斯优化', '留一验证'],
      explanation: '交叉验证、网格搜索、随机搜索、贝叶斯优化和留一验证都是模型选择的方法。'
    },
    {
      id: 45,
      type: 'multiple',
      question: '以下哪些是深度学习的网络架构？',
      options: ['CNN', 'RNN', 'LSTM', 'GRU', 'Transformer'],
      correctAnswer: ['CNN', 'RNN', 'LSTM', 'GRU', 'Transformer'],
      explanation: 'CNN、RNN、LSTM、GRU和Transformer都是深度学习的网络架构。'
    },
    {
      id: 46,
      type: 'multiple',
      question: '以下哪些是强化学习的算法？',
      options: ['Q-learning', 'SARSA', 'Deep Q-Network (DQN)', 'Policy Gradient', 'Actor-Critic'],
      correctAnswer: ['Q-learning', 'SARSA', 'Deep Q-Network (DQN)', 'Policy Gradient', 'Actor-Critic'],
      explanation: 'Q-learning、SARSA、Deep Q-Network (DQN)、Policy Gradient和Actor-Critic都是强化学习的算法。'
    },
    {
      id: 47,
      type: 'multiple',
      question: '以下哪些是数据预处理的技术？',
      options: ['标准化', '归一化', '独热编码', '标签编码', '特征缩放'],
      correctAnswer: ['标准化', '归一化', '独热编码', '标签编码', '特征缩放'],
      explanation: '标准化、归一化、独热编码、标签编码和特征缩放都是数据预处理的技术。'
    },
    {
      id: 48,
      type: 'multiple',
      question: '以下哪些是评估聚类算法的指标？',
      options: ['轮廓系数(Silhouette Score)', 'Davies-Bouldin指数', 'Calinski-Harabasz指数', 'ARI (Adjusted Rand Index)', 'NMI (Normalized Mutual Information)'],
      correctAnswer: ['轮廓系数(Silhouette Score)', 'Davies-Bouldin指数', 'Calinski-Harabasz指数', 'ARI (Adjusted Rand Index)', 'NMI (Normalized Mutual Information)'],
      explanation: '轮廓系数(Silhouette Score)、Davies-Bouldin指数、Calinski-Harabasz指数、ARI (Adjusted Rand Index)和NMI (Normalized Mutual Information)都是评估聚类算法的指标。'
    },
    {
      id: 49,
      type: 'multiple',
      question: '以下哪些是处理缺失值的方法？',
      options: ['删除缺失值', '均值填充', '中位数填充', '众数填充', '插值填充'],
      correctAnswer: ['删除缺失值', '均值填充', '中位数填充', '众数填充', '插值填充'],
      explanation: '删除缺失值、均值填充、中位数填充、众数填充和插值填充都是处理缺失值的方法。'
    },
    {
      id: 50,
      type: 'multiple',
      question: '以下哪些是大数据处理的技术？',
      options: ['Hadoop', 'Spark', 'Kafka', 'Hive', 'MongoDB'],
      correctAnswer: ['Hadoop', 'Spark', 'Kafka', 'Hive', 'MongoDB'],
      explanation: 'Hadoop、Spark、Kafka、Hive和MongoDB都是大数据处理的技术。'
    },
    // 判断题 (10道)
    {
      id: 51,
      type: 'true-false',
      question: '监督学习需要标签数据。',
      correctAnswer: 'True',
      explanation: '监督学习需要带有标签的数据进行训练。'
    },
    {
      id: 52,
      type: 'true-false',
      question: '无监督学习不需要标签数据。',
      correctAnswer: 'True',
      explanation: '无监督学习不需要标签数据，它从无标签数据中学习模式。'
    },
    {
      id: 53,
      type: 'true-false',
      question: '过拟合是指模型在训练数据上表现很好，但在测试数据上表现很差。',
      correctAnswer: 'True',
      explanation: '过拟合是指模型过度适应训练数据，导致在测试数据上表现很差。'
    },
    {
      id: 54,
      type: 'true-false',
      question: '集成学习的效果总是比单个学习器好。',
      correctAnswer: 'False',
      explanation: '集成学习的效果通常比单个学习器好，但并不是总是如此，这取决于具体的问题和实现。'
    },
    {
      id: 55,
      type: 'true-false',
      question: '深度学习需要大量的训练数据。',
      correctAnswer: 'True',
      explanation: '深度学习通常需要大量的训练数据来学习复杂的模式。'
    },
    {
      id: 56,
      type: 'true-false',
      question: 'K-means聚类需要指定聚类的数量K。',
      correctAnswer: 'True',
      explanation: 'K-means聚类需要指定聚类的数量K。'
    },
    {
      id: 57,
      type: 'true-false',
      question: '主成分分析(PCA)可以用于特征选择。',
      correctAnswer: 'False',
      explanation: '主成分分析(PCA)是一种特征提取方法，不是特征选择方法。'
    },
    {
      id: 58,
      type: 'true-false',
      question: '逻辑回归可以用于多分类问题。',
      correctAnswer: 'True',
      explanation: '逻辑回归可以通过one-vs-rest或softmax回归用于多分类问题。'
    },
    {
      id: 59,
      type: 'true-false',
      question: '随机森林是一种集成学习方法。',
      correctAnswer: 'True',
      explanation: '随机森林是一种集成学习方法，它通过组合多个决策树来提高预测性能。'
    },
    {
      id: 60,
      type: 'true-false',
      question: '强化学习是一种无监督学习方法。',
      correctAnswer: 'False',
      explanation: '强化学习是一种独立的学习范式，不属于监督学习或无监督学习。'
    }
  ]
};

// 导出测评数据
export const assessments = [
  beginnerAssessment,
  intermediateAssessment,
  advancedAssessment
];

// 根据ID获取测评数据
export const getAssessmentById = (id: string): Assessment | undefined => {
  return assessments.find(assessment => assessment.id === id);
};

// 根据难度获取测评数据
export const getAssessmentsByDifficulty = (difficulty: '初级' | '中级' | '高级'): Assessment[] => {
  return assessments.filter(assessment => assessment.difficulty === difficulty);
};