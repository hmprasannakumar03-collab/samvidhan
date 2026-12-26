const articles = [
 {n:"Article 14",title:{en:"Equality before law",kn:"ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ",hi:"कानून के समक्ष समानता"},desc:{en:"The State shall not deny any person equality before the law or equal protection of the laws within India.",kn:"ರಾಜ್ಯವು ಯಾವುದೇ ವ್ಯಕ್ತಿಗೆ ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಅಥವಾ ಕಾನೂನುಗಳ ಸಮಾನ ರಕ್ಷಣೆಯನ್ನು ನಿರಾಕರಿಸಬಾರದು.",hi:"राज्य भारत के क्षेत्र में किसी व्यक्ति को कानून के समक्ष समानता या कानूनों के समान संरक्षण से वंचित नहीं करेगा।"}},
 {n:"Article 19",title:{en:"Freedom rights",kn:"ಸ್ವಾತಂತ್ರ್ಯದ ಹಕ್ಕುಗಳು",hi:"स्वतंत्रता के अधिकार"},desc:{en:"Protects specified freedoms of citizens, including speech and expression, subject to constitutional restrictions.",kn:"ಸಂವಿಧಾನಾತ್ಮಕ ನಿರ್ಬಂಧಗಳಿಗೆ ಒಳಪಟ್ಟು ಮಾತು ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ ಸೇರಿದಂತೆ ನಾಗರಿಕರ ಕೆಲವು ಸ್ವಾತಂತ್ರ್ಯಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",hi:"संवैधानिक प्रतिबंधों के अधीन नागरिकों की वाक् और अभिव्यक्ति सहित कुछ स्वतंत्रताओं की रक्षा करता है।"}},
 {n:"Article 21",title:{en:"Life and personal liberty",kn:"ಜೀವನ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯ",hi:"जीवन और व्यक्तिगत स्वतंत्रता"},desc:{en:"No person shall be deprived of life or personal liberty except according to procedure established by law.",kn:"ಕಾನೂನಿನಿಂದ ಸ್ಥಾಪಿತವಾದ ವಿಧಾನವನ್ನು ಹೊರತುಪಡಿಸಿ ಯಾರನ್ನೂ ಜೀವನ ಅಥವಾ ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯದಿಂದ ವಂಚಿಸಬಾರದು.",hi:"किसी व्यक्ति को विधि द्वारा स्थापित प्रक्रिया के अनुसार ही जीवन या व्यक्तिगत स्वतंत्रता से वंचित किया जा सकता है।"}},
 {n:"Article 21A",title:{en:"Right to education",kn:"ಶಿಕ್ಷಣದ ಹಕ್ಕು",hi:"शिक्षा का अधिकार"},desc:{en:"Provides free and compulsory education for children aged 6 to 14 years, in the manner provided by law.",kn:"ಕಾನೂನಿನಲ್ಲಿ ನಿಗದಿಪಡಿಸಿದ ರೀತಿಯಲ್ಲಿ 6ರಿಂದ 14 ವರ್ಷ ವಯಸ್ಸಿನ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣವನ್ನು ಒದಗಿಸುತ್ತದೆ.",hi:"कानून द्वारा निर्धारित तरीके से 6 से 14 वर्ष तक के बच्चों के लिए निःशुल्क और अनिवार्य शिक्षा का प्रावधान करता है।"}},
 {n:"Article 25",title:{en:"Freedom of conscience and religion",kn:"ಆತ್ಮಸಾಕ್ಷಿ ಮತ್ತು ಧರ್ಮದ ಸ್ವಾತಂತ್ರ್ಯ",hi:"अंतःकरण और धर्म की स्वतंत्रता"},desc:{en:"Protects freedom of conscience and the right to freely profess, practise and propagate religion, subject to constitutional limits.",kn:"ಸಂವಿಧಾನಾತ್ಮಕ ಮಿತಿಗಳಿಗೆ ಒಳಪಟ್ಟು ಆತ್ಮಸಾಕ್ಷಿಯ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಧರ್ಮವನ್ನು ಆಚರಿಸುವ ಹಕ್ಕನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",hi:"संवैधानिक सीमाओं के अधीन अंतःकरण की स्वतंत्रता तथा धर्म को मानने, आचरण करने और प्रचार करने के अधिकार की रक्षा करता है।"}},
 {n:"Article 32",title:{en:"Constitutional remedies",kn:"ಸಂವಿಧಾನಾತ್ಮಕ ಪರಿಹಾರಗಳು",hi:"संवैधानिक उपचार"},desc:{en:"Provides the right to move the Supreme Court for enforcement of Fundamental Rights.",kn:"ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಕ್ಕನ್ನು ಒದಗಿಸುತ್ತದೆ.",hi:"मौलिक अधिकारों के प्रवर्तन के लिए सर्वोच्च न्यायालय जाने का अधिकार देता है।"}},
 {n:"Article 51A",title:{en:"Fundamental Duties",kn:"ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು",hi:"मौलिक कर्तव्य"},desc:{en:"Lists the Fundamental Duties of citizens, including respecting the Constitution, the National Flag and the National Anthem.",kn:"ಸಂವಿಧಾನ, ರಾಷ್ಟ್ರಧ್ವಜ ಮತ್ತು ರಾಷ್ಟ್ರಗೀತೆಗೆ ಗೌರವ ನೀಡುವುದು ಸೇರಿದಂತೆ ನಾಗರಿಕರ ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ.",hi:"संविधान, राष्ट्रीय ध्वज और राष्ट्रगान का सम्मान करने सहित नागरिकों के मौलिक कर्तव्यों को सूचीबद्ध करता है।"}},
 {n:"Article 40",title:{en:"Village panchayats",kn:"ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳು",hi:"ग्राम पंचायतें"},desc:{en:"Directs the State to organise village panchayats and endow them with powers needed to function as units of self-government.",kn:"ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳನ್ನು ಸಂಘಟಿಸಿ ಸ್ವಯಂ ಆಡಳಿತ ಘಟಕಗಳಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಲು ಅಗತ್ಯ ಅಧಿಕಾರ ನೀಡುವಂತೆ ರಾಜ್ಯಕ್ಕೆ ನಿರ್ದೇಶಿಸುತ್ತದೆ.",hi:"राज्य को ग्राम पंचायतों का संगठन करने और उन्हें स्वशासन की इकाइयों के रूप में कार्य करने के लिए आवश्यक शक्तियाँ देने का निर्देश देता है।"}},
 {n:"Article 44",title:{en:"Uniform Civil Code",kn:"ಏಕರೂಪ ನಾಗರಿಕ ಸಂಹಿತೆ",hi:"समान नागरिक संहिता"},desc:{en:"States that the State shall endeavour to secure a Uniform Civil Code for citizens throughout India.",kn:"ಭಾರತದಾದ್ಯಂತ ನಾಗರಿಕರಿಗೆ ಏಕರೂಪ ನಾಗರಿಕ ಸಂಹಿತೆಯನ್ನು ಖಚಿತಪಡಿಸಲು ರಾಜ್ಯ ಪ್ರಯತ್ನಿಸಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ.",hi:"कहता है कि राज्य भारत के पूरे क्षेत्र में नागरिकों के लिए समान नागरिक संहिता सुनिश्चित करने का प्रयास करेगा।"}},
 {n:"Article 368",title:{en:"Amendment of the Constitution",kn:"ಸಂವಿಧಾನದ ತಿದ್ದುಪಡಿ",hi:"संविधान का संशोधन"},desc:{en:"Sets out Parliament's power and the procedure for amending the Constitution, subject to applicable limitations.",kn:"ಅನ್ವಯಿಸುವ ಮಿತಿಗಳಿಗೆ ಒಳಪಟ್ಟು ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ ಮಾಡುವ ಸಂಸತ್ತಿನ ಅಧಿಕಾರ ಮತ್ತು ವಿಧಾನವನ್ನು ವಿವರಿಸುತ್ತದೆ.",hi:"लागू सीमाओं के अधीन संविधान में संशोधन करने की संसद की शक्ति और प्रक्रिया निर्धारित करता है。"}}
];


const articleDetails = {
 "Article 14": {
  en:{part:"Part III · Right to Equality",meaning:"The State must treat people equally before the law and provide equal protection of the laws. It prevents arbitrary discrimination by the State.",scope:"Applies to every person, not only citizens. It is a guarantee against unequal treatment and arbitrary state action.",example:"A public authority cannot deny a person a benefit or impose a burden through an unfair and arbitrary distinction.",note:"Equality does not always mean identical treatment. Reasonable classification may be permitted when it has a fair basis and a rational connection to its purpose."},
  kn:{part:"ಭಾಗ III · ಸಮಾನತೆಯ ಹಕ್ಕು",meaning:"ರಾಜ್ಯವು ಎಲ್ಲರನ್ನೂ ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನವಾಗಿ ಕಾಣಬೇಕು ಮತ್ತು ಕಾನೂನುಗಳ ಸಮಾನ ರಕ್ಷಣೆಯನ್ನು ಒದಗಿಸಬೇಕು. ಇದು ರಾಜ್ಯದ ಅನ್ಯಾಯಕರ ಭೇದಭಾವವನ್ನು ತಡೆಯುತ್ತದೆ.",scope:"ಈ ಹಕ್ಕು ನಾಗರಿಕರಿಗೆ ಮಾತ್ರವಲ್ಲ, ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ.",example:"ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರವು ಅನ್ಯಾಯಕರ ಅಥವಾ ಮನಬಂದಂತೆ ವ್ಯಕ್ತಿಗೆ ಸೌಲಭ್ಯ ನಿರಾಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",note:"ಸಮಾನತೆ ಎಂದರೆ ಎಲ್ಲರಿಗೂ ಯಾವಾಗಲೂ ಒಂದೇ ರೀತಿಯ ವರ್ತನೆ ಎಂದಲ್ಲ. ನ್ಯಾಯಸಮ್ಮತ ವರ್ಗೀಕರಣಕ್ಕೆ ಅವಕಾಶವಿದೆ."},
  hi:{part:"भाग III · समानता का अधिकार",meaning:"राज्य सभी व्यक्तियों को कानून के समक्ष समानता और कानूनों का समान संरक्षण देगा। यह मनमाने सरकारी भेदभाव को रोकता है।",scope:"यह अधिकार केवल नागरिकों को नहीं, बल्कि प्रत्येक व्यक्ति को प्राप्त है।",example:"कोई सार्वजनिक प्राधिकरण मनमाने या अनुचित आधार पर किसी व्यक्ति को लाभ से वंचित नहीं कर सकता।",note:"समानता का अर्थ हर परिस्थिति में बिल्कुल समान व्यवहार नहीं है। उचित आधार वाला तर्कसंगत वर्गीकरण स्वीकार्य हो सकता है।"}
 },
 "Article 19": {
  en:{part:"Part III · Right to Freedom",meaning:"Citizens enjoy specified freedoms: speech and expression; peaceful assembly without arms; forming associations or unions; moving freely throughout India; residing and settling anywhere in India; and practising any profession or carrying on an occupation, trade or business.",scope:"These freedoms belong to citizens and are subject to the reasonable restrictions written into the Constitution, such as for public order, security and other stated grounds.",example:"A citizen may express an opinion peacefully, subject to lawful restrictions that meet constitutional requirements.",note:"Article 19 does not create an unlimited right. The exact restriction depends on the freedom involved and the constitutional ground relied upon."},
  kn:{part:"ಭಾಗ III · ಸ್ವಾತಂತ್ರ್ಯದ ಹಕ್ಕು",meaning:"ನಾಗರಿಕರಿಗೆ ಮಾತು ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ, ಶಸ್ತ್ರವಿಲ್ಲದೆ ಶಾಂತಿಯುತ ಸಭೆ, ಸಂಘಟನೆ ಸ್ಥಾಪನೆ, ದೇಶದೊಳಗೆ ಸಂಚರಿಸುವುದು, ವಾಸಿಸುವುದು ಮತ್ತು ವೃತ್ತಿ ಅಥವಾ ವ್ಯಾಪಾರ ನಡೆಸುವ ನಿರ್ದಿಷ್ಟ ಸ್ವಾತಂತ್ರ್ಯಗಳಿವೆ.",scope:"ಈ ಸ್ವಾತಂತ್ರ್ಯಗಳು ನಾಗರಿಕರಿಗೆ ಸೇರಿವೆ. ಸಾರ್ವಜನಿಕ ಸುವ್ಯವಸ್ಥೆ, ಭದ್ರತೆ ಮುಂತಾದ ಸಂವಿಧಾನದಲ್ಲಿ ಉಲ್ಲೇಖಿಸಿದ ಕಾರಣಗಳಿಗೆ ಸಮಂಜಸ ನಿರ್ಬಂಧಗಳು ಇರಬಹುದು.",example:"ನಾಗರಿಕರು ಶಾಂತಿಯುತವಾಗಿ ತಮ್ಮ ಅಭಿಪ್ರಾಯವನ್ನು ವ್ಯಕ್ತಪಡಿಸಬಹುದು; ಆದರೆ ಕಾನೂನುಬದ್ಧ ಸಂವಿಧಾನಾತ್ಮಕ ನಿರ್ಬಂಧಗಳು ಅನ್ವಯಿಸಬಹುದು.",note:"ಅನುಚ್ಛೇದ 19 ಅನಿಯಮಿತ ಸ್ವಾತಂತ್ರ್ಯ ನೀಡುವುದಿಲ್ಲ. ಯಾವ ಸ್ವಾತಂತ್ರ್ಯ ಬಳಸಲಾಗುತ್ತಿದೆ ಎಂಬುದರ ಮೇಲೆ ನಿರ್ಬಂಧ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ."},
  hi:{part:"भाग III · स्वतंत्रता का अधिकार",meaning:"नागरिकों को वाक् और अभिव्यक्ति, शांतिपूर्वक सभा, संघ बनाने, भारत में स्वतंत्र रूप से घूमने, निवास करने तथा पेशा या व्यापार करने की निर्धारित स्वतंत्रताएँ प्राप्त हैं।",scope:"ये स्वतंत्रताएँ नागरिकों को प्राप्त हैं और सार्वजनिक व्यवस्था, सुरक्षा आदि संवैधानिक आधारों पर उचित प्रतिबंधों के अधीन हैं।",example:"नागरिक शांतिपूर्वक अपनी राय व्यक्त कर सकता है, लेकिन संविधान के अनुरूप वैध प्रतिबंध लागू हो सकते हैं।",note:"अनुच्छेद 19 असीमित स्वतंत्रता नहीं देता। प्रतिबंध संबंधित स्वतंत्रता और संवैधानिक आधार पर निर्भर करता है।"}
 },
 "Article 21": {
  en:{part:"Part III · Right to Life and Personal Liberty",meaning:"No person may be deprived of life or personal liberty except according to a procedure established by law. Courts have interpreted this protection to include living with human dignity and other essential interests.",scope:"Applies to every person. State action affecting life or personal liberty must follow a lawful, fair and constitutionally valid procedure.",example:"A person cannot be deprived of personal liberty by an authority without legal authority and due process.",note:"The meaning of Article 21 has developed through Supreme Court judgments. Specific claims depend on facts and applicable law."},
  kn:{part:"ಭಾಗ III · ಜೀವನ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯದ ಹಕ್ಕು",meaning:"ಕಾನೂನಿನಿಂದ ಸ್ಥಾಪಿತವಾದ ವಿಧಾನವನ್ನು ಹೊರತುಪಡಿಸಿ ಯಾರನ್ನೂ ಜೀವನ ಅಥವಾ ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯದಿಂದ ವಂಚಿಸಲಾಗುವುದಿಲ್ಲ. ನ್ಯಾಯಾಲಯಗಳು ಮಾನವ ಘನತೆಯೊಂದಿಗೆ ಬದುಕುವ ಹಕ್ಕನ್ನೂ ಇದರೊಳಗೆ ವಿವರಿಸಿವೆ.",scope:"ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ. ಜೀವನ ಅಥವಾ ಸ್ವಾತಂತ್ರ್ಯಕ್ಕೆ ಧಕ್ಕೆ ತರುವ ರಾಜ್ಯದ ಕ್ರಮ ಕಾನೂನುಬದ್ಧ ಮತ್ತು ನ್ಯಾಯಸಮ್ಮತವಾಗಿರಬೇಕು.",example:"ಕಾನೂನುಬದ್ಧ ಅಧಿಕಾರ ಮತ್ತು ಸೂಕ್ತ ಪ್ರಕ್ರಿಯೆಯಿಲ್ಲದೆ ಪ್ರಾಧಿಕಾರವು ವ್ಯಕ್ತಿಯ ಸ್ವಾತಂತ್ರ್ಯ ಕಸಿದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ.",note:"ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ತೀರ್ಪುಗಳ ಮೂಲಕ ಅನುಚ್ಛೇದ 21ರ ಅರ್ಥ ವಿಸ್ತರಿಸಿದೆ. ನಿರ್ದಿಷ್ಟ ಪ್ರಕರಣದ ಫಲಿತಾಂಶವು ಅದರ ವಾಸ್ತವಾಂಶಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ."},
  hi:{part:"भाग III · जीवन और व्यक्तिगत स्वतंत्रता का अधिकार",meaning:"किसी व्यक्ति को विधि द्वारा स्थापित प्रक्रिया के अनुसार ही जीवन या व्यक्तिगत स्वतंत्रता से वंचित किया जा सकता है। न्यायालयों ने गरिमा के साथ जीवन सहित कई पहलुओं को इसमें समझा है।",scope:"यह प्रत्येक व्यक्ति पर लागू होता है। जीवन या स्वतंत्रता को प्रभावित करने वाली सरकारी कार्रवाई कानूनी और निष्पक्ष प्रक्रिया के अनुसार होनी चाहिए।",example:"कानूनी अधिकार और उचित प्रक्रिया के बिना कोई प्राधिकरण किसी व्यक्ति की स्वतंत्रता नहीं छीन सकता।",note:"सर्वोच्च न्यायालय के निर्णयों से अनुच्छेद 21 का अर्थ विकसित हुआ है। किसी मामले का निष्कर्ष उसके तथ्यों और लागू कानून पर निर्भर करता है।"}
 },
 "Article 21A": {
  en:{part:"Part III · Right to Education",meaning:"The State must provide free and compulsory education to all children aged six to fourteen years in the manner determined by law.",scope:"It creates a specific constitutional guarantee for children in the 6–14 age group. The Right of Children to Free and Compulsory Education Act, 2009 provides the legal framework.",example:"Eligible children are entitled to elementary education without fees in accordance with the law.",note:"The constitutional age range is 6 to 14 years. Other education rights and schemes may arise under separate laws and policies."},
  kn:{part:"ಭಾಗ III · ಶಿಕ್ಷಣದ ಹಕ್ಕು",meaning:"ರಾಜ್ಯವು ಕಾನೂನಿನಲ್ಲಿ ನಿಗದಿಪಡಿಸಿದ ರೀತಿಯಲ್ಲಿ 6ರಿಂದ 14 ವರ್ಷದ ಎಲ್ಲಾ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣ ಒದಗಿಸಬೇಕು.",scope:"6–14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ನಿರ್ದಿಷ್ಟ ಸಂವಿಧಾನಾತ್ಮಕ ಭರವಸೆ ನೀಡುತ್ತದೆ. ಮಕ್ಕಳ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣ ಹಕ್ಕು ಕಾಯ್ದೆ, 2009 ಇದರ ಕಾನೂನು ಚೌಕಟ್ಟಾಗಿದೆ.",example:"ಅರ್ಹ ಮಕ್ಕಳಿಗೆ ಕಾನೂನಿನ ಪ್ರಕಾರ ಶುಲ್ಕವಿಲ್ಲದೆ ಪ್ರಾಥಮಿಕ ಶಿಕ್ಷಣ ಪಡೆಯುವ ಹಕ್ಕಿದೆ.",note:"ಸಂವಿಧಾನದಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ವಯೋಮಿತಿ 6ರಿಂದ 14 ವರ್ಷ. ಇತರ ಶಿಕ್ಷಣ ಯೋಜನೆಗಳು ಪ್ರತ್ಯೇಕ ಕಾನೂನುಗಳಡಿ ಇರಬಹುದು."},
  hi:{part:"भाग III · शिक्षा का अधिकार",meaning:"राज्य कानून द्वारा निर्धारित तरीके से छह से चौदह वर्ष तक के सभी बच्चों को निःशुल्क और अनिवार्य शिक्षा देगा।",scope:"यह 6–14 वर्ष के बच्चों के लिए विशेष संवैधानिक गारंटी है। निःशुल्क और अनिवार्य बाल शिक्षा अधिकार अधिनियम, 2009 इसका कानूनी ढाँचा प्रदान करता है।",example:"पात्र बच्चों को कानून के अनुसार बिना शुल्क प्रारंभिक शिक्षा पाने का अधिकार है।",note:"संविधान में निर्धारित आयु सीमा 6 से 14 वर्ष है। अन्य योजनाएँ अलग कानूनों या नीतियों के अंतर्गत हो सकती हैं।"}
 },
 "Article 25": {
  en:{part:"Part III · Right to Freedom of Religion",meaning:"All persons are equally entitled to freedom of conscience and the right freely to profess, practise and propagate religion, subject to public order, morality, health and other constitutional provisions.",scope:"Applies to all persons. Religious freedom is protected but is not absolute; the Constitution permits regulation on specified grounds.",example:"A person may follow and practise a religion, provided the activity complies with applicable law and constitutional limits.",note:"The article protects individual conscience and religious practice within constitutional boundaries."},
  kn:{part:"ಭಾಗ III · ಧಾರ್ಮಿಕ ಸ್ವಾತಂತ್ರ್ಯದ ಹಕ್ಕು",meaning:"ಎಲ್ಲರಿಗೂ ಆತ್ಮಸಾಕ್ಷಿಯ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಧರ್ಮವನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ನಂಬುವುದು, ಆಚರಿಸುವುದು ಹಾಗೂ ಪ್ರಚಾರ ಮಾಡುವ ಹಕ್ಕಿದೆ. ಇದು ಸಾರ್ವಜನಿಕ ಸುವ್ಯವಸ್ಥೆ, ನೈತಿಕತೆ, ಆರೋಗ್ಯ ಮತ್ತು ಇತರ ಸಂವಿಧಾನಾತ್ಮಕ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟಿದೆ.",scope:"ಎಲ್ಲ ವ್ಯಕ್ತಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ಧಾರ್ಮಿಕ ಸ್ವಾತಂತ್ರ್ಯ ಸಂಪೂರ್ಣ ನಿರ್ಬಂಧರಹಿತವಲ್ಲ.",example:"ವ್ಯಕ್ತಿಯು ತನ್ನ ಧರ್ಮವನ್ನು ಅನುಸರಿಸಬಹುದು; ಆದರೆ ಚಟುವಟಿಕೆಗಳು ಕಾನೂನು ಮತ್ತು ಸಂವಿಧಾನದ ಮಿತಿಗಳಿಗೆ ಅನುಗುಣವಾಗಿರಬೇಕು.",note:"ಈ ವಿಧಿಯು ಸಂವಿಧಾನಾತ್ಮಕ ಮಿತಿಗಳೊಳಗೆ ವೈಯಕ್ತಿಕ ಆತ್ಮಸಾಕ್ಷಿ ಮತ್ತು ಧಾರ್ಮಿಕ ಆಚರಣೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."},
  hi:{part:"भाग III · धर्म की स्वतंत्रता का अधिकार",meaning:"सभी व्यक्तियों को अंतःकरण की स्वतंत्रता तथा धर्म को मानने, आचरण करने और प्रचार करने का समान अधिकार है। यह सार्वजनिक व्यवस्था, नैतिकता, स्वास्थ्य और अन्य संवैधानिक प्रावधानों के अधीन है।",scope:"यह सभी व्यक्तियों पर लागू होता है। धार्मिक स्वतंत्रता संरक्षित है, लेकिन पूर्णतः असीमित नहीं है।",example:"व्यक्ति अपना धर्म मान और आचरण कर सकता है, बशर्ते गतिविधि कानून और संवैधानिक सीमाओं के अनुरूप हो।",note:"यह अनुच्छेद संवैधानिक सीमाओं के भीतर व्यक्तिगत अंतःकरण और धार्मिक आचरण की रक्षा करता है।"}
 },
 "Article 32": {
  en:{part:"Part III · Right to Constitutional Remedies",meaning:"A person may approach the Supreme Court to enforce Fundamental Rights. The Court may issue directions, orders or writs, including habeas corpus, mandamus, prohibition, quo warranto and certiorari.",scope:"It is itself a Fundamental Right and provides a constitutional route to seek enforcement of other Fundamental Rights.",example:"If a Fundamental Right is violated, an affected person may seek an appropriate remedy from the Supreme Court.",note:"High Courts also have writ jurisdiction under Article 226, which is wider in scope in important respects."},
  kn:{part:"ಭಾಗ III · ಸಂವಿಧಾನಾತ್ಮಕ ಪರಿಹಾರಗಳ ಹಕ್ಕು",meaning:"ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ವ್ಯಕ್ತಿಯು ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ಗೆ ಹೋಗಬಹುದು. ನ್ಯಾಯಾಲಯವು ಹೇಬಿಯಸ್ ಕಾರ್ಪಸ್, ಮಂಡಮಸ್, ಪ್ರೊಹಿಬಿಷನ್, ಕ್ವೋ ವಾರಂಟೋ ಮತ್ತು ಸರ್ಟಿಯೋರಾರಿ ಸೇರಿದಂತೆ ರಿಟ್‌ಗಳನ್ನು ನೀಡಬಹುದು.",scope:"ಇದು ಸ್ವತಃ ಒಂದು ಮೂಲಭೂತ ಹಕ್ಕು. ಇತರ ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಉಲ್ಲಂಘನೆಗೆ ಪರಿಹಾರ ಪಡೆಯುವ ಸಂವಿಧಾನಾತ್ಮಕ ಮಾರ್ಗವನ್ನು ಒದಗಿಸುತ್ತದೆ.",example:"ಮೂಲಭೂತ ಹಕ್ಕು ಉಲ್ಲಂಘನೆಯಾದರೆ ಸಂಬಂಧಿತ ವ್ಯಕ್ತಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ನಲ್ಲಿ ಸೂಕ್ತ ಪರಿಹಾರ ಕೋರಬಹುದು.",note:"ಅನುಚ್ಛೇದ 226ರಡಿ ಹೈಕೋರ್ಟ್‌ಗಳಿಗೂ ರಿಟ್ ಅಧಿಕಾರವಿದೆ; ಅದರ ವ್ಯಾಪ್ತಿ ಕೆಲವು ಪ್ರಮುಖ ಅಂಶಗಳಲ್ಲಿ ವಿಶಾಲವಾಗಿದೆ."},
  hi:{part:"भाग III · संवैधानिक उपचारों का अधिकार",meaning:"मौलिक अधिकारों के प्रवर्तन के लिए व्यक्ति सर्वोच्च न्यायालय जा सकता है। न्यायालय बंदी प्रत्यक्षीकरण, परमादेश, प्रतिषेध, अधिकार-पृच्छा और उत्प्रेषण सहित रिट जारी कर सकता है।",scope:"यह स्वयं एक मौलिक अधिकार है और अन्य मौलिक अधिकारों के प्रवर्तन का संवैधानिक मार्ग देता है।",example:"मौलिक अधिकार का उल्लंघन होने पर प्रभावित व्यक्ति सर्वोच्च न्यायालय से उचित उपचार माँग सकता है।",note:"अनुच्छेद 226 के अंतर्गत उच्च न्यायालयों को भी रिट अधिकारिता प्राप्त है, जो कुछ महत्वपूर्ण पहलुओं में अधिक व्यापक है।"}
 },
 "Article 51A": {
  en:{part:"Part IVA · Fundamental Duties",meaning:"This article lists the fundamental duties of every citizen, including respecting the Constitution, the National Flag and National Anthem; protecting India's unity; promoting harmony; protecting the environment; developing scientific temper; and safeguarding public property.",scope:"The duties guide civic conduct. They were added by the 42nd Constitutional Amendment in 1976; the duty relating to education for children aged 6–14 was added by the 86th Amendment.",example:"A citizen can show constitutional responsibility by respecting national symbols, protecting public property and caring for the environment.",note:"Fundamental Duties are not all directly enforceable in the same way as Fundamental Rights; laws may give effect to particular duties."},
  kn:{part:"ಭಾಗ IVA · ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು",meaning:"ಸಂವಿಧಾನ, ರಾಷ್ಟ್ರಧ್ವಜ ಮತ್ತು ರಾಷ್ಟ್ರಗೀತೆಗೆ ಗೌರವ, ಭಾರತದ ಏಕತೆಯ ರಕ್ಷಣೆ, ಸಾಮರಸ್ಯ, ಪರಿಸರ ಸಂರಕ್ಷಣೆ, ವೈಜ್ಞಾನಿಕ ಮನೋಭಾವ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯ ರಕ್ಷಣೆ ಸೇರಿದಂತೆ ನಾಗರಿಕರ ಕರ್ತವ್ಯಗಳನ್ನು ಈ ವಿಧಿ ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ.",scope:"ಈ ಕರ್ತವ್ಯಗಳು ನಾಗರಿಕ ನಡವಳಿಕೆಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತವೆ. 1976ರ 42ನೇ ತಿದ್ದುಪಡಿಯಿಂದ ಸೇರಿಸಲಾಯಿತು; 6–14 ವರ್ಷದ ಮಕ್ಕಳ ಶಿಕ್ಷಣಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಕರ್ತವ್ಯವನ್ನು 86ನೇ ತಿದ್ದುಪಡಿ ಸೇರಿಸಿತು.",example:"ರಾಷ್ಟ್ರೀಯ ಚಿಹ್ನೆಗಳಿಗೆ ಗೌರವ, ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯ ರಕ್ಷಣೆ ಮತ್ತು ಪರಿಸರ ಕಾಳಜಿಯ ಮೂಲಕ ನಾಗರಿಕರು ಕರ್ತವ್ಯ ಪಾಲಿಸಬಹುದು.",note:"ಎಲ್ಲ ಕರ್ತವ್ಯಗಳೂ ಮೂಲಭೂತ ಹಕ್ಕುಗಳಂತೆ ನೇರವಾಗಿ ಜಾರಿಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ; ಕೆಲವು ಕರ್ತವ್ಯಗಳಿಗೆ ಕಾನೂನುಗಳು ಪರಿಣಾಮ ನೀಡಬಹುದು."},
  hi:{part:"भाग IVA · मौलिक कर्तव्य",meaning:"यह अनुच्छेद नागरिकों के कर्तव्यों को सूचीबद्ध करता है, जैसे संविधान, राष्ट्रीय ध्वज और राष्ट्रगान का सम्मान; भारत की एकता की रक्षा; सद्भाव बढ़ाना; पर्यावरण की रक्षा; वैज्ञानिक दृष्टिकोण विकसित करना और सार्वजनिक संपत्ति की रक्षा करना।",scope:"ये कर्तव्य नागरिक आचरण का मार्गदर्शन करते हैं। इन्हें 1976 के 42वें संशोधन से जोड़ा गया; 6–14 वर्ष के बच्चों की शिक्षा से संबंधित कर्तव्य 86वें संशोधन से जोड़ा गया।",example:"राष्ट्रीय प्रतीकों का सम्मान, सार्वजनिक संपत्ति की रक्षा और पर्यावरण की देखभाल करके नागरिक अपने कर्तव्य निभा सकते हैं।",note:"सभी मौलिक कर्तव्य मौलिक अधिकारों की तरह सीधे लागू नहीं होते; कुछ कर्तव्यों को कानून प्रभावी बनाते हैं।"}
 },
 "Article 40": {
  en:{part:"Part IV · Directive Principles of State Policy",meaning:"The State should organise village panchayats and give them powers and authority needed to function as units of self-government.",scope:"It is a Directive Principle guiding the State. It supports democratic decentralisation and local self-government.",example:"Panchayati Raj institutions provide a local forum for village-level planning and public participation.",note:"Directive Principles are not enforceable by courts in the same manner as Fundamental Rights, but are fundamental in governance."},
  kn:{part:"ಭಾಗ IV · ರಾಜ್ಯನೀತಿ ನಿರ್ದೇಶಕ ತತ್ವಗಳು",meaning:"ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳನ್ನು ಸಂಘಟಿಸಿ ಸ್ವಯಂ ಆಡಳಿತ ಘಟಕಗಳಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಲು ಅಗತ್ಯ ಅಧಿಕಾರ ಮತ್ತು ಜವಾಬ್ದಾರಿಗಳನ್ನು ನೀಡುವಂತೆ ರಾಜ್ಯಕ್ಕೆ ಸೂಚಿಸುತ್ತದೆ.",scope:"ಇದು ರಾಜ್ಯಕ್ಕೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ನಿರ್ದೇಶಕ ತತ್ವ. ಪ್ರಜಾಪ್ರಭುತ್ವದ ವಿಕೇಂದ್ರೀಕರಣ ಮತ್ತು ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತಕ್ಕೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ.",example:"ಪಂಚಾಯತ್ ರಾಜ್ ಸಂಸ್ಥೆಗಳು ಗ್ರಾಮ ಮಟ್ಟದ ಯೋಜನೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಭಾಗವಹಿಸುವಿಕೆಗೆ ಸ್ಥಳೀಯ ವೇದಿಕೆ ಒದಗಿಸುತ್ತವೆ.",note:"ನಿರ್ದೇಶಕ ತತ್ವಗಳನ್ನು ಮೂಲಭೂತ ಹಕ್ಕುಗಳಂತೆ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ನೇರವಾಗಿ ಜಾರಿಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ; ಆದರೂ ಆಡಳಿತದಲ್ಲಿ ಅವು ಮೂಲಭೂತವಾಗಿವೆ."},
  hi:{part:"भाग IV · राज्य के नीति-निदेशक तत्व",meaning:"राज्य को ग्राम पंचायतों का संगठन करने और उन्हें स्वशासन की इकाइयों के रूप में कार्य करने के लिए आवश्यक शक्तियाँ और अधिकार देने का निर्देश देता है।",scope:"यह राज्य का मार्गदर्शन करने वाला नीति-निदेशक तत्व है। यह लोकतांत्रिक विकेंद्रीकरण और स्थानीय स्वशासन को समर्थन देता है।",example:"पंचायती राज संस्थाएँ गाँव स्तर पर योजना और जनभागीदारी के लिए स्थानीय मंच देती हैं।",note:"नीति-निदेशक तत्व मौलिक अधिकारों की तरह अदालत में सीधे लागू नहीं कराए जा सकते, लेकिन शासन में मूलभूत हैं।"}
 },
 "Article 44": {
  en:{part:"Part IV · Directive Principles of State Policy",meaning:"The State shall endeavour to secure for citizens a Uniform Civil Code throughout the territory of India.",scope:"It is a Directive Principle, not a directly enforceable Fundamental Right. It concerns the aspiration for common civil laws in areas such as marriage, divorce, inheritance and adoption.",example:"Public discussion of a Uniform Civil Code often considers how civil personal laws may be framed and applied.",note:"The provision directs the State to endeavour; its implementation involves constitutional, legislative and policy questions."},
  kn:{part:"ಭಾಗ IV · ರಾಜ್ಯನೀತಿ ನಿರ್ದೇಶಕ ತತ್ವಗಳು",meaning:"ಭಾರತದ ಸಂಪೂರ್ಣ ಪ್ರದೇಶದಲ್ಲಿ ನಾಗರಿಕರಿಗೆ ಏಕರೂಪ ನಾಗರಿಕ ಸಂಹಿತೆ ಒದಗಿಸಲು ರಾಜ್ಯ ಪ್ರಯತ್ನಿಸಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ.",scope:"ಇದು ನಿರ್ದೇಶಕ ತತ್ವ; ನೇರವಾಗಿ ಜಾರಿಗೊಳಿಸಬಹುದಾದ ಮೂಲಭೂತ ಹಕ್ಕಲ್ಲ. ವಿವಾಹ, ವಿಚ್ಛೇದನ, ವಾರಸುದಾರಿಕೆ ಮತ್ತು ದತ್ತು ಮುಂತಾದ ನಾಗರಿಕ ವಿಷಯಗಳಿಗೆ ಸಂಬಂಧಿಸಿದೆ.",example:"ಏಕರೂಪ ನಾಗರಿಕ ಸಂಹಿತೆಯ ಚರ್ಚೆಯಲ್ಲಿ ನಾಗರಿಕ ವೈಯಕ್ತಿಕ ಕಾನೂನುಗಳನ್ನು ಹೇಗೆ ರೂಪಿಸಬೇಕು ಮತ್ತು ಅನ್ವಯಿಸಬೇಕು ಎಂಬ ಪ್ರಶ್ನೆಗಳು ಬರುತ್ತವೆ.",note:"ಈ ವಿಧಿ ರಾಜ್ಯವು ಪ್ರಯತ್ನಿಸಬೇಕೆಂದು ನಿರ್ದೇಶಿಸುತ್ತದೆ; ಜಾರಿಗೆ ತರುವುದು ಸಂವಿಧಾನಾತ್ಮಕ, ಶಾಸನಾತ್ಮಕ ಮತ್ತು ನೀತಿ ಸಂಬಂಧಿತ ವಿಷಯಗಳನ್ನು ಒಳಗೊಂಡಿದೆ."},
  hi:{part:"भाग IV · राज्य के नीति-निदेशक तत्व",meaning:"राज्य भारत के पूरे क्षेत्र में नागरिकों के लिए समान नागरिक संहिता सुनिश्चित करने का प्रयास करेगा।",scope:"यह नीति-निदेशक तत्व है, सीधे लागू कराया जा सकने वाला मौलिक अधिकार नहीं। यह विवाह, तलाक, उत्तराधिकार और गोद लेने जैसे नागरिक विषयों से संबंधित है।",example:"समान नागरिक संहिता पर सार्वजनिक चर्चा में नागरिक व्यक्तिगत कानूनों के निर्माण और लागू करने के तरीके पर विचार होता है।",note:"यह प्रावधान राज्य को प्रयास करने का निर्देश देता है; इसका क्रियान्वयन संवैधानिक, विधायी और नीतिगत प्रश्नों से जुड़ा है।"}
 },
 "Article 368": {
  en:{part:"Part XX · Amendment of the Constitution",meaning:"This article sets out Parliament's constituent power and the procedure for amending the Constitution. Different amendment requirements apply, and some amendments need ratification by at least half of the State Legislatures.",scope:"Parliament may amend many constitutional provisions by following the prescribed procedure. The Supreme Court has held that Parliament cannot destroy the Constitution's basic structure.",example:"A constitutional amendment Bill must pass through the required parliamentary process; certain federal changes also require State ratification.",note:"The basic structure doctrine is a judicial limitation developed by the Supreme Court. The procedure depends on the subject of the proposed amendment."},
  kn:{part:"ಭಾಗ XX · ಸಂವಿಧಾನದ ತಿದ್ದುಪಡಿ",meaning:"ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ ಮಾಡಲು ಸಂಸತ್ತಿನ ಅಧಿಕಾರ ಮತ್ತು ವಿಧಾನವನ್ನು ಈ ವಿಧಿ ವಿವರಿಸುತ್ತದೆ. ಕೆಲವು ತಿದ್ದುಪಡಿಗಳಿಗೆ ಕನಿಷ್ಠ ಅರ್ಧ ರಾಜ್ಯ ವಿಧಾನಮಂಡಲಗಳ ಅನುಮೋದನೆಯೂ ಅಗತ್ಯ.",scope:"ನಿಗದಿತ ವಿಧಾನ ಅನುಸರಿಸಿ ಸಂಸತ್ತು ಅನೇಕ ಸಂವಿಧಾನಾತ್ಮಕ ವಿಧಿಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು. ಆದರೆ ಸಂವಿಧಾನದ ಮೂಲ ರಚನೆಯನ್ನು ನಾಶಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ ಎಂದು ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಹೇಳಿದೆ.",example:"ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ ಮಸೂದೆ ಅಗತ್ಯ ಸಂಸತ್ತಿನ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಅನುಸರಿಸಬೇಕು; ಕೆಲವು ಒಕ್ಕೂಟ ಸಂಬಂಧಿತ ಬದಲಾವಣೆಗಳಿಗೆ ರಾಜ್ಯಗಳ ಅನುಮೋದನೆ ಬೇಕು.",note:"ಮೂಲ ರಚನೆ ಸಿದ್ಧಾಂತವು ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ರೂಪಿಸಿದ ನ್ಯಾಯಾಂಗ ಮಿತಿಯಾಗಿದೆ. ತಿದ್ದುಪಡಿಯ ವಿಷಯದ ಮೇಲೆ ವಿಧಾನ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ."},
  hi:{part:"भाग XX · संविधान का संशोधन",meaning:"यह अनुच्छेद संविधान में संशोधन करने की संसद की शक्ति और प्रक्रिया बताता है। कुछ संशोधनों के लिए कम-से-कम आधे राज्यों की विधानसभाओं का अनुमोदन भी आवश्यक होता है।",scope:"निर्धारित प्रक्रिया का पालन करके संसद अनेक संवैधानिक प्रावधानों में संशोधन कर सकती है। सर्वोच्च न्यायालय ने कहा है कि संसद संविधान की मूल संरचना को नष्ट नहीं कर सकती।",example:"संविधान संशोधन विधेयक को आवश्यक संसदीय प्रक्रिया से गुजरना होता है; कुछ संघीय बदलावों के लिए राज्यों की पुष्टि भी चाहिए।",note:"मूल संरचना सिद्धांत सर्वोच्च न्यायालय द्वारा विकसित न्यायिक सीमा है। प्रक्रिया प्रस्तावित संशोधन के विषय पर निर्भर करती है।"}
 }
};

const translations = {
 en:{navHome:"Home",navPreamble:"Preamble",navRights:"Rights & Duties",navArticles:"Articles",navQuiz:"Quiz",navNotes:"Study Notes",heroEyebrow:"A PEOPLE'S GUIDE TO THE CONSTITUTION",heroTitle:'Know Your Constitution.<br><span>Know Your Rights.</span>',heroCopy:"Explore the Constitution of India through clear explanations, important articles and interactive learning.",exploreArticles:"Explore Articles",takeQuiz:"Take the Quiz",introEyebrow:"UNDERSTAND THE FOUNDATION",introTitle:"The Constitution belongs to everyone.",introText:"The Constitution of India is the supreme law of the country. It sets out the framework of government, defines powers and protects people's rights.",adopted:"Adopted by the Constituent Assembly",commenced:"Came into effect",rightsStat:"Fundamental Rights",preambleEyebrow:"THE SOUL OF THE CONSTITUTION",preambleTitle:"The Preamble",preambleNote:"This is an excerpt. Read the official text for the complete Preamble.",rightsEyebrow:"YOUR CONSTITUTIONAL FRAMEWORK",rightsTitle:"Rights, Duties & Principles",fundamentalRights:"Fundamental Rights",rightsDesc:"Basic rights protected by the Constitution, mainly set out in Part III (Articles 12–35).",learnArticles:"Explore related articles →",fundamentalDuties:"Fundamental Duties",dutiesDesc:"Citizens' duties are listed in Article 51A, in Part IVA.",readNotes:"Read study notes →",directivePrinciples:"Directive Principles",principlesDesc:"Guiding principles for the State in Part IV (Articles 36–51).",learnArticles2:"Explore related articles →",articleEyebrow:"LEARN THE IMPORTANT PROVISIONS",articleTitle:"Explore Constitution Articles",articleIntro:"Search by article number or keyword. These are short educational summaries, not legal advice.",searchPlaceholder:"Search articles (e.g. Article 14, equality)",clear:"Clear",noResults:"No matching articles found.",quizEyebrow:"CHECK WHAT YOU HAVE LEARNED",quizTitle:"Constitution Knowledge Quiz",quizIntro:"Choose an answer and see your result.",nextQuestion:"Next Question",restartQuiz:"Restart",notesEyebrow:"REVISE ANYTIME",notesTitle:"Study Notes",notesIntro:"Create a printable set of introductory notes in your selected language. In the print window, choose “Save as PDF”.",notesHeading:"SAMVIDHAN – Constitution Study Notes",downloadPdf:"Download Study Notes as PDF",pdfHelp:"Your browser's print dialog will open. Select “Save as PDF” as the destination.",footerText:"Learn. Understand. Participate.",disclaimer:"Educational resource only. For authoritative wording and current legal status, consult the Constitution of India and official government publications."},
 kn:{navHome:"ಮುಖಪುಟ",navPreamble:"ಪ್ರಸ್ತಾವನೆ",navRights:"ಹಕ್ಕುಗಳು ಮತ್ತು ಕರ್ತವ್ಯಗಳು",navArticles:"ಅನುಚ್ಛೇದಗಳು",navQuiz:"ಪ್ರಶ್ನೋತ್ತರ",navNotes:"ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು",heroEyebrow:"ಸಂವಿಧಾನದ ಜನಸಾಮಾನ್ಯರ ಮಾರ್ಗದರ್ಶಿ",heroTitle:'ನಿಮ್ಮ ಸಂವಿಧಾನ ತಿಳಿಯಿರಿ.<br><span>ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ.</span>',heroCopy:"ಭಾರತದ ಸಂವಿಧಾನವನ್ನು ಸರಳ ವಿವರಣೆಗಳು, ಪ್ರಮುಖ ಅನುಚ್ಛೇದಗಳು ಮತ್ತು ಸಂವಾದಾತ್ಮಕ ಕಲಿಕೆಯ ಮೂಲಕ ತಿಳಿಯಿರಿ.",exploreArticles:"ಅನುಚ್ಛೇದಗಳನ್ನು ನೋಡಿ",takeQuiz:"ಪ್ರಶ್ನೋತ್ತರ ಪ್ರಾರಂಭಿಸಿ",introEyebrow:"ಅಡಿಪಾಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",introTitle:"ಸಂವಿಧಾನ ಎಲ್ಲರಿಗೂ ಸೇರಿದ್ದು.",introText:"ಭಾರತದ ಸಂವಿಧಾನವು ದೇಶದ ಪರಮೋಚ್ಚ ಕಾನೂನು. ಇದು ಆಡಳಿತದ ಚೌಕಟ್ಟನ್ನು ರೂಪಿಸಿ, ಅಧಿಕಾರಗಳನ್ನು ನಿರ್ಧರಿಸಿ, ಜನರ ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",adopted:"ಸಂವಿಧಾನ ಸಭೆಯಿಂದ ಅಂಗೀಕರಿಸಲಾಯಿತು",commenced:"ಜಾರಿಗೆ ಬಂದ ದಿನ",rightsStat:"ಮೂಲಭೂತ ಹಕ್ಕುಗಳು",preambleEyebrow:"ಸಂವಿಧಾನದ ಆತ್ಮ",preambleTitle:"ಪ್ರಸ್ತಾವನೆ",preambleNote:"ಇದು ಆಯ್ದ ಭಾಗ. ಸಂಪೂರ್ಣ ಪ್ರಸ್ತಾವನೆಗಾಗಿ ಅಧಿಕೃತ ಪಠ್ಯವನ್ನು ಓದಿ.",rightsEyebrow:"ನಿಮ್ಮ ಸಂವಿಧಾನಾತ್ಮಕ ಚೌಕಟ್ಟು",rightsTitle:"ಹಕ್ಕುಗಳು, ಕರ್ತವ್ಯಗಳು ಮತ್ತು ತತ್ವಗಳು",fundamentalRights:"ಮೂಲಭೂತ ಹಕ್ಕುಗಳು",rightsDesc:"ಸಂವಿಧಾನದಿಂದ ರಕ್ಷಿಸಲ್ಪಟ್ಟ ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಮುಖ್ಯವಾಗಿ ಭಾಗ III (ಅನುಚ್ಛೇದ 12–35)ರಲ್ಲಿ ಇವೆ.",learnArticles:"ಸಂಬಂಧಿತ ಅನುಚ್ಛೇದಗಳನ್ನು ನೋಡಿ →",fundamentalDuties:"ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು",dutiesDesc:"ನಾಗರಿಕರ ಕರ್ತವ್ಯಗಳನ್ನು ಭಾಗ IVAಯ ಅನುಚ್ಛೇದ 51Aಯಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ.",readNotes:"ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳನ್ನು ಓದಿ →",directivePrinciples:"ರಾಜ್ಯನೀತಿ ನಿರ್ದೇಶಕ ತತ್ವಗಳು",principlesDesc:"ರಾಜ್ಯಕ್ಕೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ತತ್ವಗಳು ಭಾಗ IV (ಅನುಚ್ಛೇದ 36–51)ರಲ್ಲಿ ಇವೆ.",learnArticles2:"ಸಂಬಂಧಿತ ಅನುಚ್ಛೇದಗಳನ್ನು ನೋಡಿ →",articleEyebrow:"ಪ್ರಮುಖ ವಿಧಿಗಳನ್ನು ತಿಳಿಯಿರಿ",articleTitle:"ಸಂವಿಧಾನದ ಅನುಚ್ಛೇದಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",articleIntro:"ಅನುಚ್ಛೇದ ಸಂಖ್ಯೆ ಅಥವಾ ಪದದ ಮೂಲಕ ಹುಡುಕಿ. ಇವು ಶೈಕ್ಷಣಿಕ ಸಾರಾಂಶಗಳು ಮಾತ್ರ; ಕಾನೂನು ಸಲಹೆಯಲ್ಲ.",searchPlaceholder:"ಅನುಚ್ಛೇದ ಹುಡುಕಿ (ಉದಾ. ಅನುಚ್ಛೇದ 14)",clear:"ಅಳಿಸಿ",noResults:"ಹೊಂದಾಣಿಕೆಯ ಅನುಚ್ಛೇದಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",quizEyebrow:"ನೀವು ಕಲಿತದ್ದನ್ನು ಪರೀಕ್ಷಿಸಿ",quizTitle:"ಸಂವಿಧಾನ ಜ್ಞಾನ ಪ್ರಶ್ನೋತ್ತರ",quizIntro:"ಉತ್ತರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಫಲಿತಾಂಶ ನೋಡಿ.",nextQuestion:"ಮುಂದಿನ ಪ್ರಶ್ನೆ",restartQuiz:"ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",notesEyebrow:"ಯಾವಾಗ ಬೇಕಾದರೂ ಪುನರವಲೋಕನ",notesTitle:"ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು",notesIntro:"ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ಪರಿಚಯಾತ್ಮಕ ಟಿಪ್ಪಣಿಗಳನ್ನು ಮುದ್ರಿಸಬಹುದು. ಮುದ್ರಣ ವಿಂಡೋದಲ್ಲಿ “Save as PDF” ಆಯ್ಕೆಮಾಡಿ.",notesHeading:"ಸಂವಿಧಾನ – ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು",downloadPdf:"ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳನ್ನು PDF ಆಗಿ ಉಳಿಸಿ",pdfHelp:"ಬ್ರೌಸರ್‌ನ ಮುದ್ರಣ ವಿಂಡೋ ತೆರೆಯುತ್ತದೆ. ಗಮ್ಯಸ್ಥಾನವಾಗಿ “Save as PDF” ಆಯ್ಕೆಮಾಡಿ.",footerText:"ಕಲಿಯಿರಿ. ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ. ಪಾಲ್ಗೊಳ್ಳಿ.",disclaimer:"ಇದು ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ಮೂಲ ಮಾತ್ರ. ಅಧಿಕೃತ ಪಠ್ಯ ಮತ್ತು ಪ್ರಸ್ತುತ ಕಾನೂನು ಸ್ಥಿತಿಗಾಗಿ ಭಾರತದ ಸಂವಿಧಾನ ಹಾಗೂ ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆಗಳನ್ನು ನೋಡಿ."},
 hi:{navHome:"होम",navPreamble:"प्रस्तावना",navRights:"अधिकार और कर्तव्य",navArticles:"अनुच्छेद",navQuiz:"प्रश्नोत्तरी",navNotes:"अध्ययन नोट्स",heroEyebrow:"संविधान के लिए जनसामान्य की मार्गदर्शिका",heroTitle:'अपने संविधान को जानें।<br><span>अपने अधिकारों को जानें।</span>',heroCopy:"सरल व्याख्याओं, महत्वपूर्ण अनुच्छेदों और संवादात्मक सीखने के माध्यम से भारत के संविधान को समझें।",exploreArticles:"अनुच्छेद देखें",takeQuiz:"प्रश्नोत्तरी दें",introEyebrow:"आधार को समझें",introTitle:"संविधान सबका है।",introText:"भारत का संविधान देश का सर्वोच्च कानून है। यह शासन की रूपरेखा तय करता है, शक्तियों को परिभाषित करता है और लोगों के अधिकारों की रक्षा करता है।",adopted:"संविधान सभा द्वारा अंगीकृत",commenced:"लागू हुआ",rightsStat:"मौलिक अधिकार",preambleEyebrow:"संविधान की आत्मा",preambleTitle:"प्रस्तावना",preambleNote:"यह एक अंश है। पूरी प्रस्तावना के लिए आधिकारिक पाठ पढ़ें।",rightsEyebrow:"आपका संवैधानिक ढाँचा",rightsTitle:"अधिकार, कर्तव्य और सिद्धांत",fundamentalRights:"मौलिक अधिकार",rightsDesc:"संविधान द्वारा संरक्षित मूल अधिकार मुख्यतः भाग III (अनुच्छेद 12–35) में दिए गए हैं।",learnArticles:"संबंधित अनुच्छेद देखें →",fundamentalDuties:"मौलिक कर्तव्य",dutiesDesc:"नागरिकों के कर्तव्य भाग IVA के अनुच्छेद 51A में सूचीबद्ध हैं।",readNotes:"अध्ययन नोट्स पढ़ें →",directivePrinciples:"राज्य के नीति निदेशक तत्व",principlesDesc:"राज्य के लिए मार्गदर्शक सिद्धांत भाग IV (अनुच्छेद 36–51) में हैं।",learnArticles2:"संबंधित अनुच्छेद देखें →",articleEyebrow:"महत्वपूर्ण प्रावधान जानें",articleTitle:"संविधान के अनुच्छेद देखें",articleIntro:"अनुच्छेद संख्या या शब्द से खोजें। ये संक्षिप्त शैक्षिक सारांश हैं, कानूनी सलाह नहीं।",searchPlaceholder:"अनुच्छेद खोजें (जैसे अनुच्छेद 14)",clear:"मिटाएँ",noResults:"कोई मिलता-जुलता अनुच्छेद नहीं मिला।",quizEyebrow:"आपने क्या सीखा, जाँचें",quizTitle:"संविधान ज्ञान प्रश्नोत्तरी",quizIntro:"उत्तर चुनें और अपना परिणाम देखें।",nextQuestion:"अगला प्रश्न",restartQuiz:"फिर से शुरू करें",notesEyebrow:"कभी भी दोहराएँ",notesTitle:"अध्ययन नोट्स",notesIntro:"अपनी चुनी हुई भाषा में प्रारंभिक नोट्स प्रिंट करें। प्रिंट विंडो में “Save as PDF” चुनें।",notesHeading:"SAMVIDHAN – संविधान अध्ययन नोट्स",downloadPdf:"अध्ययन नोट्स PDF के रूप में सहेजें",pdfHelp:"ब्राउज़र का प्रिंट संवाद खुलेगा। गंतव्य के रूप में “Save as PDF” चुनें।",footerText:"सीखें। समझें। भाग लें।",disclaimer:"केवल शैक्षिक संसाधन। आधिकारिक शब्दावली और वर्तमान कानूनी स्थिति के लिए भारत का संविधान और सरकारी प्रकाशन देखें।"}
};

const quiz = [
 {q:{en:"On which date was the Constitution of India adopted by the Constituent Assembly?",kn:"ಸಂವಿಧಾನ ಸಭೆಯು ಭಾರತದ ಸಂವಿಧಾನವನ್ನು ಯಾವ ದಿನ ಅಂಗೀಕರಿಸಿತು?",hi:"संविधान सभा ने भारत का संविधान किस तारीख को अंगीकृत किया?"},a:["15 August 1947","26 November 1949","26 January 1950","2 October 1950"],correct:1,why:{en:"It was adopted on 26 November 1949 and came into effect on 26 January 1950.",kn:"ಇದನ್ನು 26 ನವೆಂಬರ್ 1949ರಂದು ಅಂಗೀಕರಿಸಲಾಯಿತು ಮತ್ತು 26 ಜನವರಿ 1950ರಂದು ಜಾರಿಗೆ ಬಂತು.",hi:"इसे 26 नवंबर 1949 को अंगीकृत किया गया और 26 जनवरी 1950 को लागू हुआ।"}},
 {q:{en:"Which Article guarantees equality before the law?",kn:"ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆಯನ್ನು ಯಾವ ಅನುಚ್ಛೇದ ಖಚಿತಪಡಿಸುತ್ತದೆ?",hi:"कानून के समक्ष समानता किस अनुच्छेद में दी गई है?"},a:["Article 14","Article 19","Article 21","Article 32"],correct:0,why:{en:"Article 14 guarantees equality before the law and equal protection of the laws.",kn:"ಅನುಚ್ಛೇದ 14 ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಮತ್ತು ಕಾನೂನುಗಳ ಸಮಾನ ರಕ್ಷಣೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.",hi:"अनुच्छेद 14 कानून के समक्ष समानता और कानूनों के समान संरक्षण की गारंटी देता है।"}},
 {q:{en:"Which Article is associated with the Right to Education for children aged 6–14?",kn:"6–14 ವರ್ಷದ ಮಕ್ಕಳ ಶಿಕ್ಷಣದ ಹಕ್ಕಿಗೆ ಸಂಬಂಧಿಸಿದ ಅನುಚ್ಛೇದ ಯಾವುದು?",hi:"6–14 वर्ष के बच्चों के शिक्षा के अधिकार से कौन-सा अनुच्छेद संबंधित है?"},a:["Article 17","Article 21A","Article 25","Article 40"],correct:1,why:{en:"Article 21A provides free and compulsory education for children aged 6 to 14 years.",kn:"ಅನುಚ್ಛೇದ 21A 6ರಿಂದ 14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಶಿಕ್ಷಣವನ್ನು ಒದಗಿಸುತ್ತದೆ.",hi:"अनुच्छेद 21A 6 से 14 वर्ष के बच्चों के लिए निःशुल्क और अनिवार्य शिक्षा देता है।"}},
 {q:{en:"Which Article lists the Fundamental Duties of citizens?",kn:"ನಾಗರಿಕರ ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಯಾವ ಅನುಚ್ಛೇದ ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ?",hi:"नागरिकों के मौलिक कर्तव्यों को कौन-सा अनुच्छेद सूचीबद्ध करता है?"},a:["Article 32","Article 44","Article 51A","Article 368"],correct:2,why:{en:"Article 51A in Part IVA lists the Fundamental Duties.",kn:"ಭಾಗ IVAಯ ಅನುಚ್ಛೇದ 51A ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ.",hi:"भाग IVA का अनुच्छेद 51A मौलिक कर्तव्यों को सूचीबद्ध करता है।"}},
 {q:{en:"Which institution can be approached under Article 32 to enforce Fundamental Rights?",kn:"ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ಅನುಚ್ಛೇದ 32ರ ಅಡಿಯಲ್ಲಿ ಯಾವ ಸಂಸ್ಥೆಯನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು?",hi:"मौलिक अधिकारों के प्रवर्तन के लिए अनुच्छेद 32 के तहत किस संस्था का रुख किया जा सकता है?"},a:["A Municipal Council","The Supreme Court","A Gram Panchayat","The Election Commission"],correct:1,why:{en:"Article 32 provides the right to move the Supreme Court for enforcement of Fundamental Rights.",kn:"ಅನುಚ್ಛೇದ 32 ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ಗೆ ಹೋಗುವ ಹಕ್ಕನ್ನು ಒದಗಿಸುತ್ತದೆ.",hi:"अनुच्छेद 32 मौलिक अधिकारों के प्रवर्तन के लिए सर्वोच्च न्यायालय जाने का अधिकार देता है।"}}
];

const quizAnswers = {
 en: [["15 August 1947","26 November 1949","26 January 1950","2 October 1950"],["Article 14","Article 19","Article 21","Article 32"],["Article 17","Article 21A","Article 25","Article 40"],["Article 32","Article 44","Article 51A","Article 368"],["A Municipal Council","The Supreme Court","A Gram Panchayat","The Election Commission"]],
 kn: [["15 ಆಗಸ್ಟ್ 1947","26 ನವೆಂಬರ್ 1949","26 ಜನವರಿ 1950","2 ಅಕ್ಟೋಬರ್ 1950"],["ಅನುಚ್ಛೇದ 14","ಅನುಚ್ಛೇದ 19","ಅನುಚ್ಛೇದ 21","ಅನುಚ್ಛೇದ 32"],["ಅನುಚ್ಛೇದ 17","ಅನುಚ್ಛೇದ 21A","ಅನುಚ್ಛೇದ 25","ಅನುಚ್ಛೇದ 40"],["ಅನುಚ್ಛೇದ 32","ಅನುಚ್ಛೇದ 44","ಅನುಚ್ಛೇದ 51A","ಅನುಚ್ಛೇದ 368"],["ಪುರಸಭೆ","ಸುಪ್ರೀಂ ಕೋರ್ಟ್","ಗ್ರಾಮ ಪಂಚಾಯಿತಿ","ಚುನಾವಣಾ ಆಯೋಗ"]],
 hi: [["15 अगस्त 1947","26 नवंबर 1949","26 जनवरी 1950","2 अक्टूबर 1950"],["अनुच्छेद 14","अनुच्छेद 19","अनुच्छेद 21","अनुच्छेद 32"],["अनुच्छेद 17","अनुच्छेद 21A","अनुच्छेद 25","अनुच्छेद 40"],["अनुच्छेद 32","अनुच्छेद 44","अनुच्छेद 51A","अनुच्छेद 368"],["नगरपालिका परिषद","सर्वोच्च न्यायालय","ग्राम पंचायत","निर्वाचन आयोग"]]
};

const duties = {
 en:["Abide by the Constitution and respect its ideals, institutions, the National Flag and the National Anthem.","Cherish and follow the noble ideals of the freedom struggle.","Uphold and protect the sovereignty, unity and integrity of India.","Defend the country and render national service when called upon.","Promote harmony and the spirit of common brotherhood; renounce practices derogatory to the dignity of women.","Value and preserve the rich heritage of our composite culture.","Protect and improve the natural environment and have compassion for living creatures.","Develop scientific temper, humanism and the spirit of inquiry and reform.","Safeguard public property and abjure violence.","Strive towards excellence in all spheres of individual and collective activity.","As a parent or guardian, provide opportunities for education to a child or ward aged 6 to 14 years."],
 kn:["ಸಂವಿಧಾನವನ್ನು ಪಾಲಿಸಿ ಅದರ ಆದರ್ಶಗಳು, ಸಂಸ್ಥೆಗಳು, ರಾಷ್ಟ್ರಧ್ವಜ ಮತ್ತು ರಾಷ್ಟ್ರಗೀತೆಗೆ ಗೌರವ ನೀಡುವುದು.","ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟಕ್ಕೆ ಪ್ರೇರಣೆ ನೀಡಿದ ಉನ್ನತ ಆದರ್ಶಗಳನ್ನು ಪಾಲಿಸುವುದು.","ಭಾರತದ ಸಾರ್ವಭೌಮತ್ವ, ಏಕತೆ ಮತ್ತು ಅಖಂಡತೆಯನ್ನು ಎತ್ತಿಹಿಡಿದು ರಕ್ಷಿಸುವುದು.","ದೇಶವನ್ನು ರಕ್ಷಿಸುವುದು ಮತ್ತು ಕರೆಯಲಾದಾಗ ರಾಷ್ಟ್ರೀಯ ಸೇವೆ ಸಲ್ಲಿಸುವುದು.","ಸಾಮರಸ್ಯ ಮತ್ತು ಸಹೋದರತ್ವವನ್ನು ಬೆಳೆಸುವುದು; ಮಹಿಳೆಯರ ಗೌರವಕ್ಕೆ ಧಕ್ಕೆ ತರುವ ಪದ್ಧತಿಗಳನ್ನು ತ್ಯಜಿಸುವುದು.","ನಮ್ಮ ಸಂಯುಕ್ತ ಸಂಸ್ಕೃತಿಯ ಶ್ರೀಮಂತ ಪರಂಪರೆಯನ್ನು ಮೌಲ್ಯೀಕರಿಸಿ ಸಂರಕ್ಷಿಸುವುದು.","ನೈಸರ್ಗಿಕ ಪರಿಸರವನ್ನು ರಕ್ಷಿಸಿ ಸುಧಾರಿಸುವುದು ಮತ್ತು ಜೀವಿಗಳ ಬಗ್ಗೆ ಕರುಣೆ ಹೊಂದುವುದು.","ವೈಜ್ಞಾನಿಕ ಮನೋಭಾವ, ಮಾನವತಾವಾದ, ವಿಚಾರಣೆ ಮತ್ತು ಸುಧಾರಣೆಯ ಮನೋಭಾವ ಬೆಳೆಸುವುದು.","ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯನ್ನು ಕಾಪಾಡಿ ಹಿಂಸೆಯನ್ನು ತ್ಯಜಿಸುವುದು.","ವೈಯಕ್ತಿಕ ಮತ್ತು ಸಾಮೂಹಿಕ ಚಟುವಟಿಕೆಗಳ ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಶ್ರೇಷ್ಠತೆ ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುವುದು.","ಪೋಷಕರಾಗಿ ಅಥವಾ ಪಾಲಕರಾಗಿ 6ರಿಂದ 14 ವರ್ಷದ ಮಗುವಿಗೆ ಶಿಕ್ಷಣದ ಅವಕಾಶ ಒದಗಿಸುವುದು."],
 hi:["संविधान का पालन करना और उसके आदर्शों, संस्थाओं, राष्ट्रीय ध्वज तथा राष्ट्रगान का सम्मान करना।","स्वतंत्रता संग्राम को प्रेरित करने वाले महान आदर्शों का पालन करना।","भारत की संप्रभुता, एकता और अखंडता की रक्षा करना।","देश की रक्षा करना और बुलाए जाने पर राष्ट्रीय सेवा देना।","सद्भाव और भाईचारे की भावना बढ़ाना तथा महिलाओं की गरिमा के विरुद्ध प्रथाओं का त्याग करना।","हमारी मिश्रित संस्कृति की समृद्ध विरासत का मूल्य समझना और उसका संरक्षण करना।","प्राकृतिक पर्यावरण की रक्षा और सुधार करना तथा जीवों के प्रति दया रखना।","वैज्ञानिक दृष्टिकोण, मानववाद, जिज्ञासा और सुधार की भावना विकसित करना।","सार्वजनिक संपत्ति की रक्षा करना और हिंसा का त्याग करना।","व्यक्तिगत और सामूहिक गतिविधियों के सभी क्षेत्रों में उत्कृष्टता के लिए प्रयास करना।","माता-पिता या अभिभावक के रूप में 6 से 14 वर्ष के बच्चे को शिक्षा के अवसर देना।"]
};

function currentLang(){return document.getElementById("languageSelect").value;}
function renderArticles(){
 const lang=currentLang(),term=document.getElementById("articleSearch").value.toLowerCase().trim(),grid=document.getElementById("articleGrid");
 const filtered=articles.filter(a=>(a.n+" "+a.title[lang]+" "+a.desc[lang]).toLowerCase().includes(term));
 grid.innerHTML=filtered.length?filtered.map(a=>`<button type="button" class="article-card" data-article="${a.n}" aria-label="${a.n}: ${a.title[lang]}"><span class="article-number">${a.n}</span><h3>${a.title[lang]}</h3><p>${a.desc[lang]}</p><span class="article-open">${lang==="kn"?"ವಿವರಗಳನ್ನು ಓದಿ →":lang==="hi"?"विस्तार से पढ़ें →":"Read full details →"}</span></button>`).join(""):`<div class="no-results">${translations[lang].noResults}</div>`;
 grid.querySelectorAll('[data-article]').forEach(card=>card.addEventListener('click',()=>openArticle(card.dataset.article)));
}
function openArticle(articleNumber){
 const lang=currentLang(),article=articles.find(a=>a.n===articleNumber),d=articleDetails[articleNumber][lang];
 const labels={en:["What this Article means","Who does it protect / apply to?","Simple example","Important note","Close"],kn:["ಈ ಅನುಚ್ಛೇದದ ಅರ್ಥ","ಯಾರಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ?","ಸರಳ ಉದಾಹರಣೆ","ಮುಖ್ಯ ಸೂಚನೆ","ಮುಚ್ಚಿ"],hi:["इस अनुच्छेद का अर्थ","यह किस पर लागू होता है?","सरल उदाहरण","महत्वपूर्ण टिप्पणी","बंद करें"]}[lang];
 document.getElementById('articleModalContent').innerHTML=`<div class="modal-kicker">${d.part}</div><h2 id="articleModalTitle">${article.n} — ${article.title[lang]}</h2><div class="detail-block"><h3>${labels[0]}</h3><p>${d.meaning}</p></div><div class="detail-block"><h3>${labels[1]}</h3><p>${d.scope}</p></div><div class="detail-block"><h3>${labels[2]}</h3><p>${d.example}</p></div><div class="detail-block note-block"><h3>${labels[3]}</h3><p>${d.note}</p></div><p class="modal-disclaimer">${translations[lang].disclaimer}</p>`;
 document.getElementById('articleModalClose').textContent=labels[4];
 const modal=document.getElementById('articleModal');modal.classList.add('show');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');document.getElementById('articleModalClose').focus();
}
function closeArticle(){const modal=document.getElementById('articleModal');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}

function renderNotes(){
 const lang=currentLang(),t=translations[lang],body=document.getElementById("notesBody");
 const rightIntro={
 en:"Fundamental Rights are mainly contained in Part III (Articles 12–35). They protect important freedoms and entitlements. The Constitution also provides remedies for enforcement of these rights.",
 kn:"ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಮುಖ್ಯವಾಗಿ ಭಾಗ III (ಅನುಚ್ಛೇದ 12–35)ರಲ್ಲಿ ಸೇರಿವೆ. ಅವು ಪ್ರಮುಖ ಸ್ವಾತಂತ್ರ್ಯಗಳು ಮತ್ತು ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸುತ್ತವೆ. ಈ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ಸಂವಿಧಾನ ಪರಿಹಾರಗಳನ್ನೂ ಒದಗಿಸುತ್ತದೆ.",
 hi:"मौलिक अधिकार मुख्यतः भाग III (अनुच्छेद 12–35) में हैं। वे महत्वपूर्ण स्वतंत्रताओं और अधिकारों की रक्षा करते हैं। इन अधिकारों के प्रवर्तन के लिए संविधान उपचार भी देता है।"};
 const intro={
 en:"The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950. It is the supreme law of India.",
 kn:"ಸಂವಿಧಾನವನ್ನು 26 ನವೆಂಬರ್ 1949ರಂದು ಅಂಗೀಕರಿಸಲಾಯಿತು ಮತ್ತು 26 ಜನವರಿ 1950ರಂದು ಜಾರಿಗೆ ತರಲಾಯಿತು. ಇದು ಭಾರತದ ಪರಮೋಚ್ಚ ಕಾನೂನು.",
 hi:"संविधान 26 नवंबर 1949 को अंगीकृत हुआ और 26 जनवरी 1950 को लागू हुआ। यह भारत का सर्वोच्च कानून है।"};
 body.innerHTML=`<p>${intro[lang]}</p><h4>${t.fundamentalRights}</h4><p>${rightIntro[lang]}</p><h4>${t.fundamentalDuties} – Article 51A</h4><ol>${duties[lang].map(d=>`<li>${d}</li>`).join("")}</ol><h4>${t.directivePrinciples}</h4><p>${articles.find(a=>a.n==="Article 40").desc[lang]} ${articles.find(a=>a.n==="Article 44").desc[lang]}</p><h4>${t.articleTitle}</h4><ul>${articles.map(a=>`<li><strong>${a.n} – ${a.title[lang]}:</strong> ${a.desc[lang]}</li>`).join("")}</ul><p><em>${t.disclaimer}</em></p>`;
}
let qIndex=0,score=0,answered=false;
function renderQuestion(){
 const lang=currentLang(),q=quiz[qIndex];answered=false;
 document.getElementById("questionCount").textContent=(lang==="kn"?`ಪ್ರಶ್ನೆ ${qIndex+1} / ${quiz.length}`:lang==="hi"?`प्रश्न ${qIndex+1} / ${quiz.length}`:`Question ${qIndex+1} of ${quiz.length}`);
 document.getElementById("scoreLabel").textContent=(lang==="kn"?"ಅಂಕ: ":lang==="hi"?"अंक: ":"Score: ")+score;
 document.getElementById("questionText").textContent=q.q[lang];
 document.getElementById("quizFeedback").textContent="";
 document.getElementById("nextQuestion").disabled=true;
 document.getElementById("nextQuestion").textContent=qIndex===quiz.length-1?(lang==="kn"?"ಫಲಿತಾಂಶ ನೋಡಿ":lang==="hi"?"परिणाम देखें":"See Result"):translations[lang].nextQuestion;
 document.getElementById("answerOptions").innerHTML=quizAnswers[lang][qIndex].map((a,i)=>`<button class="answer-option" data-index="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("");
 document.querySelectorAll(".answer-option").forEach(btn=>btn.addEventListener("click",()=>chooseAnswer(Number(btn.dataset.index))));
}
function chooseAnswer(index){
 if(answered)return;answered=true;const q=quiz[qIndex],lang=currentLang(),buttons=[...document.querySelectorAll(".answer-option")];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong");});
 if(index===q.correct)score++;
 document.getElementById("scoreLabel").textContent=(lang==="kn"?"ಅಂಕ: ":lang==="hi"?"अंक: ":"Score: ")+score;
 document.getElementById("quizFeedback").textContent=(index===q.correct?(lang==="kn"?"ಸರಿಯಾದ ಉತ್ತರ. ":lang==="hi"?"सही उत्तर। ":"Correct. "):(lang==="kn"?"ಸರಿಯಾದ ಉತ್ತರ: "+quizAnswers[lang][qIndex][q.correct]+". ":lang==="hi"?"सही उत्तर: "+quizAnswers[lang][qIndex][q.correct]+"। ":"Correct answer: "+quizAnswers[lang][qIndex][q.correct]+". "))+q.why[lang];
 document.getElementById("nextQuestion").disabled=false;
}
function nextQuestion(){
 if(!answered)return;
 if(qIndex<quiz.length-1){qIndex++;renderQuestion();}
 else{const lang=currentLang();document.getElementById("questionText").textContent=lang==="kn"?`ನಿಮ್ಮ ಫಲಿತಾಂಶ: ${score}/${quiz.length}`:lang==="hi"?`आपका परिणाम: ${score}/${quiz.length}`:`Your result: ${score}/${quiz.length}`;document.getElementById("answerOptions").innerHTML="";document.getElementById("quizFeedback").textContent=lang==="kn"?"ಅಭಿನಂದನೆಗಳು! ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ.":lang==="hi"?"बधाई! सीखना जारी रखें।":"Well done! Keep learning.";document.getElementById("nextQuestion").disabled=true;}
}
function setLanguage(){
 const lang=currentLang();document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key];});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=translations[lang][el.dataset.i18nPlaceholder]||"";});
 const preamble = {
  en:"WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, social, economic and political; LIBERTY of thought, expression, belief, faith and worship; EQUALITY of status and opportunity; and to promote among them all FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation.",
  kn:"ಭಾರತದ ಜನತೆಯಾದ ನಾವು, ಭಾರತವನ್ನು ಸಾರ್ವಭೌಮ ಸಮಾಜವಾದಿ ಧರ್ಮನಿರಪೇಕ್ಷ ಪ್ರಜಾಸತ್ತಾತ್ಮಕ ಗಣರಾಜ್ಯವನ್ನಾಗಿ ರೂಪಿಸಲು ಮತ್ತು ಎಲ್ಲಾ ನಾಗರಿಕರಿಗೆ ಸಾಮಾಜಿಕ, ಆರ್ಥಿಕ ಹಾಗೂ ರಾಜಕೀಯ ನ್ಯಾಯ; ವಿಚಾರ, ಅಭಿವ್ಯಕ್ತಿ, ನಂಬಿಕೆ, ಧರ್ಮ ಮತ್ತು ಆರಾಧನೆಯ ಸ್ವಾತಂತ್ರ್ಯ; ಸ್ಥಾನಮಾನ ಮತ್ತು ಅವಕಾಶಗಳ ಸಮಾನತೆ; ವ್ಯಕ್ತಿಯ ಘನತೆ ಹಾಗೂ ರಾಷ್ಟ್ರದ ಏಕತೆ ಮತ್ತು ಅಖಂಡತೆಯನ್ನು ಖಚಿತಪಡಿಸುವ ಭ್ರಾತೃತ್ವವನ್ನು ಉತ್ತೇಜಿಸಲು ದೃಢಸಂಕಲ್ಪ ಮಾಡಿದ್ದೇವೆ.",
  hi:"हम, भारत के लोग, भारत को एक सम्पूर्ण प्रभुत्व-संपन्न समाजवादी पंथनिरपेक्ष लोकतंत्रात्मक गणराज्य बनाने तथा उसके समस्त नागरिकों को सामाजिक, आर्थिक और राजनीतिक न्याय; विचार, अभिव्यक्ति, विश्वास, धर्म और उपासना की स्वतंत्रता; प्रतिष्ठा और अवसर की समता प्राप्त कराने और व्यक्ति की गरिमा तथा राष्ट्र की एकता और अखंडता सुनिश्चित करने वाली बंधुता बढ़ाने के लिए दृढ़संकल्प होकर इस संविधान को अंगीकृत, अधिनियमित और आत्मार्पित करते हैं।"
 };
 document.getElementById("preambleText").textContent=preamble[lang];
 renderArticles();renderNotes();renderQuestion();
}
document.getElementById("articleModalClose").addEventListener("click",closeArticle);
document.getElementById("articleModal").addEventListener("click",e=>{if(e.target.id==="articleModal")closeArticle();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeArticle();});
document.getElementById("languageSelect").addEventListener("change",setLanguage);
document.getElementById("articleSearch").addEventListener("input",renderArticles);
document.getElementById("clearSearch").addEventListener("click",()=>{document.getElementById("articleSearch").value="";renderArticles();});
document.getElementById("nextQuestion").addEventListener("click",nextQuestion);
document.getElementById("restartQuiz").addEventListener("click",()=>{qIndex=0;score=0;renderQuestion();});
document.getElementById("downloadNotes").addEventListener("click",()=>window.print());
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
setLanguage();
// SAMVIDHAN Premium App Dashboard
(function () {
  const home = document.getElementById("home");

  if (!home || document.getElementById("appDashboard")) return;

  const dashboard = document.createElement("section");
  dashboard.id = "appDashboard";
  dashboard.innerHTML = `
    <div class="dashboard-heading">
      <p class="dashboard-label">YOUR CONSTITUTION LEARNING SPACE</p>
      <h2>Explore SAMVIDHAN</h2>
      <p>Understand your rights, duties and the Constitution of India.</p>
    </div>

    <div class="dashboard-quote">
      <span>☸</span>
      <div>
        <strong>WE, THE PEOPLE OF INDIA</strong>
        <p>Justice • Liberty • Equality • Fraternity</p>
      </div>
    </div>

    <div class="dashboard-grid">
      <a href="#preamble" class="dashboard-card">
        <span>📜</span>
        <strong>Preamble</strong>
        <small>Know our ideals</small>
      </a>

      <a href="#rights" class="dashboard-card">
        <span>⚖️</span>
        <strong>Fundamental Rights</strong>
        <small>Know your rights</small>
      </a>

      <a href="#articles" class="dashboard-card">
        <span>📖</span>
        <strong>Constitution Articles</strong>
        <small>Explore the articles</small>
      </a>

      <a href="#quiz" class="dashboard-card">
        <span>✍️</span>
        <strong>Test Your Knowledge</strong>
        <small>Take a quiz</small>
      </a>

      <a href="#notes" class="dashboard-card">
        <span>📚</span>
        <strong>Study Notes</strong>
        <small>Learn and revise</small>
      </a>

      <a href="#home" class="dashboard-card">
        <span>🇮🇳</span>
        <strong>Our Constitution</strong>
        <small>Learn about India</small>
      </a>
    </div>
  `;

  home.prepend(dashboard);
})();


// SAMVIDHAN MOBILE APP BOTTOM NAVIGATION
(function () {
  if (document.querySelector(".app-bottom-nav")) return;

  const nav = document.createElement("nav");
  nav.className = "app-bottom-nav";
  nav.setAttribute("aria-label", "App navigation");

  nav.innerHTML = `
    <a href="#home" class="active">
      <span class="nav-icon">⌂</span>
      <span>Home</span>
    </a>
    <a href="#articles">
      <span class="nav-icon">📖</span>
      <span>Articles</span>
    </a>
    <a href="#quiz">
      <span class="nav-icon">✍️</span>
      <span>Quiz</span>
    </a>
    <a href="#notes">
      <span class="nav-icon">📚</span>
      <span>Notes</span>
    </a>
  `;

  document.body.appendChild(nav);
})();

// SAMVIDHAN APP SCREEN NAVIGATION
(function () {
  const nav = document.querySelector(".app-bottom-nav");
  const main = document.querySelector("main");

  if (!nav || !main) return;

  const screenIds = [
    "home", "preamble", "rights",
    "articles", "quiz", "notes"
  ];

  const home = document.getElementById("home");
  const dashboard = document.getElementById("appDashboard");

  function showScreen(id) {
    if (!screenIds.includes(id)) return;

    Array.from(main.children).forEach(section => {
      section.style.display =
        section.id === id ? "" : "none";
    });

    if (home && dashboard) {
      Array.from(home.children).forEach(child => {
        if (child !== dashboard) {
          child.style.display = "none";
        }
      });

      dashboard.style.display = id === "home" ? "" : "none";
    }

    nav.querySelectorAll("a").forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + id
      );
    });

    document.body.classList.add("app-screen-mode");
    window.scrollTo(0, 0);
  }

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      showScreen(this.getAttribute("href").slice(1));
    });
  });

  document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href^="#"]');

    if (!link || nav.contains(link)) return;

    const id = link.getAttribute("href").slice(1);

    if (screenIds.includes(id)) {
      event.preventDefault();
      showScreen(id);
    }
  });

  showScreen("home");
})();


// SAMVIDHAN splash screen control
window.addEventListener("load", function () {
  const splash = document.getElementById("appSplash");

  if (splash) {
    setTimeout(function () {
      splash.classList.add("hide");

      setTimeout(function () {
        splash.remove();
      }, 700);

    }, 1800);
  }
});
