export type DashboardStat = {
  label: string;
  value: string;
  icon: 'models' | 'views' | 'downloads' | 'likes';
};

export const dashboardStats: DashboardStat[] = [
  { label: 'Total Models', value: '128', icon: 'models' },
  { label: 'Total Views', value: '3.2K', icon: 'views' },
  { label: 'Downloads', value: '842', icon: 'downloads' },
  { label: 'Likes', value: '1.1K', icon: 'likes' },
];

export const dashboardWelcome = {
  title: 'Welcome back, Arun.',
  description: 'Explore, view and interact with 3D models in real time.',
};

export type ModelDetailsData = {
  name: string;
  category: string;
  rating: string;
  reviews: number;
  specs: Array<[string, string]>;
  modelUrl: string;
  image: string;
  description: string;
};

export const modelDetails: ModelDetailsData = {
  name: 'Modern Chair',
  category: 'Chair',
  rating: '4.8',
  reviews: 56,
  specs: [['Format', 'GLB'], ['File Size', '6.2 MB'], ['Dimensions', '80 × 70 × 85 cm'], ['Polygons', '24,532'], ['Uploaded By', 'Admin'], ['Uploaded On', '12 May 2024']],
  modelUrl: '/models/modern-chair.glb',
  image: '/images/models/modern-chair.jpg',
  description: 'A comfortable modern chair with premium quality materials. Perfect for interior visualization and AR placement.',
};

export type SimilarModel = {
  name: string;
  category: string;
  rating: string;
  color: string;
  image?: string;
  id?: string;
  views?: number;
  downloads?: number;
};

export type ModelListItem = SimilarModel & {
  id: string;
  views: number;
  downloads: number;
  createdAt: number;
};

export const modelCategories = ['All', 'Furniture', 'Interior', 'Architecture', 'Vehicles', 'Electronics'];

export const models: ModelListItem[] = [
  { id: 'modern-chair', name: 'Modern Chair', category: 'Furniture', rating: '4.8', color: 'main', image: '/images/models/modern-chair.jpg', views: 1240, downloads: 286, createdAt: 8 },
  { id: 'lounge-chair', name: 'Lounge Chair', category: 'Interior', rating: '4.7', color: 'blue', image: '/images/models/lounge-chair.jpg', views: 980, downloads: 214, createdAt: 7 },
  { id: 'wooden-chair', name: 'Wooden Chair', category: 'Furniture', rating: '4.7', color: 'wood', image: '/images/models/wooden-chair.jpg', views: 860, downloads: 198, createdAt: 6 },
  { id: 'minimal-chair', name: 'Minimal Chair', category: 'Interior', rating: '4.6', color: 'white', image: '/images/models/minimal-chair.jpg', views: 734, downloads: 175, createdAt: 5 },
  { id: 'comfort-chair', name: 'Comfort Chair', category: 'Furniture', rating: '4.5', color: 'yellow', views: 642, downloads: 149, createdAt: 4 },
  { id: 'office-chair', name: 'Office Chair', category: 'Furniture', rating: '4.5', color: 'black', image: '/images/models/office-chair.jpg', views: 588, downloads: 133, createdAt: 3 },
  { id: 'city-building', name: 'City Building', category: 'Architecture', rating: '4.9', color: 'blue', views: 1520, downloads: 321, createdAt: 2 },
  { id: 'electric-scooter', name: 'Electric Scooter', category: 'Vehicles', rating: '4.4', color: 'black', views: 450, downloads: 97, createdAt: 1 },
];

export const similarModels: SimilarModel[] = [
  { name: 'Lounge Chair', category: 'Chair', rating: '4.7', color: 'blue', image: '/images/models/lounge-chair.jpg' },
  { name: 'Wooden Chair', category: 'Chair', rating: '4.7', color: 'wood', image: '/images/models/wooden-chair.jpg' },
  { name: 'Minimal Chair', category: 'Chair', rating: '4.7', color: 'white', image: '/images/models/minimal-chair.jpg' },
  { name: 'Comfort Chair', category: 'Chair', rating: '4.5', color: 'yellow' },
  { name: 'Office Chair', category: 'Chair', rating: '4.5', color: 'black', image: '/images/models/office-chair.jpg' },
];

export type ModelCategory = { name: string; modelCount: number; image: string };
export const modelCategoryCards: ModelCategory[] = [
  { name: 'Furniture', modelCount: 32, image: '/images/models/modern-chair.jpg' },
  { name: 'Interior', modelCount: 24, image: '/images/models/lounge-chair.jpg' },
  { name: 'Architecture', modelCount: 18, image: '/images/models/modern-chair.jpg' },
  { name: 'Vehicles', modelCount: 15, image: '/images/models/office-chair.jpg' },
  { name: 'Electronics', modelCount: 11, image: '/images/models/minimal-chair.jpg' },
];

export type ModelCollection = { name: string; modelCount: number; description: string; image: string };
export const collections: ModelCollection[] = [
  { name: 'Featured Models', modelCount: 24, description: 'Hand-picked models from the community.', image: '/images/models/modern-chair.jpg' },
  { name: 'Interior Design', modelCount: 18, description: 'Bring rooms to life with detailed assets.', image: '/images/models/lounge-chair.jpg' },
  { name: 'Office Furniture', modelCount: 14, description: 'Functional pieces for modern workspaces.', image: '/images/models/office-chair.jpg' },
  { name: 'My Favorites', modelCount: 6, description: 'Your saved models in one place.', image: '/images/models/wooden-chair.jpg' },
];

export const favoriteModels = models.slice(0, 6);
export const recentModels = models.slice(0, 5).map((model, index) => ({ model, viewedAt: index === 0 ? 'Today' : `${index} days ago` }));
