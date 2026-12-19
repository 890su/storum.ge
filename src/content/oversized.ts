import type { Locale } from "../lib/locales";
import { formatGel, palletDimensionsCm, prices } from "../lib/pricing";
import type { StorageLandingCopy } from "./storage";

const pallet = `${palletDimensionsCm.width} × ${palletDimensionsCm.length}`;
const height = palletDimensionsCm.height;
const manual = (locale: Locale) => formatGel(prices.manualHandlingPerTonne, locale);

export const oversizedPage: Record<Locale, StorageLandingCopy> = {
  ka: {
    title: "არაგაბარიტული და გრძელი ტვირთის შენახვა ბათუმში | Storum",
    description: "არაგაბარიტული და გრძელი ტვირთის შენახვა ბათუმში წინასწარი შეთანხმებით: ვერტიკალური ან ჰორიზონტალური განთავსება. აღწერეთ ტვირთი და გამოგითვლით ღირებულებას.",
    heading: "არაგაბარიტული და გრძელი ტვირთის შენახვა ბათუმში",
    intro: "გჭირდებათ ადგილი გრძელი ტვირთისთვის ან ისეთი ტვირთისთვის, რომელიც სტანდარტულ პალეტზე არ ეტევა? მოგვწერეთ ზომები, წონა და დასაშვები მდგომარეობა. შევათანხმებთ, როგორ განვათავსოთ ტვირთი — ვერტიკალურად თუ ჰორიზონტალურად — და გამოვითვლით შენახვისა და დატვირთვა-გადმოტვირთვის ღირებულებას.",
    cta: "მოითხოვეთ არაგაბარიტული ტვირთის შენახვის ფასი",
    preparation: "როგორ შევათანხმოთ არაგაბარიტული ტვირთის შენახვა",
    steps: [
      ["აღწერეთ ტვირთი", "მიუთითეთ ტვირთის სახეობა, ადგილების რაოდენობა და ერთი ადგილის სიგრძე, სიგანე, სიმაღლე და წონა."],
      ["მიუთითეთ მდგომარეობა და შეფუთვა", "მოგვწერეთ, შეიძლება თუ არა ტვირთის ვერტიკალურად შენახვა, აქვს თუ არა შეფუთვა და როგორ შეიძლება მისი აწევა."],
      ["შეათანხმეთ თარიღები", "მიუთითეთ, როდის აპირებთ ტვირთის შემოტანას და რა ვადით. მიღების შესაძლებლობასა და ღირებულებას მოსვლამდე დავადასტურებთ."],
    ],
    faq: [
      ["რომელი ტვირთი ითვლება არაგაბარიტულად?", `ტვირთი, რომელიც არ ეტევა სტანდარტულ ევროპალეტზე (${pallet} სმ, სიმაღლე ${height} სმ-მდე) ან განსაკუთრებულ მდგომარეობას საჭიროებს. გამოგვიგზავნეთ ზომები და დავადასტურებთ, შეგვიძლია თუ არა მისი მიღება.`],
      ["შეიძლება გრძელი ტვირთის ვერტიკალურად შენახვა?", "ეს დამოკიდებულია ტვირთის ზომებზე, წონასა და დასაშვებ მდგომარეობაზე. მიუთითეთ ისინი განაცხადში და შევათანხმებთ ვერტიკალურ ან ჰორიზონტალურ განთავსებას."],
      ["რა ღირს არაგაბარიტული ტვირთის შენახვა?", `შენახვის ღირებულებას განაცხადის მიხედვით ვითვლით: ის დამოკიდებულია დაკავებულ ადგილსა და ვადაზე. მძიმე ან არაგაბარიტული ტვირთის ხელით გადმოტვირთვა და დატვირთვა ${manual("ka")} ლარი ღირს ერთ ტონაზე.`],
      ["საჭიროა თუ არა მოსვლის წინასწარ შეთანხმება?", "დიახ. არაგაბარიტულ ტვირთს მხოლოდ წინასწარი შეთანხმებით ვიღებთ. საწყობში მოსვლამდე მოგვწერეთ ან დაგვირეკეთ."],
    ],
    formIntro: "აღწერეთ ტვირთი, რომ შევათანხმოთ, როგორ განვათავსებთ მას და რა ეღირება შენახვა.",
    product: "რა ტვირთის შენახვა გსურთ?",
    details: "რაოდენობა, ზომები, წონა, შეფუთვა, დასაშვები მდგომარეობა და შენახვის თარიღები",
  },
  en: {
    title: "Oversized and Long Cargo Storage in Batumi | Storum",
    description: "Oversized and long cargo storage in Batumi by prior arrangement, stored upright or horizontally. Describe your cargo and we’ll work out the cost.",
    heading: "Oversized and long cargo storage in Batumi",
    intro: "Need somewhere for long items or cargo that won’t fit on a standard pallet? Send us the dimensions, weight and permitted orientation. We’ll agree how to store it, upright or horizontally, and quote storage and handling.",
    cta: "Request an oversized cargo quote",
    preparation: "How to arrange oversized cargo storage",
    steps: [
      ["Describe the cargo", "Tell us what it is, how many pieces there are, and the length, width, height and weight of each piece."],
      ["Explain orientation and packaging", "Let us know whether it can be stored upright, how it is packed and how it can be lifted."],
      ["Agree the dates", "Tell us when you plan to bring it and for how long. We’ll confirm whether we can accept it and the cost before you arrive."],
    ],
    faq: [
      ["What counts as oversized cargo?", `Anything that doesn’t fit on a standard euro pallet (${pallet} cm, up to ${height} cm high) or needs a particular orientation. Send us the dimensions and we’ll confirm whether we can accept it.`],
      ["Can long items be stored upright?", "That depends on the dimensions, weight and permitted orientation. Include them in your request and we’ll agree upright or horizontal storage."],
      ["How much does oversized cargo storage cost?", `We quote storage for each request based on the space used and the period. Manual unloading and loading of heavy or oversized cargo costs GEL ${manual("en")} per tonne.`],
      ["Do I need to arrange delivery in advance?", "Yes. We accept oversized cargo only by prior arrangement, so please message or call us before coming to the warehouse."],
    ],
    formIntro: "Describe your cargo so we can confirm how to store it and work out the cost.",
    product: "What cargo would you like to store?",
    details: "Quantity, dimensions, weight, packaging, permitted orientation and storage dates",
  },
  ru: {
    title: "Хранение негабаритных и длинномерных грузов в Батуми | Storum",
    description: "Хранение негабаритных грузов и длинномеров в Батуми по предварительному согласованию: вертикальное или горизонтальное размещение. Опишите груз, и мы рассчитаем стоимость.",
    heading: "Хранение негабаритных и длинномерных грузов в Батуми",
    intro: "Нужно место для длинномера или груза, который не помещается на стандартную паллету? Напишите габариты, вес и допустимое положение. Согласуем, как разместить груз — вертикально или горизонтально, — и рассчитаем стоимость хранения и погрузочных работ.",
    cta: "Запросить расчёт для негабарита",
    preparation: "Как согласовать хранение негабарита",
    steps: [
      ["Опишите груз", "Укажите, что это за груз, сколько мест, длину, ширину, высоту и вес одного места."],
      ["Уточните положение и упаковку", "Напишите, можно ли хранить груз вертикально, есть ли упаковка и как его можно поднимать."],
      ["Согласуйте даты", "Сообщите, когда планируете привезти груз и на какой срок. Подтвердим возможность приёмки и стоимость до приезда."],
    ],
    faq: [
      ["Какие грузы считаются негабаритными?", `Грузы, которые не помещаются на стандартную европаллету (${pallet} см, высота до ${height} см) или требуют особого положения. Пришлите габариты, и мы подтвердим, можем ли принять груз.`],
      ["Можно ли хранить длинномер вертикально?", "Это зависит от габаритов, веса и допустимого положения груза. Укажите их в заявке, и мы согласуем вертикальное или горизонтальное размещение."],
      ["Сколько стоит хранение негабарита?", `Стоимость хранения рассчитываем по заявке: она зависит от занимаемого места и срока. Ручная разгрузка и погрузка тяжеловесных или негабаритных грузов стоит ${manual("ru")} GEL за тонну.`],
      ["Нужно ли согласовывать приезд заранее?", "Да. Негабаритные грузы принимаем только по предварительному согласованию. Напишите или позвоните до приезда на склад."],
    ],
    formIntro: "Опишите груз, чтобы мы могли согласовать способ размещения и рассчитать стоимость.",
    product: "Какой груз нужно хранить?",
    details: "Количество, габариты, вес, упаковка, допустимое положение и даты хранения",
  },
};
