// Facts only from veon/client-digest.md and veon/client.json (ids in comments).
export const phones = [
  { tel: "+380673745886", text: "+380 67 374 58 86" },
  { tel: "+380673232099", text: "+380 67 323 20 99" },
] as const;
export const email = "office@arthaus-bud.ua";
export const address = "м. Львів, вул. Щирецька, 12";
export const social = {
  instagram: "https://www.instagram.com/arthouse.bud/",
  facebook: "https://www.facebook.com/arthousebud1/",
};

export type TechId = "min" | "pir" | "eco";
export type FloorId = "1" | "1.5" | "2";

// B-023: $ per m2 for houses over 130 m2 (delivery and assembly in Ukraine included, foundation separate).
export const techs: { id: TechId; name: string; short: string; rate: Record<FloorId, number> }[] = [
  { id: "min", name: "Мінвата (панельно-фабричний)", short: "Мінвата", rate: { "1": 400, "1.5": 350, "2": 370 } },
  { id: "pir", name: "ПІР", short: "ПІР", rate: { "1": 420, "1.5": 370, "2": 400 } },
  { id: "eco", name: "ЕКО з коноплі", short: "ЕКО з коноплі", rate: { "1": 500, "1.5": 450, "2": 470 } },
];
export const floors: { id: FloorId; label: string }[] = [
  { id: "1", label: "1" },
  { id: "1.5", label: "1,5" },
  { id: "2", label: "2" },
];

// B-006 / B-023: surcharge by area; below 60 m2 individually.
export function surcharge(area: number): number | null {
  if (area >= 130) return 0;
  if (area >= 100) return 0.1;
  if (area >= 60) return 0.15;
  return null;
}

export const villages = [
  { id: "lypnyky", name: "Липники", type: "дачний каркасний будинок", max: 768 },
  { id: "zapytiv", name: "Запитів", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "bartativ", name: "Бартатів", type: "двоповерховий каркасний будинок, внутрішні роботи", max: 768 },
  { id: "solonka", name: "Солонка", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "malekhiv", name: "Малехів", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "rudno", name: "Рудно", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "navariia", name: "Наварія", type: "двоповерховий каркасний будинок, внутрішні роботи", max: 1024 },
  { id: "zvenyhorod", name: "Звенигород", type: "двоповерховий каркасний будинок, внутрішні роботи", max: 1024 },
  { id: "murovane", name: "Муроване", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "porshna", name: "Поршна", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "dobrotvir", name: "Добротвір", type: "двоповерховий каркасний будинок", max: 1024 },
  { id: "yavoriv", name: "Яворів", type: "двоповерховий каркасний будинок", max: 1024 },
];

export function srcset(base: string, max = 1024): string {
  return [480, 768, 1024].filter((w) => w <= max).map((w) => `img/${base}-${w}.webp ${w}w`).join(", ");
}
