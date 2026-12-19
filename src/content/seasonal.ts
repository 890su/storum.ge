import type { Locale } from "../lib/locales";
import type { SeasonalService } from "../lib/storage-services";
import type { StorageLandingCopy } from "./storage";
import { prices } from "../lib/pricing";

const motorcycleSpaces = 2;
const motorcycleMonthlyRate = motorcycleSpaces * prices.storagePerMonth;

export const seasonalStorage: Record<SeasonalService, Record<Locale, StorageLandingCopy>> = {
  "tire-storage": {
    ka: {
      title: "საბურავების სეზონური შენახვა ბათუმში | Storum",
      description: "გაიგეთ საბურავების სეზონური შენახვის ფასი ბათუმში. მიუთითეთ რაოდენობა, ზომა, აქვს თუ არა საბურავებს დისკები და შენახვის სასურველი ვადა.",
      heading: "საბურავების სეზონური შენახვა ბათუმში",
      intro: "თუ საბურავების კომპლექტისთვის სეზონებს შორის ადგილი გჭირდებათ, მოგვწერეთ მათი ზომა, რაოდენობა და სასურველი თარიღები. დავაზუსტებთ, შეგვიძლია თუ არა კომპლექტის მიღება და რა ეღირება შენახვა.",
      cta: "გაიგეთ საბურავების შენახვის ფასი",
      preparation: "როგორ შევათანხმოთ საბურავების ჩაბარება",
      steps: [
        ["მიუთითეთ რაოდენობა და ზომა", "მოგვწერეთ, რამდენი საბურავის შენახვა გსურთ და მიუთითეთ მათი ზომა, მაგალითად 205/55 R16."],
        ["დააზუსტეთ, აქვს თუ არა დისკები", "მიუთითეთ, დისკებზეა თუ არა დამონტაჟებული საბურავები."],
        ["შეათანხმეთ შენახვის თარიღები", "მოსვლამდე დააზუსტეთ ჩაბარებისა და გატანის თარიღები და შენახვის ღირებულება."],
      ],
      faq: [
        ["რა ღირს საბურავების სეზონური შენახვა?", "ფასის გასაგებად გამოგვიგზავნეთ საბურავების რაოდენობა, ზომა და სასურველი ვადა. ღირებულებას წინასწარ დავაზუსტებთ."],
        ["შეიძლება საბურავების დისკებით ჩაბარება?", "განაცხადში მიუთითეთ, არის თუ არა საბურავები დისკებზე. მიღების შესაძლებლობას წინასწარ დავადასტურებთ."],
        ["შეიძლება გატანის თარიღის შეცვლა?", "თუ გატანის თარიღი შეიცვლება, დაგვიკავშირდით წინასწარ, რომ ახალი თარიღი შევათანხმოთ."],
        ["უნდა დაგიკავშირდეთ საწყობში მოსვლამდე?", "დიახ, მოგვწერეთ ან დაგვირეკეთ, რომ საბურავების მიღება და ვიზიტის დრო შევათანხმოთ."],
      ],
      formIntro: "მოგვწერეთ კომპლექტის მონაცემები და შენახვის სასურველი თარიღები.",
      product: "საბურავების ზომა",
      details: "საბურავების რაოდენობა, დისკების არსებობა და შენახვის სასურველი ვადა",
    },
    en: {
      title: "Seasonal Tire Storage in Batumi | Storum",
      description: "Ask about seasonal tire storage in Batumi. Share your tire size, quantity, whether they’re mounted on rims, and your preferred dates for a quote.",
      heading: "Seasonal tire storage in Batumi",
      intro: "Need a place for a spare set of tires between seasons? Tell us the tire size, quantity and dates you have in mind. We’ll confirm whether we can accept the set and what storage will cost.",
      cta: "Get a tire storage quote",
      preparation: "How to arrange tire storage",
      steps: [
        ["Share the quantity and size", "Tell us how many tires you have and the size printed on the sidewall, such as 205/55 R16."],
        ["Tell us whether they’re mounted on rims", "Include this in the request so we can confirm whether we can accept your set."],
        ["Agree on drop-off and collection dates", "Confirm the dates and cost with Storum before coming to the warehouse."],
      ],
      faq: [
        ["How much does seasonal tire storage cost?", "Send us the size, number of tires and expected storage period so we can give you a quote."],
        ["Can I store tires mounted on rims?", "Tell us in your request if the tires are mounted on rims. We’ll confirm whether we can accept them."],
        ["Can I change my collection date?", "Contact us in advance if your preferred date changes so we can agree a new collection date."],
        ["Should I contact Storum before coming?", "Yes. Please call or message us first to confirm drop-off and a suitable time."],
      ],
      formIntro: "Tell us about your set of tires and your preferred dates.",
      product: "Tire size",
      details: "Number of tires, whether mounted on rims, and preferred storage dates",
    },
    ru: {
      title: "Сезонное хранение шин в Батуми | Storum",
      description: "Узнайте стоимость сезонного хранения шин в Батуми. Для расчёта укажите размер, количество, наличие дисков и даты хранения.",
      heading: "Сезонное хранение шин в Батуми",
      intro: "Нужно место для комплекта шин между сезонами? Напишите размер, количество и даты, на которые вам нужно хранение. Согласуем возможность приёмки и рассчитаем стоимость.",
      cta: "Узнать стоимость хранения шин",
      preparation: "Как согласовать хранение шин",
      steps: [
        ["Укажите количество и размер", "Напишите, сколько шин хотите оставить, и размер с боковины, например 205/55 R16."],
        ["Сообщите, есть ли диски", "Укажите, установлены ли шины на диски. Так мы сможем проверить условия приёмки вашего комплекта."],
        ["Согласуйте даты сдачи и выдачи", "Перед приездом на склад уточните со Storum даты и стоимость хранения."],
      ],
      faq: [
        ["Сколько стоит сезонное хранение шин?", "Для расчёта пришлите размер, количество шин и желаемый срок. Стоимость согласуем заранее."],
        ["Можно ли сдать шины на дисках?", "Укажите в заявке, установлены ли шины на диски. Возможность приёмки комплекта подтвердим отдельно."],
        ["Можно ли изменить дату выдачи?", "Если дата изменилась, свяжитесь со Storum заранее, чтобы согласовать новый день выдачи."],
        ["Нужно ли звонить перед приездом?", "Да. Напишите или позвоните, чтобы согласовать приёмку и время визита."],
      ],
      formIntro: "Укажите размер, количество шин и даты, чтобы мы рассчитали хранение вашего комплекта.",
      product: "Размер шин",
      details: "Количество шин, наличие дисков и желаемые даты хранения",
    },
  },
  "motorcycle-storage": {
    ka: {
      title: "მოტოციკლის შენახვა ბათუმში | Storum",
      description: `მოტოციკლის შენახვა ბათუმში სეზონურად ან გამგზავრების პერიოდში. ერთი მოტოციკლი ${motorcycleSpaces} პალეტის ადგილს იკავებს. გაანგარიშებისთვის მიუთითეთ მოდელი და თარიღები.`,
      heading: "მოტოციკლის შენახვა ბათუმში",
      price: { monthly: motorcycleMonthlyRate, unit: "თვეში ერთ მოტოციკლზე" },
      intro: `თუ გამგზავრების ან სეზონური შესვენების დროს მოტოციკლისთვის ადგილი გჭირდებათ, მოგვწერეთ მისი მოდელი და თარიღები. ერთი მოტოციკლი ${motorcycleSpaces} პალეტის ადგილს იკავებს. მიღებასა და შენახვის ფასს წინასწარ შევათანხმებთ.`,
      cta: "შეათანხმეთ მოტოციკლის შენახვა",
      preparation: "როგორ შევათანხმოთ მოტოციკლის შენახვა",
      steps: [
        ["მოგვწერეთ მოდელი და ზომები", "მიუთითეთ მოტოციკლის მარკა და მოდელი. თუ იცით, დაამატეთ მისი სიგრძე და სიგანე."],
        ["მიუთითეთ შენახვის თარიღები", "მოგვწერეთ, როდის გსურთ მოტოციკლის ჩაბარება და სავარაუდოდ როდის გაიტანთ."],
        ["წინასწარ შეათანხმეთ ვიზიტი", "მოსვლამდე დააზუსტეთ თავისუფალი ადგილი, მიღების პირობები და ღირებულება."],
      ],
      faq: [
        ["რამდენ ადგილს იკავებს ერთი მოტოციკლი?", `ერთი მოტოციკლი ${motorcycleSpaces} პალეტის ადგილს იკავებს.`],
        ["რა ღირს მოტოციკლის შენახვა?", `ერთი მოტოციკლის შენახვა თვეში ${motorcycleMonthlyRate} ლარი ღირს. ტარიფი ${motorcycleSpaces} პალეტის ადგილის მიხედვით ითვლება.`],
        ["შეიძლება მოტოციკლის დატოვება გამგზავრების პერიოდში?", "მიუთითეთ სასურველი თარიღები. თავისუფალ ადგილსა და მიღების პირობებს წინასწარ დავადასტურებთ."],
        ["როგორ შევათანხმო მოტოციკლის გატანა?", "დაგვიკავშირდით საწყობში მოსვლამდე, რომ გატანის თარიღი შევათანხმოთ."],
      ],
      formIntro: "შენახვის პირობების დასაზუსტებლად მიუთითეთ მოტოციკლის მოდელი და თარიღები.",
      product: "მოტოციკლის მარკა და მოდელი",
      details: "ზომები და ჩაბარებისა და გატანის სავარაუდო თარიღები",
    },
    en: {
      title: "Motorcycle Storage in Batumi | Storum",
      description: `Ask about motorcycle storage in Batumi for the off-season or while you’re away. One motorcycle uses ${motorcycleSpaces} pallet spaces. Share your model and dates for a quote.`,
      heading: "Motorcycle storage in Batumi",
      price: { monthly: motorcycleMonthlyRate, unit: "per motorcycle / month" },
      intro: `Need somewhere to leave a motorcycle in the off-season or while you’re away? One motorcycle uses ${motorcycleSpaces} pallet spaces. Send us your model and dates so we can confirm availability, drop-off conditions and cost before you visit.`,
      cta: "Enquire about motorcycle storage",
      preparation: "How to arrange motorcycle storage",
      steps: [
        ["Tell us the make and model", "Include the length and width if you know them."],
        ["Share the dates you need", "Tell us when you expect to drop off and collect the motorcycle."],
        ["Confirm the arrangements before visiting", "We’ll check space for your dates and confirm drop-off conditions and cost."],
      ],
      faq: [
        ["How much space does one motorcycle use?", `One motorcycle uses ${motorcycleSpaces} pallet spaces.`],
        ["How much does motorcycle storage cost?", `Storage costs GEL ${motorcycleMonthlyRate} per motorcycle per month, based on ${motorcycleSpaces} pallet spaces.`],
        ["Can I leave the motorcycle while I’m away?", "Include your travel dates in the request. We’ll confirm whether space is available for that period."],
        ["How do I arrange collection?", "Call or message Storum in advance to agree a collection date."],
      ],
      formIntro: "Send your motorcycle model and preferred dates so we can confirm storage arrangements.",
      product: "Motorcycle make and model",
      details: "Dimensions and expected drop-off and collection dates",
    },
    ru: {
      title: "Хранение мотоциклов в Батуми | Storum",
      description: `Хранение мотоцикла в Батуми в межсезонье или на время отъезда. Один мотоцикл занимает ${motorcycleSpaces} паллето-места. Укажите модель и даты для расчёта.`,
      heading: "Хранение мотоциклов в Батуми",
      price: { monthly: motorcycleMonthlyRate, unit: "за мотоцикл в месяц" },
      intro: `Нужно оставить мотоцикл в Батуми в межсезонье или на время отъезда? Один мотоцикл занимает ${motorcycleSpaces} паллето-места. Сообщите модель и нужные даты, чтобы мы подтвердили наличие места, условия приёмки и стоимость.`,
      cta: "Согласовать хранение мотоцикла",
      preparation: "Как согласовать хранение мотоцикла",
      steps: [
        ["Сообщите марку и модель", "Добавьте длину и ширину мотоцикла, если они известны."],
        ["Укажите даты", "Напишите, когда планируете привезти и забрать мотоцикл."],
        ["Согласуйте визит заранее", "Перед приездом подтвердите наличие места, условия сдачи и стоимость хранения."],
      ],
      faq: [
        ["Сколько места занимает один мотоцикл?", `Один мотоцикл занимает ${motorcycleSpaces} паллето-места.`],
        ["Сколько стоит хранение мотоцикла?", `Хранение стоит ${motorcycleMonthlyRate} GEL за мотоцикл в месяц. Ставка рассчитывается по двум паллето-местам.`],
        ["Можно ли оставить мотоцикл на время отъезда?", "Укажите предполагаемый период в заявке. Проверим наличие места на эти даты и согласуем приёмку."],
        ["Как забрать мотоцикл?", "Напишите или позвоните заранее, чтобы согласовать дату выдачи."],
      ],
      formIntro: "Опишите мотоцикл и укажите даты, чтобы мы могли согласовать условия хранения.",
      product: "Марка и модель мотоцикла",
      details: "Габариты и предполагаемые даты сдачи и выдачи",
    },
  },
};
