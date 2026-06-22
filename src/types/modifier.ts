export type TModifierGroups = {
  id: string;
  name: string;
  num_min: number;
  num_max: number;
  type: number;
  is_required: boolean;
  sort_order: number;
  modifiers: TModifiers[];
};

export type TModifiers = {
  id: string;
  name: string;
  description: string;
  price: number;
  visible: boolean;
  photo_url: string;
  sort_order: number;
};

export type TModifierOorderDishes = {
  external_modifier_id: number;
  id: string;
  modifier_id: string;
  modifier_name: string;
  price: number;
  quantity: number;
};
