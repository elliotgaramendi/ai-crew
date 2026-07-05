export type CommandAction = {
  id: string;
  label: string;
  href: string;
  group: string;
  description?: string | null;
  external?: boolean;
  keywords?: string[];
};

export type CommandGroup = {
  heading: string;
  actions: CommandAction[];
};
