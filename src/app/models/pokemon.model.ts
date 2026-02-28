export interface Pokemon {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  is_default: boolean;
  order: number;
  sprites: Sprites;
  stats: Stat[];
  types: Type[];
  abilities: Ability[];
  moves: Move[];
  species: Species;
  forms: Form[];
  cries: Cries;
  held_items: HeldItem[];
  location_area_encounters: string;
  past_abilities: PastAbility[];
  past_types: any[];
  past_stats: PastStat[];
  game_indices: GameIndex[];
}

export interface Sprites {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
  other: {
    dream_world: { front_default: string | null; front_female: string | null };
    home: {
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
    "official-artwork": {
      front_default: string | null;
      front_shiny: string | null;
    };
    showdown: {
      back_default: string | null;
      back_female: string | null;
      back_shiny: string | null;
      back_shiny_female: string | null;
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
  };
  versions: any;
}

export interface Stat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

export interface Type {
  slot: number;
  type: NamedAPIResource;
}

export interface Ability {
  ability: NamedAPIResource;
  is_hidden: boolean;
  slot: number;
}

export interface Move {
  move: NamedAPIResource;
  version_group_details: VersionGroupDetail[];
}

export interface VersionGroupDetail {
  level_learned_at: number;
  move_learn_method: NamedAPIResource;
  version_group: NamedAPIResource;
  order: number | null;
}

export interface Species {
  name: string;
  url: string;
}

export interface Form {
  name: string;
  url: string;
}

export interface Cries {
  latest: string;
  legacy: string;
}

export interface HeldItem {
  item: NamedAPIResource;
  version_details: VersionDetail[];
}

export interface VersionDetail {
  rarity: number;
  version: NamedAPIResource;
}

export interface PastAbility {
  abilities: AbilityDetail[];
  generation: NamedAPIResource;
}

export interface AbilityDetail {
  ability: NamedAPIResource | null;
  is_hidden: boolean;
  slot: number;
}

export interface PastStat {
  generation: NamedAPIResource;
  stats: Stat[];
}

export interface GameIndex {
  game_index: number;
  version: NamedAPIResource;
}

export interface NamedAPIResource {
  name: string;
  url: string;
}
