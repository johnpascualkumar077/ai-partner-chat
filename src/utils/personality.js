// Personality Analysis Engine
// 5 axes: E/I (Extraversion/Introversion), T/F (Thinking/Feeling),
//         A/S (Adventure/Stability), N/E (iNtuition/sEnsing), L/P (Leader/suPporter)

export function analyzePersonality(answers) {
  const axes = {
    EI: 0, // + = Extraverted, - = Introverted
    TF: 0, // + = Thinking, - = Feeling
    AS: 0, // + = Adventure, - = Stability
    NE: 0, // + = Intuition, - = Sensing
    LP: 0  // + = Leader, - = Supporter
  };

  // Each question maps to specific axes
  const questionAxes = [
    // Q1: Social preference
    { axis: 'EI', weights: [3, 1, -1, -3] },
    // Q2: Decision making
    { axis: 'TF', weights: [3, 1, -1, -3] },
    // Q3: Weekends
    { axis: 'AS', weights: [3, 1, -1, -3] },
    // Q4: Learning style
    { axis: 'NE', weights: [3, 1, -1, -3] },
    // Q5: Group role
    { axis: 'LP', weights: [3, 1, -1, -3] },
    // Q6: Stress handling
    { axis: 'TF', weights: [-2, 2, -2, 2] },
    // Q7: Future vision
    { axis: 'AS', weights: [2, -2, 2, -2] },
    // Q8: Communication
    { axis: 'EI', weights: [2, -2, 2, -2] },
    // Q9: Problem solving
    { axis: 'NE', weights: [2, -2, -2, 2] },
    // Q10: Ideal relationship
    { axis: 'LP', weights: [-2, 2, -2, 2] },
  ];

  answers.forEach((answerIndex, qIndex) => {
    if (qIndex < questionAxes.length) {
      const { axis, weights } = questionAxes[qIndex];
      axes[axis] += weights[answerIndex];
    }
  });

  return {
    extraverted: axes.EI > 0,
    thinking: axes.TF > 0,
    adventurous: axes.AS > 0,
    intuitive: axes.NE > 0,
    leader: axes.LP > 0,
    scores: axes,
    type: getPersonalityType(axes)
  };
}

function getPersonalityType(axes) {
  const parts = [
    axes.EI > 0 ? 'E' : 'I',
    axes.TF > 0 ? 'T' : 'F',
    axes.AS > 0 ? 'A' : 'S',
    axes.NE > 0 ? 'N' : 'E',
    axes.LP > 0 ? 'L' : 'P'
  ];
  return parts.join('');
}

export function getCompatiblePartnerType(userType) {
  // Complementary matching — opposites on some axes, same on others
  const mapping = {
    E: 'I', I: 'E',  // Opposites attract on social axis
    T: 'F', F: 'T',  // Complement on thinking/feeling
    A: 'A', S: 'S',  // Same on adventure/stability
    N: 'N',           // Same on intuition/sensing
    'E': 'E',         // (sensing E) same
    L: 'P', P: 'L'   // Complement on leader/supporter
  };

  // Custom complementary logic
  const user = userType.split('');
  const partner = [
    user[0] === 'E' ? 'I' : 'E',  // Opposing social
    user[1] === 'T' ? 'F' : 'T',  // Opposing decision style
    user[2],                        // Same lifestyle
    user[3],                        // Same perception
    user[4] === 'L' ? 'P' : 'L'   // Opposing role
  ];
  return partner.join('');
}
