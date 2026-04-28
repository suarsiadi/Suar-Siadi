export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  isFree: boolean;
  price: number | string;
  image: string;
  lessons: number;
  duration: string;
}

export type Category = 'All' | 'Marketing' | 'Tech' | 'Business' | 'Remote';
