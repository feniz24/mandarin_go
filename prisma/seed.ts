import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({})

// HSK 1 Vocabulary (150 words)
const hsk1Vocab = [
    { hskLevel: 1, character: '爱', pinyin: 'ài', meaning: 'to love' },
    { hskLevel: 1, character: '八', pinyin: 'bā', meaning: 'eight' },
    { hskLevel: 1, character: '爸爸', pinyin: 'bàba', meaning: 'father' },
    { hskLevel: 1, character: '杯子', pinyin: 'bēizi', meaning: 'cup, glass' },
    { hskLevel: 1, character: '北京', pinyin: 'Běijīng', meaning: 'Beijing' },
    { hskLevel: 1, character: '本', pinyin: 'běn', meaning: 'measure word for books' },
    { hskLevel: 1, character: '不客气', pinyin: 'bú kèqi', meaning: 'you\'re welcome' },
    { hskLevel: 1, character: '不', pinyin: 'bù', meaning: 'not; no' },
    { hskLevel: 1, character: '菜', pinyin: 'cài', meaning: 'vegetable; dish' },
    { hskLevel: 1, character: '茶', pinyin: 'chá', meaning: 'tea' },
    { hskLevel: 1, character: '吃', pinyin: 'chī', meaning: 'to eat' },
    { hskLevel: 1, character: '出租车', pinyin: 'chūzūchē', meaning: 'taxi' },
    { hskLevel: 1, character: '打电话', pinyin: 'dǎ diànhuà', meaning: 'make a phone call' },
    { hskLevel: 1, character: '大', pinyin: 'dà', meaning: 'big' },
    { hskLevel: 1, character: '的', pinyin: 'de', meaning: 'possessive particle' },
    { hskLevel: 1, character: '点', pinyin: 'diǎn', meaning: 'o\'clock; dot' },
    { hskLevel: 1, character: '电脑', pinyin: 'diànnǎo', meaning: 'computer' },
    { hskLevel: 1, character: '电视', pinyin: 'diànshì', meaning: 'television' },
    { hskLevel: 1, character: '电影', pinyin: 'diànyǐng', meaning: 'movie, film' },
    { hskLevel: 1, character: '东西', pinyin: 'dōngxi', meaning: 'things, stuff' },
    { hskLevel: 1, character: '都', pinyin: 'dōu', meaning: 'all, both' },
    { hskLevel: 1, character: '读', pinyin: 'dú', meaning: 'to read' },
    { hskLevel: 1, character: '对不起', pinyin: 'duìbuqǐ', meaning: 'sorry' },
    { hskLevel: 1, character: '多', pinyin: 'duō', meaning: 'many, much' },
    { hskLevel: 1, character: '多少', pinyin: 'duōshǎo', meaning: 'how many/much' },
    { hskLevel: 1, character: '儿子', pinyin: 'érzi', meaning: 'son' },
    { hskLevel: 1, character: '二', pinyin: 'èr', meaning: 'two' },
    { hskLevel: 1, character: '饭馆', pinyin: 'fànguǎn', meaning: 'restaurant' },
    { hskLevel: 1, character: '飞机', pinyin: 'fēijī', meaning: 'airplane' },
    { hskLevel: 1, character: '分钟', pinyin: 'fēnzhōng', meaning: 'minute' },
    { hskLevel: 1, character: '高兴', pinyin: 'gāoxìng', meaning: 'happy; glad' },
    { hskLevel: 1, character: '个', pinyin: 'gè', meaning: 'general measure word' },
    { hskLevel: 1, character: '工作', pinyin: 'gōngzuò', meaning: 'job; to work' },
    { hskLevel: 1, character: '狗', pinyin: 'gǒu', meaning: 'dog' },
    { hskLevel: 1, character: '汉语', pinyin: 'Hànyǔ', meaning: 'Chinese language' },
    { hskLevel: 1, character: '好', pinyin: 'hǎo', meaning: 'good, well' },
    { hskLevel: 1, character: '喝', pinyin: 'hē', meaning: 'to drink' },
    { hskLevel: 1, character: '和', pinyin: 'hé', meaning: 'and; with' },
    { hskLevel: 1, character: '很', pinyin: 'hěn', meaning: 'very' },
    { hskLevel: 1, character: '后面', pinyin: 'hòumiàn', meaning: 'behind, back' },
    { hskLevel: 1, character: '回', pinyin: 'huí', meaning: 'to return' },
    { hskLevel: 1, character: '会', pinyin: 'huì', meaning: 'can, know how to' },
    { hskLevel: 1, character: '火车站', pinyin: 'huǒchēzhàn', meaning: 'train station' },
    { hskLevel: 1, character: '几', pinyin: 'jǐ', meaning: 'how many' },
    { hskLevel: 1, character: '家', pinyin: 'jiā', meaning: 'family, home' },
    { hskLevel: 1, character: '叫', pinyin: 'jiào', meaning: 'to be called' },
    { hskLevel: 1, character: '今天', pinyin: 'jīntiān', meaning: 'today' },
    { hskLevel: 1, character: '九', pinyin: 'jiǔ', meaning: 'nine' },
    { hskLevel: 1, character: '开', pinyin: 'kāi', meaning: 'to open, to start' },
    { hskLevel: 1, character: '看', pinyin: 'kàn', meaning: 'to look, to watch' },
    { hskLevel: 1, character: '看见', pinyin: 'kànjiàn', meaning: 'to see' },
    { hskLevel: 1, character: '块', pinyin: 'kuài', meaning: 'piece (measure word)' },
    { hskLevel: 1, character: '来', pinyin: 'lái', meaning: 'to come' },
    { hskLevel: 1, character: '老师', pinyin: 'lǎoshī', meaning: 'teacher' },
    { hskLevel: 1, character: '了', pinyin: 'le', meaning: 'completed action marker' },
    { hskLevel: 1, character: '冷', pinyin: 'lěng', meaning: 'cold' },
    { hskLevel: 1, character: '里', pinyin: 'lǐ', meaning: 'inside' },
    { hskLevel: 1, character: '零', pinyin: 'líng', meaning: 'zero' },
    { hskLevel: 1, character: '六', pinyin: 'liù', meaning: 'six' },
    { hskLevel: 1, character: '妈妈', pinyin: 'māma', meaning: 'mother' },
    { hskLevel: 1, character: '吗', pinyin: 'ma', meaning: 'question particle' },
    { hskLevel: 1, character: '买', pinyin: 'mǎi', meaning: 'to buy' },
    { hskLevel: 1, character: '没关系', pinyin: 'méi guānxi', meaning: 'it doesn\'t matter' },
    { hskLevel: 1, character: '没有', pinyin: 'méiyǒu', meaning: 'not have, there is not' },
    { hskLevel: 1, character: '米饭', pinyin: 'mǐfàn', meaning: 'cooked rice' },
    { hskLevel: 1, character: '名字', pinyin: 'míngzi', meaning: 'name' },
    { hskLevel: 1, character: '明天', pinyin: 'míngtiān', meaning: 'tomorrow' },
    { hskLevel: 1, character: '哪', pinyin: 'nǎ', meaning: 'which' },
    { hskLevel: 1, character: '那', pinyin: 'nà', meaning: 'that' },
    { hskLevel: 1, character: '呢', pinyin: 'ne', meaning: 'question particle' },
    { hskLevel: 1, character: '能', pinyin: 'néng', meaning: 'can, be able to' },
    { hskLevel: 1, character: '你', pinyin: 'nǐ', meaning: 'you' },
    { hskLevel: 1, character: '年', pinyin: 'nián', meaning: 'year' },
    { hskLevel: 1, character: '女儿', pinyin: 'nǚ\'ér', meaning: 'daughter' },
    { hskLevel: 1, character: '朋友', pinyin: 'péngyou', meaning: 'friend' },
    { hskLevel: 1, character: '漂亮', pinyin: 'piàoliang', meaning: 'pretty, beautiful' },
    { hskLevel: 1, character: '苹果', pinyin: 'píngguǒ', meaning: 'apple' },
    { hskLevel: 1, character: '七', pinyin: 'qī', meaning: 'seven' },
    { hskLevel: 1, character: '钱', pinyin: 'qián', meaning: 'money' },
    { hskLevel: 1, character: '前面', pinyin: 'qiánmiàn', meaning: 'front' },
    { hskLevel: 1, character: '请', pinyin: 'qǐng', meaning: 'please, to invite' },
    { hskLevel: 1, character: '去', pinyin: 'qù', meaning: 'to go' },
    { hskLevel: 1, character: '热', pinyin: 'rè', meaning: 'hot' },
    { hskLevel: 1, character: '人', pinyin: 'rén', meaning: 'person, people' },
    { hskLevel: 1, character: '认识', pinyin: 'rènshi', meaning: 'to know, to recognize' },
    { hskLevel: 1, character: '三', pinyin: 'sān', meaning: 'three' },
    { hskLevel: 1, character: '商店', pinyin: 'shāngdiàn', meaning: 'store, shop' },
    { hskLevel: 1, character: '上', pinyin: 'shàng', meaning: 'up, above, to attend' },
    { hskLevel: 1, character: '上午', pinyin: 'shàngwǔ', meaning: 'morning' },
    { hskLevel: 1, character: '少', pinyin: 'shǎo', meaning: 'few, little' },
    { hskLevel: 1, character: '谁', pinyin: 'shéi', meaning: 'who' },
    { hskLevel: 1, character: '什么', pinyin: 'shénme', meaning: 'what' },
    { hskLevel: 1, character: '十', pinyin: 'shí', meaning: 'ten' },
    { hskLevel: 1, character: '时候', pinyin: 'shíhou', meaning: 'time, moment' },
    { hskLevel: 1, character: '是', pinyin: 'shì', meaning: 'is, are, am, yes' },
    { hskLevel: 1, character: '书', pinyin: 'shū', meaning: 'book' },
    { hskLevel: 1, character: '水', pinyin: 'shuǐ', meaning: 'water' },
    { hskLevel: 1, character: '水果', pinyin: 'shuǐguǒ', meaning: 'fruit' },
    { hskLevel: 1, character: '睡觉', pinyin: 'shuìjiào', meaning: 'to sleep' },
    { hskLevel: 1, character: '说话', pinyin: 'shuōhuà', meaning: 'to speak' },
    { hskLevel: 1, character: '四', pinyin: 'sì', meaning: 'four' },
    { hskLevel: 1, character: '岁', pinyin: 'suì', meaning: 'years old' },
    { hskLevel: 1, character: '他', pinyin: 'tā', meaning: 'he, him' },
    { hskLevel: 1, character: '她', pinyin: 'tā', meaning: 'she, her' },
    { hskLevel: 1, character: '太', pinyin: 'tài', meaning: 'too, extremely' },
    { hskLevel: 1, character: '天气', pinyin: 'tiānqì', meaning: 'weather' },
    { hskLevel: 1, character: '听', pinyin: 'tīng', meaning: 'to listen' },
    { hskLevel: 1, character: '同学', pinyin: 'tóngxué', meaning: 'classmate' },
    { hskLevel: 1, character: '喂', pinyin: 'wèi', meaning: 'hello (on phone)' },
    { hskLevel: 1, character: '我', pinyin: 'wǒ', meaning: 'I, me' },
    { hskLevel: 1, character: '我们', pinyin: 'wǒmen', meaning: 'we, us' },
    { hskLevel: 1, character: '五', pinyin: 'wǔ', meaning: 'five' },
    { hskLevel: 1, character: '喜欢', pinyin: 'xǐhuan', meaning: 'to like' },
    { hskLevel: 1, character: '下', pinyin: 'xià', meaning: 'down, below, under' },
    { hskLevel: 1, character: '下午', pinyin: 'xiàwǔ', meaning: 'afternoon' },
    { hskLevel: 1, character: '下雨', pinyin: 'xià yǔ', meaning: 'to rain' },
    { hskLevel: 1, character: '先生', pinyin: 'xiānsheng', meaning: 'Mr., sir' },
    { hskLevel: 1, character: '现在', pinyin: 'xiànzài', meaning: 'now' },
    { hskLevel: 1, character: '想', pinyin: 'xiǎng', meaning: 'to want, to think' },
    { hskLevel: 1, character: '小', pinyin: 'xiǎo', meaning: 'small' },
    { hskLevel: 1, character: '小姐', pinyin: 'xiǎojiě', meaning: 'Miss, young lady' },
    { hskLevel: 1, character: '些', pinyin: 'xiē', meaning: 'some, a few' },
    { hskLevel: 1, character: '写', pinyin: 'xiě', meaning: 'to write' },
    { hskLevel: 1, character: '谢谢', pinyin: 'xièxie', meaning: 'thank you' },
    { hskLevel: 1, character: '星期', pinyin: 'xīngqī', meaning: 'week' },
    { hskLevel: 1, character: '学生', pinyin: 'xuésheng', meaning: 'student' },
    { hskLevel: 1, character: '学习', pinyin: 'xuéxí', meaning: 'to study, to learn' },
    { hskLevel: 1, character: '学校', pinyin: 'xuéxiào', meaning: 'school' },
    { hskLevel: 1, character: '一', pinyin: 'yī', meaning: 'one' },
    { hskLevel: 1, character: '衣服', pinyin: 'yīfu', meaning: 'clothes' },
    { hskLevel: 1, character: '医生', pinyin: 'yīshēng', meaning: 'doctor' },
    { hskLevel: 1, character: '医院', pinyin: 'yīyuàn', meaning: 'hospital' },
    { hskLevel: 1, character: '椅子', pinyin: 'yǐzi', meaning: 'chair' },
    { hskLevel: 1, character: '有', pinyin: 'yǒu', meaning: 'to have, there is' },
    { hskLevel: 1, character: '月', pinyin: 'yuè', meaning: 'month, moon' },
    { hskLevel: 1, character: '再见', pinyin: 'zàijiàn', meaning: 'goodbye' },
    { hskLevel: 1, character: '在', pinyin: 'zài', meaning: 'at, in, on' },
    { hskLevel: 1, character: '怎么', pinyin: 'zěnme', meaning: 'how' },
    { hskLevel: 1, character: '怎么样', pinyin: 'zěnmeyàng', meaning: 'how about it?' },
    { hskLevel: 1, character: '这', pinyin: 'zhè', meaning: 'this' },
    { hskLevel: 1, character: '中国', pinyin: 'Zhōngguó', meaning: 'China' },
    { hskLevel: 1, character: '中午', pinyin: 'zhōngwǔ', meaning: 'noon' },
    { hskLevel: 1, character: '住', pinyin: 'zhù', meaning: 'to live, to stay' },
    { hskLevel: 1, character: '桌子', pinyin: 'zhuōzi', meaning: 'table, desk' },
    { hskLevel: 1, character: '字', pinyin: 'zì', meaning: 'character, word' },
    { hskLevel: 1, character: '昨天', pinyin: 'zuótiān', meaning: 'yesterday' },
    { hskLevel: 1, character: '坐', pinyin: 'zuò', meaning: 'to sit' },
    { hskLevel: 1, character: '做', pinyin: 'zuò', meaning: 'to do, to make' }
];

const hsk2Vocab = [
    { hskLevel: 2, character: '吧', pinyin: 'ba', meaning: 'suggestion particle' },
    { hskLevel: 2, character: '白', pinyin: 'bái', meaning: 'white' },
    { hskLevel: 2, character: '百', pinyin: 'bǎi', meaning: 'hundred' },
    { hskLevel: 2, character: '帮助', pinyin: 'bāngzhù', meaning: 'help' },
    { hskLevel: 2, character: '报纸', pinyin: 'bàozhǐ', meaning: 'newspaper' },
    { hskLevel: 2, character: '比', pinyin: 'bǐ', meaning: 'compared to' },
    { hskLevel: 2, character: '别', pinyin: 'bié', meaning: 'don\'t' },
    { hskLevel: 2, character: '长', pinyin: 'cháng', meaning: 'long' },
    { hskLevel: 2, character: '唱歌', pinyin: 'chàng gē', meaning: 'to sing' },
    { hskLevel: 2, character: '出', pinyin: 'chū', meaning: 'to go out' },
    { hskLevel: 2, character: '穿', pinyin: 'chuān', meaning: 'to wear' },
    { hskLevel: 2, character: '次', pinyin: 'cì', meaning: 'time(s) / frequency' },
    { hskLevel: 2, character: '从', pinyin: 'cóng', meaning: 'from' },
    { hskLevel: 2, character: '错', pinyin: 'cuò', meaning: 'wrong' },
    { hskLevel: 2, character: '打篮球', pinyin: 'dǎ lánqiú', meaning: 'play basketball' },
    { hskLevel: 2, character: '大家', pinyin: 'dàjiā', meaning: 'everyone' },
    { hskLevel: 2, character: '到', pinyin: 'dào', meaning: 'to arrive' },
    { hskLevel: 2, character: '得', pinyin: 'de', meaning: 'particle indicating degree' },
    { hskLevel: 2, character: '等', pinyin: 'děng', meaning: 'to wait' },
    { hskLevel: 2, character: '弟弟', pinyin: 'dìdi', meaning: 'younger brother' },
    { hskLevel: 2, character: '第一', pinyin: 'dì-yī', meaning: 'first' },
    { hskLevel: 2, character: '懂', pinyin: 'dǒng', meaning: 'to understand' },
    { hskLevel: 2, character: '对', pinyin: 'duì', meaning: 'correct' },
    { hskLevel: 2, character: '房间', pinyin: 'fángjiān', meaning: 'room' },
    { hskLevel: 2, character: '非常', pinyin: 'fēicháng', meaning: 'extremely' },
    { hskLevel: 2, character: '服务员', pinyin: 'fúwùyuán', meaning: 'waiter/waitress' },
    { hskLevel: 2, character: '高', pinyin: 'gāo', meaning: 'tall/high' },
    { hskLevel: 2, character: '告诉', pinyin: 'gàosu', meaning: 'to tell' },
    { hskLevel: 2, character: '哥哥', pinyin: 'gēge', meaning: 'older brother' },
    { hskLevel: 2, character: '给', pinyin: 'gěi', meaning: 'to give' },
    { hskLevel: 2, character: '公共汽车', pinyin: 'gōnggòng qìchē', meaning: 'bus' },
    { hskLevel: 2, character: '公斤', pinyin: 'gōngjīn', meaning: 'kilogram' },
    { hskLevel: 2, character: '公司', pinyin: 'gōngsī', meaning: 'company' },
    { hskLevel: 2, character: '贵', pinyin: 'guì', meaning: 'expensive' },
    { hskLevel: 2, character: '过', pinyin: 'guo', meaning: 'experienced action particle' },
    { hskLevel: 2, character: '还', pinyin: 'hái', meaning: 'still, yet' },
    { hskLevel: 2, character: '孩子', pinyin: 'háizi', meaning: 'child' },
    { hskLevel: 2, character: '好吃', pinyin: 'hǎochī', meaning: 'delicious' },
    { hskLevel: 2, character: '号', pinyin: 'hào', meaning: 'number/date' },
    { hskLevel: 2, character: '黑', pinyin: 'hēi', meaning: 'black' },
    { hskLevel: 2, character: '红', pinyin: 'hóng', meaning: 'red' },
    { hskLevel: 2, character: '欢迎', pinyin: 'huānyíng', meaning: 'welcome' },
    { hskLevel: 2, character: '回答', pinyin: 'huídá', meaning: 'to answer' },
    { hskLevel: 2, character: '火车站', pinyin: 'huǒchēzhàn', meaning: 'train station' },
    { hskLevel: 2, character: '机场', pinyin: 'jīchǎng', meaning: 'airport' },
    { hskLevel: 2, character: '鸡蛋', pinyin: 'jīdàn', meaning: 'egg' },
    { hskLevel: 2, character: '件', pinyin: 'jiàn', meaning: 'measure word for clothes/matters' },
    { hskLevel: 2, character: '教室', pinyin: 'jiàoshì', meaning: 'classroom' },
    { hskLevel: 2, character: '姐姐', pinyin: 'jiějie', meaning: 'older sister' },
    { hskLevel: 2, character: '介绍', pinyin: 'jièshào', meaning: 'to introduce' },
    { hskLevel: 2, character: '进', pinyin: 'jìn', meaning: 'to enter' },
    { hskLevel: 2, character: '近', pinyin: 'jìn', meaning: 'near' },
    { hskLevel: 2, character: '就', pinyin: 'jiù', meaning: 'then, exactly (emphasis)' },
    { hskLevel: 2, character: '觉得', pinyin: 'juéde', meaning: 'to feel/think' },
    { hskLevel: 2, character: '咖啡', pinyin: 'kāfēi', meaning: 'coffee' },
    { hskLevel: 2, character: '开始', pinyin: 'kāishǐ', meaning: 'to start' },
    { hskLevel: 2, character: '考试', pinyin: 'kǎoshì', meaning: 'exam' },
    { hskLevel: 2, character: '可能', pinyin: 'kěnéng', meaning: 'maybe, perhaps' },
    { hskLevel: 2, character: '可以', pinyin: 'kěyǐ', meaning: 'can, may' },
    { hskLevel: 2, character: '课', pinyin: 'kè', meaning: 'lesson, class' },
    { hskLevel: 2, character: '快', pinyin: 'kuài', meaning: 'fast, quick' },
    { hskLevel: 2, character: '快乐', pinyin: 'kuàilè', meaning: 'happy' },
    { hskLevel: 2, character: '累', pinyin: 'lèi', meaning: 'tired' },
    { hskLevel: 2, character: '离', pinyin: 'lí', meaning: 'away from' },
    { hskLevel: 2, character: '两', pinyin: 'liǎng', meaning: 'two (quantities)' },
    { hskLevel: 2, character: '路', pinyin: 'lù', meaning: 'road' },
    { hskLevel: 2, character: '旅游', pinyin: 'lǚyóu', meaning: 'to travel' },
    { hskLevel: 2, character: '卖', pinyin: 'mài', meaning: 'to sell' },
    { hskLevel: 2, character: '慢', pinyin: 'màn', meaning: 'slow' },
    { hskLevel: 2, character: '忙', pinyin: 'máng', meaning: 'busy' },
    { hskLevel: 2, character: '猫', pinyin: 'māo', meaning: 'cat' },
    { hskLevel: 2, character: '每', pinyin: 'měi', meaning: 'every' },
    { hskLevel: 2, character: '妹妹', pinyin: 'mèimei', meaning: 'younger sister' },
    { hskLevel: 2, character: '门', pinyin: 'mén', meaning: 'door' },
    { hskLevel: 2, character: '男', pinyin: 'nán', meaning: 'male' },
    { hskLevel: 2, character: '您', pinyin: 'nín', meaning: 'you (polite)' },
    { hskLevel: 2, character: '牛奶', pinyin: 'niúnǎi', meaning: 'milk' },
    { hskLevel: 2, character: '女', pinyin: 'nǚ', meaning: 'female' },
    { hskLevel: 2, character: '旁边', pinyin: 'pángbiān', meaning: 'side' },
    { hskLevel: 2, character: '跑步', pinyin: 'pǎobù', meaning: 'to run/jog' },
    { hskLevel: 2, character: '便宜', pinyin: 'piányi', meaning: 'cheap' },
    { hskLevel: 2, character: '票', pinyin: 'piào', meaning: 'ticket' },
    { hskLevel: 2, character: '妻子', pinyin: 'qīzi', meaning: 'wife' },
    { hskLevel: 2, character: '起床', pinyin: 'qǐchuáng', meaning: 'to get up' },
    { hskLevel: 2, character: '千', pinyin: 'qiān', meaning: 'thousand' },
    { hskLevel: 2, character: '铅笔', pinyin: 'qiānbǐ', meaning: 'pencil' },
    { hskLevel: 2, character: '晴', pinyin: 'qíng', meaning: 'sunny' },
    { hskLevel: 2, character: '去年', pinyin: 'qùnián', meaning: 'last year' },
    { hskLevel: 2, character: '让', pinyin: 'ràng', meaning: 'to let/allow' },
    { hskLevel: 2, character: '日', pinyin: 'rì', meaning: 'day/sun' },
    { hskLevel: 2, character: '上班', pinyin: 'shàngbān', meaning: 'to go to work' },
    { hskLevel: 2, character: '身体', pinyin: 'shēntǐ', meaning: 'body/health' },
    { hskLevel: 2, character: '生病', pinyin: 'shēngbìng', meaning: 'to get sick' },
    { hskLevel: 2, character: '生日', pinyin: 'shēngrì', meaning: 'birthday' },
    { hskLevel: 2, character: '时间', pinyin: 'shíjiān', meaning: 'time' },
    { hskLevel: 2, character: '事情', pinyin: 'shìqing', meaning: 'matter/thing' },
    { hskLevel: 2, character: '手表', pinyin: 'shǒubiǎo', meaning: 'wristwatch' },
    { hskLevel: 2, character: '手机', pinyin: 'shǒujī', meaning: 'cellphone' },
    { hskLevel: 2, character: '送', pinyin: 'sòng', meaning: 'to deliver/give' },
    { hskLevel: 2, character: '虽然', pinyin: 'suīrán', meaning: 'although' },
    { hskLevel: 2, character: '但是', pinyin: 'dànshì', meaning: 'but' }
];

const hsk3Vocab = [
    { hskLevel: 3, character: '阿姨', pinyin: 'āyí', meaning: 'aunt' },
    { hskLevel: 3, character: '啊', pinyin: 'a', meaning: 'ah (particle)' },
    { hskLevel: 3, character: '矮', pinyin: 'ǎi', meaning: 'short (height)' },
    { hskLevel: 3, character: '爱好', pinyin: 'àihào', meaning: 'hobby' },
    { hskLevel: 3, character: '安静', pinyin: 'ānjìng', meaning: 'quiet' },
    { hskLevel: 3, character: '把', pinyin: 'bǎ', meaning: 'measure word / particle' },
    { hskLevel: 3, character: '搬', pinyin: 'bān', meaning: 'to move' },
    { hskLevel: 3, character: '班', pinyin: 'bān', meaning: 'class' },
    { hskLevel: 3, character: '半', pinyin: 'bàn', meaning: 'half' },
    { hskLevel: 3, character: '办法', pinyin: 'bànfǎ', meaning: 'method, way' },
    { hskLevel: 3, character: '办公室', pinyin: 'bàngōngshì', meaning: 'office' },
    { hskLevel: 3, character: '帮忙', pinyin: 'bāngmáng', meaning: 'to help' },
    { hskLevel: 3, character: '包', pinyin: 'bāo', meaning: 'bag' },
    { hskLevel: 3, character: '饱', pinyin: 'bǎo', meaning: 'full (eating)' },
    { hskLevel: 3, character: '北方', pinyin: 'běifāng', meaning: 'north' },
    { hskLevel: 3, character: '被', pinyin: 'bèi', meaning: 'by (passive particle)' },
    { hskLevel: 3, character: '鼻子', pinyin: 'bízi', meaning: 'nose' },
    { hskLevel: 3, character: '比较', pinyin: 'bǐjiào', meaning: 'relatively/to compare' },
    { hskLevel: 3, character: '比赛', pinyin: 'bǐsài', meaning: 'match/competition' },
    { hskLevel: 3, character: '笔记本', pinyin: 'bǐjìběn', meaning: 'notebook/laptop' },
    { hskLevel: 3, character: '必须', pinyin: 'bìxū', meaning: 'must' },
    { hskLevel: 3, character: '变化', pinyin: 'biànhuà', meaning: 'change' },
    { hskLevel: 3, character: '别人', pinyin: 'biéren', meaning: 'others, other people' },
    { hskLevel: 3, character: '冰箱', pinyin: 'bīngxiāng', meaning: 'refrigerator' },
    { hskLevel: 3, character: '不但...而且', pinyin: 'búdàn...érqiě', meaning: 'not only... but also' },
    { hskLevel: 3, character: '菜单', pinyin: 'càidān', meaning: 'menu' },
    { hskLevel: 3, character: '参加', pinyin: 'cānjiā', meaning: 'to participate' },
    { hskLevel: 3, character: '草', pinyin: 'cǎo', meaning: 'grass' },
    { hskLevel: 3, character: '层', pinyin: 'céng', meaning: 'layer, story/floor' },
    { hskLevel: 3, character: '差', pinyin: 'chà', meaning: 'poor, to lack' },
    { hskLevel: 3, character: '超市', pinyin: 'chāoshì', meaning: 'supermarket' },
    { hskLevel: 3, character: '衬衫', pinyin: 'chènshān', meaning: 'shirt' },
    { hskLevel: 3, character: '成绩', pinyin: 'chéngjì', meaning: 'grade, achievement' },
    { hskLevel: 3, character: '城市', pinyin: 'chéngshì', meaning: 'city' },
    { hskLevel: 3, character: '迟到', pinyin: 'chídào', meaning: 'to arrive late' },
    { hskLevel: 3, character: '出现', pinyin: 'chūxiàn', meaning: 'to appear' },
    { hskLevel: 3, character: '除了', pinyin: 'chúle', meaning: 'except, besides' },
    { hskLevel: 3, character: '船', pinyin: 'chuán', meaning: 'boat, ship' },
    { hskLevel: 3, character: '春', pinyin: 'chūn', meaning: 'spring' },
    { hskLevel: 3, character: '词典', pinyin: 'cídiǎn', meaning: 'dictionary' },
    { hskLevel: 3, character: '聪明', pinyin: 'cōngming', meaning: 'smart' },
    { hskLevel: 3, character: '打扫', pinyin: 'dǎsǎo', meaning: 'to clean' },
    { hskLevel: 3, character: '打算', pinyin: 'dǎsuàn', meaning: 'to plan' },
    { hskLevel: 3, character: '带', pinyin: 'dài', meaning: 'to bring' },
    { hskLevel: 3, character: '担心', pinyin: 'dānxīn', meaning: 'to worry' },
    { hskLevel: 3, character: '蛋糕', pinyin: 'dàngāo', meaning: 'cake' },
    { hskLevel: 3, character: '当然', pinyin: 'dāngrán', meaning: 'of course' },
    { hskLevel: 3, character: '地', pinyin: 'de', meaning: 'particle (adverbial)' },
    { hskLevel: 3, character: '灯', pinyin: 'dēng', meaning: 'lamp, light' },
    { hskLevel: 3, character: '地方', pinyin: 'dìfang', meaning: 'place' },
    { hskLevel: 3, character: '地铁', pinyin: 'dìtiě', meaning: 'subway' },
    { hskLevel: 3, character: '地图', pinyin: 'dìtú', meaning: 'map' },
    { hskLevel: 3, character: '电梯', pinyin: 'diàntī', meaning: 'elevator' },
    { hskLevel: 3, character: '电子邮件', pinyin: 'diànzǐ yóujiàn', meaning: 'email' },
    { hskLevel: 3, character: '东', pinyin: 'dōng', meaning: 'east' },
    { hskLevel: 3, character: '冬', pinyin: 'dōng', meaning: 'winter' },
    { hskLevel: 3, character: '动物', pinyin: 'dòngwù', meaning: 'animal' },
    { hskLevel: 3, character: '短', pinyin: 'duǎn', meaning: 'short (length)' },
    { hskLevel: 3, character: '段', pinyin: 'duàn', meaning: 'section, paragraph' },
    { hskLevel: 3, character: '锻炼', pinyin: 'duànliàn', meaning: 'to exercise' },
    { hskLevel: 3, character: '多么', pinyin: 'duōme', meaning: 'how (wonderful, etc)' },
    { hskLevel: 3, character: '饿', pinyin: 'è', meaning: 'hungry' },
    { hskLevel: 3, character: '耳朵', pinyin: 'ěrduo', meaning: 'ear' },
    { hskLevel: 3, character: '发烧', pinyin: 'fāshāo', meaning: 'to have a fever' },
    { hskLevel: 3, character: '发现', pinyin: 'fāxiàn', meaning: 'to discover' },
    { hskLevel: 3, character: '方便', pinyin: 'fāngbiàn', meaning: 'convenient' },
    { hskLevel: 3, character: '放', pinyin: 'fàng', meaning: 'to put/place' },
    { hskLevel: 3, character: '放心', pinyin: 'fàngxīn', meaning: 'to feel relieved' },
    { hskLevel: 3, character: '分', pinyin: 'fēn', meaning: 'to divide, minute/cent' },
    { hskLevel: 3, character: '附近', pinyin: 'fùjìn', meaning: 'nearby' },
    { hskLevel: 3, character: '复习', pinyin: 'fùxí', meaning: 'to review' },
    { hskLevel: 3, character: '干净', pinyin: 'gānjìng', meaning: 'clean' },
    { hskLevel: 3, character: '感冒', pinyin: 'gǎnmào', meaning: 'to catch a cold' },
    { hskLevel: 3, character: '感兴趣', pinyin: 'gǎn xìngqù', meaning: 'to be interested' },
    { hskLevel: 3, character: '刚才', pinyin: 'gāngcái', meaning: 'just now' },
    { hskLevel: 3, character: '个子', pinyin: 'gèzi', meaning: 'height, stature' },
    { hskLevel: 3, character: '根据', pinyin: 'gēnjù', meaning: 'according to' },
    { hskLevel: 3, character: '跟', pinyin: 'gēn', meaning: 'with, to follow' },
    { hskLevel: 3, character: '更', pinyin: 'gèng', meaning: 'more, even more' },
    { hskLevel: 3, character: '公园', pinyin: 'gōngyuán', meaning: 'park' },
    { hskLevel: 3, character: '故事', pinyin: 'gùshi', meaning: 'story' },
    { hskLevel: 3, character: '刮风', pinyin: 'guā fēng', meaning: 'windy' },
    { hskLevel: 3, character: '关', pinyin: 'guān', meaning: 'to close' },
    { hskLevel: 3, character: '关系', pinyin: 'guānxi', meaning: 'relationship' },
    { hskLevel: 3, character: '关心', pinyin: 'guānxīn', meaning: 'to care about' },
    { hskLevel: 3, character: '关于', pinyin: 'guānyú', meaning: 'about, concerning' },
    { hskLevel: 3, character: '国家', pinyin: 'guójiā', meaning: 'country' },
    { hskLevel: 3, character: '过', pinyin: 'guò', meaning: 'to cross, to pass (time)' },
    { hskLevel: 3, character: '过去', pinyin: 'guòqù', meaning: 'in the past' },
    { hskLevel: 3, character: '还是', pinyin: 'háishi', meaning: 'or (in a question)' },
    { hskLevel: 3, character: '害怕', pinyin: 'hàipà', meaning: 'to be afraid' },
    { hskLevel: 3, character: '航班', pinyin: 'hángbān', meaning: 'flight' },
    { hskLevel: 3, character: '黑板', pinyin: 'hēibǎn', meaning: 'blackboard' },
    { hskLevel: 3, character: '后来', pinyin: 'hòulái', meaning: 'later, afterwards' },
    { hskLevel: 3, character: '护照', pinyin: 'hùzhào', meaning: 'passport' },
    { hskLevel: 3, character: '花', pinyin: 'huā', meaning: 'flower / to spend' },
    { hskLevel: 3, character: '画', pinyin: 'huà', meaning: 'to draw, painting' },
    { hskLevel: 3, character: '坏', pinyin: 'huài', meaning: 'bad, broken' },
    { hskLevel: 3, character: '环境', pinyin: 'huánjìng', meaning: 'environment' },
    { hskLevel: 3, character: '换', pinyin: 'huàn', meaning: 'to exchange/change' },
];

const grammarRules = [
    {
        hskLevel: 1,
        title: 'Basic Sentence Structure (S-V-O)',
        explanation: 'The most basic sentence structure in Chinese is Subject + Verb + Object.',
        example: '我喝水|wǒ hē shuǐ|I drink water'
    },
    {
        hskLevel: 1,
        title: 'Questions with 吗 (ma)',
        explanation: 'Adding 吗 at the end of a statement turns it into a yes/no question.',
        example: '你好吗？|nǐ hǎo ma?|How are you? (Are you good?)'
    },
    {
        hskLevel: 1,
        title: 'Questions with 呢 (ne)',
        explanation: '呢 is used for bounce-back questions like "and you?".',
        example: '我很好。你呢？|wǒ hěn hǎo. nǐ ne?|I am very good. And you?'
    },
    {
        hskLevel: 1,
        title: 'The Possessive Particle 的 (de)',
        explanation: '的 is placed between the possessor and the possessed object to show ownership, like \'_s\' in English.',
        example: '我的书|wǒ de shū|My book'
    },
    {
        hskLevel: 1,
        title: 'Negation with 不 (bù)',
        explanation: '不 is used to negate actions in the present or future, or habitual actions.',
        example: '我不吃肉|wǒ bù chī ròu|I don\'t eat meat'
    },
    {
        hskLevel: 1,
        title: 'Negation with 没 (méi)',
        explanation: '没 or 没有 is used to negate actions in the past, or to indicate you don\'t have something.',
        example: '我没去中国|wǒ méi qù zhōngguó|I didn\'t go to China'
    },
    {
        hskLevel: 1,
        title: 'Adverbs of Degree 很 (hěn)',
        explanation: '很 is usually placed before adjectives. It often just links nouns to adjectives rather than meaning "very".',
        example: '他很高|tā hěn gāo|He is tall'
    },
    {
        hskLevel: 1,
        title: 'Expressing "Too" with 太...了 (tài...le)',
        explanation: '太 + Adj + 了 is used to express that something is "too" or "excessively" a certain way.',
        example: '太好了！|tài hǎo le!|That\'s great!'
    },
    {
        hskLevel: 1,
        title: 'Location with 在 (zài)',
        explanation: '在 is used as a preposition indicating location, equivalent to in, at, or on.',
        example: '我在家|wǒ zài jiā|I am at home'
    },
    {
        hskLevel: 1,
        title: 'Expressing Ability with 会 (huì)',
        explanation: '会 is used to express an acquired skill or ability.',
        example: '我会说汉语|wǒ huì shuō hànyǔ|I can speak Chinese'
    },
    {
        hskLevel: 1,
        title: 'Conjunction 和 (hé)',
        explanation: '和 is used to link nouns or noun phrases together. It cannot link verbs or sentences.',
        example: '我和你|wǒ hé nǐ|Me and you'
    },
    {
        hskLevel: 2,
        title: 'Comparisons with 比 (bǐ)',
        explanation: 'To compare two things, use the structure A + 比 + B + Adjective.',
        example: '他比我高|tā bǐ wǒ gāo|He is taller than me'
    },
    {
        hskLevel: 2,
        title: 'Past experience with 过 (guo)',
        explanation: 'Placing 过 after the verb means you have experienced that action in the past.',
        example: '我去过中国|wǒ qù guo zhōngguó|I have been to China'
    },
    {
        hskLevel: 2,
        title: 'Change of State 了 (le)',
        explanation: '了 at the end of a sentence can indicate a change of state or a new situation.',
        example: '下雨了|xià yǔ le|It is raining (now, and it wasn\'t before)'
    },
    {
        hskLevel: 2,
        title: 'Suggestions with 吧 (ba)',
        explanation: 'Adding 吧 to the end of a sentence softens the tone and turns it into a suggestion.',
        example: '我们走吧|wǒmen zǒu ba|Let\'s go'
    },
    {
        hskLevel: 2,
        title: 'Because... therefore... 因为...所以...',
        explanation: 'This pattern is used to explicitly state cause and effect.',
        example: '因为下雨，所以我不去|yīnwèi xià yǔ, suǒyǐ wǒ bù qù|Because it is raining, therefore I won\'t go'
    },
    {
        hskLevel: 2,
        title: 'Although... but... 虽然...但是...',
        explanation: 'This pattern links two contrasting clauses.',
        example: '虽然很冷，但是我很高兴|suīrán hěn lěng, dànshì wǒ hěn gāoxìng|Although it is very cold, but I am very happy'
    },
    {
        hskLevel: 2,
        title: 'Ongoing Actions 正在 (zhèngzài)',
        explanation: '正在 + Verb (+ 呢) indicates an action is currently in progress.',
        example: '他正在看书呢|tā zhèngzài kàn shū ne|He is reading a book right now'
    },
    {
        hskLevel: 2,
        title: 'Distance with 离 (lí)',
        explanation: 'A 离 B indicates the distance between A and B.',
        example: '我家离学校很近|wǒ jiā lí xuéxiào hěn jìn|My home is very close to the school'
    },
    {
        hskLevel: 3,
        title: 'The 把 (bǎ) Sentence',
        explanation: 'Used to emphasize the result or influence of an action on an object. S + 把 + O + V + Result.',
        example: '他把书放在桌子上|tā bǎ shū fàng zài zhuōzi shàng|He put the book on the table'
    },
    {
        hskLevel: 3,
        title: 'Passive Voice with 被 (bèi)',
        explanation: 'Used for passive sentences. O + 被 + (S) + V + Result.',
        example: '我的苹果被吃掉了|wǒ de píngguǒ bèi chī diào le|My apple was eaten'
    },
    {
        hskLevel: 3,
        title: 'Not Only... But Also 不但...而且 (búdàn...érqiě)',
        explanation: 'Links two statements emphasizing that both are true, often escalating in degree.',
        example: '他不但聪明，而且很努力|tā búdàn cōngming, érqiě hěn nǔlì|He is not only smart, but also very hardworking'
    },
    {
        hskLevel: 3,
        title: 'Showing State with 着 (zhe)',
        explanation: 'Indicates the ongoing state of an action, like wearing clothes or a door being open.',
        example: '门开着呢|mén kāi zhe ne|The door is open'
    },
    {
        hskLevel: 3,
        title: 'If... Then 如果...就 (rúguǒ...jiù)',
        explanation: 'Used to express conditionals.',
        example: '如果明天下雨，我就不去|rúguǒ míngtiān xià yǔ, wǒ jiù bú qù|If it rains tomorrow, then I won\'t go'
    },
    {
        hskLevel: 3,
        title: 'Except for 除了...以外 (chúle...yǐwài)',
        explanation: 'Expresses "except for" or "besides". Can be followed by 都 (all) or 也/还 (also).',
        example: '除了他，大家都来了|chúle tā, dàjiā dōu lái le|Except for him, everyone came'
    },
    {
        hskLevel: 3,
        title: 'Adverbial Modifier 地 (de)',
        explanation: 'Used to turn an adjective into an adverb, modifying the verb that follows it (-ly ending).',
        example: '他高兴地跑了|tā gāoxìng de pǎo le|He ran away happily'
    },
    {
        hskLevel: 3,
        title: 'Directional Complements 过来/过去 (guòlái/guòqu)',
        explanation: 'Added after verbs to show the direction of an action towards (lái) or away from (qu) the speaker.',
        example: '你过来一下|nǐ guòlái yíxià|Come over here for a second'
    }
];

const dailySentences = [
    { character: '千里之行，始于足下', pinyin: 'qiān lǐ zhī xíng, shǐ yú zú xià', meaning: 'A journey of a thousand miles begins with a single step.' },
    { character: '好好学习，天天向上', pinyin: 'hǎo hǎo xué xí, tiān tiān xiàng shàng', meaning: 'Study hard and make progress every day.' },
    { character: '万事开头难', pinyin: 'wàn shì kāi tóu nán', meaning: 'All things are difficult before they are easy.' }
];

const cultureTips = [
    { title: 'Numbers and Superstition', content: 'In China, the number 8 is considered very lucky because it sounds similar to 发 (fā), which means wealth or prosperity. Conversely, the number 4 is unlucky as it sounds like death (sǐ).' },
    { title: 'Chopstick Etiquette', content: 'Never stick your chopsticks vertically into a bowl of rice. This resembles incense burned for the dead and is considered very disrespectful.' },
    { title: 'The Concept of "Face" (Mianzi)', content: 'Face is a core concept in Chinese social interactions. It refers to prestige, dignity, and reputation. Giving face (complimenting) and saving face (avoiding public embarrassment) are crucial.' }
];

async function main() {
    console.log('Start seeding...')

    // Clear old data
    await prisma.vocabulary.deleteMany()
    await prisma.grammarRule.deleteMany()
    await prisma.dailySentence.deleteMany()
    await prisma.cultureTip.deleteMany()
    // Reset UserStats during reseed 
    await prisma.userStats.deleteMany()

    for (const v of hsk1Vocab) {
        await prisma.vocabulary.create({ data: v })
    }
    for (const v of hsk2Vocab) {
        await prisma.vocabulary.create({ data: v })
    }
    for (const v of hsk3Vocab) {
        await prisma.vocabulary.create({ data: v })
    }

    for (const g of grammarRules) {
        await prisma.grammarRule.create({ data: g })
    }

    for (const s of dailySentences) {
        await prisma.dailySentence.create({ data: s })
    }

    for (const c of cultureTips) {
        await prisma.cultureTip.create({ data: c })
    }

    console.log('Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
