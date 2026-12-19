import type { Locale } from "../lib/locales";
import type { StorageInquiry } from "../lib/storage-services";

export interface StorageImage {
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
}

const sized = (name: string, full: number, height: number) => ({
  src: `/assets/${name}-${full}.webp`,
  srcset: `/assets/${name}-720.webp 720w, /assets/${name}-1080.webp 1080w, /assets/${name}-${full}.webp ${full}w`,
  width: full,
  height,
});

export const storageImages: Record<StorageInquiry, StorageImage> = {
  "regular-inventory-storage": {
    ...sized("warehouse-long", 1362, 736),
    alt: {
      ka: "საწყობის ჭრილის ილუსტრაცია: პალეტების თაროები სასაქონლო მარაგით და ჩანგლიანი დამტვირთველი.",
      en: "Warehouse cutaway illustration: pallet racking with stock and a forklift.",
      ru: "Иллюстрация склада в разрезе: стеллажи с паллетами товарного запаса и погрузчик.",
    },
  },
  "temporary-inventory-storage": {
    ...sized("temporary-inventory-storage", 1361, 736),
    alt: {
      ka: "საწყობის ჭრილის ილუსტრაცია: ახლად მიღებული პარტია პალეტებზე, ოქროსფრად მონიშნული, და თავისუფალი თაროები.",
      en: "Warehouse cutaway illustration: a newly received shipment on pallets highlighted in gold beside free rack space.",
      ru: "Иллюстрация склада в разрезе: только что принятая партия на паллетах выделена золотым, рядом свободные места на стеллажах.",
    },
  },
  "oversized-storage": {
    ...sized("oversized-storage", 1361, 736),
    alt: {
      ka: "საწყობის ჭრილის ილუსტრაცია: გრძელი ტვირთი კონსოლურ თაროებზე, ვერტიკალურად დაყენებული მილები და დამტვირთველი გრძელი შეკვრით.",
      en: "Warehouse cutaway illustration: long loads on cantilever racks, pipes stored upright and a forklift carrying a long bundle.",
      ru: "Иллюстрация склада в разрезе: длинномеры на консольных стеллажах, трубы на вертикальном хранении и погрузчик с длинной пачкой.",
    },
  },
  "personal-storage": {
    ...sized("personal-storage", 1361, 736),
    alt: {
      ka: "საწყობის ჭრილის ილუსტრაცია: შეფუთული პირადი ნივთები, ავეჯი, ველოსიპედი და ყუთები პალეტებზე.",
      en: "Warehouse cutaway illustration: wrapped personal belongings, furniture, a bicycle and boxes on pallets.",
      ru: "Иллюстрация склада в разрезе: упакованные личные вещи, мебель, велосипед и коробки на паллетах.",
    },
  },
  "tire-storage": {
    ...sized("tire-storage", 1361, 736),
    alt: {
      ka: "საწყობის ჭრილის ილუსტრაცია: საბურავები თაროებზე და ოქროსფრად მონიშნული ერთი კომპლექტი დისკებით.",
      en: "Warehouse cutaway illustration: tyres on racks with one set of wheels highlighted in gold.",
      ru: "Иллюстрация склада в разрезе: шины на стеллажах, один комплект колёс на дисках выделен золотым.",
    },
  },
  "motorcycle-storage": {
    ...sized("motorcycle-storage", 1361, 736),
    alt: {
      ka: "საწყობის ჭრილის ილუსტრაცია: გადაფარებული მოტოციკლები იატაკზე და ოქროსფრად მონიშნული ერთი მოტოციკლი.",
      en: "Warehouse cutaway illustration: covered motorcycles on the floor with one motorcycle highlighted in gold.",
      ru: "Иллюстрация склада в разрезе: мотоциклы под чехлами на полу, один мотоцикл выделен золотым.",
    },
  },
};
