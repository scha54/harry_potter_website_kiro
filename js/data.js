/**
 * Character data structure for Harry Potter characters
 */

/**
 * Validates a character object to ensure required fields are present
 * @param {Object} character - The character object to validate
 * @returns {Object} Validation result with success flag and error messages
 */
export function validateCharacter(character) {
  const errors = [];
  const requiredFields = ['id', 'name', 'house', 'image'];

  if (!character || typeof character !== 'object') {
    return {
      valid: false,
      errors: ['Character must be a valid object']
    };
  }

  requiredFields.forEach(field => {
    if (!character[field] || typeof character[field] !== 'string' || character[field].trim() === '') {
      errors.push(`Missing or invalid required field: ${field}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Array of main Harry Potter characters
 */
export const characters = [
  {
    id: 'harry-potter',
    name: 'Harry Potter',
    house: 'Gryffindor',
    role: 'The Boy Who Lived',
    image: 'images/characters/harry-potter.jpg',
    description: 'Harry James Potter is the main protagonist of the series. An orphan raised by his cruel aunt and uncle, Harry discovers on his eleventh birthday that he is a wizard and has been accepted to Hogwarts School of Witchcraft and Wizardry. He becomes known as "The Boy Who Lived" after surviving the Killing Curse cast by Lord Voldemort as an infant.',
    traits: ['Brave', 'Loyal', 'Determined', 'Selfless']
  },
  {
    id: 'hermione-granger',
    name: 'Hermione Granger',
    house: 'Gryffindor',
    role: 'The Brightest Witch of Her Age',
    image: 'images/characters/hermione-granger.jpg',
    description: 'Hermione Jean Granger is one of Harry\'s best friends and the brightest student in their year. Born to Muggle parents, she proves that magical ability has nothing to do with blood status. Her intelligence, quick thinking, and extensive knowledge often save her friends from dangerous situations.',
    traits: ['Intelligent', 'Resourceful', 'Hardworking', 'Compassionate']
  },
  {
    id: 'ron-weasley',
    name: 'Ron Weasley',
    house: 'Gryffindor',
    role: 'The Loyal Friend',
    image: 'images/characters/ron-weasley.jpg',
    description: 'Ronald Bilius Weasley is Harry\'s first friend at Hogwarts and remains loyal throughout their adventures. Coming from a large, loving pure-blood family, Ron often struggles with feelings of inadequacy but proves his bravery and loyalty time and again. He provides emotional support and comic relief to the trio.',
    traits: ['Loyal', 'Humorous', 'Brave', 'Strategic']
  },
  {
    id: 'albus-dumbledore',
    name: 'Albus Dumbledore',
    house: 'Gryffindor',
    role: 'Headmaster of Hogwarts',
    image: 'images/characters/albus-dumbledore.jpg',
    description: 'Albus Percival Wulfric Brian Dumbledore is the Headmaster of Hogwarts and one of the most powerful wizards of all time. Known for his wisdom, kindness, and eccentric personality, Dumbledore serves as a mentor to Harry. He is the only wizard Voldemort ever feared.',
    traits: ['Wise', 'Powerful', 'Compassionate', 'Eccentric']
  },
  {
    id: 'severus-snape',
    name: 'Severus Snape',
    house: 'Slytherin',
    role: 'Potions Master',
    image: 'images/characters/severus-snape.jpg',
    description: 'Severus Snape is the Potions Master and later Defense Against the Dark Arts teacher at Hogwarts. A complex character with a mysterious past, Snape\'s true loyalties remain unclear for much of the series. His story is one of love, loss, and redemption.',
    traits: ['Cunning', 'Brave', 'Complex', 'Skilled']
  },
  {
    id: 'lord-voldemort',
    name: 'Lord Voldemort',
    house: 'Slytherin',
    role: 'The Dark Lord',
    image: 'images/characters/lord-voldemort.jpg',
    description: 'Lord Voldemort, born Tom Marvolo Riddle, is the main antagonist of the series. Once a brilliant student at Hogwarts, he became obsessed with immortality and pure-blood supremacy. His quest for power and fear of death led him to split his soul into Horcruxes, making him one of the darkest wizards in history.',
    traits: ['Powerful', 'Ruthless', 'Ambitious', 'Fearful']
  },
  {
    id: 'draco-malfoy',
    name: 'Draco Malfoy',
    house: 'Slytherin',
    role: 'Pure-Blood Heir',
    image: 'images/characters/draco-malfoy.jpg',
    description: 'Draco Lucius Malfoy is Harry\'s rival at Hogwarts, coming from a wealthy pure-blood family with Death Eater connections. Initially portrayed as a bully and antagonist, Draco\'s character becomes more complex as he struggles with the expectations placed upon him and the reality of serving Voldemort.',
    traits: ['Proud', 'Conflicted', 'Cunning', 'Insecure']
  },
  {
    id: 'luna-lovegood',
    name: 'Luna Lovegood',
    house: 'Ravenclaw',
    role: 'The Quirky Seer',
    image: 'images/characters/luna-lovegood.jpg',
    description: 'Luna Lovegood is an eccentric Ravenclaw student known for her dreamy demeanor and belief in creatures most wizards consider imaginary. Despite being bullied for her oddness, Luna remains kind, brave, and perceptive. Her unique perspective often provides valuable insights that others miss.',
    traits: ['Eccentric', 'Kind', 'Perceptive', 'Brave']
  }
];
