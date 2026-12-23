export function greet(name: string | undefined): string {
  return `Привет, ${name ?? "Гость"}!`;
}

export function applyDiscount(price: number, discount: number | null): number {
  return price - (discount ?? 0);
}

export function getErrorMessage(code: number | undefined): string {
  if (code === undefined) return "Неизвестная ошибка";
  if (code === 404) return "Не найдено";
  if (code === 500) return "Внутренняя ошибка";
  return `Ошибка ${code}`;
}
