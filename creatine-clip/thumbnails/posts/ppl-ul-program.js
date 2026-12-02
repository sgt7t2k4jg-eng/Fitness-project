// 5-day PPL + Upper/Lower program for the black/gold program carousel (?set=ppl).
// Every muscle is trained twice a week; no glute-isolation exercise.
(function () {
  const ex = (name, id) => ({ name, frames: [`../../exercises/${id}_0.jpg`, `../../exercises/${id}_1.jpg`] });
  const pages = [
    { chip: 'الإثنين', en: 'PUSH', ar: 'الصدر، الكتاف والترايسبس', groups: [
      ['CHEST', [ex('Barbell Bench Press', 'Barbell_Bench_Press_-_Medium_Grip'), ex('Incline Dumbbell Press', 'Incline_Dumbbell_Press')]],
      ['SHOULDERS', [ex('Overhead Press', 'Standing_Military_Press'), ex('Lateral Raise', 'Side_Lateral_Raise')]],
      ['TRICEPS', [ex('Rope Triceps Pushdown', 'Triceps_Pushdown_-_Rope_Attachment'), ex('Overhead Cable Extension', 'Cable_Rope_Overhead_Triceps_Extension')]],
    ] },
    { chip: 'الثلاثاء', en: 'PULL', ar: 'الظهر والبايسبس', groups: [
      ['BACK', [ex('Pull-Ups', 'Pullups'), ex('Bent-Over Barbell Row', 'Bent_Over_Barbell_Row')]],
      ['REAR DELTS & TRAPS', [ex('Face Pull', 'Face_Pull'), ex('Barbell Shrug', 'Barbell_Shrug')]],
      ['BICEPS', [ex('Barbell Curl', 'Barbell_Curl'), ex('Hammer Curl', 'Hammer_Curls')]],
    ] },
    { chip: 'الأربعاء', en: 'LEGS', ar: 'الرجلين', groups: [
      ['QUADS', [ex('Barbell Squat', 'Barbell_Squat'), ex('Leg Press', 'Leg_Press'), ex('Leg Extension', 'Leg_Extensions')]],
      ['HAMSTRINGS', [ex('Romanian Deadlift', 'Romanian_Deadlift'), ex('Lying Leg Curl', 'Lying_Leg_Curls')]],
      ['CALVES', [ex('Standing Calf Raise', 'Standing_Calf_Raises')]],
    ] },
    { chip: 'الخميس', en: 'REST', ar: 'راحة', rest: true },
    { chip: 'الجمعة', en: 'UPPER', ar: 'الجزء العلوي', groups: [
      ['CHEST', [ex('Incline Dumbbell Press', 'Incline_Dumbbell_Press')]],
      ['BACK', [ex('Wide-Grip Lat Pulldown', 'Wide-Grip_Lat_Pulldown'), ex('Seated Cable Row', 'Seated_Cable_Rows')]],
      ['SHOULDERS', [ex('Dumbbell Shoulder Press', 'Dumbbell_Shoulder_Press')]],
      ['ARMS', [ex('Preacher Curl', 'Preacher_Curl'), ex('EZ-Bar Skull Crusher', 'EZ-Bar_Skullcrusher')]],
    ] },
    { chip: 'السبت', en: 'LOWER', ar: 'الجزء السفلي', groups: [
      ['QUADS', [ex('Hack Squat', 'Hack_Squat'), ex('Dumbbell Split Squat', 'Split_Squat_with_Dumbbells'), ex('Leg Extension', 'Leg_Extensions')]],
      ['HAMSTRINGS', [ex('Barbell Deadlift', 'Barbell_Deadlift'), ex('Seated Leg Curl', 'Seated_Leg_Curl')]],
      ['CALVES', [ex('Seated Calf Raise', 'Seated_Calf_Raise')]],
    ] },
    { chip: 'الأحد', en: 'REST', ar: 'راحة', rest: true },
  ];
  window.TL = { pages };
})();
