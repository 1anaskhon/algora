window.LESSONS=[
{id:1,title:"Python asoslari",icon:"🐍",color:"#0ea5e9",qs:[
{t:"mc",q:"Bu kod ekranga nima chiqaradi?",code:'print("Salom")',o:["Salom",'"Salom"',"print","Xato"],a:0,e:"print() qavs ichidagi matnni ekranga chiqaradi, qo'shtirnoqlarsiz."},
{t:"mc",q:"Python'da izoh qaysi belgi bilan boshlanadi?",o:["#","//","/*","--"],a:0,e:"# belgisidan keyingi qator oxirigacha bo'lgan matn izoh hisoblanadi va bajarilmaydi."},
{t:"fill",q:"Ekranga \"Algora\" so'zini chiqaring:",code:'___("Algora")',b:["print","input","echo","int"],a:"print",e:"Ekranga chiqarish uchun print() funksiyasi ishlatiladi."},
{t:"fix",q:"Kodda xato bor. To'g'rilang:",code:'Print("Salom")',a:['print("Salom")'],h:"Python katta-kichik harflarni farqlaydi.",e:"Funksiya nomi kichik harf bilan yoziladi: print."}]},
{id:2,title:"O'zgaruvchilar va turlar",icon:"📦",color:"#8b5cf6",qs:[
{t:"mc",q:"Bu kod nima chiqaradi?",code:"x = 5\nprint(x + 2)",o:["7","52","x + 2","Xato"],a:0,e:"x ning qiymati 5, unga 2 qo'shilib 7 chiqadi."},
{t:"mc",q:"3.14 qiymati qaysi turga tegishli?",o:["int","str","float","bool"],a:2,e:"Kasrli sonlar float turiga kiradi."},
{t:"fill",q:"\"25\" matnini butun songa aylantiring:",code:'son = ___("25")',b:["int","str","bool","len"],a:"int",e:"int() matnni butun songa aylantiradi."},
{t:"fix",q:"O'zgaruvchi nomi noto'g'ri. To'g'rilang (nomni ism qiling):",code:'1ism = "Ali"\nprint(1ism)',a:['ism = "Ali"\nprint(ism)','ism1 = "Ali"\nprint(ism1)','_1ism = "Ali"\nprint(_1ism)'],h:"Nom raqam bilan boshlanmaydi.",e:"O'zgaruvchi nomi harf yoki _ bilan boshlanishi kerak."}]},
{id:3,title:"Shart operatorlari",icon:"🔀",color:"#10b981",qs:[
{t:"mc",q:"Bu kod nima chiqaradi?",code:'x = 10\nif x > 5:\n    print("Katta")\nelse:\n    print("Kichik")',o:["Katta","Kichik","Ikkalasi","Xato"],a:0,e:"10 > 5 to'g'ri, shuning uchun if bloki bajariladi."},
{t:"mc",q:"elif nima uchun kerak?",o:["Qo'shimcha shartni tekshirish uchun","Siklni to'xtatish uchun","Funksiya yaratish uchun","Izoh yozish uchun"],a:0,e:"elif oldingi shart bajarilmasa, keyingi shartni tekshiradi."},
{t:"fill",q:"x ning 3 ga tengligini tekshiring:",code:'if x ___ 3:\n    print("Teng")',b:["==","=","!=","->"],a:"==",e:"Tenglikni tekshirish uchun == ishlatiladi, = esa qiymat beradi."},
{t:"fix",q:"if qatori xato. To'g'rilang:",code:'if x > 5\n    print("Ha")',a:['if x > 5:\n    print("Ha")'],h:"Shart oxirida nimadir yetishmayapti.",e:"if qatori ikki nuqta (:) bilan tugaydi."}]},
{id:4,title:"Sikllar",icon:"🔁",color:"#f97316",qs:[
{t:"mc",q:"Bu kod nima chiqaradi?",code:"for i in range(3):\n    print(i)",o:["0 1 2","1 2 3","0 1 2 3","3"],a:0,e:"range(3) 0, 1, 2 sonlarini beradi (har biri yangi qatorda)."},
{t:"mc",q:"while sikli qachon to'xtaydi?",o:["Shart False bo'lganda","Bir marta bajarilgach","Har doim to'xtamaydi","print chaqirilganda"],a:0,e:"while shart True ekan takrorlanadi."},
{t:"fill",q:"5 marta takrorlang:",code:"for i in ___(5):",b:["range","len","print","int"],a:"range",e:"range(5) 0 dan 4 gacha sonlar ketma-ketligini beradi."},
{t:"fix",q:"Sikl cheksiz aylanib qoldi. i ni har safar 1 taga oshiring:",code:"i = 0\nwhile i < 3:\n    print(i)",a:["i = 0\nwhile i < 3:\n    print(i)\n    i += 1","i = 0\nwhile i < 3:\n    print(i)\n    i = i + 1"],h:"Siklning ichiga i += 1 qo'shing.",e:"i o'zgarmasa, shart doim True bo'lib qoladi."}]},
{id:5,title:"Ro'yxatlar va funksiyalar",icon:"🧩",color:"#ec4899",qs:[
{t:"mc",q:"Bu kod nima chiqaradi?",code:"a = [10, 20, 30]\nprint(a[1])",o:["20","10","30","Xato"],a:0,e:"Indeks 0 dan boshlanadi, shuning uchun a[1] — ikkinchi element."},
{t:"mc",q:"len([1, 2, 3, 4]) nimaga teng?",o:["4","3","5","1"],a:0,e:"len() ro'yxatdagi elementlar sonini qaytaradi."},
{t:"fill",q:"Funksiya yarating:",code:'___ salom():\n    print("Salom")',b:["def","func","return","class"],a:"def",e:"Funksiya def kalit so'zi bilan e'lon qilinadi."},
{t:"fix",q:"Qavs yopilmagan. To'g'rilang:",code:"def qosh(a, b):\n    return a + b\nprint(qosh(2, 3)",a:["def qosh(a, b):\n    return a + b\nprint(qosh(2, 3))"],h:"Oxirgi qatorda bitta qavs yetishmayapti.",e:"Har bir ochilgan qavs yopilishi shart."}]}
];
