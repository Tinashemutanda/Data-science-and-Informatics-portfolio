export type Project = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  methods: string[];
  repository_url: string | null;
  demo_url: string | null;
  published: boolean;
};
