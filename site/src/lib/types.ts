export interface Director {
  name: string;
  title: string;
  photo: string;
}

export interface Facility {
  slug: string;
  name: string;
  region: string;
  district: string;
  type: "요양원" | "요양병원";
  address: string;
  phone: string;
  capacity: number;
  established: string;
  thumbnail: string;
  gallery: string[];
  director: Director;
  features: string[];
  description: string;
}

export interface Interview {
  directorName: string;
  directorTitle: string;
  facilitySlug: string;
  date: string;
  content: string;
}

export interface NewsItem {
  facilitySlug: string;
  title: string;
  date: string;
  category: string;
  content: string;
  slug: string;
}
