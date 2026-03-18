export interface Space {
  name: string;
  area: number;
  description: string;
}

export interface Volume {
  name: string;
  dimensions: string;
  material: string;
}

export interface ArchitecturalOutput {
  summary: string;
  plan: {
    spaces: Space[];
    circulation: string;
    area: number;
  };
  massing: {
    volumes: Volume[];
    heights: string;
  };
  normative: {
    compliance: string[];
    risks: string[];
  };
  materials: string[];
  cost: {
    estimate: string;
    factors: string[];
  };
  alternatives: string[];
  refinement_instructions: string[];
}
