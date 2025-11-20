export interface DonutDataItem {
  name: string;
  value: number;
  color: string;
}

export interface BarDataItem {
  name: string;
  oquv: number;
  ilmiy: number;
}

// Types for Dashboard 2
export interface KpiTableRow {
  id: number;
  category: string;
  shortName: string;
  plan: number;
  actual: number;
  percentage: number;
  donutColors?: [string, string];
  barColor: string;
  progressColor: string;
}

// Types for Dashboard 3
export interface ProfessorTask {
  id: number;
  description: string;
  plan: number;
  actual: number;
}

export interface PerformanceData {
  name: string;
  value: number;
}

export interface ProfessorDashboardData {
  name: string;
  avatarUrl: string; // URL to the professor's image
  overallScore: number;
  categories: string[];
  tasks: ProfessorTask[];
  performance: PerformanceData[];
}

// Represents the SUMMARIZED data for a teacher across the 6 main categories
export interface TeacherRatingData {
  id: number;
  name: string;
  position: string;
  rate: number;
  degree: string;
  hireDate: string;
  phone: string;
  email: string;
  teaching_activity: number;
  methodical_works: number;
  youth_affairs: number;
  scientific_activity: number;
  international_cooperation: number;
  personal_achievements: number;
  total: number;
}

// Represents the DETAILED raw data for a teacher based on the NEW 2025-2026 criteria
export interface TeacherRatingDataDetailed {
  id: number;
  name: string;
  position: string;
  rate: number;
  degree: string;
  hireDate: string; // YYYY-MM-DD format
  phone: string;
  email: string;
  scores: {
    // 1. O‘QITUVCHILIK FAOLIYATI
    '1.1': number; '1.2': number; '1.3': number; '1.4': number;
    // 2. METODIK ISHLAR
    '2.1': number; '2.2': number;
    // 3. YOSHLAR MASALALARI VA TARBIYAVIY FAOLIYATI
    '3.1': number; '3.2': number; '3.3': number;
    // 4. ILMIY FAOLIYATI
    '4.1': number; '4.2': number; '4.3': number; '4.4': number; '4.5': number; '4.6': number; '4.7': number; '4.8': number; '4.9': number; '4.10': number; '4.11': number;
    // 5. XALQARO HAMKORLIKDAGI FAOLIYATI
    '5.1': number; '5.2': number; '5.3': number;
    // 6. SHAXSIY ERISHGAN YUTUQLARI
    '6.1': number; '6.2': number;
  };
  total: number;
}


// Types for Dashboard 4 (New)
export interface TopPerformer {
  name: string;
  avatar: string;
}

export interface TopPerformerCategory {
  title: string;
  performers: TopPerformer[];
}

export interface BestOfMonthPerformer {
    name: string;
    score: number;
    change?: number; // Added for "Most Improved"
    avatar?: string;
}

export type CategoryKey = keyof Omit<TeacherRatingData, 'id'|'name'|'position'|'rate'|'total'|'degree'|'hireDate'|'phone'|'email'>;


export interface Dashboard4Data {
  fullRatingData: TeacherRatingData[];
  topPerformersByCategory: Record<string, TopPerformerCategory>;
  bestProfessor: BestOfMonthPerformer | null;
  bestDocent: BestOfMonthPerformer | null;
  bestTeacher: BestOfMonthPerformer | null;
  departmentAverages: Record<CategoryKey, number>;
}

// Type for monthly historical data
export interface MonthlyRating {
    monthName: string;
    ratings: TeacherRatingData[];
    mostImproved?: BestOfMonthPerformer | null;
}

// Types for Data Context
export interface DataContextType {
    detailedTeachers: TeacherRatingDataDetailed[];
    updateTeacher: (updatedTeacher: TeacherRatingDataDetailed) => void;
    replaceAllData: (newData: TeacherRatingDataDetailed[]) => void;
}