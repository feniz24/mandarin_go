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
    { character: '学而不思则罔，思而不学则殆', pinyin: 'xué ér bù sī zé wǎng, sī ér bù xué zé dài', meaning: 'Learning without thought is labor lost; thought without learning is perilous.' },
    { character: '三人行，必有我师焉', pinyin: 'sān rén xíng, bì yǒu wǒ shī yān', meaning: 'Among any three people walking, I will find something to learn for sure.' },
    { character: '机不可失，时不再来', pinyin: 'jī bù kě shī, shí bú zài lái', meaning: 'Opportunity knocks but once.' },
    { character: '一寸光阴一寸金', pinyin: 'yí cùn guāng yīn yí cùn jīn', meaning: 'An inch of time is an inch of gold.' },
    { character: '读万卷书，行万里路', pinyin: 'dú wàn juǎn shū, xíng wàn lǐ lù', meaning: 'Read ten thousand books, travel ten thousand miles.' },
    { character: '冰冻三尺，非一日之寒', pinyin: 'bīng dòng sān chǐ, fēi yī rì zhī hán', meaning: 'It takes more than one cold day for a river to freeze three feet deep (Rome wasn\'t built in a day).' },
    { character: '不入虎穴，焉得虎子', pinyin: 'bù rù hǔ xué, yān dé hǔ zi', meaning: 'Nothing ventured, nothing gained.' },
    { character: '授人以鱼不如授人以渔', pinyin: 'shòu rén yǐ yú bù rú shòu rén yǐ yú', meaning: 'Give a man a fish and you feed him for a day; teach a man to fish and you feed him for a lifetime.' },
    { character: '吃一堑，长一智', pinyin: 'chī yī qiàn, zhǎng yī zhì', meaning: 'A fall into the pit, a gain in your wit.' },
    { character: '路遥知马力，日久见人心', pinyin: 'lù yáo zhī mǎ lì, rì jiǔ jiàn rén xīn', meaning: 'Distance tests a horse\'s strength, time reveals a person\'s heart.' },
    { character: '己所不欲，勿施于人', pinyin: 'jǐ suǒ bú yù, wù shī yú rén', meaning: 'Do not do to others what you do not want done to yourself.' },
    { character: '百闻不如一见', pinyin: 'bǎi wén bù rú yī jiàn', meaning: 'Seeing is believing.' },
    { character: '知足常乐', pinyin: 'zhī zú cháng lè', meaning: 'Contentment brings happiness.' },
    { character: '岁月如梭', pinyin: 'suì yuè rú suō', meaning: 'Time flies like a shuttle.' },
    { character: '滴水穿石', pinyin: 'dī shuǐ chuān shí', meaning: 'Dripping water hollows out stone.' },
    { character: '真金不怕火炼', pinyin: 'zhēn jīn bú pà huǒ liàn', meaning: 'True gold fears no fire (A person of integrity can stand severe tests).' },
    { character: '谋事在人，成事在天', pinyin: 'móu shì zài rén, chéng shì zài tiān', meaning: 'Man proposes, God disposes.' },
    { character: '近朱者赤，近墨者黑', pinyin: 'jìn zhū zhě chì, jìn mò zhě hēi', meaning: 'You are influenced by who you associate with.' },
    { character: '良药苦口', pinyin: 'liáng yào kǔ kǒu', meaning: 'Good medicine tastes bitter.' },
    { character: '有理走遍天下', pinyin: 'yǒu lǐ zǒu biàn tiān xià', meaning: 'With reason, one can travel the world.' },
    { character: '活到老，学到老', pinyin: 'huó dào lǎo, xué dào lǎo', meaning: 'Live and learn.' },
    { character: '早起的鸟儿有虫吃', pinyin: 'zǎo qǐ de niǎo er yǒu chóng chī', meaning: 'The early bird catches the worm.' },
    { character: '失败乃成功之母', pinyin: 'shī bài nǎi chéng gōng zhī mǔ', meaning: 'Failure is the mother of success.' },
    { character: '一言既出，驷马难追', pinyin: 'yì yán jì chū, sì mǎ nán zhuī', meaning: 'A word spoken cannot be recalled even by a team of four horses.' },
    { character: '万事如意', pinyin: 'wàn shì rú yì', meaning: 'May all your wishes come true.' },
    { character: '步步高升', pinyin: 'bù bù gāo shēng', meaning: 'Promoted to a higher position step by step.' },
    { character: '心想事成', pinyin: 'xīn xiǎng shì chéng', meaning: 'May all your wishes come true.' },
    { character: '金玉满堂', pinyin: 'jīn yù mǎn táng', meaning: 'Abundant wealth or knowledge.' },
    { character: '健康长寿', pinyin: 'jiàn kāng cháng shòu', meaning: 'Good health and long life.' },
    { character: '岁岁平安', pinyin: 'suì suì píng ān', meaning: 'Peace all year round.' },
    { character: '大吉大利', pinyin: 'dà jí dà lì', meaning: 'Great luck and great profit.' },
    { character: '笑口常开', pinyin: 'xiào kǒu cháng kāi', meaning: 'Smiling all the time.' },
    { character: '恭喜发财', pinyin: 'gōng xǐ fā cái', meaning: 'Wishing you prosperity and wealth.' },
    { character: '一帆风顺', pinyin: 'yì fān fēng shùn', meaning: 'Smooth sailing.' },
    { character: '五福临门', pinyin: 'wǔ fú lín mén', meaning: 'May the five blessings come to your home.' },
    { character: '四季平安', pinyin: 'sì jì píng ān', meaning: 'Peace through all four seasons.' },
    { character: '风调雨顺', pinyin: 'fēng tiáo yǔ shùn', meaning: 'Favorable weather.' },
    { character: '国泰民安', pinyin: 'guó tài mín ān', meaning: 'The country prospers and the people are at peace.' },
    { character: '和气生财', pinyin: 'hé qì shēng cái', meaning: 'Harmony brings wealth.' },
    { character: '家和万事兴', pinyin: 'jiā hé wàn shì xīng', meaning: 'Harmony in the family leads to prosperity in all endeavors.' },
    { character: '身体健康', pinyin: 'shēn tǐ jiàn kāng', meaning: 'Wishing you good health.' },
    { character: '工作顺利', pinyin: 'gōng zuò shùn lì', meaning: 'Wishing you success in your work.' },
    { character: '学习进步', pinyin: 'xué xí jìn bù', meaning: 'Making progress in studies.' },
    { character: '天天开心', pinyin: 'tiān tiān kāi xīn', meaning: 'Happy every day.' },
    { character: '美梦成真', pinyin: 'měi mèng chéng zhēn', meaning: 'May your dreams come true.' },
    { character: '花开富贵', pinyin: 'huā kāi fù guì', meaning: 'Blooming flowers bring wealth.' },
    { character: '竹报平安', pinyin: 'zhú bào píng ān', meaning: 'Bamboo reports peace.' },
    { character: '财源广进', pinyin: 'cái yuán guǎng jìn', meaning: 'Wealth comes from all directions.' },
    { character: '生意兴隆', pinyin: 'shēng yì xīng lóng', meaning: 'Thriving business.' },
    { character: '百年好合', pinyin: 'bǎi nián hǎo hé', meaning: 'A harmonious union lasting a hundred years.' }
];

const cultureTips = [
    { title: 'The Chinese Zodiac', content: 'The Chinese Zodiac, known as Sheng Xiao, is based on a twelve-year cycle, with each year in that cycle related to an animal sign. These signs are the rat, ox, tiger, rabbit, dragon, snake, horse, sheep, monkey, rooster, dog, and pig.' },
    { title: 'Tea Culture', content: 'Tea is deeply ingrained in the history and culture of China. It is considered one of the seven daily necessities and is often served to guests as a sign of respect. Different types of tea, like green, black, oolong, and pu-erh, have unique brewing methods and health benefits.' },
    { title: 'The Art of Calligraphy', content: 'Chinese calligraphy, or Shufa, is not just a way of writing but a highly revered art form. It requires discipline, control, and emotional expression. The four treasures of the study are the brush, ink, paper, and inkstone.' },
    { title: 'Traditional Festivals', content: 'China has many traditional festivals, the most important being the Spring Festival (Chinese New Year). Other significant festivals include the Mid-Autumn Festival, where people eat mooncakes and admire the full moon, and the Dragon Boat Festival, featuring boat races and zongzi (sticky rice dumplings).' },
    { title: 'Yin and Yang', content: 'The concept of Yin and Yang is fundamental to Chinese philosophy and medicine. It describes how seemingly opposite or contrary forces may actually be complementary, interconnected, and interdependent in the natural world (e.g., dark/light, cold/hot, passive/active).' },
    { title: 'The Importance of Harmony', content: 'Harmony (Hexie) is a central value in Chinese culture, emphasized by Confucianism. It applies to relationships within the family, society, and between humanity and nature, promoting balance and avoiding extreme conflict.' },
    { title: 'Dining Etiquette: Seating', content: 'Seating arrangements at formal Chinese banquets are highly structured. The seat of honor, known as the "shàngzuò," is usually the one facing the entrance, and is reserved for the most important guest or the oldest person present.' },
    { title: 'Guanxi (Relationships)', content: 'Guanxi refers to the complex networks of relationships and connections that facilitate business and social interactions in China. Building and maintaining strong Guanxi is essential for success and involves mutual obligations and favors.' },
    { title: 'Red Envelopes (Hongbao)', content: 'Red envelopes containing money are given during holidays (like Chinese New Year) and special occasions (weddings, graduations). The red color symbolizes good luck and wards off evil spirits.' },
    { title: 'The Color Red', content: 'In Chinese culture, red is the most auspicious color. It represents happiness, success, and good fortune. It is widely used in festivals, weddings, and celebrations.' },
    { title: 'The Meaning of Colors', content: 'While red is auspicious, other colors have specific meanings. Yellow, once reserved for the emperor, symbolizes power and royalty. White is traditionally associated with death and mourning, while black can symbolize water and the unknown.' },
    { title: 'Tai Chi and Qigong', content: 'Tai Chi and Qigong are traditional Chinese mind-body practices. They involve slow, deliberate movements, meditation, and deep breathing, aimed at cultivating the body\'s vital energy (Qi) and promoting physical and mental health.' },
    { title: 'Traditional Chinese Medicine (TCM)', content: 'TCM views the body as a complex system of interconnected parts. It uses therapies like acupuncture, herbal medicine, dietary therapy, and massage (Tui Na) to restore balance and treat ailments.' },
    { title: 'The Four Great Inventions', content: 'Ancient China is credited with four great inventions that profoundly impacted the world: the compass, gunpowder, papermaking, and printing. These inventions revolutionized navigation, warfare, and the spread of knowledge.' },
    { title: 'Confucianism', content: 'Confucianism, founded by Confucius, is an ethical and philosophical system that has shaped Chinese society for millennia. It emphasizes filial piety (respect for parents and ancestors), humaneness, ritual propriety, and social harmony.' },
    { title: 'Daoism (Taoism)', content: 'Daoism is a philosophical and religious tradition that emphasizes living in harmony with the Dao (the Way), the fundamental principle that is the source of everything. It values simplicity, naturalness, and non-action (Wu Wei).' },
    { title: 'Buddhism in China', content: 'Buddhism was introduced to China from India and significantly influenced Chinese culture, art, philosophy, and literature. Mahayana Buddhism is the dominant form, with practices emphasizing compassion and enlightenment.' },
    { title: 'The Great Wall', content: 'The Great Wall of China is a series of fortifications built over centuries to protect the Chinese Empire from invasions. It is a symbol of China\'s historical strength and architectural ingenuity.' },
    { title: 'The Silk Road', content: 'The Silk Road was a network of ancient trade routes that connected China with the Middle East and Europe. It facilitated the exchange of goods (like silk, spices, and tea), ideas, culture, and technologies.' },
    { title: 'Chinese Gardens', content: 'Traditional Chinese gardens recreate natural landscapes in miniature. They typically include irregular elements like oddly shaped rocks, winding paths, water features, and pavilions, designed to inspire contemplation and harmony.' },
    { title: 'Peking Opera', content: 'Peking Opera is a traditional form of Chinese theater combining music, vocal performance, mime, dance, and acrobatics. Elaborate costumes and distinct facial makeup (each color representing different character traits) are key features.' },
    { title: 'Dragon and Phoenix', content: 'In Chinese mythology, the Dragon represents strength, good luck, and male energy (Yang), while the Phoenix symbolizes peace, prosperity, and female energy (Yin). Together, they represent perfect balance, often used in wedding imagery.' },
    { title: 'Respect for Elders', content: 'Filial piety (xiào) is a cornerstone of Chinese ethics. Respecting and caring for one\'s parents and elders is considered a primary duty. This extends to addressing elders with respectful titles rather than their first names.' },
    { title: 'Gift Giving Etiquette', content: 'When giving or receiving a gift in China, always use both hands as a sign of respect. It is customary to decline a gift politely at first before accepting it. Avoid giving clocks, as the phrase "giving a clock" sounds like "attending a funeral."' },
    { title: 'Toasting', content: 'During a toast (Gānbēi, meaning "dry the glass"), bringing your glass lower than the other person\'s shows respect. It\'s customary to make a small speech or offer good wishes before drinking.' },
    { title: 'Regional Cuisines', content: 'China\'s vast geography has led to diverse regional cuisines. The "Eight Culinary Traditions" (e.g., Sichuan\'s spicy food, Cantonese dim sum, Shandong\'s seafood) highlight the massive variety in flavors and cooking techniques.' },
    { title: 'The Abacus', content: 'The suànpán (Chinese abacus) is an ancient calculating tool. Skilled users can perform complex arithmetic operations incredibly quickly. It was widely used long before the invention of modern calculators.' },
    { title: 'Jade', content: 'Jade (yù) has been highly prized in China for thousands of years. It symbolizes purity, moral integrity, beauty, and grace. It is often carved into intricate ornaments and jewelry.' },
    { title: 'Traditional Instruments', content: 'China has a rich history of distinctive musical instruments, such as the Guzheng (a plucked zither), the Erhu (a two-stringed bowed instrument), and the Pipa (a pear-shaped lute), each producing unique and evocative sounds.' },
    { title: 'Calligraphy Styles', content: 'Chinese calligraphy has evolved over centuries, resulting in several distinct script styles (e.g., Seal script, Clerical script, Regular script, Running script, and Cursive script), each demanding different techniques and aesthetics.' },
    { title: 'Martial Arts (Wushu)', content: 'Chinese martial arts, often referred to globally as Kung Fu or Wushu, encompass hundreds of fighting styles developed over centuries. They promote physical fitness, mental discipline, and self-defense.' },
    { title: 'Acupuncture', content: 'Acupuncture is a key component of Traditional Chinese Medicine involving the insertion of thin needles into specific points on the body to stimulate energy flow (Qi) and provide therapeutic benefits.' },
    { title: 'Feng Shui', content: 'Feng Shui is the ancient practice of arranging the physical environment to balance the flow of energy (Qi). It aims to harmonize individuals with their surroundings, promoting health, wealth, and good fortune.' },
    { title: 'Calligraphy and Painting', content: 'In traditional Chinese art, calligraphy and painting are intimately connected, often using the same brush and ink techniques. They reflect the artist\'s character, emotion, and philosophical view of nature.' },
    { title: 'The Moon Festival', content: 'The Mid-Autumn Festival (Moon Festival) celebrates the harvest. Families gather to eat mooncakes, light lanterns, and appreciate the bright full moon, a symbol of reunion and wholeness.' },
    { title: 'Dragon Boat Festival', content: 'Celebrated on the 5th day of the 5th lunar month, this festival commemorates the ancient poet Qu Yuan. Activities include dragon boat racing and eating Zongzi (sticky rice wrapped in bamboo leaves).' },
    { title: 'Qingming Festival', content: 'Also immigrant Day, Qingming is a time for Chinese people to visit the graves of their ancestors, clean the tombs, and make offerings of food, tea, and joss paper to honor the deceased.' },
    { title: 'Lantern Festival', content: 'Marking the end of the Chinese New Year celebrations, the Lantern Festival involves lighting and admiring elaborate lanterns, solving riddles written on them, and eating Tangyuan (sweet rice balls).' },
    { title: 'Double Ninth Festival', content: 'Held on the 9th day of the 9th lunar month, the Double Ninth Festival (Chongyang Festival) traditionally involves activities like climbing mountains, drinking chrysanthemum wine, and honoring the elderly.' },
    { title: 'The Chinese Calendar', content: 'The traditional Chinese calendar is lunisolar, incorporating elements of both a lunar calendar (tracking the moon\'s phases) and a solar calendar (tracking the sun\'s position). It determines the dates of traditional festivals.' },
    { title: 'Go (Weiqi)', content: 'Go, known as Weiqi in China, is an ancient abstract strategy board game. Two players aim to surround more territory than their opponent using black and white stones. It demands deep strategic thinking.' },
    { title: 'Chinese Chess (Xiangqi)', content: 'Xiangqi is a popular strategy board game in China, representing a battle between two armies. The objective is to capture the opponent\'s general (king). It features unique pieces like cannons and chariots.' },
    { title: 'Mahjong', content: 'Mahjong is a tile-based game developed in China in the 19th century. Played usually by four people, it involves skill, strategy, calculation, and a degree of chance.' },
    { title: 'Kite Flying', content: 'Kite flying has a long history in China, originating over two thousand years ago. Kites were initially used for military communication but later evolved into a popular recreational and artistic activity, especially in spring.' },
    { title: 'Paper Cutting (Jianzhi)', content: 'Chinese paper cutting is a traditional folk art. Intricate designs are cut from red paper using scissors or knives. The artworks are often used as decorations during festivals, symbolizing luck and happiness.' },
    { title: 'Chinese Knots', content: 'Chinese knotting is a decorative handicraft using a single red cord tied into complex, symmetrical patterns. Each knot has a specific meaning, often representing good luck, prosperity, or longevity.' },
    { title: 'Shadow Puppetry', content: 'Shadow puppetry is an ancient storytelling art form using flat, articulated figures pressed against a translucent screen illuminated from behind. It combines visual art, music, and narrative.' },
    { title: 'Silk Making', content: 'China is the birthplace of silk. The intricate process of cultivating silkworms, harvesting their cocoons, spinning the thread, and weaving the fabric has been a closely guarded secret and a cornerstone of Chinese culture for millennia.' },
    { title: 'Porcelain', content: 'Chinese porcelain (often simply called "china") is renowned worldwide for its fine quality, translucence, and exquisite artistry. The blue-and-white porcelain of the Ming dynasty is particularly famous.' },
    { title: 'The Giant Panda', content: 'The Giant Panda is considered a national treasure in China. Beyond their endearing appearance, they embody the philosophical concept of Yin and Yang due to their black and white coloration, representing balance and harmony.' }
];

const stories = [
    // --- HSK 1 STORIES ---
    {
        hskLevel: 1,
        title: '我的家人 (My Family)',
        contentHanzi: '我家有五个人。爸爸、妈妈、哥哥、我和妹妹。我们都爱看书。爸爸是医生，妈妈是老师。',
        contentPinyin: 'Wǒ jiā yǒu wǔ gè rén. Bàba, māma, gēge, wǒ hé mèimei. Wǒmen dōu ài kàn shū. Bàba shì yīshēng, māma shì lǎoshī.',
        translation: 'There are five people in my family. Dad, mom, older brother, me, and younger sister. We all love reading books. Dad is a doctor, mom is a teacher.'
    },
    {
        hskLevel: 1,
        title: '买水果 (Buying Fruit)',
        contentHanzi: '今天我去商店买水果。苹果很便宜，块钱一个。我买了十个苹果。我也买了一些水。',
        contentPinyin: 'Jīntiān wǒ qù shāngdiàn mǎi shuǐguǒ. Píngguǒ hěn piányi, kuài qián yī gè. Wǒ mǎi le shí gè píngguǒ. Wǒ yě mǎi le yìxiē shuǐ.',
        translation: 'Today I went to the store to buy fruit. Apples are cheap, one kuai each. I bought ten apples. I also bought some water.'
    },
    {
        hskLevel: 1,
        title: '好朋友 (Good Friends)',
        contentHanzi: '我的好朋友叫小明。他今天不高兴。我请他吃苹果和喝茶。现在他很高兴。我们一起学汉语。',
        contentPinyin: 'Wǒ de hǎo péngyou jiào Xiǎomíng. Tā jīntiān bù gāoxìng. Wǒ qǐng tā chī píngguǒ hé hē chá. Xiànzài tā hěn gāoxìng. Wǒmen yìqǐ xué Hànyǔ.',
        translation: 'My good friend is Xiao Ming. He is not happy today. I treated him to an apple and tea. Now he is very happy. We study Chinese together.'
    },
    {
        hskLevel: 1,
        title: '看电影 (Watching a Movie)',
        contentHanzi: '昨天下午我和同学去看电影。那个电影很好看。看完电影，我们去饭馆吃饭。我们吃了米饭和菜。',
        contentPinyin: 'Zuótiān xiàwǔ wǒ hé tóngxué qù kàn diànyǐng. Nàgè diànyǐng hěn hǎokàn. Kàn wán diànyǐng, wǒmen qù fànguǎn chīfàn. Wǒmen chī le mǐfàn hé cài.',
        translation: 'Yesterday afternoon my classmate and I went to watch a movie. That movie was very good. After the movie, we went to a restaurant to eat. We ate rice and dishes.'
    },
    {
        hskLevel: 1,
        title: '我的猫 (My Cat)',
        contentHanzi: '我有一只小猫，它的名字叫小白。小白很漂亮。它喜欢吃鱼，不喜欢喝水。它在桌子下面睡觉。',
        contentPinyin: 'Wǒ yǒu yī zhī xiǎo māo, tā de míngzi jiào Xiǎobái. Xiǎobái hěn piàoliang. Tā xǐhuan chī yú, bù xǐhuan hē shuǐ. Tā zài zài zhuōzi xiàmiàn shuìjiào.',
        translation: 'I have a little cat, its name is Xiao Bai. Xiao Bai is very pretty. It likes to eat fish, doesn\'t like to drink water. It is sleeping under the table.'
    },
    {
        hskLevel: 1,
        title: '坐火车 (Taking a Train)',
        contentHanzi: '明天我们要坐火车去北京。北京是一个大城市。我对朋友说再见。在火车上，我看见了很多人。',
        contentPinyin: 'Míngtiān wǒmen yào zuò huǒchē qù Běijīng. Běijīng shì yí gè dà chéngshì. Wǒ duì péngyǒu shuō zàijiàn. Zài huǒchē shàng, wǒ kànjiàn le hěn duō rén.',
        translation: 'Tomorrow we will take a train to Beijing. Beijing is a big city. I said goodbye to my friends. On the train, I saw many people.'
    },
    {
        hskLevel: 1,
        title: '我的狗 (My Dog)',
        contentHanzi: '我的家有一只大狗。它叫大黄。大黄很爱吃肉，每天都要吃很多东西。大黄是我的好朋友。',
        contentPinyin: 'Wǒ de jiā yǒu yī zhī dà gǒu. Tā jiào Dàhuáng. Dàhuáng hěn ài chī ròu, měitiān dōu yào chī hěn duō dōngxi. Dàhuáng shì wǒ de hǎo péngyǒu.',
        translation: 'My family has a big dog. It\'s called Da Huang. Da Huang loves to eat meat and has to eat a lot every day. Da Huang is my good friend.'
    },
    {
        hskLevel: 1,
        title: '下大雨 (Heavy Rain)',
        contentHanzi: '今天天气不好，下大雨了。我没有伞，所以不能去学校。我在家里看书，喝热茶。',
        contentPinyin: 'Jīntiān tiānqì bù hǎo, xià dà yǔ le. Wǒ méiyǒu sǎn, suǒyǐ bù néng qù xuéxiào. Wǒ zài jiālǐ kàn shū, hē rè chá.',
        translation: 'The weather is bad today, it is raining heavily. I don\'t have an umbrella, so I can\'t go to school. I am at home reading and drinking hot tea.'
    },
    {
        hskLevel: 1,
        title: '在医院 (At the Hospital)',
        contentHanzi: '李先生昨天生病了。他去了医院。医生说他太累了，需要多睡觉。医生也让他多喝水。',
        contentPinyin: 'Lǐ xiānsheng zuótiān shēngbìng le. Tā qù le yīyuàn. Yīshēng shuō tā tài lèi le, xūyào duō shuìjiào. Yīshēng yě ràng tā duō hē shuǐ.',
        translation: 'Mr. Li was sick yesterday. He went to the hospital. The doctor said he was too tired and needed to sleep more. The doctor also told him to drink more water.'
    },
    {
        hskLevel: 1,
        title: '买衣服 (Buying Clothes)',
        contentHanzi: '我很喜欢这件衣服。这件衣服多少钱？老板说五十块钱。我买了这件红衣服，非常高兴。',
        contentPinyin: 'Wǒ hěn xǐhuan zhè jiàn yīfu. Zhè jiàn yīfu duōshao qián? Lǎobǎn shuō wǔshí kuài qián. Wǒ mǎi le zhè jiàn hóng yīfu, fēicháng gāoxìng.',
        translation: 'I really like this piece of clothing. How much is it? The boss said fifty kuai. I bought this red piece of clothing and am very happy.'
    },
    {
        hskLevel: 1,
        title: '打电话 (Making a Phone Call)',
        contentHanzi: '喂，王小姐在吗？我在北京。这是我的新电话号码。下个星期，我会去你的城市看你。',
        contentPinyin: 'Wèi, Wáng xiǎojiě zài ma? Wǒ zài Běijīng. Zhè shì wǒ de xīn diànhuà hàomǎ. Xià gè xīngqī, wǒ huì qù nǐ de chéngshì kàn nǐ.',
        translation: 'Hello, is Miss Wang there? I am in Beijing. This is my new phone number. Next week, I will go to your city to see you.'
    },
    {
        hskLevel: 1,
        title: '学写字 (Learning to Write)',
        contentHanzi: '老师教我们写汉字。汉字很有意思。我会写“中国”和“朋友”。我每天都在家写字。',
        contentPinyin: 'Lǎoshī jiāo wǒmen xiě Hànzì. Hànzì hěn yǒu yìsi. Wǒ huì xiě “Zhōngguó” hé “péngyou”. Wǒ měitiān dōu zài jiā xiě zì.',
        translation: 'The teacher teaches us to write Chinese characters. Chinese characters are very interesting. I can write "China" and "friend". I write characters at home every day.'
    },
    {
        hskLevel: 1,
        title: '看电视 (Watching TV)',
        contentHanzi: '今天晚上八点，我在看电视。电视里有苹果和香蕉。我也想吃水果。于是我去买了一个大苹果。',
        contentPinyin: 'Jīntiān wǎnshang bā diǎn, wǒ zài kàn diànshì. Diànshì lǐ yǒu píngguǒ hé xiāngjiāo. Wǒ yě xiǎng chī shuǐguǒ. Yúshì wǒ qù mǎi le yí gè dà píngguǒ.',
        translation: 'At 8 PM tonight, I am watching TV. There are apples and bananas on the TV. I also want to eat fruit. So I went and bought a big apple.'
    },
    {
        hskLevel: 1,
        title: '出租车 (Taxi)',
        contentHanzi: '早上我坐出租车去火车站。出租车司机是一个好人。他和我说话，我们都很高兴。',
        contentPinyin: 'Zǎoshang wǒ zuò chūzūchē qù huǒchēzhàn. Chūzūchē sījī shì yí gè hǎo rén. Tā hé wǒ shuō huà, wǒmen dōu hěn gāoxìng.',
        translation: 'In the morning I took a taxi to the train station. The taxi driver is a good person. He talked with me, and we were both very happy.'
    },
    {
        hskLevel: 1,
        title: '好老师 (Good Teacher)',
        contentHanzi: '我们的老师很好。她教我们读汉语，也让我们多说话。大家都很喜欢她。',
        contentPinyin: 'Wǒmen de lǎoshī hěn hǎo. Tā jiāo wǒmen dú Hànyǔ, yě ràng wǒmen duō shuō huà. Dàjiā dōu hěn xǐhuan tā.',
        translation: 'Our teacher is very good. She teaches us to read Chinese and also lets us speak more. Everyone likes her very much.'
    },
    {
        hskLevel: 1,
        title: '电脑 (Computer)',
        contentHanzi: '爸爸买了一个新电脑。那个电脑真漂亮。哥哥和我都想用电脑看电影，可是只能一个人用。',
        contentPinyin: 'Bàba mǎi le yí gè xīn diànnǎo. Nàgè diànnǎo zhēn piàoliang. Gēge hé wǒ dōu xiǎng yòng diànnǎo kàn diànyǐng, kěshì zhǐ néng yí gè rén yòng.',
        translation: 'Dad bought a new computer. That computer is really beautiful. My brother and I both want to use the computer to watch movies, but only one person can use it.'
    },
    {
        hskLevel: 1,
        title: '工作 (Work)',
        contentHanzi: '先生，您在哪儿工作？我在医院工作，我是医生。医生工作多不多？很多，可是我喜欢我的工作。',
        contentPinyin: 'Xiānsheng, nín zài nǎr gōngzuò? Wǒ zài yīyuàn gōngzuò, wǒ shì yīshēng. Yīshēng gōngzuò duō bu duō? Hěn duō, kěshì wǒ xǐhuan wǒ de gōngzuò.',
        translation: 'Sir, where do you work? I work at the hospital, I am a doctor. Is the doctor\'s work a lot? A lot, but I like my work.'
    },
    {
        hskLevel: 1,
        title: '好天气 (Good Weather)',
        contentHanzi: '今天天气很好，不热也不冷。天上没有云。我和妈妈出去走走，看见很多漂亮的花。',
        contentPinyin: 'Jīntiān tiānqì hěn hǎo, bù rè yě bù lěng. Tiān shàng méiyǒu yún. Wǒ hé māma chūqù zǒu zǒu, kànjiàn hěn duō piàoliang de huā.',
        translation: 'The weather is very good today, neither hot nor cold. There are no clouds in the sky. My mom and I went out for a walk and saw many beautiful flowers.'
    },
    {
        hskLevel: 1,
        title: '买杯子 (Buying Cups)',
        contentHanzi: '我想买三个杯子。一个杯子喝水，一个杯子喝茶，一个杯子给我的好朋友。商店里的东西都不贵。',
        contentPinyin: 'Wǒ xiǎng mǎi sān gè bēizi. Yí gè bēizi hē shuǐ, yí gè bēizi hē chá, yí gè bēizi gěi wǒ de hǎo péngyǒu. Shāngdiàn lǐ de dōngxī dōu bú guì.',
        translation: 'I want to buy three cups. One cup for drinking water, one cup for drinking tea, and one cup for my good friend. The things in the store are all not expensive.'
    },
    {
        hskLevel: 1,
        title: '时间 (Time)',
        contentHanzi: '现在几点了？现在是中午十二点。我们去吃饭吧。你想吃什么？我想吃中国菜。',
        contentPinyin: 'Xiànzài jǐ diǎn le? Xiànzài shì zhōngwǔ shí\'èr diǎn. Wǒmen qù chī fàn ba. Nǐ xiǎng chī shénme? Wǒ xiǎng chī Zhōngguó cài.',
        translation: 'What time is it now? Now it is 12 noon. Let\'s go eat. What do you want to eat? I want to eat Chinese food.'
    },
    {
        hskLevel: 1,
        title: '女儿生日 (Daughter\'s Birthday)',
        contentHanzi: '今天是女儿的生日。她八岁了。我和爸爸给她买了一大块蛋糕和几本书。她今天真漂亮。',
        contentPinyin: 'Jīntiān shì nǚ\'ér de shēngrì. Tā bā suì le. Wǒ hé bàba gěi tā mǎi le yí dà kuài dàngāo hé jǐ běn shū. Tā jīntiān zhēn piàoliang.',
        translation: 'Today is my daughter\'s birthday. She is eight years old. Dad and I bought her a large piece of cake and a few books. She is really pretty today.'
    },
    {
        hskLevel: 1,
        title: '前面的狗 (Dog in Front)',
        contentHanzi: '你看，前面有一只小黑狗。它在看什么？它在看桌子上的肉。它饿了。',
        contentPinyin: 'Nǐ kàn, qiánmiàn yǒu yī zhī xiǎo hēi gǒu. Tā zài kàn shénme? Tā zài kàn zhuōzi shàng de ròu. Tā è le.',
        translation: 'Look, there is a small black dog in front. What is it looking at? It is looking at the meat on the table. It is hungry.'
    },
    {
        hskLevel: 1,
        title: '学开车 (Learning to Drive)',
        contentHanzi: '我哥哥想学开车。他昨天买了一本关于汽车的书。可是他没钱买汽车，也没有时间去学。',
        contentPinyin: 'Wǒ gēge xiǎng xué kāi chē. Tā zuótiān mǎi le yì běn guānyú qìchē de shū. Kěshì tā méi qián mǎi qìchē, yě méiyǒu shíjiān qù xué.',
        translation: 'My older brother wants to learn how to drive. He bought a book about cars yesterday. But he has no money to buy a car, and no time to learn.'
    },
    {
        hskLevel: 1,
        title: '我的东西 (My Things)',
        contentHanzi: '这是我的书，那也是我的书。这些东西都是我的。我的房间不大，东西很多。妈妈让我打扫房间。',
        contentPinyin: 'Zhè shì wǒ de shū, nà yě shì wǒ de shū. Zhèxiē dōngxī dōu shì wǒ de. Wǒ de fángjiān bú dà, dōngxī hěn duō. Māma ràng wǒ dǎsǎo fángjiān.',
        translation: 'This is my book, that is also my book. These things are all mine. My room is not big, but there are lots of things. Mom asked me to clean the room.'
    },
    {
        hskLevel: 1,
        title: '对不起 (Sorry)',
        contentHanzi: '对不起，我不能和你去看电影。我明天有考试，所以今天下午我必须在家复习。没关系，下次去。',
        contentPinyin: 'Duìbuqǐ, wǒ bù néng hé nǐ qù kàn diànyǐng. Wǒ míngtiān yǒu kǎoshì, suǒyǐ jīntiān xiàwǔ wǒ bìxū zài jiā fùxí. Méi guānxi, xià cì qù.',
        translation: 'Sorry, I can\'t go see a movie with you. I have an exam tomorrow, so I must stay home and review this afternoon. It doesn\'t matter, we will go next time.'
    },

    // --- HSK 2 STORIES ---
    {
        hskLevel: 2,
        title: '去旅游 (Going Traveling)',
        contentHanzi: '昨天我和家人去北京旅游了。虽然天气很冷，但是我们非常快乐。我们看了很多东西，还吃了北京烤鸭，味道真不错。',
        contentPinyin: 'Zuótiān wǒ hé jiārén qù Běijīng lǚyóu le. Suīrán tiānqì hěn lěng, dànshì wǒmen fēicháng kuàilè. Wǒmen kàn le hěn duō dōngxī, hái chī le Běijīng kǎoyā, wèidào zhēn búcuò.',
        translation: 'Yesterday my family and I went traveling to Beijing. Although the weather was very cold, we were extremely happy. We saw many things and also ate Beijing duck, the flavor was really not bad.'
    },
    {
        hskLevel: 2,
        title: '买新房间 (Buying a New Room)',
        contentHanzi: '因为我的房间太小了，所以我找了一个新房间。新房间比旧房间大，而且离公司很近。每天早上我走路去上班就到了。',
        contentPinyin: 'Yīnwèi wǒ de fángjiān tài xiǎo le, suǒyǐ wǒ zhǎo le yí gè xīn fángjiān. Xīn fángjiān bǐ jiù fángjiān dà, érqiě lí gōngsī hěn jìn. Měitiān zǎoshang wǒ zǒulù qù shàngbān jiù dào le.',
        translation: 'Because my room was too small, I found a new room. The new room is bigger than the old room, and it\'s very close to the company. Every morning I walk to work and I arrive.'
    },
    {
        hskLevel: 2,
        title: '生病休息 (Sick and Resting)',
        contentHanzi: '可能是我昨天穿得太少，今天有些生病。医生让我别出去，多休息。我已经吃完药了，希望明天就高兴起来。',
        contentPinyin: 'Kěnéng shì wǒ zuótiān chuān de tài shǎo, jīntiān yǒuxiē shēngbìng. Yīshēng ràng wǒ bié chūqù, duō xiūxi. Wǒ yǐjīng chī wán yào le, xīwàng míngtiān jiù gāoxìng qǐlái.',
        translation: 'Maybe it\'s because I wore too little yesterday, today I am a bit sick. The doctor told me not to go out and rest more. I have already finished taking medicine, I hope I will cheer up tomorrow.'
    },
    {
        hskLevel: 2,
        title: '找手表 (Looking for a Watch)',
        contentHanzi: '我正在找我的手表。它不是很贵，但是朋友送给我的第一件礼物。我问了弟弟，他说看见手表在桌子旁边。',
        contentPinyin: 'Wǒ zhèngzài zhǎo wǒ de shǒubiǎo. Tā bú shì hěn guì, dànshì péngyǒu sòng gěi wǒ de dì-yī jiàn lǐwù. Wǒ wèn le dìdi, tā shuō kànjiàn shǒubiǎo zài zhuōzi pángbiān.',
        translation: 'I am looking for my watch. It is not very expensive, but it\'s the first gift a friend gave me. I asked my younger brother, he said he saw the watch beside the table.'
    },
    {
        hskLevel: 2,
        title: '喜欢跑步 (Liking Running)',
        contentHanzi: '我每个星期出去跑步两次。我觉得跑步对身体非常好。刚开始跑步的时候我很累，但是现在可以跑很远。',
        contentPinyin: 'Wǒ měi gè xīngqī chūqù pǎobù liǎng cì. Wǒ juéde pǎobù duì shēntǐ fēicháng hǎo. Gāng kāishǐ pǎobù de shíhou wǒ hěn lèi, dànshì xiànzài kěyǐ pǎo hěn yuǎn.',
        translation: 'I go out running twice a week. I feel running is very good for the body. At the very beginning of running I was very tired, but now I can run very far.'
    },
    {
        hskLevel: 2,
        title: '帮助同学 (Helping a Classmate)',
        contentHanzi: '小强有一个问题不懂。我告诉他怎么做。他笑着对我说谢谢。能帮助别人是一件非常快乐的事情。',
        contentPinyin: 'Xiǎoqiáng yǒu yí gè wèntí bù dǒng. Wǒ gàosu tā zěnme zuò. Tā xiào zhe duì wǒ shuō xièxie. Néng bāngzhù biérén shì yī jiàn fēicháng kuàilè de shìqing.',
        translation: 'Xiaoqiang had a question he didn\'t understand. I told him how to do it. He smiled and said thank you to me. Being able to help others is a very happy thing.'
    },
    {
        hskLevel: 2,
        title: '买票很难 (Buying Tickets is Hard)',
        contentHanzi: '为了去看那个非常有名的比赛，我早上去火车站买票。但是票已经卖完了。没办法，我们只能做公共汽车去。',
        contentPinyin: 'Wèile qù kàn nàgè fēicháng yǒumíng de bǐsài, wǒ zǎoshang qù huǒchēzhàn mǎi piào. Dànshì piào yǐjīng mài wán le. Méi bànfǎ, wǒmen zhǐnéng zuò gōnggòng qìchē qù.',
        translation: 'In order to go watch that very famous match, I went to the train station in the morning to buy tickets. But the tickets were already sold out. No choice, we can only take the bus to go.'
    },
    {
        hskLevel: 2,
        title: '咖啡馆 (Coffee Shop)',
        contentHanzi: '这家咖啡馆是我最喜欢的地方。咖啡便宜又好喝。有时候我在那里看报纸，有时候介绍新朋友一起喝茶。',
        contentPinyin: 'Zhè jiā kāfēiguǎn shì wǒ zuì xǐhuan de dìfang. Kāfēi piányi yòu hǎo hē. Yǒushíhou wǒ zài nàlǐ kàn bàozhǐ, yǒushíhou jièshào xīn péngyǒu yìqǐ hē chá.',
        translation: 'This coffee shop is my favorite place. The coffee is cheap and good to drink. Sometimes I read the newspaper there, sometimes I introduce new friends to drink tea together.'
    },
    {
        hskLevel: 2,
        title: '服务员 (The Waiter)',
        contentHanzi: '在这个饭店里有个男生服务员。他个子很高，笑得很好看。每次大家问他事情，他回答得又快又对。',
        contentPinyin: 'Zài zhège fàndiàn lǐ yǒu gè nánshēng fúwùyuán. Tā gèzi hěn gāo, xiào de hěn hǎokàn. Měi cì dàjiā wèn tā shìqing, tā huídá de yòu kuài yòu duì.',
        translation: 'In this hotel there is a male waiter. He is very tall and his smile is nice to look at. Every time everyone asks him things, he answers both fast and correctly.'
    },
    {
        hskLevel: 2,
        title: '买鸡蛋 (Buying Eggs)',
        contentHanzi: '下班以后我去买了两公斤鸡蛋和一些牛奶。孩子们早饭喜欢吃热鸡蛋。回家后，妻子说我买得很好。',
        contentPinyin: 'Xiàbān yǐhòu wǒ qù mǎi le liǎng gōngjīn jīdàn hé yìxiē niúnǎi. Háizimen zǎofàn xǐhuan chī rè jīdàn. Huí jiā hòu, qīzi shuō wǒ mǎi de hěn hǎo.',
        translation: 'After getting off work I went and bought two kilos of eggs and some milk. The children like eating hot eggs for breakfast. After returning home, my wife said I bought well.'
    },
    {
        hskLevel: 2,
        title: '黑白色 (Black and White Colors)',
        contentHanzi: '他最喜欢黑色的车。他觉得黑色比白色好看得多。可是他妻子觉得白色车更干净，而且晚上的路上非常安全。',
        contentPinyin: 'Tā zuì xǐhuan hēisè de chē. Tā juéde hēisè bǐ báisè hǎokàn de duō. Kěshì tā qīzi juéde báisè chē gèng gānjìng, érqiě wǎnshang de lùshang fēicháng ānquán.',
        translation: 'He likes black cars the most. He feels black looks much better than white. But his wife feels white cars are cleaner, and moreover very safe on the road at night.'
    },
    {
        hskLevel: 2,
        title: '学打篮球 (Learning to Play Basketball)',
        contentHanzi: '虽然我没打过篮球，但我哥哥是个高手。每天下午他都教我怎么打篮球。我觉得这件事情累但也很快乐。',
        contentPinyin: 'Suīrán wǒ méi dǎ guo lánqiú, dàn wǒ gēge shì gè gāoshǒu. Měitiān xiàwǔ tā dōu jiāo wǒ zěnme dǎ lánqiú. Wǒ juéde zhè jiàn shìqing lèi dàn yě hěn kuàilè.',
        translation: 'Although I haven\'t played basketball before, my older brother is an expert. Every afternoon he teaches me how to play basketball. I feel this matter is tiring but also very happy.'
    },
    {
        hskLevel: 2,
        title: '出门等车 (Going out to Wait for the Bus)',
        contentHanzi: '外面的天气晴了，我们出门去路边等公共汽车。那里离机场还有一百公里。可能要坐很长时间的车。',
        contentPinyin: 'Wàimiàn de tiānqì qíng le, wǒmen chūmén qù lùbiān děng gōnggòng qìchē. Nàlǐ lí jīchǎng hái yǒu yìbǎi gōnglǐ. Kěnéng yào zuò hěn cháng shíjiān de chē.',
        translation: 'The weather outside has cleared up, we went out to wait by the road for the bus. From there to the airport is still one hundred kilometers. We might have to sit in the car for a very long time.'
    },
    {
        hskLevel: 2,
        title: '准备考试 (Preparing for an Exam)',
        contentHanzi: '下个月我要考试，所以我现在很忙。我每天都在教室里看书，连做饭的时间也没有。我希望考试全对。',
        contentPinyin: 'Xià gè yuè wǒ yào kǎoshì, suǒyǐ wǒ xiànzài hěn máng. Wǒ měitiān dōu zài jiàoshì lǐ kàn shū, lián zuòfàn de shíjiān yě méiyǒu. Wǒ xīwàng kǎoshì quán duì.',
        translation: 'Next month I have an exam, so I am very busy now. I read books in the classroom every day, and don\'t even have time to cook. I hope the exam is completely correct.'
    },
    {
        hskLevel: 2,
        title: '买新裙子 (Buying a New Skirt)',
        contentHanzi: '姐姐带我去买件新裙子。那件红裙子有点贵。我就问服务员：有没有便宜一点的？最后我们买了一件黑裙子。',
        contentPinyin: 'Jiějie dài wǒ qù mǎi jiàn xīn qúnzi. Nà jiàn hóng qúnzi yǒudiǎn guì. Wǒ jiù wèn fúwùyuán: yǒu méiyǒu piányi yìdiǎn de? Zuìhòu wǒmen mǎi le yí jiàn hēi qúnzi.',
        translation: 'Older sister took me to buy a new skirt. That red skirt is a little expensive. So I asked the waiter: are there any cheaper ones? Finally we bought a black skirt.'
    },
    {
        hskLevel: 2,
        title: '看医生 (Seeing a Doctor)',
        contentHanzi: '昨天孩子发烧，我们去了医院。医院里的人很多。医生给了我们一些药。现在孩子已经退烧了，可以吃东西了。',
        contentPinyin: 'Zuótiān háizi fāshāo, wǒmen qù le yīyuàn. Yīyuàn lǐ de rén hěn duō. Yīshēng gěi le wǒmen yìxiē yào. Xiànzài háizi yǐjīng tuìshāo le, kěyǐ chī dōngxi le.',
        translation: 'Yesterday the child had a fever, we went to the hospital. There were many people in the hospital. The doctor gave us some medicine. Now the child\'s fever has gone down, and can eat things.'
    },
    {
        hskLevel: 2,
        title: '学习游泳 (Learning to Swim)',
        contentHanzi: '我哥哥游泳游得很好。可是我不会。今年的夏天特别热，我打算请他教我游泳。我买了新游泳衣。',
        contentPinyin: 'Wǒ gēge yóuyǒng yóu de hěn hǎo. Kěshì wǒ bú huì. Jīnnián de xiàtiān tèbié rè, wǒ dǎsuàn qǐng tā jiāo wǒ yóuyǒng. Wǒ mǎi le xīn yóuyǒngyī.',
        translation: 'My older brother swims very well. But I can\'t. This year\'s summer is especially hot, I plan to ask him to teach me swimming. I bought a new swimsuit.'
    },
    {
        hskLevel: 2,
        title: '租房子 (Renting a House)',
        contentHanzi: '我想找一个离公司近一点的房子。每天坐地铁上班太累了。今天我看了两个房子，第二个房子比较好。',
        contentPinyin: 'Wǒ xiǎng zhǎo yí gè lí gōngsī jìn yìdiǎn de fángzi. Měitiān zuò dìtiě shàngbān tài lèi le. Jīntiān wǒ kàn le liǎng gè fángzi, dì èr gè fángzi bǐjiào hǎo.',
        translation: 'I want to find a house that is a bit closer to the company. Taking the subway to work every day is too tiring. Today I looked at two houses, the second house is relatively better.'
    },
    {
        hskLevel: 2,
        title: '过生日 (Celebrating a Birthday)',
        contentHanzi: '今天是我好朋友的生日。我们在饭店一起过。我送给她一块手表，她送给我一个苹果手机。大家都高兴。',
        contentPinyin: 'Jīntiān shì wǒ hǎo péngyou de shēngrì. Wǒmen zài fàndiàn yìqǐ guò. Wǒ sòng gěi tā yí kuài shǒubiǎo, tā sòng gěi wǒ yí gè Píngguǒ shǒujī. Dàjiā dōu gāoxìng.',
        translation: 'Today is my good friend\'s birthday. We are celebrating together at a hotel. I gave her a watch, she gave me an Apple phone. Everyone is happy.'
    },
    {
        hskLevel: 2,
        title: '看比赛 (Watching a Match)',
        contentHanzi: '晚上电视里有一场篮球比赛。我一边吃西瓜，一边看比赛。中国队打得非常好，最后赢了比赛。',
        contentPinyin: 'Wǎnshang diànshì lǐ yǒu yì chǎng lánqiú bǐsài. Wǒ yìbiān chī xīguā, yìbiān kàn bǐsài. Zhōngguó duì dǎ de fēicháng hǎo, zuìhòu yíng le bǐsài.',
        translation: 'In the evening there is a basketball match on TV. I eat watermelon while watching the match. The Chinese team played extremely well, and finally won the match.'
    },
    {
        hskLevel: 2,
        title: '学打字 (Learning to Type)',
        contentHanzi: '以前我打字很慢。现在我每天都在电脑上练习。我的打字速度快了很多。经理也说我进步大。',
        contentPinyin: 'Yǐqián wǒ dǎzì hěn màn. Xiànzài wǒ měitiān dōu zài diànnǎo shàng liànxí. Wǒ de dǎzì sùdù kuài le hěn duō. Jīnglǐ yě shuō wǒ jìnbù dà.',
        translation: 'Before I typed very slowly. Now I practice on the computer every day. My typing speed has become much faster. The manager also says I have made great progress.'
    },
    {
        hskLevel: 2,
        title: '去医院 (Going to the Hospital)',
        contentHanzi: '我肚子很疼，所以我要去医院。医生叫我多喝热水，不要吃冷东西。他说吃药以后马上就好。',
        contentPinyin: 'Wǒ dùzi hěn téng, suǒyǐ wǒ yào qù yīyuàn. Yīshēng jiào wǒ duō hē rè shuǐ, búyào chī lěng dōngxi. Tā shuō chī yào yǐhòu mǎshàng jiù hǎo.',
        translation: 'My stomach hurts a lot, so I want to go to the hospital. The doctor told me to drink more hot water and not eat cold things. He said after taking medicine I will get better immediately.'
    },
    {
        hskLevel: 2,
        title: '搬家 (Moving)',
        contentHanzi: '我们要搬新家了。新房子离学校很近，哥哥开心极了。但是搬东西好累啊。爸爸租了一辆卡车帮忙。',
        contentPinyin: 'Wǒmen yào bān xīn jiā le. Xīn fángzi lí xuéxiào hěn jìn, gēge kāixīn jí le. Dànshì bān dōngxi hǎo lèi a. Bàba zū le yí liàng kǎchē bāngmáng.',
        translation: 'We are moving to a new home. The new house is very close to the school, my older brother is extremely happy. But moving things is so tiring. Dad rented a truck to help.'
    },
    {
        hskLevel: 2,
        title: '找工作 (Looking for a Job)',
        contentHanzi: '小明大学毕业两年了，一直没找到好工作。他每天都在电脑上看新闻，发电子邮件。希望他明天能接到好消息。',
        contentPinyin: 'Xiǎomíng dàxué bìyè liǎng nián le, yìzhí méi zhǎodào hǎo gōngzuò. Tā měitiān dōu zài diànnǎo shàng kàn xīnwén, fā diànzǐ yóujiàn. Xīwàng tā míngtiān néng jiēdào hǎo xiāoxi.',
        translation: 'Xiaoming graduated from university two years ago, and has not found a good job all along. He reads news and sends emails on the computer every day. I hope he can receive good news tomorrow.'
    },
    {
        hskLevel: 2,
        title: '买错东西 (Buying the Wrong Thing)',
        contentHanzi: '昨天我去超市买东西，本来想买面条，结果买了米饭。虽然我买错了，但是今晚吃米饭也行。',
        contentPinyin: 'Zuótiān wǒ qù chāoshì mǎi dōngxi, běnlái xiǎng mǎi miàntiáo, jiéguǒ mǎi le mǐfàn. Suīrán wǒ mǎi cuò le, dànshì jīn wǎn chī mǐfàn yě xíng.',
        translation: 'Yesterday I went to the supermarket to buy things, originally wanted to buy noodles, as a result bought rice. Although I bought the wrong thing, eating rice tonight is also okay.'
    },

    // --- HSK 3 STORIES ---
    {
        hskLevel: 3,
        title: '参加比赛 (Taking Part in a Competition)',
        contentHanzi: '为了准备下个星期的汉语比赛，阿姨每天帮我复习。如果我不努力锻炼，一定会迟到。当然，我对自己的成绩还是比较放心的。',
        contentPinyin: 'Wèile zhǔnbèi xià gè xīngqī de Hànyǔ bǐsài, āyí měitiān bāng wǒ fùxí. Rúguǒ wǒ bù nǔlì duànliàn, yídìng huì chídào. Dāngrán, wǒ duì zìjǐ de chéngjì háishì bǐjiào fàngxīn de.',
        translation: 'In order to prepare for next week\'s Chinese competition, my aunt helps me review every day. If I don\'t work hard to exercise, I will definitely arrive late. Of course, I am still relatively confident about my scores.'
    },
    {
        hskLevel: 3,
        title: '打扫办公室 (Cleaning the Office)',
        contentHanzi: '今天不用上班，老板让我来帮忙打扫办公室。我把黑板擦干净了，也把地上的纸扔掉。除了电梯太久之外，其他都不错。',
        contentPinyin: 'Jīntiān bú yòng shàngbān, lǎobǎn ràng wǒ lái bāngmáng dǎsǎo bàngōngshì. Wǒ bǎ hēibǎn cā gānjìng le, yě bǎ dìshang de zhǐ rēng diào. Chúle dìantī tài jiǔ zhīwài, qítā dōu búcuò.',
        translation: 'No need to go to work today, the boss asked me to come help clean the office. I wiped the blackboard clean, and also threw away the paper on the floor. Except for the elevator taking too long, everything else is not bad.'
    },
    {
        hskLevel: 3,
        title: '搬新家 (Moving to a New Home)',
        contentHanzi: '我终于搬进了市中心。不但附近有大超市，而且环境很安静。更方便的是地铁站就在旁边。大家都说这里的房子很漂亮。',
        contentPinyin: 'Wǒ zhōngyú bān jìn le shì zhōngxīn. Búdàn fùjìn yǒu dà chāoshì, érqiě huánjìng hěn ānjìng. Gèng fāngbiàn de shì dìtiězhàn jiù zài pángbiān. Dàjiā dōu shuō zhèlǐ de fángzi hěn piàoliang.',
        translation: 'I finally moved into the city center. Not only is there a big supermarket nearby, but the environment is also very quiet. Even more convenient is that the subway station is right beside it. Everyone says the houses here are very beautiful.'
    },
    {
        hskLevel: 3,
        title: '忘了带伞 (Forgot to Bring an Umbrella)',
        contentHanzi: '真是太糟糕了，刚才发现外面下大雨，可是我把伞忘在教室里了。我只能等雨停了再去坐地铁。现在只能在咖啡馆买块蛋糕吃。',
        contentPinyin: 'Zhēn shì tài zāogāo le, gāngcái fāxiàn wàimiàn xià dà yǔ, kěshì wǒ bǎ sǎn wàng zài jiàoshì lǐ le. Wǒ zhǐnéng děng yǔ tíng le zài qù zuò dìtiě. Xiànzài zhǐnéng zài kāfēiguǎn mǎi kuài dàngāo chī.',
        translation: 'It\'s really too terrible, I just discovered it\'s raining heavily outside, but I forgot my umbrella in the classroom. I can only wait for the rain to stop before taking the subway. Now I can only buy a piece of cake to eat in the coffee shop.'
    },
    {
        hskLevel: 3,
        title: '送礼物 (Giving a Gift)',
        contentHanzi: '今天是妈妈的生日，我打算送她一条裙子。因为她比较关心衣服的价格，我买了一条既不贵又漂亮的。我相信她一定会很高兴地收下。',
        contentPinyin: 'Jīntiān shì māma de shēngrì, wǒ dǎsuàn sòng tā yì tiáo qúnzi. Yīnwèi tā bǐjiào guānxīn yīfu de jiàgé, wǒ mǎi le yì tiáo jì bú guì yòu piàoliang de. Wǒ xiāngxìn tā yídìng huì hěn gāoxìng de shōuxià.',
        translation: 'Today is Mom\'s birthday, I plan to give her a skirt. Because she cares relatively more about the price of clothes, I bought one that is both not expensive and beautiful. I believe she will definitely happily accept it.'
    },
    {
        hskLevel: 3,
        title: '看医生和吃药 (Seeing the Doctor and Taking Medicine)',
        contentHanzi: '他感冒了，鼻子疼而且发烧。医生说必须每天吃药，而且不能吃太甜的蛋糕。他听了医生的办法，现在终于好多了。',
        contentPinyin: 'Tā gǎnmào le, bízi téng érqiě fāshāo. Yīshēng shuō bìxū měitiān chī yào, érqiě bù néng chī tài tián de dàngāo. Tā tīng le yīshēng de bànfǎ, xiànzài zhōngyú hǎo duō le.',
        translation: 'He caught a cold, his nose hurts and he has a fever. The doctor said he must take medicine every day, and cannot eat cakes that are too sweet. He listened to the doctor\'s method, and now he is finally much better.'
    },
    {
        hskLevel: 3,
        title: '准备行李 (Preparing Luggage)',
        contentHanzi: '周末我要去北方旅游。那个城市的冬天很冷。所以我把很多衣服和小灯放进了去。只要带上护照，我就不担心什么了。',
        contentPinyin: 'Zhōumò wǒ yào qù běifāng lǚyóu. Nàgè chéngshì de dōngtiān hěn lěng. Suǒyǐ wǒ bǎ hěn duō yīfu hé xiǎo dēng fàng jìn le qù. Zhǐyào dài shàng hùzhào, wǒ jiù bù dānxīn shénme le.',
        translation: 'On the weekend I am going traveling to the north. That city\'s winter is very cold. So I put many clothes and a small lamp inside. As long as I bring my passport, I am not worried about anything.'
    },
    {
        hskLevel: 3,
        title: '找词典 (Looking for a Dictionary)',
        contentHanzi: '老师要求每位同学带词典。但是我把词典不知道放在哪个地方了。后来我在冰箱旁边发现了它。原来是猫把它踢过去的！',
        contentPinyin: 'Lǎoshī yāoqiú měi wèi tóngxué dài cídiǎn. Dànshì wǒ bǎ cídiǎn bù zhīdào fàng zài nǎgè dìfang le. Hòulái wǒ zài bīngxiāng pángbiān fāxiàn le tā. Yuánlái shì māo bǎ tā tī guòqu de!',
        translation: 'The teacher requires every classmate to bring a dictionary. But I don\'t know what place I put the dictionary in. Later I discovered it beside the refrigerator. It turns out the cat kicked it over there!'
    },
    {
        hskLevel: 3,
        title: '乘飞机 (Taking an Airplane)',
        contentHanzi: '关于这次出差，公司给我买好了航班机票。机场离我很远，必须早点去。在飞机上，我看了一部很有意思的短故事电影。',
        contentPinyin: 'Guānyú zhè cì chūchāi, gōngsī gěi wǒ mǎi hǎo le hángbān jīpiào. Jīchǎng lí wǒ hěn yuǎn, bìxū zǎo diǎn qù. Zài fēijī shàng, wǒ kàn le yí bù hěn yǒu yìsi de duǎn gùshi diànyǐng.',
        translation: 'Regarding this business trip, the company has bought me a flight ticket. The airport is very far from me, must go early. On the airplane, I watched a very interesting short story movie.'
    },
    {
        hskLevel: 3,
        title: '写电子邮件 (Writing an Email)',
        contentHanzi: '刚才我收到了公司发来的电子邮件。老板希望我明天去一趟办公室，有极重要的事情商量。我已经马上回复了他，并且保证不迟到。',
        contentPinyin: 'Gāngcái wǒ shōudào le gōngsī fā lái de diànzǐ yóujiàn. Lǎobǎn xīwàng wǒ míngtiān qù yí tàng bàngōngshì, yǒu jí zhòngyào de shìqing shāngliáng. Wǒ yǐjīng mǎshàng huífù le tā, bìngqiě bǎozhèng bù chídào.',
        translation: 'Just now I received an email sent by the company. The boss hopes I go to the office tomorrow, there are extremely important matters to discuss. I have already immediately replied to him, and guaranteed not to be late.'
    },
    {
        hskLevel: 3,
        title: '秋天的草 (Autumn Grass)',
        contentHanzi: '只要到了秋天，满山的草就变成了黄色。偶尔刮大风，让人觉得更冷了。不过，这种季节里去散步别有一番味道，非常安静。',
        contentPinyin: 'Zhǐyào dào le qiūtiān, mǎn shān de cǎo jiù biànchéng le huángsè. Ǒu\'ěr guā dà fēng, ràng rén juéde gèng lěng le. Búguò, zhè zhǒng jìjié lǐ qù sànbù bié yǒu yì fān wèidào, fēicháng ānjìng.',
        translation: 'As soon as autumn arrives, the grass all over the mountains turns yellow. Occasionally strong winds blow, making people feel even colder. However, taking a walk in this kind of season has a unique flavor, very quiet.'
    },
    {
        hskLevel: 3,
        title: '关心同事 (Caring for a Colleague)',
        contentHanzi: '我的同事小张生病了。他过去身体一直不错，这次居然发高烧。我们买了水果去看他，让他非常感动，并保证以后会多锻炼。',
        contentPinyin: 'Wǒ de tóngshì Xiǎozhāng shēngbìng le. Tā guòqù shēntǐ yìzhí búcuò, zhè cì jūrán fā gāo shāo. Wǒmen mǎi le shuǐguǒ qù kàn tā, ràng tā fēicháng gǎndòng, bìng bǎozhèng yǐhòu huì duō duànliàn.',
        translation: 'My colleague Xiaozhang is sick. His health has always been good in the past, this time surprisingly got a high fever. We bought fruit to go see him, making him very touched, and guaranteed to exercise more in the future.'
    },
    {
        hskLevel: 3,
        title: '喜欢历史 (Liking History)',
        contentHanzi: '我对中国的历史故事非常感兴趣。虽然有的太长记不住，但是我慢慢发现，读这些故事能学到很多解决新问题的办法。真的很有用。',
        contentPinyin: 'Wǒ duì Zhōngguó de lìshǐ gùshi fēicháng gǎn xìngqù. Suīrán yǒude tài cháng jìbu zhù, dànshì wǒ mànman fāxiàn, dú zhèxiē gùshi néng xué dào hěn duō jiějué xīn wèntí de bànfǎ. Zhēnde hěn yǒuyòng.',
        translation: 'I am extremely interested in China\'s historical stories. Although some are too long to remember, I slowly discovered that reading these stories can teach many methods to solve new problems. It is truly very useful.'
    },
    {
        hskLevel: 3,
        title: '修电脑 (Repairing a Computer)',
        contentHanzi: '今天正在工作，电脑突然黑了。没办法，只能打电话请人来修。原来是这里的一根线坏了，不仅浪费时间，大家都很着急。',
        contentPinyin: 'Jīntiān zhèngzài gōngzuò, diànnǎo tūrán hēi le. Méi bànfǎ, zhǐnéng dǎ diànhuà qǐng rén lái xiū. Yuánlái shì zhèlǐ de yì gēn xiàn huài le, bùjǐn làngfèi shíjiān, dàjiā dōu hěn zháojí.',
        translation: 'Working today, the computer suddenly went black. No choice, could only call to invite someone to come repair. Turns out a wire here broke, not only wasted time, everyone was very anxious.'
    },
    {
        hskLevel: 3,
        title: '超市买菜 (Buying Groceries at Supermarket)',
        contentHanzi: '为了晚上的庆祝会，我下午专门去了趟大超市买菜。今天的肉不新鲜，所以我们买了很多鱼。我打算做个特别的菜让大家尝尝。',
        contentPinyin: 'Wèile wǎnshang de qìngzhùhuì, wǒ xiàwǔ zhuānmén qù le tàng dà chāoshì mǎi cài. Jīntiān de ròu bù xīnxiān, suǒyǐ wǒmen mǎi le hěn duō yú. Wǒ dǎsuàn zuò gè tèbié de cài ràng dàjiā chángchang.',
        translation: 'For the celebration party tonight, I specially went to the big supermarket to buy groceries this afternoon. Today\'s meat wasn\'t fresh, so we bought a lot of fish. I plan to make a special dish for everyone to taste.'
    },
    {
        hskLevel: 3,
        title: '换衣服 (Changing Clothes)',
        contentHanzi: '她把刚买的衬衫试穿了一下，发现小了一号，于是又回去那家店换。服务员态度很好，很快就给她换了一件更大、更漂亮的。她非常满意。',
        contentPinyin: 'Tā bǎ gāng mǎi de chènshān shì chuān le yíxià, fāxiàn xiǎo le yí hào, yúshì yòu huíqù nà jiā diàn huàn. Fúwùyuán tàidù hěn hǎo, hěn kuài jiù gěi tā huàn le yí jiàn gèng dà, gèng piàoliang de. Tā fēicháng mǎnyì.',
        translation: 'She tried on the shirt she just bought, discovered it was a size too small, and so went back to that shop again to exchange. The waiter\'s attitude was very good, and very quickly exchanged it for a bigger, prettier one. She was very satisfied.'
    },
    {
        hskLevel: 3,
        title: '爱画画的小女孩 (The Little Girl Who Loves Drawing)',
        contentHanzi: '那个小女孩每天放学回家后，第一件事就是画画。只要有一支笔和一张白纸，她就能安静很长时间。老师对她的成绩也很满意。',
        contentPinyin: 'Nàgè xiǎo nǚhái měitiān fàngxué huí jiā hòu, dì-yī jiàn shì jiù shì huàhuà. Zhǐyào yǒu yì zhī bǐ hé yì zhāng bái zhǐ, tā jiù néng ānjìng hěn cháng shíjiān. Lǎoshī duì tā de chéngjì yě hěn mǎnyì.',
        translation: 'After that little girl goes home from school every day, the first thing is to draw. As long as she has a pen and a piece of white paper, she can stay quiet for a very long time. The teacher is also very satisfied with her scores.'
    },
    {
        hskLevel: 3,
        title: '骑自行车出行 (Cycling Trip)',
        contentHanzi: '很多年轻人现在喜欢骑自行车出行。一方面可以锻炼身体提高健康，另一方面不会污染环境。更重要的是，在早上面对满世界的车，这办法还能躲开堵车。',
        contentPinyin: 'Hěn duō niánqīng rén xiànzài xǐhuan qí zìxíngchē chūxíng. Yì fāngmiàn kěyǐ duànliàn shēntǐ tígāo jiànkāng, lìng yì fāngmiàn bú huì wūrǎn huánjìng. Gèng zhòngyào de shì, zài zǎoshang miànduì mǎn shìjiè de chē, zhè bànfǎ hái néng duǒkāi dǔchē.',
        translation: 'Many young people nowadays like to travel by riding a bicycle. On one hand it can exercise the body to improve health, on the other hand it won\'t pollute the environment. More importantly, facing a world full of cars in the morning, this method can also avoid traffic jams.'
    },
    {
        hskLevel: 3,
        title: '菜单点菜 (Ordering from a Menu)',
        contentHanzi: '来到新开的餐厅，我们拿着厚厚的菜单看了半天。这里的菜非常多，每一种图片都好像很好吃。最后我们决定相信服务员推荐的特色菜。',
        contentPinyin: 'Láidào xīn kāi de cāntīng, wǒmen ná zhe hòu hòu de càidān kàn le bàntiān. Zhèlǐ de cài fēicháng duō, měi yì zhǒng túpiàn dōu hǎoxiàng hěn hǎochī. Zuìhòu wǒmen juédìng xiāngxìn fúwùyuán tuījiàn de tèsè cài.',
        translation: 'Arriving at the newly opened restaurant, we held the thick menu and looked for a long time. The dishes here are exceedingly numerous, every picture seems very delicious. Finally we decided to trust the special dishes recommended by the waiter.'
    },
    {
        hskLevel: 3,
        title: '努力学习的女学生 (The Hard-studying Female Student)',
        contentHanzi: '那个戴着厚眼镜的女学生非常用功。每天她都是第一个进教室打开灯的人。如果考试再遇到那么难的黑板字，她也绝对能写出来。',
        contentPinyin: 'Nàgè dài zhe hòu yǎnjìng de nǚ xuésheng fēicháng yònggōng. Měitiān tā dōu shì dì-yī gè jìn jiàoshì dǎkāi dēng de rén. Rúguǒ kǎoshì zài yùdào nàme nán de hēibǎn zì, tā yě juéduì néng xiě chūlái.',
        translation: 'That female student wearing thick glasses studies extremely hard. Every day she is the first person to enter the classroom and turn on the lights. If the exam encounters blackboard characters that difficult again, she absolutely can write them out too.'
    },
    {
        hskLevel: 3,
        title: '看地图 (Looking at the Map)',
        contentHanzi: '到了一座陌生的城市，最好的办法就是买一张地图。因为手机有时会没电。而且除了地图以外，问路人也是个直接的好办法。',
        contentPinyin: 'Dào le yí zuò mòshēng de chéngshì, zuì hǎo de bànfǎ jiù shì mǎi yì zhāng dìtú. Yīnwèi shǒujī yǒushí huì méi diàn. Érqiě chúle dìtú yǐwài, wèn lùrén yě shì gè zhíjiē de hǎo bànfǎ.',
        translation: 'When arriving at an unfamiliar city, the best method is to buy a map. Because a phone will sometimes run out of battery. Moreover, besides maps, asking passersby is also a direct and good method.'
    },
    {
        hskLevel: 3,
        title: '我的旧笔记本 (My Old Notebook/Laptop)',
        contentHanzi: '这台旧的笔记本不仅又重又大，而且键盘上有的字母也看不清楚了。但是我一直带在身边，因为它里面有很多陪伴我好几年的重要资料。',
        contentPinyin: 'Zhè tái jiù de bǐjìběn bùjǐn yòu zhòng yòu dà, érqiě jiànpán shàng yǒude zìmǔ yě kàn bù qīngchǔ le. Dànshì wǒ yìzhí dài zài shēnbiān, yīnwèi tā lǐmiàn yǒu hěn duō péibàn wǒ hǎo jǐ nián de zhòngyào zīliào.',
        translation: 'This old notebook/laptop is not only heavy and big, but some letters on the keyboard are also unseen clearly. But I always carry it by my side, because inside it there are many important data that have accompanied me for several years.'
    },
    {
        hskLevel: 3,
        title: '遇到老同学 (Running into an Old Classmate)',
        contentHanzi: '昨天突然在地铁里遇到了一位几天不见的老同学。他现在除了变得更瘦一点儿外，跟以前没什么大变化。真是让人兴奋！',
        contentPinyin: 'Zuótiān tūrán zài dìtiě lǐ yù dào le yí wèi jǐ tiān bú jiàn de lǎo tóngxué. Tā xiànzài chúle biàn de gèng shòu yìdiǎnr wài, gēn yǐqián méi shénme dà biànhuà. Zhēn shì ràng rén xīngfèn!',
        translation: 'Yesterday I suddenly ran into an old classmate I haven\'t seen in a few days in the subway. Now, besides becoming a little thinner, he has no major changes compared to before. It really makes one excited!'
    },
    {
        hskLevel: 3,
        title: '怕黑的男孩 (The Boy Afraid of the Dark)',
        contentHanzi: '这小男孩非常害怕晚上，只要灯一拉黑，他就吓得出汗。连冰箱发出一点声音，都能被他听见。后来他被送去看了心理医生才好点。',
        contentPinyin: 'Zhè xiǎo nánhái fēicháng hàipà wǎnshang, zhǐyào dēng yì lā hēi, tā jiù xià de chū hàn. Lián bīngxiāng fāchū yìdiǎn shēngyīn, dōu néng bèi tā tīngjiàn. Hòulái tā bèi sòng qù kàn le xīnli yīshēng cái hǎo diǎn.',
        translation: 'This little boy is extremely afraid of the night; as soon as the lights are turned off, he gets scared and sweats. Even a little noise made by the refrigerator can be heard by him. Later he was sent to see a psychologist before getting a little better.'
    },
    {
        hskLevel: 3,
        title: '参加聚会 (Attending a Party)',
        contentHanzi: '终于到了周未。经过一阵打扮以后，我带上准备好的蛋糕出门去参加聚会。我相信在聚会上可以认识更多对汉语感兴趣的外国朋友。',
        contentPinyin: 'Zhōngyú dào le zhōumò. Jīngguò yì zhèn dǎbàn yǐhòu, wǒ dàishàng zhǔnbèi hǎo de dàngāo chūmén qù cānjiā jùhuì. Wǒ xiāngxìn zài jùhuì shàng kěyǐ rènshi gèng duō duì Hànyǔ gǎn xìngqù de wàiguó péngyǒu.',
        translation: 'Finally it is the weekend. After getting dressed up a bit, I brought the prepared cake and went out to attend the party. I believe at the party I can get to know more foreign friends who are interested in Chinese.'
    }
];

async function main() {
    console.log('Start seeding...')

    // Clear old data
    await prisma.vocabulary.deleteMany()
    await prisma.grammarRule.deleteMany()
    await prisma.dailySentence.deleteMany()
    await prisma.cultureTip.deleteMany()
    await prisma.story.deleteMany()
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

    for (const st of stories) {
        await prisma.story.create({ data: st })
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
