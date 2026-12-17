// Screenshots for case-study galleries. Drop files into src/assets/work/<slug>/
// named <group>-<nn>-<name>.png (group: web, admin, mobile or desktop); they
// appear automatically, grouped and in name order. Missing files are skipped.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/work/*/*.{png,jpg,jpeg,webp}', { eager: true });

export type Shot = { key: string; src: ImageMetadata; caption: string; group: string; phone: boolean };

const groups = [
  { id: 'web', label: 'Web' },
  { id: 'admin', label: 'Admin' },
  { id: 'desktop', label: 'Desktop app' },
  { id: 'mobile', label: 'Mobile app' },
];

const pretty = (key: string) => {
  const words = key.replace(/^[a-z]+-\d+-/, '').replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export function screensFor(slug: string, captions: Record<string, string>) {
  const shots: Shot[] = Object.entries(files)
    .filter(([path]) => path.split('/').at(-2) === slug)
    .map(([path, mod]) => {
      const key = path.split('/').at(-1)!.replace(/\.[a-z]+$/, '');
      const group = key.split('-')[0];
      return { key, src: mod.default, caption: captions[key] ?? pretty(key), group, phone: group === 'mobile' };
    })
    .sort((a, b) => a.key.localeCompare(b.key));

  return groups
    .map((g) => ({ ...g, shots: shots.filter((s) => s.group === g.id) }))
    .filter((g) => g.shots.length > 0);
}
