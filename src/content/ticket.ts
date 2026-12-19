import type { Locale } from "../lib/locales";
import { palletSize } from "./site";

export const ticketPaths: Record<Locale, string> = {
  ka: "/design-4/",
  en: "/en/design-4/",
  ru: "/ru/design-4/",
};

type TicketCopy = {
  title: string; subtitle: string; rateUnit: string; estimate: string; diagram: string; illustrative: string; imageAlt: string;
  handling: string; perPallet: string; storage: string; dimensions: string; meter: string;
  decrease: string; increase: string; exactQuote: string; menu: string; navigation: string; languages: string; call: string;
  quoteSummary: string; edit: string; more: string; invalid: string; skip: string;
};

export const ticketCopy: Record<Locale, TicketCopy> = {
  ka: {
    title: "საწყობი ბათუმში", subtitle: "ზედმეტი ფართის ქირის გარეშე", rateUnit: "ერთ პალეტ-ადგილზე თვეში", estimate: "შენახვის გაანგარიშება",
    diagram: "პალეტ-ადგილის ზომები", illustrative: "პირობითი ილუსტრაცია — არა საწყობის გეგმა",
    imageAlt: "საწყობის ჭრილის ილუსტრაცია: პალეტების თაროები, ზედა იარუსზე გრძელი ტვირთი, ვერტიკალურად დაყენებული მილები და ოქროსფრად მონიშნული ერთი პალეტი.",
    handling: "სასაწყობე ოპერაციები", perPallet: "ერთ პალეტზე თითო ოპერაციისთვის",
    storage: "შენახვა", dimensions: `ევროპალეტი ტვირთით: ${palletSize} სმ.`, meter: "მ",
    decrease: "შემცირება", increase: "გაზრდა", exactQuote: "ზუსტი გაანგარიშების მიღება",
    menu: "მენიუ", navigation: "მთავარი მენიუ", languages: "გვერდის ენა", quoteSummary: "თქვენი გაანგარიშება",
    call: "Storum-ში დარეკვა",
    edit: "გაანგარიშების შეცვლა", more: "კომპანია და სხვა დეტალები", invalid: "შეამოწმეთ გაანგარიშების ველები.",
    skip: "შინაარსზე გადასვლა",
  },
  en: {
    title: "Pallet storage in Batumi", subtitle: "Only the space you need", rateUnit: "per pallet space / month", estimate: "Storage estimate",
    diagram: "One pallet space, measured", illustrative: "Illustration, not a plan of the warehouse",
    imageAlt: "Warehouse cutaway illustration: pallet racking, long loads on the top level, pipes stored upright and one pallet highlighted in gold.",
    handling: "Handling options", perPallet: "per pallet for each operation",
    storage: "Storage", dimensions: `Loaded Euro pallet: ${palletSize} cm.`, meter: "m",
    decrease: "Decrease", increase: "Increase", exactQuote: "Get an exact quote",
    menu: "Menu", navigation: "Main navigation", languages: "Page language", quoteSummary: "Your estimate",
    call: "Call Storum",
    edit: "Edit estimate", more: "Company and other details", invalid: "Check the fields in your estimate.",
    skip: "Skip to content",
  },
  ru: {
    title: "Склад в Батуми", subtitle: "Без аренды лишних метров", rateUnit: "за паллето-место в месяц", estimate: "Расчёт хранения",
    diagram: "Одно паллето-место: размеры", illustrative: "Условная иллюстрация, не план склада",
    imageAlt: "Иллюстрация склада в разрезе: стеллажи с паллетами, длинномерный груз на верхнем ярусе, трубы на вертикальном хранении и одна паллета, выделенная золотым.",
    handling: "Складские операции", perPallet: "за паллету для каждой операции",
    storage: "Хранение", dimensions: `Европаллета с грузом: ${palletSize} см.`, meter: "м",
    decrease: "Уменьшить", increase: "Увеличить", exactQuote: "Получить точный расчёт",
    menu: "Меню", navigation: "Основное меню", languages: "Язык страницы", quoteSummary: "Ваш расчёт",
    call: "Позвонить в Storum",
    edit: "Изменить расчёт", more: "Компания и другие детали", invalid: "Проверьте поля калькулятора.",
    skip: "Перейти к содержанию",
  },
};
