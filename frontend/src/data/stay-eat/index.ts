import { FOOD_CATEGORIES, FOOD_OPTIONS } from "@/data/stay-eat/foods";
import { STAY_CATEGORIES, STAY_OPTIONS } from "@/data/stay-eat/stays";
import type { FoodOption, StayOption } from "@/types/stay-eat";

export { FOOD_CATEGORIES, FOOD_OPTIONS, STAY_CATEGORIES, STAY_OPTIONS };

export function getStaysByDestinationSlug(slug: string): StayOption[] {
  return STAY_OPTIONS.filter((item) => item.destinationSlug === slug);
}

export function getFoodsByDestinationSlug(slug: string): FoodOption[] {
  return FOOD_OPTIONS.filter((item) => item.destinationSlug === slug);
}
