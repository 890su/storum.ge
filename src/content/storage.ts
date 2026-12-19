import type { Locale } from "../lib/locales";

export type StorageLandingCopy = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  cta: string;
  preparation: string;
  steps: [string, string][];
  faq: [string, string][];
  formIntro: string;
  product: string;
  details: string;
  price?: { monthly: number; unit: string };
};

export const personalStorage: Record<Locale, StorageLandingCopy> = {
  ka: {
    title: "პირადი ნივთების შენახვა ბათუმში | Storum",
    description: "შეინახეთ შეფუთული პირადი ნივთები ბათუმში, რემონტის ან საცხოვრებლის შეცვლის პერიოდში. მოგვწერეთ ნივთების ზომები და სასურველი ვადა ფასის გასაგებად.",
    heading: "პირადი ნივთების შენახვა ბათუმში",
    intro: "რემონტის ან საცხოვრებლის შეცვლის დროს შეგიძლიათ საიმედოდ შეფუთული ნივთები საწყობში პალეტზე განათავსოთ. გამოგვიგზავნეთ ნივთების აღწერა და სასურველი თარიღები, რომ დავაზუსტოთ განთავსების პირობები და ფასი.",
    cta: "მოითხოვეთ ფასის გაანგარიშება",
    preparation: "როგორ მოვამზადოთ ნივთები შესანახად",
    steps: [
      ["შეფუთეთ ნივთები", "მოათავსეთ ნივთები გამძლე ყუთებში და მონიშნეთ მყიფე ნივთები."],
      ["მოგვწერეთ ზომები და ვადა", "მიუთითეთ ყუთების ან სხვა ნივთების რაოდენობა, ზომები და შენახვის სასურველი თარიღები."],
      ["წინასწარ შეათანხმეთ ჩაბარება", "განაცხადის მიხედვით დავაზუსტებთ, როგორ შეიძლება ნივთების პალეტზე განთავსება და რა ეღირება შენახვა."],
    ],
    faq: [
      ["რა ნივთების შენახვა შეიძლება?", "შეგიძლიათ გამოაგზავნოთ განაცხადი საიმედოდ შეფუთული საყოფაცხოვრებო ნივთებისთვის, რომლებიც პალეტზე თავსდება. მიღების შესაძლებლობა ნივთების სახეობასა და ზომებზეა დამოკიდებული."],
      ["რა ღირს ნივთების შენახვა?", "ფასი დამოკიდებულია ნივთების მოცულობაზე, შენახვის ვადასა და საჭირო ოპერაციებზე. გაანგარიშებისთვის გამოგვიგზავნეთ ნივთების სია, ზომები და სასურველი თარიღები."],
      ["რა ვქნა, თუ ნივთი სტანდარტულ პალეტზე არ ეტევა?", "მოგვწერეთ ნივთის ზომები, წონა და შესაძლებელია თუ არა მისი ვერტიკალურად ან ჰორიზონტალურად განთავსება. შენახვის პირობებს წინასწარ შევათანხმებთ."],
      ["როგორ გავიტანო ნივთები საწყობიდან?", "სასურველი გატანის თარიღი წინასწარ შეათანხმეთ Storum-თან."],
    ],
    product: "რა ნივთების შენახვა გსურთ?",
    formIntro: "მოგვწერეთ, რისი შენახვა გსურთ და რა თარიღებში.",
    details: "რაოდენობა, ზომები და შენახვის სასურველი თარიღები",
  },
  en: {
    title: "Personal Storage in Batumi for Moving or Renovation | Storum",
    description: "Store packed household belongings in Batumi during a move or renovation. Send Storum your item sizes and storage dates for a quote.",
    heading: "Personal storage in Batumi",
    intro: "Store securely packed belongings on a pallet while you move or renovate. Tell us what you need to store and for how long, and we’ll confirm how your items can be stored and what it will cost.",
    cta: "Request a storage quote",
    preparation: "How to prepare your belongings for storage",
    steps: [
      ["Pack your belongings", "Use sturdy boxes for loose items and label anything fragile."],
      ["Share sizes and dates", "Tell us how many boxes or other items you have, their dimensions and your preferred storage dates."],
      ["Arrange drop-off", "We’ll review your request and confirm how to place your items on a pallet and what storage will cost."],
    ],
    faq: [
      ["What can I store?", "You can request storage for securely packed household belongings suitable for pallet storage. Acceptance depends on the type and size of the items."],
      ["How much does personal storage cost?", "Cost depends on the space, the storage period and any handling needed. Send us a list of items, dimensions and preferred dates for a quote."],
      ["What if an item is too large for a standard pallet?", "Send us the item’s dimensions and weight, and tell us whether it can be stored upright or horizontally. We’ll confirm the storage options with you in advance."],
      ["How do I collect my belongings?", "Agree on a collection date with Storum before coming to the warehouse."],
    ],
    product: "What would you like to store?",
    formIntro: "Tell us what you need to store and your preferred drop-off and collection dates.",
    details: "Quantity, dimensions and preferred storage dates",
  },
  ru: {
    title: "Хранение вещей в Батуми при переезде и ремонте | Storum",
    description: "Хранение упакованных личных вещей в Батуми на время ремонта или переезда. Укажите размеры вещей и даты, чтобы получить расчёт Storum.",
    heading: "Хранение вещей в Батуми",
    intro: "На время переезда или ремонта можно разместить надёжно упакованные вещи на паллете. Расскажите, что и на какой срок нужно оставить, чтобы мы согласовали условия хранения и рассчитали стоимость.",
    cta: "Узнать стоимость хранения",
    preparation: "Как подготовить вещи к хранению",
    steps: [
      ["Упакуйте вещи", "Сложите мелкие вещи в прочные коробки и отметьте хрупкие предметы."],
      ["Укажите размеры и даты", "Напишите, сколько у вас коробок или отдельных предметов, какого они размера и на какой срок нужно хранение."],
      ["Согласуйте сдачу вещей", "По заявке уточним, как разместить вещи на паллете и сколько будет стоить хранение."],
    ],
    faq: [
      ["Какие вещи можно хранить?", "Можно подать заявку на хранение надёжно упакованных личных вещей, подходящих для размещения на паллете. Возможность приёмки зависит от вида и размера вещей."],
      ["Сколько стоит хранение вещей?", "Стоимость зависит от объёма, срока хранения и необходимых операций. Для расчёта укажите список вещей, размеры и желаемые даты."],
      ["Что делать, если вещь не помещается на стандартную паллету?", "Сообщите размеры, вес и допустимое положение предмета. Условия размещения согласуем заранее."],
      ["Как забрать вещи со склада?", "Заранее согласуйте со Storum удобную дату вывоза."],
    ],
    product: "Какие вещи нужно хранить?",
    formIntro: "Опишите вещи и укажите, когда планируете их привезти и забрать.",
    details: "Количество, размеры и желаемые даты хранения",
  },
};

export const oversizedStorage = {
  ka: {
    heading: "არაგაბარიტული და გრძელი ტვირთის შენახვა",
    text: "ბათუმში ვიღებთ არაგაბარიტულ ტვირთს წინასწარი შეთანხმებით. გრძელი ტვირთის ვერტიკალურად ან ჰორიზონტალურად განთავსება დამოკიდებულია მის ზომებზე, წონასა და დასაშვებ მდგომარეობაზე.",
    cta: "მოითხოვეთ არაგაბარიტული ტვირთის შენახვის ფასი",
    formTitle: "არაგაბარიტული ტვირთის შენახვის გაანგარიშება",
    formIntro: "აღწერეთ ტვირთი, რომ შევათანხმოთ, როგორ განვათავსებთ მას და რა ეღირება შენახვა.",
    product: "რა ტვირთის შენახვა გსურთ?",
    details: "რაოდენობა, ზომები, წონა, შეფუთვა, დასაშვები მდგომარეობა და შენახვის თარიღები",
  },
  en: {
    heading: "Oversized and long cargo storage",
    text: "We accept oversized cargo in Batumi by prior arrangement. Long items can be stored upright or horizontally, depending on their dimensions, weight and permitted orientation.",
    cta: "Request an oversized cargo quote",
    formTitle: "Get a quote for oversized cargo",
    formIntro: "Describe your cargo so we can confirm how to store it and work out the cost.",
    product: "What cargo would you like to store?",
    details: "Quantity, dimensions, weight, packaging, permitted orientation and storage dates",
  },
  ru: {
    heading: "Хранение негабаритных и длинномерных грузов",
    text: "Принимаем негабаритные грузы в Батуми по предварительному согласованию. Длинномер можно разместить вертикально или горизонтально в зависимости от габаритов, веса и допустимого положения груза.",
    cta: "Запросить расчёт для негабарита",
    formTitle: "Расчёт хранения негабарита",
    formIntro: "Опишите груз, чтобы мы могли согласовать способ размещения и рассчитать стоимость.",
    product: "Какой груз нужно хранить?",
    details: "Количество, габариты, вес, упаковка, допустимое положение и даты хранения",
  },
};
