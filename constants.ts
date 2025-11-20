import { TeacherRatingDataDetailed, TeacherRatingData, Dashboard4Data, MonthlyRating, BestOfMonthPerformer, CategoryKey } from './types';

// THE SINGLE SOURCE OF TRUTH - NOW AS A DEFAULT
// Data based on the NEW 2025-2026 evaluation criteria.
export const DEFAULT_TEACHER_RATING_DATA_DETAILED: TeacherRatingDataDetailed[] = [
  { id: 1, name: 'K.K. Bekanov', position: 'Kafedra mudiri', rate: 1.25, degree: 't.f.d.(DSc)', hireDate: '2010-09-01', phone: '+998901234567', email: 'bekanov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 2, '1.4': 5, '2.1': 8, '2.2': 2, '3.1': 5, '3.2': 2, '3.3': 4, '4.1': 2, '4.2': 2, '4.3': 8, '4.4': 5, '4.5': 1.2, '4.6': 8, '4.7': 3, '4.8': 3, '4.9': 4, '4.10': 2, '4.11': 2, '5.1': 5, '5.2': 0, '5.3': 4, '6.1': 4, '6.2': 4 }, total: 90.2 },
  { id: 2, name: 'E.Y. Safarov', position: 'Professor', rate: 1.25, degree: 'Professor', hireDate: '2005-08-15', phone: '+998902345678', email: 'safarov@example.com', scores: { '1.1': 7, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 5, '2.2': 1, '3.1': 4, '3.2': 0, '3.3': 2, '4.1': 1, '4.2': 2, '4.3': 6, '4.4': 4, '4.5': 2, '4.6': 6, '4.7': 1, '4.8': 0, '4.9': 0, '4.10': 1, '4.11': 1, '5.1': 3, '5.2': 0, '5.3': 2, '6.1': 0, '6.2': 0 }, total: 51 },
  { id: 3, name: 'A. Egamberdiev', position: 'Professor', rate: 1.25, degree: 'Professor', hireDate: '2012-01-20', phone: '+998903456789', email: 'egamberdiev@example.com', scores: { '1.1': 6, '1.2': 3, '1.3': 1, '1.4': 0, '2.1': 3, '2.2': 1, '3.1': 3, '3.2': 1, '3.3': 2, '4.1': 1, '4.2': 0, '4.3': 4, '4.4': 3, '4.5': 1, '4.6': 4, '4.7': 0, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 2, '5.2': 0, '5.3': 0, '6.1': 4, '6.2': 0 }, total: 43 },
  { id: 4, name: 'E.R. Mirmaxmudov', position: 'Professor', rate: 1.25, degree: 'Professor', hireDate: '2008-03-10', phone: '+998904567890', email: 'mirmaxmudov@example.com', scores: { '1.1': 6, '1.2': 2, '1.3': 0, '1.4': 0, '2.1': 0, '2.2': 1, '3.1': 2, '3.2': 0, '3.3': 2, '4.1': 0.5, '4.2': 0, '4.3': 4, '4.4': 2, '4.5': 1, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 1, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 23.5 },
  { id: 5, name: 'Z.D. Oxunov', position: 'Dotsent', rate: 1.0, degree: 't.f.f.d.(PhD)', hireDate: '2015-09-01', phone: '+998905678901', email: 'oxunov@example.com', scores: { '1.1': 7, '1.2': 3, '1.3': 2, '1.4': 0, '2.1': 3, '2.2': 2, '3.1': 4, '3.2': 1, '3.3': 3, '4.1': 1, '4.2': 0, '4.3': 4, '4.4': 2, '4.5': 0, '4.6': 4, '4.7': 1, '4.8': 0, '4.9': 3, '4.10': 1, '4.11': 0, '5.1': 4, '5.2': 0, '5.3': 4, '6.1': 0, '6.2': 0 }, total: 53 },
  { id: 6, name: 'O.G. Shukina', position: 'Dotsent', rate: 1.0, degree: 'Dotsent', hireDate: '2014-02-18', phone: '+998906789012', email: 'shukina@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 1, '1.4': 0, '2.1': 4, '2.2': 2, '3.1': 4, '3.2': 0, '3.3': 3, '4.1': 1.5, '4.2': 0, '4.3': 4, '4.4': 3, '4.5': 1, '4.6': 4, '4.7': 1, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 1, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 4, '6.2': 0 }, total: 49.5 },
  { id: 7, name: 'A.A. Ibraimova', position: 'Dotsent', rate: 1.25, degree: 't.f.f.d.(PhD)', hireDate: '2016-08-25', phone: '+998907890123', email: 'ibraimova@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 3, '2.2': 1, '3.1': 5, '3.2': 0, '3.3': 4, '4.1': 0, '4.2': 0, '4.3': 4, '4.4': 1, '4.5': 0.5, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 5, '5.2': 0, '5.3': 4, '6.1': 0, '6.2': 5 }, total: 49.5 },
  { id: 8, name: 'A.S. Ro‘ziyev', position: 'Katta o‘qituvchi', rate: 1.0, degree: 'Katta o‘qituvchi', hireDate: '2018-09-03', phone: '+998908901234', email: 'roziyev@example.com', scores: { '1.1': 7, '1.2': 3, '1.3': 1, '1.4': 0, '2.1': 3, '2.2': 2, '3.1': 4, '3.2': 1, '3.3': 3, '4.1': 2, '4.2': 0, '4.3': 2, '4.4': 2, '4.5': 0, '4.6': 4, '4.7': 1, '4.8': 0, '4.9': 0, '4.10': 1, '4.11': 1, '5.1': 2, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 43 },
  { id: 9, name: 'O.Z. Arabov', position: 'Katta o‘qituvchi', rate: 1.25, degree: 'Katta o‘qituvchi', hireDate: '2017-06-12', phone: '+998909012345', email: 'arabov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 3, '2.2': 1, '3.1': 5, '3.2': 0, '3.3': 4, '4.1': 1, '4.2': 0, '4.3': 0, '4.4': 1, '4.5': 0.2, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 1, '5.1': 4, '5.2': 4, '5.3': 0, '6.1': 2, '6.2': 0 }, total: 43.2 },
  { id: 10, name: 'S.S. Salohitdinova', position: 'Katta o‘qituvchi', rate: 1.0, degree: 'Katta o‘qituvchi', hireDate: '2019-01-15', phone: '+998911234567', email: 'salohitdinova@example.com', scores: { '1.1': 7, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 0, '2.2': 1, '3.1': 5, '3.2': 0, '3.3': 3, '4.1': 0, '4.2': 0, '4.3': 2, '4.4': 0, '4.5': 0, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 5, '6.1': 0, '6.2': 0 }, total: 28 },
  { id: 11, name: 'I. O‘. Abdullayev', position: 'Katta o‘qituvchi', rate: 1.0, degree: 'PhD', hireDate: '2020-09-01', phone: '+998912345678', email: 'abdullayev@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 0, '2.2': 0, '3.1': 5, '3.2': 0, '3.3': 3, '4.1': 0.5, '4.2': 0, '4.3': 0, '4.4': 2, '4.5': 0, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 2, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 5, '6.1': 0, '6.2': 0 }, total: 30.5 },
  { id: 12, name: 'Sh.Sh. Ochilov', position: 'Katta o‘qituvchi', rate: 1.25, degree: 'Katta o‘qituvchi', hireDate: '2018-11-05', phone: '+998913456789', email: 'ochilov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 5, '2.2': 1, '3.1': 5, '3.2': 0, '3.3': 2, '4.1': 0, '4.2': 0, '4.3': 0, '4.4': 3, '4.5': 1, '4.6': 2, '4.7': 1, '4.8': 0, '4.9': 2, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 33 },
  { id: 13, name: 'B.N. Yusupov', position: 'Katta o‘qituvchi', rate: 1.25, degree: 'PhD', hireDate: '2021-02-10', phone: '+998914567890', email: 'yusupov.b@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 5, '2.1': 0, '2.2': 2, '3.1': 4, '3.2': 0, '3.3': 3, '4.1': 0.5, '4.2': 0, '4.3': 0, '4.4': 1, '4.5': 0.5, '4.6': 2, '4.7': 2, '4.8': 0, '4.9': 2, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 33 },
  { id: 14, name: 'S.T. Uvrayimov', position: 'Katta o‘qituvchi', rate: 1.25, degree: 'Katta o‘qituvchi', hireDate: '2019-08-20', phone: '+998915678901', email: 'uvrayimov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 2, '2.1': 0, '2.2': 1, '3.1': 4, '3.2': 0, '3.3': 2, '4.1': 0.5, '4.2': 0, '4.3': 0, '4.4': 0, '4.5': 0, '4.6': 2, '4.7': 0, '4.8': 3, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 25.5 },
  { id: 15, name: 'O. G‘. Yusupjonov', position: 'Katta o‘qituvchi', rate: 1.25, degree: 'PhD', hireDate: '2022-01-10', phone: '+998916789012', email: 'yusupjonov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 2, '2.1': 3, '2.2': 1, '3.1': 5, '3.2': 0, '3.3': 3, '4.1': 2, '4.2': 0, '4.3': 8, '4.4': 1, '4.5': 0.4, '4.6': 2, '4.7': 1, '4.8': 3, '4.9': 2, '4.10': 0, '4.11': 0, '5.1': 2, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 46.4 },
  { id: 16, name: 'N.T. Mirjalolov', position: 'O‘qituvchi', rate: 1.25, degree: 'O‘qituvchi', hireDate: '2022-09-01', phone: '+998931234567', email: 'mirjalolov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 0, '2.2': 0, '3.1': 5, '3.2': 0, '3.3': 2, '4.1': 0, '4.2': 0, '4.3': 0, '4.4': 3, '4.5': 0, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 2, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 25 },
  { id: 17, name: 'M.I. Nuretdinova', position: 'O‘qituvchi', rate: 0.75, degree: 'O‘qituvchi', hireDate: '2023-02-15', phone: '+998932345678', email: 'nuretdinova@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 0, '2.2': 0, '3.1': 5, '3.2': 0, '3.3': 3, '4.1': 0, '4.2': 0, '4.3': 0, '4.4': 1, '4.5': 0, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 2, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 24 },
  { id: 18, name: 'Y.X. Ergasheva', position: 'O‘qituvchi', rate: 1.0, degree: 'O‘qituvchi', hireDate: '2022-11-20', phone: '+998933456789', email: 'ergasheva@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 4, '2.1': 0, '2.2': 2, '3.1': 4, '3.2': 0, '3.3': 3, '4.1': 0, '4.2': 0, '4.3': 2, '4.4': 1, '4.5': 0.7, '4.6': 2, '4.7': 0, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 2 }, total: 31.7 },
  { id: 19, name: 'B.Sh. Toshonov', position: 'O‘qituvchi', rate: 1.0, degree: 'O‘qituvchi', hireDate: '2023-09-01', phone: '+998934567890', email: 'toshonov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 0, '2.1': 3, '2.2': 0, '3.1': 1, '3.2': 0, '3.3': 1, '4.1': 0, '4.2': 0, '4.3': 0, '4.4': 1, '4.5': 0, '4.6': 2, '4.7': 1, '4.8': 0, '4.9': 1, '4.10': 0, '4.11': 0, '5.1': 1, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 22 },
  { id: 20, name: 'J.K. Ibragimov', position: 'O‘qituvchi', rate: 1.25, degree: 'O‘qituvchi', hireDate: '2023-08-18', phone: '+998941234567', email: 'ibragimov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 4, '2.1': 0, '2.2': 2, '3.1': 2, '3.2': 0, '3.3': 2, '4.1': 1, '4.2': 0, '4.3': 2, '4.4': 1, '4.5': 0, '4.6': 2, '4.7': 1, '4.8': 0, '4.9': 1, '4.10': 0, '4.11': 0, '5.1': 1, '5.2': 0, '5.3': 0, '6.1': 2, '6.2': 0 }, total: 34 },
  { id: 21, name: 'Sh.M. Gulov', position: 'O‘qituvchi', rate: 1.25, degree: 'O‘qituvchi', hireDate: '2023-03-01', phone: '+998942345678', email: 'gulov@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 4, '2.1': 2, '2.2': 1, '3.1': 2, '3.2': 0, '3.3': 2, '4.1': 0, '4.2': 0, '4.3': 0, '4.4': 1, '4.5': 0, '4.6': 2, '4.7': 2, '4.8': 0, '4.9': 1, '4.10': 0, '4.11': 0, '5.1': 0, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 0 }, total: 28 },
  { id: 22, name: 'S.A. Atabayev', position: 'Stajyor o‘qituvchi', rate: 1.25, degree: 'Stajyor', hireDate: '2024-01-05', phone: '+998943456789', email: 'atabayev@example.com', scores: { '1.1': 8, '1.2': 3, '1.3': 0, '1.4': 4, '2.1': 0, '2.2': 1, '3.1': 2, '3.2': 0, '3.3': 2, '4.1': 1, '4.2': 0, '4.3': 10, '4.4': 1, '4.5': 0.2, '4.6': 2, '4.7': 0.7, '4.8': 0, '4.9': 0, '4.10': 0, '4.11': 0, '5.1': 1, '5.2': 0, '5.3': 0, '6.1': 0, '6.2': 2 }, total: 38.9 },
];

export const MAX_CATEGORY_SCORES = {
  teaching_activity: 20,
  methodical_works: 10,
  youth_affairs: 12,
  scientific_activity: 45,
  international_cooperation: 15,
  personal_achievements: 8,
};


export const calculateTotalFromScores = (scores: TeacherRatingDataDetailed['scores']): number => {
    const teaching_activity = scores['1.1'] + scores['1.2'] + scores['1.3'] + scores['1.4'];
    const methodical_works = scores['2.1'] + scores['2.2'];
    const youth_affairs = scores['3.1'] + scores['3.2'] + scores['3.3'];
    const scientific_activity = scores['4.1'] + scores['4.2'] + scores['4.3'] + scores['4.4'] + scores['4.5'] + scores['4.6'] + scores['4.7'] + scores['4.8'] + scores['4.9'] + scores['4.10'] + scores['4.11'];
    const international_cooperation = scores['5.1'] + scores['5.2'] + scores['5.3'];
    const personal_achievements = scores['6.1'] + scores['6.2'];
    const total = teaching_activity + methodical_works + youth_affairs + scientific_activity + international_cooperation + personal_achievements;
    return parseFloat(total.toFixed(1));
};

// Function to process detailed data into the summarized format for all dashboards
export const processDetailedData = (detailedData: TeacherRatingDataDetailed[]): TeacherRatingData[] => {
  return detailedData.map(teacher => {
    const s = teacher.scores;
    const teaching_activity = s['1.1'] + s['1.2'] + s['1.3'] + s['1.4'];
    const methodical_works = s['2.1'] + s['2.2'];
    const youth_affairs = s['3.1'] + s['3.2'] + s['3.3'];
    const scientific_activity = s['4.1'] + s['4.2'] + s['4.3'] + s['4.4'] + s['4.5'] + s['4.6'] + s['4.7'] + s['4.8'] + s['4.9'] + s['4.10'] + s['4.11'];
    const international_cooperation = s['5.1'] + s['5.2'] + s['5.3'];
    const personal_achievements = s['6.1'] + s['6.2'];

    return {
      id: teacher.id,
      name: teacher.name,
      position: teacher.position,
      rate: teacher.rate,
      degree: teacher.degree,
      hireDate: teacher.hireDate,
      phone: teacher.phone,
      email: teacher.email,
      teaching_activity: parseFloat(teaching_activity.toFixed(1)),
      methodical_works: parseFloat(methodical_works.toFixed(1)),
      youth_affairs: parseFloat(youth_affairs.toFixed(1)),
      scientific_activity: parseFloat(scientific_activity.toFixed(1)),
      international_cooperation: parseFloat(international_cooperation.toFixed(1)),
      personal_achievements: parseFloat(personal_achievements.toFixed(1)),
      total: teacher.total,
    };
  });
};


// --- Generate Historical Monthly Data for Dashboard 1 ---
const generateMonthlyData = (currentSummarizedData: TeacherRatingData[]): MonthlyRating[] => {
    const months = ["Sentyabr", "Oktyabr", "Noyabr"];
    
    const monthlyRatings = months.map((monthName, monthIndex) => {
        const ratings = currentSummarizedData.map(teacher => {
            const seed = teacher.id * (monthIndex + 3) * (teacher.name.length);
            const variation = (Math.sin(seed) * 12) + ((seed % 7) - 3.5);
            const newTotal = Math.max(15, parseFloat((teacher.total + variation).toFixed(1)));
            return { ...teacher, total: newTotal };
        });
        ratings.sort((a, b) => b.total - a.total);
        return {
            monthName: `${monthName} 2025`,
            ratings: ratings,
        };
    });
    
    // Calculate "Most Improved" for each month except the first one
    return monthlyRatings.map((monthData, index) => {
        if (index === 0) {
            return { ...monthData, mostImproved: null };
        }

        const previousMonthRatings = monthlyRatings[index - 1].ratings;
        let mostImprovedTeacher: BestOfMonthPerformer | null = null;
        let maxImprovement = 0;

        monthData.ratings.forEach(currentTeacher => {
            const previousTeacher = previousMonthRatings.find(t => t.id === currentTeacher.id);
            if (previousTeacher) {
                const improvement = parseFloat((currentTeacher.total - previousTeacher.total).toFixed(1));
                if (improvement > maxImprovement) {
                    maxImprovement = improvement;
                    mostImprovedTeacher = {
                        name: currentTeacher.name,
                        score: currentTeacher.total,
                        change: improvement,
                    };
                }
            }
        });

        return { ...monthData, mostImproved: mostImprovedTeacher };
    });
};

// --- Processed data for Dashboard 1 ---
export const processDataForDashboard1 = (detailedData: TeacherRatingDataDetailed[]) => {
    const currentData = processDetailedData(detailedData);
    const monthlyData = generateMonthlyData(currentData);
    const previousMonthData = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1] : null;

    const totalTeachers = currentData.length;
    const totalDepartmentScore = currentData.reduce((sum, teacher) => sum + teacher.total, 0);
    const averageScore = totalTeachers > 0 ? totalDepartmentScore / totalTeachers : 0;
    const topPerformer = currentData.reduce((max, current) => current.total > max.total ? current : max, currentData[0] || { name: 'N/A', total: 0} as TeacherRatingData);

    const sortedScores = currentData.map(t => t.total).sort((a, b) => a - b);
    let medianScore;
    if (totalTeachers === 0) {
        medianScore = 0;
    } else if (totalTeachers % 2 === 0) {
        medianScore = (sortedScores[totalTeachers / 2 - 1] + sortedScores[totalTeachers / 2]) / 2;
    } else {
        medianScore = sortedScores[Math.floor(totalTeachers / 2)];
    }

    let averageScoreTrend = 0, medianScoreTrend = 0, topPerformerScoreTrend = 0;
    if (previousMonthData && previousMonthData.ratings.length > 0) {
        const prevTotalScore = previousMonthData.ratings.reduce((sum, t) => sum + t.total, 0);
        const prevAverageScore = prevTotalScore / previousMonthData.ratings.length;
        if (prevAverageScore > 0) averageScoreTrend = ((averageScore - prevAverageScore) / prevAverageScore) * 100;

        const prevSortedScores = previousMonthData.ratings.map(t => t.total).sort((a, b) => a - b);
        let prevMedianScore;
        if (previousMonthData.ratings.length % 2 === 0) {
            prevMedianScore = (prevSortedScores[previousMonthData.ratings.length / 2 - 1] + prevSortedScores[previousMonthData.ratings.length / 2]) / 2;
        } else {
            prevMedianScore = prevSortedScores[Math.floor(previousMonthData.ratings.length / 2)];
        }
        if (prevMedianScore > 0) medianScoreTrend = ((medianScore - prevMedianScore) / prevMedianScore) * 100;

        const prevTopPerformer = previousMonthData.ratings[0]; // Already sorted
        if(prevTopPerformer && prevTopPerformer.total > 0) topPerformerScoreTrend = ((topPerformer.total - prevTopPerformer.total) / prevTopPerformer.total) * 100;
    }

    return {
        totalTeachers,
        averageScore: parseFloat(averageScore.toFixed(1)),
        topPerformer: { name: topPerformer.name, score: topPerformer.total },
        medianScore: parseFloat(medianScore.toFixed(1)),
        fullRatingData: [...currentData].sort((a, b) => b.total - a.total),
        monthlyData,
        averageScoreTrend: parseFloat(averageScoreTrend.toFixed(1)),
        medianScoreTrend: parseFloat(medianScoreTrend.toFixed(1)),
        topPerformerScoreTrend: parseFloat(topPerformerScoreTrend.toFixed(1)),
    };
};



// --- Processed data for Dashboard 4 (New) ---
export const processDataForDashboard4 = (detailedData: TeacherRatingDataDetailed[]): Dashboard4Data => {
    const summarizedData = processDetailedData(detailedData);
    const data = [...summarizedData].sort((a, b) => b.total - a.total);

    const totalTeachers = data.length;
    const initialAverages: Record<CategoryKey, number> = {
        teaching_activity: 0, methodical_works: 0, youth_affairs: 0, scientific_activity: 0, international_cooperation: 0, personal_achievements: 0
    };

    if (totalTeachers === 0) {
        return {
            fullRatingData: [],
            topPerformersByCategory: {},
            bestProfessor: null,
            bestDocent: null,
            bestTeacher: null,
            departmentAverages: initialAverages
        };
    }
    
    const categoryKeys: CategoryKey[] = [
        'teaching_activity', 'methodical_works', 'youth_affairs', 'scientific_activity', 'international_cooperation', 'personal_achievements'
    ];

    const categoryNameMap: Record<CategoryKey, string> = {
        teaching_activity: "O'qituvchilik faoliyati",
        methodical_works: "Metodik ishlar",
        youth_affairs: "Yoshlar masalalari",
        scientific_activity: "Ilmiy faoliyat",
        international_cooperation: "Xalqaro hamkorlik",
        personal_achievements: "Shaxsiy yutuqlar"
    };

    const categoryTotals = data.reduce((acc, teacher) => {
        categoryKeys.forEach(key => {
            acc[key] = (acc[key] || 0) + (teacher[key]);
        });
        return acc;
    }, {} as Record<CategoryKey, number>);

    const departmentAverages = {} as Record<CategoryKey, number>;
    categoryKeys.forEach(key => {
        departmentAverages[key] = parseFloat((categoryTotals[key] / totalTeachers).toFixed(1));
    });

    const topPerformersByCategory: Record<string, any> = {};
    for (const key of categoryKeys) {
        if (key !== 'personal_achievements' && categoryNameMap[key]) {
             const topPerformers = [...data]
                .filter(t => (t[key] as number) > 0)
                .sort((a, b) => (b[key] as number) - (a[key] as number))
                .slice(0, 2);
             
             topPerformersByCategory[key] = {
                 title: categoryNameMap[key],
                 categoryKey: key.split('_')[0], 
                 performers: topPerformers.map(t => ({ 
                     name: t.name,
                     score: parseFloat((t[key] as number).toFixed(1)),
                     avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name.replace('‘', ''))}&background=0F3E52&color=fff&font-size=0.5` 
                 }))
             }
        }
    }
    
    const findTopByPosition = (positions: string[], excludeName?: string): TeacherRatingData | null => {
        const filtered = data.filter(t => positions.some(p => t.position.toLowerCase().includes(p.toLowerCase())) && t.name !== excludeName);
        return filtered.length > 0 ? filtered[0] : null;
    }

    const createBestPerformerObject = (teacher: TeacherRatingData | null) => {
        if (!teacher) return null;
        return {
            name: teacher.name,
            score: teacher.total,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name.replace('‘', ''))}&background=1d6371&color=fff&font-size=0.5`
        };
    };

    const bestProfessor = findTopByPosition(['professor']);
    const bestDocent = findTopByPosition(['dotsent']);
    const bestTeacher = findTopByPosition(["o'qituvchi", "stajyor"], bestDocent?.name);

    return {
        fullRatingData: data,
        topPerformersByCategory,
        bestProfessor: createBestPerformerObject(bestProfessor),
        bestDocent: createBestPerformerObject(bestDocent),
        bestTeacher: createBestPerformerObject(bestTeacher),
        departmentAverages,
    };
};

const categoryKeysForProcessing: (keyof Omit<TeacherRatingData, 'id'|'name'|'position'|'rate'|'total'|'degree'|'hireDate'|'phone'|'email'>)[] = [
    'teaching_activity', 'methodical_works', 'youth_affairs', 'scientific_activity', 'international_cooperation', 'personal_achievements'
];
type CategoryKeyOld = typeof categoryKeysForProcessing[number];


// --- Processed data for Dashboard 3 ---
export const processDataForDashboard3 = (detailedData: TeacherRatingDataDetailed[]) => {
    const teachers = processDetailedData(detailedData);
    if (teachers.length === 0) {
        return {
            teachers: [] as TeacherRatingData[],
            maxTotalScore: 0,
            categoryKeys: [] as CategoryKey[],
            categoryMap: {} as Record<CategoryKey, string>,
            categoryAverages: {} as Record<CategoryKey, number>,
            teacherNames: [] as string[],
        }
    }
    const maxTotalScore = Math.max(...teachers.map(t => t.total));
    
    const categoryMap: Record<CategoryKey, string> = {
        teaching_activity: "O‘qituvchilik faoliyati",
        methodical_works: "Metodik ishlar",
        youth_affairs: "Yoshlar masalalari",
        scientific_activity: "Ilmiy faoliyat",
        international_cooperation: "Xalqaro hamkorlik",
        personal_achievements: "Shaxsiy yutuqlar"
    };
    
    const categoryTotals = teachers.reduce((acc, teacher) => {
        categoryKeysForProcessing.forEach(key => {
            acc[key] = (acc[key] || 0) + (teacher[key] as number);
        });
        return acc;
    }, {} as Record<CategoryKeyOld, number>);

    const categoryAverages = {} as Record<CategoryKey, number>;
    categoryKeysForProcessing.forEach(key => {
        categoryAverages[key] = parseFloat((categoryTotals[key] / teachers.length).toFixed(1));
    });

    const teacherNames = teachers.map(t => t.name);

    return {
        teachers,
        maxTotalScore,
        categoryKeys: categoryKeysForProcessing,
        categoryMap,
        categoryAverages,
        teacherNames,
    };
};


// --- Processed data for Dashboard 2 ---
export const processDataForDashboard2 = (detailedData: TeacherRatingDataDetailed[]) => {
    const teachers = processDetailedData(detailedData);
    if (teachers.length === 0) {
        return {
            teacherNames: [] as string[],
            teachers: [] as TeacherRatingData[],
            categoryInfo: {} as Record<CategoryKey, { name: string; shortName: string; maxScore: number; avgScore: number; colors: { main: string, bg: string }; }>,
            categoryKeys: [] as CategoryKey[],
            departmentAverageTotal: 0,
        };
    }
    
    const categoryMap: Record<CategoryKey, string> = {
        teaching_activity: "O'qituvchilik faoliyati",
        methodical_works: "Metodik ishlar",
        youth_affairs: "Yoshlar masalalari",
        scientific_activity: "Ilmiy faoliyati",
        international_cooperation: "Xalqaro hamkorlik",
        personal_achievements: "Shaxsiy yutuqlar"
    };

    const categoryShortMap: Record<CategoryKey, string> = {
        teaching_activity: "O'qituv.",
        methodical_works: "Metodik",
        youth_affairs: "Yoshlar",
        scientific_activity: "Ilmiy",
        international_cooperation: "Xalqaro",
        personal_achievements: "Shaxsiy"
    };

    const categoryColors: Record<CategoryKey, { main: string, bg: string }> = {
        teaching_activity: { main: '#3b82f6', bg: '#1e40af' },
        methodical_works: { main: '#8b5cf6', bg: '#5b21b6' },
        youth_affairs: { main: '#ec4899', bg: '#9d174d' },
        scientific_activity: { main: '#10b981', bg: '#047857' },
        international_cooperation: { main: '#f97316', bg: '#b45309' },
        personal_achievements: { main: '#eab308', bg: '#a16207' }
    };

    const categoryInfo = categoryKeysForProcessing.reduce((acc, key) => {
        const scores = teachers.map(t => t[key] as number);
        acc[key] = {
            name: categoryMap[key],
            shortName: categoryShortMap[key],
            maxScore: Math.max(...scores, 0),
            avgScore: scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
            colors: categoryColors[key],
        };
        return acc;
    }, {} as Record<CategoryKey, { name: string; shortName: string; maxScore: number; avgScore: number; colors: { main: string, bg: string }; }>);

    const departmentAverageTotal = teachers.reduce((sum, t) => sum + t.total, 0) / teachers.length;

    return {
        teacherNames: teachers.map(t => t.name).sort(),
        teachers,
        categoryInfo,
        categoryKeys: categoryKeysForProcessing,
        departmentAverageTotal: parseFloat(departmentAverageTotal.toFixed(1)),
    };
};