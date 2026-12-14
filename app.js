const courses = [
  {
    id: "points",
    title: "נקודות SP",
    subtitle: "מיקום ותפקוד של נקודות נבחרות במרידיאן הטחול.",
    icon: "✧",
    duration: "כ־3 דקות",
    count: "6 שאלות",
    questions: [
      {
        kicker: "מיקום נקודה",
        title: "איפה נמצאת SP-6?",
        context: "נסו לזכור את המרחק מהמלאולוס המדיאלי ואת הגבול של הטיביה.",
        options: [
          "3 צון פרוקסימלית למלאולוס המדיאלי, על הגבול האחורי של הטיביה.",
          "2 צון פרוקסימלית לגבול העליון־מדיאלי של הפיקה.",
          "בגבול התחתון של הקונדיל המדיאלי, בגובה הטוברוסיטי של הטיביה.",
        ],
        answer: 0,
        explanation:
          "לפי חומר הלימוד שסופק, SP-6 ממוקמת 3 צון מעל המלאולוס המדיאלי ולאורך הגבול האחורי של הטיביה.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תיאור משויך ל-SP-6?",
        context: "התמקדות: שלושת היינים, המרידיאנים של הרגל ולחות.",
        options: [
          "מקררת, מטהרת, מניעה ומחזקת את הדם.",
          "מפגש שלושת היינים; מאזנת את מרידיאני הרגל ומסלקת לחות.",
          "מפזרת לחות וסטגנציה של לחות בעיקר במחמם התחתון.",
        ],
        answer: 1,
        explanation:
          "SP-6 מתוארת בחומר כמפגש שלושת היינים וכנקודה שמאזנת את מרידיאני הרגל ומסלקת לחות.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איזה מיקום מתאים ל-SP-9?",
        context: "שימו לב לקונדיל המדיאלי ולטוברוסיטי של הטיביה.",
        options: [
          "3 צון פרוקסימלית למלאולוס המדיאלי, לאורך הגבול האחורי של הטיביה.",
          "2 צון פרוקסימלית לגבול העליון־מדיאלי של הפיקה, על גבעת הווסטוס מדיאליס.",
          "בגבול התחתון של הקונדיל המדיאלי של הטיביה, בגובה הטוברוסיטי שלה.",
        ],
        answer: 2,
        explanation:
          "SP-9 ממוקמת בגבול התחתון של הקונדיל המדיאלי של הטיביה, בגובה הטוברוסיטי של הטיביה.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "מהו התפקוד שמקושר ל-SP-9 בחומר?",
        context: "בחרו את התיאור שמדגיש לחות ואת המחמם התחתון.",
        options: [
          "מפזרת לחות וסטגנציה של לחות, בעיקר במחמם התחתון.",
          "מפגש שלושת היינים ומאזנת את מרידיאני הרגל.",
          "מקררת ומחזקת את הדם.",
        ],
        answer: 0,
        explanation:
          "בחומר הלימוד, SP-9 משויכת לפיזור לחות וסטגנציה של לחות, בעיקר במחמם התחתון.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איפה נמצאת SP-10?",
        context: "חפשו את היחס לפיקה ואת שריר הווסטוס מדיאליס.",
        options: [
          "בגבול התחתון של הקונדיל המדיאלי של הטיביה.",
          "2 צון פרוקסימלית לגבול העליון־מדיאלי של הפיקה, על גבעת הווסטוס מדיאליס.",
          "3 צון מעל המלאולוס המדיאלי, לאורך הגבול האחורי של הטיביה.",
        ],
        answer: 1,
        explanation:
          "SP-10 מתוארת כ-2 צון מעל הגבול העליון־מדיאלי של הפיקה, על גבעת הווסטוס מדיאליס.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד משויך ל-SP-10?",
        context: "התיאור כולל ארבע פעולות הקשורות לדם.",
        options: [
          "מפזרת לחות בעיקר במחמם התחתון.",
          "מאזנת את מרידיאני הרגל ומסלקת לחות.",
          "מקררת, מטהרת, מניעה ומחזקת את הדם.",
        ],
        answer: 2,
        explanation:
          "לפי הדוגמה שסופקה, SP-10 מתוארת כמקררת, מטהרת, מניעה ומחזקת את הדם.",
      },
    ],
  },
  {
    id: "st-points",
    title: "נקודות ST",
    subtitle: "מיקום ותפקוד של נקודות נבחרות במרידיאן הקיבה.",
    icon: "✦",
    duration: "כ־4 דקות",
    count: "8 שאלות",
    questions: [
      {
        kicker: "מיקום נקודה",
        title: "איפה נמצאת ST-25?",
        context: "נסו לזכור את המרחק מהטבור ואת הכיוון.",
        options: [
          "2 צון לטרלית לטבור.",
          "3 צון דיסטלית ל-ST-35, צון אחד לטרלית לרכס הקדמי של הטיביה.",
          "חצי צון פרוקסימלית לקצה העור שבין הבהונות השנייה והשלישית.",
        ],
        answer: 0,
        explanation: "לפי חומר הלימוד שסיפקת, ST-25 ממוקמת 2 צון לטרלית לטבור.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד משויך ל-ST-25?",
        context: "הנקודה מתוארת בהקשר של מערכת העיכול.",
        options: [
          "מסלקת ליחה וחום מהקיבה.",
          "מסדירה את פעולת המעיים ועיקרית לבעיות עיכול.",
          "מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
        ],
        answer: 1,
        explanation: "בחומר הלימוד, ST-25 מסדירה את פעולת המעיים ומשויכת לבעיות עיכול.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איזה מיקום מתאים ל-ST-36?",
        context: "התייחסו ל-ST-35 ולרכס הקדמי של הטיביה.",
        options: [
          "2 צון לטרלית לטבור.",
          "אצבע אחת לטרלית ל-ST-38, שנמצאת 8 צון דיסטלית ל-ST-35.",
          "3 צון דיסטלית ל-ST-35 ומתחת לפיקה; צון אחד לטרלית לרכס הקדמי של הטיביה.",
        ],
        answer: 2,
        explanation:
          "לפי התיאור שסיפקת, ST-36 נמצאת 3 צון דיסטלית ל-ST-35 וצון אחד לטרלית לרכס הקדמי של הטיביה.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד משויך ל-ST-36?",
        context: "בחומר היא מכונה גם Zu San Li.",
        options: [
          "מחזקת במצבי חולשה וחסר.",
          "מסלקת ליחה וחום מהקיבה.",
          "מסדירה את פעולת המעיים.",
        ],
        answer: 0,
        explanation: "Zu San Li היא ST-36; לפי חומר הלימוד שסיפקת היא מחזקת במצבי חולשה וחסר.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איך מתואר מיקום ST-40 בחומר?",
        context: "שימו לב ליחס ל-ST-38 ולמרחק מ-ST-35.",
        options: [
          "3 צון דיסטלית ל-ST-35, צון אחד לטרלית לרכס הקדמי של הטיביה.",
          "2 צון לטרלית לטבור.",
          "אצבע אחת לטרלית ל-ST-38, שנמצאת 8 צון דיסטלית ל-ST-35, ולטרלית לרכס הקדמי של הטיביה.",
        ],
        answer: 2,
        explanation:
          "כך ST-40 מתוארת בדוגמה שסיפקת: אצבע לטרלית ל-ST-38, 8 צון דיסטלית ל-ST-35, ולטרלית לרכס הטיביה.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "מהו התפקוד שמקושר ל-ST-40?",
        context: "בחרו את התשובה שמתייחסת לליחה ולקיבה.",
        options: [
          "מסלקת ליחה וחום מהקיבה.",
          "מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
          "מחזקת במצבי חולשה וחסר.",
        ],
        answer: 0,
        explanation: "לפי חומר הלימוד, ST-40 מסלקת ליחה וחום מהקיבה.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איפה נמצאת ST-44?",
        context: "חפשו את המרווח בין הבהונות.",
        options: [
          "2 צון לטרלית לטבור.",
          "חצי צון פרוקסימלית לקצה העור שבין הבהונות השנייה והשלישית.",
          "אצבע אחת לטרלית ל-ST-38.",
        ],
        answer: 1,
        explanation:
          "לפי התיאור שסיפקת, ST-44 ממוקמת חצי צון פרוקסימלית לקצה העור שבין הבהונות השנייה והשלישית.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "מהו התפקוד שמקושר ל-ST-44?",
        context: "התיאור כולל השפעה על הקיבה והמעיים.",
        options: [
          "מסדירה את פעולת המעיים ועיקרית לבעיות עיכול.",
          "מסלקת ליחה וחום מהקיבה.",
          "מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
        ],
        answer: 2,
        explanation:
          "בחומר הלימוד, ST-44 מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
      },
    ],
  },
  {
    id: "st-sp-mix",
    title: "תרגול משולב: ST + SP",
    subtitle: "מיקום ותפקוד — וגם זיהוי נקודה לפי התפקוד.",
    icon: "☯",
    duration: "כ־9 דקות",
    count: "21 שאלות",
    questions: [
      {
        kicker: "מיקום נקודה",
        title: "איזה מיקום מתאים ל-SP-6?",
        context: "שימו לב למלאולוס המדיאלי ולגבול האחורי של הטיביה.",
        options: [
          "2 צון לטרלית לטבור.",
          "3 צון פרוקסימלית למלאולוס המדיאלי, על הגבול האחורי של הטיביה.",
          "בגבול התחתון של הקונדיל המדיאלי של הטיביה.",
        ],
        answer: 1,
        explanation: "SP-6 ממוקמת 3 צון מעל המלאולוס המדיאלי, לאורך הגבול האחורי של הטיביה.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד מתאים ל-SP-6?",
        context: "חפשו את התיאור של מפגש שלושת היינים.",
        options: [
          "מפגש שלושת היינים; מאזנת את מרידיאני הרגל ומסלקת לחות.",
          "מחזקת במצבי חולשה וחסר.",
          "מקררת, מטהרת, מניעה ומחזקת את הדם.",
        ],
        answer: 0,
        explanation: "כך SP-6 מתוארת בחומר הלימוד שסיפקת.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איזה מיקום מתאים ל-SP-9?",
        context: "התייחסו לקונדיל המדיאלי ולטוברוסיטי של הטיביה.",
        options: [
          "חצי צון פרוקסימלית לקצה העור בין הבהונות השנייה והשלישית.",
          "3 צון דיסטלית ל-ST-35, צון אחד לטרלית לרכס הקדמי של הטיביה.",
          "בגבול התחתון של הקונדיל המדיאלי, בגובה הטוברוסיטי של הטיביה.",
        ],
        answer: 2,
        explanation: "SP-9 ממוקמת בגבול התחתון של הקונדיל המדיאלי, בגובה הטוברוסיטי של הטיביה.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד מתאים ל-SP-9?",
        context: "בחרו את התשובה שמזכירה לחות והמחמם התחתון.",
        options: [
          "מפזרת לחות וסטגנציה של לחות, בעיקר במחמם התחתון.",
          "מסדירה את פעולת המעיים ועיקרית לבעיות עיכול.",
          "מסלקת ליחה וחום מהקיבה.",
        ],
        answer: 0,
        explanation: "בחומר הלימוד, SP-9 משויכת לפיזור לחות וסטגנציה של לחות.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איפה נמצאת SP-10?",
        context: "שימו לב ליחס לפיקה ולווסטוס מדיאליס.",
        options: [
          "2 צון פרוקסימלית לגבול העליון־מדיאלי של הפיקה, על גבעת הווסטוס מדיאליס.",
          "2 צון לטרלית לטבור.",
          "אצבע אחת לטרלית ל-ST-38.",
        ],
        answer: 0,
        explanation: "SP-10 מתוארת כ-2 צון מעל הגבול העליון־מדיאלי של הפיקה, על גבעת הווסטוס מדיאליס.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "מהו התפקוד שמקושר ל-SP-10?",
        context: "התיאור כולל פעולות הקשורות לדם.",
        options: [
          "מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
          "מקררת, מטהרת, מניעה ומחזקת את הדם.",
          "מסדירה את פעולת המעיים.",
        ],
        answer: 1,
        explanation: "לפי החומר שסיפקת, SP-10 מקררת, מטהרת, מניעה ומחזקת את הדם.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איזה מיקום מתאים ל-ST-25?",
        context: "זכרו את המרחק מהטבור ואת הכיוון.",
        options: [
          "2 צון לטרלית לטבור.",
          "2 צון פרוקסימלית לגבול העליון־מדיאלי של הפיקה.",
          "בגבול התחתון של הקונדיל המדיאלי של הטיביה.",
        ],
        answer: 0,
        explanation: "ST-25 ממוקמת 2 צון לטרלית לטבור, לפי חומר הלימוד שלך.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד מתאים ל-ST-25?",
        context: "הנקודה מתוארת בהקשר של פעולת המעיים והעיכול.",
        options: [
          "מסלקת ליחה וחום מהקיבה.",
          "מסדירה את פעולת המעיים ועיקרית לבעיות עיכול.",
          "מאזנת את מרידיאני הרגל ומסלקת לחות.",
        ],
        answer: 1,
        explanation: "בחומר הלימוד, ST-25 מסדירה את פעולת המעיים ומשויכת לבעיות עיכול.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איך מתואר מיקום ST-36?",
        context: "חשבו על ST-35 ועל הרכס הקדמי של הטיביה.",
        options: [
          "3 צון דיסטלית ל-ST-35 ומתחת לפיקה; צון אחד לטרלית לרכס הקדמי של הטיביה.",
          "2 צון לטרלית לטבור.",
          "חצי צון פרוקסימלית לקצה העור בין הבהונות השנייה והשלישית.",
        ],
        answer: 0,
        explanation: "זהו מיקום ST-36 לפי הסיכום שלך; בחומר היא מכונה גם Zu San Li.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "מהו התפקוד שמקושר ל-ST-36?",
        context: "הנקודה מוכרת גם בשם Zu San Li.",
        options: [
          "מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
          "מחזקת במצבי חולשה וחסר.",
          "מפזרת סטגנציה של לחות בעיקר במחמם התחתון.",
        ],
        answer: 1,
        explanation: "לפי חומר הלימוד שסיפקת, ST-36 מחזקת במצבי חולשה וחסר.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איך מתואר מיקום ST-40 בחומר?",
        context: "שימו לב ל-ST-38 ולמרחק מ-ST-35.",
        options: [
          "אצבע אחת לטרלית ל-ST-38, שנמצאת 8 צון דיסטלית ל-ST-35, ולטרלית לרכס הקדמי של הטיביה.",
          "3 צון מעל המלאולוס המדיאלי, לאורך הגבול האחורי של הטיביה.",
          "בגבול התחתון של הקונדיל המדיאלי של הטיביה.",
        ],
        answer: 0,
        explanation: "כך ST-40 מתוארת בדוגמה שסיפקת.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "איזה תפקוד מתאים ל-ST-40?",
        context: "בחרו את התשובה שעוסקת בליחה ובקיבה.",
        options: [
          "מסלקת ליחה וחום מהקיבה.",
          "מסדירה את פעולת המעיים.",
          "מקררת, מטהרת, מניעה ומחזקת את הדם.",
        ],
        answer: 0,
        explanation: "לפי חומר הלימוד שלך, ST-40 מסלקת ליחה וחום מהקיבה.",
      },
      {
        kicker: "מיקום נקודה",
        title: "איפה נמצאת ST-44?",
        context: "התייחסו למרווח שבין הבהונות השנייה והשלישית.",
        options: [
          "2 צון לטרלית לטבור.",
          "חצי צון פרוקסימלית לקצה העור שבין הבהונות השנייה והשלישית.",
          "3 צון דיסטלית ל-ST-35.",
        ],
        answer: 1,
        explanation: "ST-44 ממוקמת חצי צון פרוקסימלית לקצה העור שבין הבהונות השנייה והשלישית.",
      },
      {
        kicker: "תפקוד נקודה",
        title: "מהו התפקוד שמקושר ל-ST-44?",
        context: "התיאור כולל את הקיבה ואת המעיים.",
        options: [
          "מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
          "מפזרת לחות וסטגנציה של לחות במחמם התחתון.",
          "מחזקת במצבי חולשה וחסר.",
        ],
        answer: 0,
        explanation: "כך ST-44 מתוארת בחומר הלימוד שסיפקת.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה מחזקת במצבי חולשה וחסר?",
        context: "הפעם בוחרים נקודה לפי התפקוד המתואר.",
        options: ["ST-36", "ST-40", "SP-10", "SP-9"],
        answer: 0,
        explanation: "ST-36 (Zu San Li) מחזקת במצבי חולשה וחסר.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה מסלקת ליחה וחום מהקיבה?",
        context: "בחרו את קוד הנקודה שמתאים לתפקוד.",
        options: ["ST-25", "ST-40", "ST-44", "SP-6"],
        answer: 1,
        explanation: "לפי חומר הלימוד, ST-40 מסלקת ליחה וחום מהקיבה.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה מקררת, מטהרת, מניעה ומחזקת את הדם?",
        context: "בחרו את קוד הנקודה שמתאים לתפקוד.",
        options: ["SP-9", "SP-10", "ST-36", "ST-44"],
        answer: 1,
        explanation: "SP-10 מתוארת כמקררת, מטהרת, מניעה ומחזקת את הדם.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה מפזרת לחות וסטגנציה של לחות, בעיקר במחמם התחתון?",
        context: "בחרו את קוד הנקודה שמתאים לתפקוד.",
        options: ["SP-6", "SP-9", "ST-40", "ST-25"],
        answer: 1,
        explanation: "SP-9 משויכת לפיזור לחות וסטגנציה של לחות, בעיקר במחמם התחתון.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה היא מפגש שלושת היינים ומסלקת לחות?",
        context: "התפקוד כולל גם איזון של מרידיאני הרגל.",
        options: ["SP-6", "SP-10", "ST-36", "ST-44"],
        answer: 0,
        explanation: "SP-6 היא מפגש שלושת היינים; היא מאזנת את מרידיאני הרגל ומסלקת לחות.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה מסדירה את פעולת המעיים ועיקרית לבעיות עיכול?",
        context: "בחרו את קוד הנקודה שמתאים לתפקוד.",
        options: ["ST-25", "ST-44", "ST-36", "SP-9"],
        answer: 0,
        explanation: "ST-25 מסדירה את פעולת המעיים ומשויכת בעיקר לבעיות עיכול.",
      },
      {
        kicker: "מתפקוד לנקודה",
        title: "איזו נקודה מסלקת חום, לחות ומלאות מהקיבה ומהמעיים?",
        context: "בחרו את קוד הנקודה שמתאים לתפקוד.",
        options: ["ST-40", "ST-44", "SP-9", "ST-25"],
        answer: 1,
        explanation: "ST-44 מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.",
      },
    ],
  },
  {
    id: "spleen-patterns",
    title: "פתולוגיות הטחול",
    subtitle: "תרגול לפי patofisiologi sp.docx — חומר לימודי בלבד, לא כלי לאבחון.",
    icon: "◌",
    duration: "כ־5 דקות",
    count: "12 שאלות",
    questions: [
      {
        kicker: "חסר צ'י בטחול",
        title: "איזה צמד סימנים מופיע בסיכום תחת חסר צ'י בטחול?",
        context: "בחרו צמד מתוך רשימת הסימנים במסמך.",
        options: [
          "עייפות אחרי אכילה וחולשת גפיים.",
          "צריבה בפי הטבעת ושתן מועט וכהה.",
          "גפיים קרות ושלשול עם מזון לא מעוכל.",
        ],
        answer: 0,
        explanation: "המסמך מציין עייפות אחרי אכילה וחולשת גפיים כסימנים אפשריים בחסר צ'י בטחול.",
      },
      {
        kicker: "חסר צ'י בטחול",
        title: "איך עשויה להיראות הלשון בחסר צ'י בטחול לפי המסמך?",
        context: "המסמך מציין שהמראה עשוי להשתנות לפי עוצמת החסר.",
        options: [
          "אדומה עם חיפוי צהוב, עבה ודביק.",
          "חיוורת או בצבע רגיל, נפוחה ולעיתים עם סימני שיניים.",
          "חיוורת, נפוחה ורטובה בלבד, לצד סימני קור.",
        ],
        answer: 1,
        explanation: "בסיכום, הלשון בחסר צ'י יכולה להיות חיוורת או בצבע רגיל, נפוחה ולעיתים עם סימני שיניים.",
      },
      {
        kicker: "חסר צ'י בטחול",
        title: "איזה עיקרון טיפולי מופיע במסמך לחסר צ'י בטחול?",
        context: "השאלה בודקת את עיקרון הטיפול כפי שנכתב בסיכום, לא המלצה אישית.",
        options: [
          "סילוק חום ולחות.",
          "חיזוק צ'י הטחול.",
          "חיזוק יאנג הכליות בלבד.",
        ],
        answer: 1,
        explanation: "המסמך מציין חיזוק צ'י הטחול כעיקרון הטיפולי.",
      },
      {
        kicker: "חסר יאנג בטחול",
        title: "מה נוסף לחסר צ'י כאשר מתואר חסר יאנג בטחול?",
        context: "בחרו את קבוצת הסימנים שקשורה לקור.",
        options: [
          "תחושת קור, גפיים קרות ולעיתים מזון לא מעוכל בצואה.",
          "צריבה בפי הטבעת ושתן כהה.",
          "לשון אדומה עם חיפוי צהוב ושמנוני.",
        ],
        answer: 0,
        explanation: "לפי המסמך, חסר יאנג כולל סימני חסר צ'י ובנוסף סימני קור.",
      },
      {
        kicker: "חסר יאנג בטחול",
        title: "איך מתוארת הלשון בחסר יאנג בטחול?",
        context: "חשבו על חסר יאנג והצטברות נוזלים לפי הסיכום.",
        options: [
          "אדומה עם חיפוי צהוב, עבה ודביק.",
          "חיוורת, נפוחה ורטובה.",
          "חיוורת או רגילה, ללא נפיחות.",
        ],
        answer: 1,
        explanation: "המסמך מתאר לשון חיוורת, נפוחה ורטובה בחסר יאנג בטחול.",
      },
      {
        kicker: "חסר יאנג בטחול",
        title: "איזה צירוף נקודות מופיע בסיכום לחסר יאנג בטחול?",
        context: "המסמך מזכיר נקודות לחסר צ'י וגם נקודה לחיזוק יאנג הכליות.",
        options: [
          "SP-6, ST-36, UB-20, UB-21; ולחימום KID-7.",
          "ST-40, ST-44, LI-11 בלבד.",
          "SP-9 ו-ST-25 בלבד.",
        ],
        answer: 0,
        explanation: "כך מופיע במסמך: נקודות חסר הצ'י, ובנוסף KID-7 לחיזוק יאנג הכליות.",
      },
      {
        kicker: "לחות וקור בטחול",
        title: "איזה צמד מתאים ללחות וקור בטחול לפי המסמך?",
        context: "חפשו תחושת קור והיעדר צמא.",
        options: [
          "צמא ללא רצון לשתות ויציאות רכות עם ריח חריף.",
          "חוסר צמא, כבדות ויציאות רכות או מימיות.",
          "צריבה בפי הטבעת ושתן כהה.",
        ],
        answer: 1,
        explanation: "המסמך מציין חוסר צמא, כבדות ויציאות רכות עד מימיות בין סימני לחות וקור.",
      },
      {
        kicker: "לחות וקור בטחול",
        title: "איזה מראה לשון מתואר בלחות וקור בטחול?",
        context: "בחרו את תיאור החיפוי.",
        options: [
          "חיפוי לבן, עבה ודביק.",
          "לשון אדומה עם חיפוי צהוב ודביק.",
          "לשון חיוורת או רגילה עם סימני שיניים בלבד.",
        ],
        answer: 0,
        explanation: "בסיכום מתואר חיפוי לבן, עבה ודביק.",
      },
      {
        kicker: "לחות וקור בטחול",
        title: "איזה עיקרון טיפול ונקודות נלמדים עבור לחות וקור?",
        context: "בחרו לפי הסיכום, לא כהמלצה טיפולית אישית.",
        options: [
          "סילוק לחות וקור; SP-6, SP-9, ST-40, ST-36, ST-25, UB-20 ו-UB-21.",
          "חיזוק צ'י בלבד; KID-7.",
          "סילוק לחות וחום; ST-44 ו-LI-11 בלבד.",
        ],
        answer: 0,
        explanation: "אלה עיקרון הטיפול ורשימת הנקודות שמופיעים בסיכום תחת לחות וקור בטחול.",
      },
      {
        kicker: "לחות וחום בטחול",
        title: "איזה שילוב סימנים מופיע בלחות וחום בטחול?",
        context: "שימו לב להבדל בתיאור הצמא והיציאות.",
        options: [
          "חוסר צמא וצואה רכה ללא ריח.",
          "צמא ללא רצון לשתות, יציאות רכות ומסריחות ושתן מועט וכהה.",
          "גפיים קרות ושלשול עם מזון לא מעוכל.",
        ],
        answer: 1,
        explanation: "הסיכום מציין צמא ללא רצון לשתות, יציאות רכות ומסריחות ושתן מועט וכהה.",
      },
      {
        kicker: "לחות וחום בטחול",
        title: "איך מתוארת הלשון בלחות וחום בטחול?",
        context: "התיאור כולל צבע הלשון ואת החיפוי.",
        options: [
          "חיוורת ונפוחה עם חיפוי לבן.",
          "אדומה עם חיפוי צהוב, עבה ודביק או שמנוני.",
          "בצבע רגיל וללא חיפוי.",
        ],
        answer: 1,
        explanation: "כך הלשון מתוארת במסמך תחת לחות וחום בטחול.",
      },
      {
        kicker: "לחות וחום בטחול",
        title: "איזה צירוף נקודות מופיע בסיכום ללחות וחום בטחול?",
        context: "בחרו את הרשימה שמכילה את הנקודות המתאימות לפי המסמך.",
        options: [
          "ST-40, SP-6, SP-9, ST-25, ST-44, LI-11, UB-20 ו-UB-21.",
          "SP-6, ST-36, UB-20 ו-UB-21 בלבד.",
          "KID-7 ו-ST-36 בלבד.",
        ],
        answer: 0,
        explanation: "זו רשימת הנקודות שמופיעה במסמך תחת לחות וחום בטחול.",
      },
    ],
  },
  {
    id: "patterns",
    title: "סימפטום ואזור",
    subtitle: "תרגול קשרים מסורתיים בין סימפטומים לאזורים.",
    icon: "◉",
    duration: "כ־2 דקות",
    count: "3 שאלות",
    questions: [
      {
        kicker: "קשר מסורתי",
        title: "לאילו אזורים משויכים כאבי ראש ברקות?",
        context: "בחרו את הצמד מתוך טבלת הלימוד.",
        options: [
          "קיבה ומעי גס.",
          "כיס מרה וכבד.",
          "ריאות וכליות.",
        ],
        answer: 1,
        explanation:
          "בדוגמת הטבלה שסופקה, כאבי ראש ברקות משויכים לכיס המרה ולכבד במסגרת המודל המסורתי.",
      },
      {
        kicker: "קשר מסורתי",
        title: "לאיזה אזור משויכת נטייה לקוצר רוח?",
        context: "זהו קשר אחד מתוך טבלת הסימפטומים.",
        options: ["כבד.", "קיבה.", "מעי גס."],
        answer: 0,
        explanation:
          "לפי טבלת הדוגמה, נטייה לקוצר רוח משויכת לכבד. זהו קשר לימודי מסורתי, לא כלי לאבחון.",
      },
      {
        kicker: "קשר מסורתי",
        title: "לאילו אזורים משויכים כאבי ראש קדמיים?",
        context: "חפשו את הצמד השלישי בדוגמה.",
        options: [
          "כיס מרה וכבד.",
          "טחול ולב.",
          "קיבה ומעי גס.",
        ],
        answer: 2,
        explanation:
          "בדוגמת הטבלה שסופקה, כאבי ראש קדמיים משויכים לקיבה ולמעי הגס במסגרת המסורת הנלמדת.",
      },
    ],
  },
];

const storageKey = "meridian-path-progress-v1";

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const defaultState = {
  xp: 0,
  completed: [],
  streak: 0,
  lastVisit: null,
};

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return { ...defaultState };

  const parsed = JSON.parse(saved);
  return {
    xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
    completed: Array.isArray(parsed.completed)
      ? [...new Set(parsed.completed.filter((id) => courses.some((course) => course.id === id)))]
      : [],
    streak: Number.isFinite(parsed.streak) ? parsed.streak : 1,
    lastVisit: typeof parsed.lastVisit === "string" ? parsed.lastVisit : null,
  };
}

let state = loadState();
let activeCourse = null;
let activeQuestions = [];
let reviewQuestions = [];
let questionIndex = 0;
let initialQuestionCount = 0;
let correctAnswers = 0;
let currentHearts = 5;
let hasAnswered = false;
let isReviewRound = false;
let advanceTimeout = null;
let currentView = "path";

const content = document.querySelector("#app-content");
const modal = document.querySelector("#lesson-modal");
const stage = document.querySelector("#lesson-stage");

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function getCompletedCount(courseId) {
  return state.completed.includes(courseId) ? 1 : 0;
}

function shuffleQuestions(questions) {
  const shuffled = questions.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function updateStats() {
  document.querySelector("#xp-count").textContent = state.xp;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const isStreakActive =
    state.lastVisit === getLocalDateKey() || state.lastVisit === getLocalDateKey(yesterday);
  document.querySelector("#streak-count").textContent = isStreakActive ? state.streak : 0;
  document.querySelector("#heart-count").textContent = currentHearts;
  document.querySelector("#lesson-hearts-count").textContent = currentHearts;
  document.querySelector("#level-label").textContent = `דרגה ${Math.floor(state.xp / 100) + 1}`;
  const completed = state.completed.length;
  document.querySelector("#welcome-date").textContent =
    completed > 0 ? `כיף שחזרת — כבר השלמת ${completed} ${completed === 1 ? "שיעור" : "שיעורים"}` : "המסע שלך מתחיל כאן";
}

function renderCourseCard(course) {
  const done = getCompletedCount(course.id);
  const progress = done ? 100 : 0;
  return `
    <article class="course-card">
      <div class="course-head">
        <div class="course-icon" aria-hidden="true">${course.icon}</div>
        <div class="course-title-wrap">
          <h3>${course.title}</h3>
          <p>${course.subtitle}</p>
        </div>
      </div>
      <div class="course-meta">
        <span><span aria-hidden="true">◷</span>${course.duration}</span>
        <span><span aria-hidden="true">☷</span>${course.count}</span>
      </div>
      <div class="course-progress-row">
        <div class="progress-track" aria-label="התקדמות ${progress}%"><span style="width:${progress}%"></span></div>
        <small>${done ? "הושלם" : "חדש"}</small>
      </div>
      <div class="course-action">
        <span>${done ? "כל הכבוד, אפשר לתרגל שוב" : "יחידת לימוד קצרה"}</span>
        <button type="button" data-start-lesson="${course.id}">${done ? "לתרגול חוזר" : "מתחילים"}</button>
      </div>
    </article>
  `;
}

function renderPath() {
  const done = state.completed.length;
  const goal = (Math.min(done, courses.length) / courses.length) * 100;
  content.innerHTML = `
    <section class="welcome-row">
      <div>
        <p class="eyebrow"><span aria-hidden="true">✦</span> המסע הראשון שלך</p>
        <h1>שלום, לומד.ת 🌿</h1>
        <p class="welcome-copy">
          נכיר מושגים ברפואה הסינית המסורתית, נתרגל נקודות נבחרות ונלמד קשרים מתוך דוגמאות הלימוד שלך.
        </p>
      </div>
      <div class="daily-goal">
        <span>התקדמות במסע</span>
        <strong>${Math.min(done, courses.length)} מתוך ${courses.length} יחידות</strong>
        <div class="goal-track" aria-label="התקדמות במסע"><span style="width:${goal}%"></span></div>
      </div>
    </section>

    <section class="hero-card" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="hero-kicker">היחידה הראשונה · היכרות</p>
        <h2 id="hero-title">לומדים דרך חיבורים קטנים</h2>
        <p>מיקום, תפקוד וזיכרון — בכל סבב קצר מתקדמים בעוד צעד במסע.</p>
        <button class="primary-button" type="button" data-view="library">לפתוח את מחברת הלימוד <span aria-hidden="true">←</span></button>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="yin-yang">☯</div></div>
    </section>

    <section aria-labelledby="courses-title">
      <div class="section-heading">
        <div>
          <h2 id="courses-title">המסלול שלך</h2>
          <p>בחרו יחידה והתחילו לתרגל בקצב שלכם.</p>
        </div>
        <button class="section-link" type="button" data-view="progress">צפייה בהתקדמות ←</button>
      </div>
      <div class="course-grid">${courses.map(renderCourseCard).join("")}</div>
    </section>

    <aside class="learning-tip">
      <span class="tip-icon" aria-hidden="true">✦</span>
      <div>
        <strong>טיפ ללמידה</strong>
        <p>נסו לקשר בין המיקום לתפקוד, ואז בחנו את עצמכם בלי להציץ. אפשר לחזור על כל שיעור מתי שרוצים.</p>
      </div>
    </aside>
  `;
}

function renderLibrary() {
  content.innerHTML = `
    <p class="eyebrow"><span aria-hidden="true">▤</span> מחברת הלימוד</p>
    <h1 class="page-title">החומר שלך, במקום אחד</h1>
    <p class="page-lead">סיכום קצר מתוך הדוגמאות שסיפקת. אפשר לחזור לכאן לפני תרגול.</p>

    <div class="section-heading">
      <div>
        <h2>נקודות SP — מיקום ותפקוד</h2>
        <p>תזכורת למיקומים ולתפקודים המופיעים בחומר הלימוד.</p>
      </div>
      <button class="section-link" type="button" data-start-lesson="points">לתרגול ←</button>
    </div>
    <div class="study-table-wrap">
      <table class="study-table">
        <thead><tr><th>נקודה</th><th>מיקום</th><th>תפקוד לפי החומר</th></tr></thead>
        <tbody>
          <tr>
            <td><span class="point-badge">SP-6</span></td>
            <td>3 צון פרוקסימלית למלאולוס המדיאלי, לאורך הגבול האחורי של עצם הטיביה.</td>
            <td>מפגש שלושת היינים; מאזנת את מרידיאני הרגל ומסלקת לחות.</td>
          </tr>
          <tr>
            <td><span class="point-badge">SP-9</span></td>
            <td>בגבול התחתון של הקונדיל המדיאלי של הטיביה, בגובה הטוברוסיטי של הטיביה.</td>
            <td>מפזרת לחות וסטגנציה של לחות, בעיקר במחמם התחתון.</td>
          </tr>
          <tr>
            <td><span class="point-badge">SP-10</span></td>
            <td>2 צון פרוקסימלית לגבול העליון־מדיאלי של הפיקה, על גבעת הווסטוס מדיאליס.</td>
            <td>מקררת, מטהרת, מניעה ומחזקת את הדם.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section-heading">
      <div>
        <h2>נקודות ST — מיקום ותפקוד</h2>
        <p>תזכורת לנקודות ולתיאורים מתוך חומר הלימוד שלך.</p>
      </div>
      <button class="section-link" type="button" data-start-lesson="st-points">לתרגול ←</button>
    </div>
    <div class="study-table-wrap">
      <table class="study-table">
        <thead><tr><th>נקודה</th><th>מיקום</th><th>תפקוד לפי החומר</th></tr></thead>
        <tbody>
          <tr>
            <td><span class="point-badge">ST-25</span></td>
            <td>2 צון לטרלית לטבור.</td>
            <td>מסדירה את פעולת המעיים ועיקרית לבעיות עיכול.</td>
          </tr>
          <tr>
            <td><span class="point-badge">ST-36</span></td>
            <td>3 צון דיסטלית ל-ST-35 ומתחת לפיקה; צון אחד לטרלית לרכס הקדמי של הטיביה.</td>
            <td>Zu San Li; מחזקת במצבי חולשה וחסר.</td>
          </tr>
          <tr>
            <td><span class="point-badge">ST-40</span></td>
            <td>אצבע אחת לטרלית ל-ST-38, שנמצאת 8 צון דיסטלית ל-ST-35, ולטרלית לרכס הקדמי של הטיביה.</td>
            <td>מסלקת ליחה וחום מהקיבה.</td>
          </tr>
          <tr>
            <td><span class="point-badge">ST-44</span></td>
            <td>חצי צון פרוקסימלית לקצה העור שבין הבהונות השנייה והשלישית.</td>
            <td>מסלקת חום, לחות ומלאות מהקיבה ומהמעיים.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section-heading">
      <div>
        <h2>סימפטום ואזור — דוגמת קשרים מסורתיים</h2>
        <p>הקשרים הבאים מופיעים בדוגמה שלך ואינם כלי לאבחון.</p>
      </div>
      <button class="section-link" type="button" data-start-lesson="patterns">לתרגול ←</button>
    </div>
    <div class="study-table-wrap">
      <table class="study-table">
        <thead><tr><th>סימפטום בדוגמה</th><th>אזור / איבר לפי הדוגמה</th></tr></thead>
        <tbody>
          <tr><td>כאבי ראש ברקות</td><td><div class="organ-tags"><span class="organ-tag">כיס מרה</span><span class="organ-tag">כבד</span></div></td></tr>
          <tr><td>נטייה לקוצר רוח</td><td><div class="organ-tags"><span class="organ-tag">כבד</span></div></td></tr>
          <tr><td>כאבי ראש קדמיים</td><td><div class="organ-tags"><span class="organ-tag">קיבה</span><span class="organ-tag">מעי גס</span></div></td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderProgress() {
  const completed = state.completed.length;
  const completedRows = state.completed
    .map((id) => courses.find((course) => course.id === id))
    .filter(Boolean)
    .map(
      (course) => `
        <div class="progress-item">
          <span aria-hidden="true">${course.icon}</span>
          <div><strong>${course.title}</strong><small>הושלם · ${course.questions.length} שאלות נענו</small></div>
          <span class="organ-tag">הושלם</span>
        </div>
      `,
    )
    .join("");

  content.innerHTML = `
    <p class="eyebrow"><span aria-hidden="true">◷</span> מסע אישי</p>
    <h1 class="page-title">ההתקדמות שלך</h1>
    <p class="page-lead">כל תרגול קטן מצטבר. הנתונים נשמרים בדפדפן שלך.</p>
    <div class="progress-summary">
      <div class="summary-card"><span>נקודות ניסיון</span><strong>${state.xp} ✦</strong></div>
      <div class="summary-card"><span>שיעורים שהושלמו</span><strong>${completed} / ${courses.length}</strong></div>
      <div class="summary-card"><span>רצף לימוד נוכחי</span><strong>${state.streak} 🔥</strong></div>
    </div>
    <section class="progress-panel">
      <h2>היחידות שלך</h2>
      ${
        completedRows ||
        `<div class="empty-progress">עוד לא הושלם שיעור במסע הזה.<br />בחרו יחידה במסלול כדי להתחיל לצבור נקודות ניסיון.</div>`
      }
    </section>
    <aside class="learning-tip">
      <span class="tip-icon" aria-hidden="true">ⓘ</span>
      <div><strong>המידע נשאר אצלך</strong><p>ההתקדמות נשמרת באחסון המקומי של הדפדפן. ניקוי נתוני האתר עשוי למחוק אותה.</p></div>
    </aside>
  `;
}

function renderView(view = currentView) {
  currentView = view;
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.view === view);
  });

  if (view === "library") renderLibrary();
  else if (view === "progress") renderProgress();
  else renderPath();
  updateStats();
}

function startLesson(courseId) {
  clearTimeout(advanceTimeout);
  advanceTimeout = null;
  activeCourse = courses.find((course) => course.id === courseId);
  if (!activeCourse) return;

  activeQuestions = shuffleQuestions(activeCourse.questions);
  reviewQuestions = [];
  questionIndex = 0;
  initialQuestionCount = activeQuestions.length;
  correctAnswers = 0;
  currentHearts = 5;
  hasAnswered = false;
  isReviewRound = false;
  modal.hidden = false;
  renderQuestion();
  updateStats();
  document.querySelector("#close-lesson").focus();
}

function renderQuestion() {
  const question = activeQuestions[questionIndex];
  const progress = isReviewRound
    ? 90 + (questionIndex / activeQuestions.length) * 10
    : (questionIndex / initialQuestionCount) * 90;
  document.querySelector("#lesson-progress-fill").style.width = `${progress}%`;
  document.querySelector("#lesson-progress").textContent =
    `${isReviewRound ? "חזרה" : "שאלה"} ${questionIndex + 1} מתוך ${
      isReviewRound ? activeQuestions.length : initialQuestionCount
    } · ${activeCourse.title}`;

  stage.innerHTML = `
    <p class="question-kicker">${question.kicker}</p>
    <h2 class="question-title" id="lesson-title">${question.title}</h2>
    <details class="question-hint">
      <summary>רמז</summary>
      <p class="question-context">${question.context}</p>
    </details>
    <div class="answer-list">
      ${question.options
        .map(
          (option, index) => `
            <button class="answer-option" type="button" data-answer="${index}">
              <span class="answer-letter">${["א", "ב", "ג", "ד"][index]}</span>
              <span class="answer-text">${option}</span>
            </button>
          `,
        )
        .join("")}
    </div>
    <div id="answer-feedback" aria-live="polite"></div>
  `;
  hasAnswered = false;
  stage.querySelector(".answer-option").focus();
}

function chooseAnswer(answerIndex) {
  if (hasAnswered) return;
  hasAnswered = true;

  const question = activeQuestions[questionIndex];
  const isCorrect = answerIndex === question.answer;
  if (isCorrect) correctAnswers += 1;
  else {
    currentHearts = Math.max(0, currentHearts - 1);
    reviewQuestions.push(question);
  }

  stage.querySelectorAll(".answer-option").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("is-correct");
    else if (index === answerIndex) button.classList.add("is-wrong");
  });

  const continueLabel =
    questionIndex === activeQuestions.length - 1
      ? reviewQuestions.length > 0
        ? "לסבב החזרה"
        : "לסיום השיעור"
      : "ממשיכים";
  const feedback = document.querySelector("#answer-feedback");
  feedback.innerHTML = `
    <div class="feedback-box ${isCorrect ? "" : "is-wrong"}">
      <span class="feedback-mark" aria-hidden="true">${isCorrect ? "✓" : "!"}</span>
      <div>
        <strong>${isCorrect ? "נכון מאוד!" : "לא הפעם — התשובה הנכונה מסומנת"}</strong>
        <p>${question.explanation}</p>
      </div>
    </div>
    ${
      isCorrect
        ? ""
        : `
          <div class="continue-row">
            <button class="secondary-button" type="button" data-continue>
              ${continueLabel}
              <span aria-hidden="true">←</span>
            </button>
          </div>
        `
    }
  `;
  updateStats();
  if (isCorrect) advanceTimeout = setTimeout(advanceQuestion, 700);
  else feedback.querySelector("[data-continue]").focus();
}

function advanceQuestion() {
  advanceTimeout = null;
  if (!activeCourse || modal.hidden) return;

  questionIndex += 1;
  if (questionIndex < activeQuestions.length) {
    renderQuestion();
    return;
  }

  if (reviewQuestions.length > 0) {
    activeQuestions = shuffleQuestions(reviewQuestions);
    reviewQuestions = [];
    questionIndex = 0;
    isReviewRound = true;
    renderQuestion();
    return;
  }

  finishLesson();
}

function finishLesson() {
  const firstCompletion = !state.completed.includes(activeCourse.id);
  const earnedXp = correctAnswers * 10;
  state.xp += earnedXp;
  if (firstCompletion) state.completed.push(activeCourse.id);
  const today = getLocalDateKey();
  if (state.lastVisit !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    state.streak = state.lastVisit === getLocalDateKey(yesterday) ? state.streak + 1 : 1;
    state.lastVisit = today;
  }
  currentHearts = 5;
  saveState();
  updateStats();
  document.querySelector("#lesson-progress-fill").style.width = "100%";
  document.querySelector("#lesson-progress").textContent = "כל הכבוד — השלמתם את היחידה";
  stage.innerHTML = `
    <div class="lesson-complete">
      <div class="complete-icon" aria-hidden="true">✓</div>
      <h2 id="lesson-title">שיעור הושלם!</h2>
      <p>ענית נכון על ${correctAnswers} מתוך ${activeCourse.questions.length} שאלות. ממשיכים ללמוד בקצב שלך.</p>
      <div class="complete-xp">+${earnedXp} נקודות ניסיון ✦</div>
      <button class="secondary-button" type="button" data-finish>חזרה למסלול הלימוד</button>
    </div>
  `;
}

function closeLesson() {
  clearTimeout(advanceTimeout);
  advanceTimeout = null;
  modal.hidden = true;
  activeCourse = null;
  activeQuestions = [];
  reviewQuestions = [];
  renderView(currentView);
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    renderView(viewButton.dataset.view);
    return;
  }

  const lessonButton = event.target.closest("[data-start-lesson]");
  if (lessonButton) {
    startLesson(lessonButton.dataset.startLesson);
    return;
  }

  const answerButton = event.target.closest("[data-answer]");
  if (answerButton) {
    chooseAnswer(Number(answerButton.dataset.answer));
    return;
  }

  if (event.target.closest("[data-continue]")) {
    advanceQuestion();
    return;
  }

  if (event.target.closest("[data-finish]")) closeLesson();
});

document.querySelector("#close-lesson").addEventListener("click", closeLesson);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeLesson();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeLesson();
});

renderView("path");
