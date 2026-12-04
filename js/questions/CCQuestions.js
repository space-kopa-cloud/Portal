const QUESTIONS = [
{
    id: 1,
    en: 'What is the full form of MS Word ?',
    hi: 'MS Word का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Microsoft Word' },
        { label: 'B', text: 'Micro Word' },
        { label: 'C', text: 'MS Word Processor' },
        { label: 'D', text: 'Microsoft Workbook' }
    ],
    correct: 0
}, {
    id: 2,
    en: 'What is the default file extension of a Word document (2007 and later) ?',
    hi: 'Word दस्तावेज़ (2007 और बाद) का डिफ़ॉल्ट फ़ाइल एक्सटेंशन क्या है?',
    options: [
        { label: 'A', text: '.doc' },
        { label: 'B', text: '.docx' },
        { label: 'C', text: '.rtf' },
        { label: 'D', text: '.txt' }
    ],
    correct: 1
}, {
    id: 3,
    en: 'Which shortcut key is used to save a Word document ?',
    hi: 'Word दस्तावेज़ सहेजने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + O' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 0
}, {
    id: 4,
    en: 'Which shortcut key is used to open an existing document ?',
    hi: 'मौजूदा दस्तावेज़ खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + N' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 1
}, {
    id: 5,
    en: 'Which shortcut key is used to create a new document ?',
    hi: 'नया दस्तावेज़ बनाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + N' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 2
}, {
    id: 6,
    en: 'Which shortcut key is used to print a document ?',
    hi: 'दस्तावेज़ प्रिंट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 2
}, {
    id: 7,
    en: 'Which shortcut key is used to copy selected text ?',
    hi: 'चयनित टेक्स्ट कॉपी करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + V' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 1
}, {
    id: 8,
    en: 'Which shortcut key is used to paste copied text ?',
    hi: 'कॉपी किए गए टेक्स्ट को पेस्ट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + V' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 0
}, {
    id: 9,
    en: 'Which shortcut key is used to cut selected text ?',
    hi: 'चयनित टेक्स्ट कट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + C' },
        { label: 'B', text: 'Ctrl + V' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 2
}, {
    id: 10,
    en: 'Which shortcut key is used to undo the last action ?',
    hi: 'अंतिम क्रिया को अंडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + U' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 3
}, {
    id: 11,
    en: 'Which shortcut key is used to redo the last undone action ?',
    hi: 'अंतिम अंडू क्रिया को रीडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + Z' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 0
}, {
    id: 12,
    en: 'Which shortcut key selects all content in a document ?',
    hi: 'दस्तावेज़ की सभी सामग्री चुनने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + A' },
        { label: 'B', text: 'Ctrl + S' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + D' }
    ],
    correct: 0
}, {
    id: 13,
    en: 'Which shortcut key makes selected text bold ?',
    hi: 'चयनित टेक्स्ट को बोल्ड करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + I' },
        { label: 'B', text: 'Ctrl + B' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 1
}, {
    id: 14,
    en: 'Which shortcut key makes selected text italic ?',
    hi: 'चयनित टेक्स्ट को इटैलिक करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + I' },
        { label: 'B', text: 'Ctrl + B' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 0
}, {
    id: 15,
    en: 'Which shortcut key underlines selected text ?',
    hi: 'चयनित टेक्स्ट को रेखांकित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + B' },
        { label: 'B', text: 'Ctrl + I' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + A' }
    ],
    correct: 2
}, {
    id: 16,
    en: 'Which tab contains font, paragraph, and styles groups in MS Word ?',
    hi: 'MS Word में फ़ॉन्ट, पैराग्राफ और स्टाइल्स समूह किस टैब में होते हैं?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'Design' },
        { label: 'D', text: 'Review' }
    ],
    correct: 0
}, {
    id: 17,
    en: 'What is the default font in recent versions of MS Word ?',
    hi: 'MS Word के हालिया संस्करणों में डिफ़ॉल्ट फ़ॉन्ट क्या है?',
    options: [
        { label: 'A', text: 'Arial' },
        { label: 'B', text: 'Times New Roman' },
        { label: 'C', text: 'Calibri' },
        { label: 'D', text: 'Verdana' }
    ],
    correct: 2
}, {
    id: 18,
    en: 'What is the default font size in MS Word ?',
    hi: 'MS Word में डिफ़ॉल्ट फ़ॉन्ट आकार क्या है?',
    options: [
        { label: 'A', text: '10' },
        { label: 'B', text: '11' },
        { label: 'C', text: '12' },
        { label: 'D', text: '14' }
    ],
    correct: 1
}, {
    id: 19,
    en: 'Which shortcut key is used to center-align a paragraph ?',
    hi: 'पैराग्राफ को सेंटर-अलाइन करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + L' },
        { label: 'B', text: 'Ctrl + E' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + J' }
    ],
    correct: 1
}, {
    id: 20,
    en: 'Which shortcut key is used to left-align a paragraph ?',
    hi: 'पैराग्राफ को लेफ्ट-अलाइन करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + L' },
        { label: 'B', text: 'Ctrl + E' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + J' }
    ],
    correct: 0
}, {
    id: 21,
    en: 'Which shortcut key is used to right-align a paragraph ?',
    hi: 'पैराग्राफ को राइट-अलाइन करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + L' },
        { label: 'B', text: 'Ctrl + E' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + J' }
    ],
    correct: 2
}, {
    id: 22,
    en: 'Which shortcut key is used to justify a paragraph ?',
    hi: 'पैराग्राफ को जस्टिफाई करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + L' },
        { label: 'B', text: 'Ctrl + E' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + J' }
    ],
    correct: 3
}, {
    id: 23,
    en: 'Which shortcut key increases font size by one point ?',
    hi: 'फ़ॉन्ट आकार एक पॉइंट बढ़ाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + ]' },
        { label: 'B', text: 'Ctrl + [' },
        { label: 'C', text: 'Ctrl + >' },
        { label: 'D', text: 'Ctrl + <' }
    ],
    correct: 0
}, {
    id: 24,
    en: 'Which shortcut key decreases font size by one point ?',
    hi: 'फ़ॉन्ट आकार एक पॉइंट घटाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + ]' },
        { label: 'B', text: 'Ctrl + [' },
        { label: 'C', text: 'Ctrl + >' },
        { label: 'D', text: 'Ctrl + <' }
    ],
    correct: 1
}, {
    id: 25,
    en: 'Which shortcut key is used to find text in a document ?',
    hi: 'दस्तावेज़ में टेक्स्ट खोजने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 0
}, {
    id: 26,
    en: 'Which shortcut key is used to replace text in a document ?',
    hi: 'दस्तावेज़ में टेक्स्ट बदलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 1
}, {
    id: 27,
    en: 'Which shortcut key is used to go to a specific page ?',
    hi: 'किसी विशिष्ट पृष्ठ पर जाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 2
}, {
    id: 28,
    en: 'Which feature checks spelling and grammar in MS Word ?',
    hi: 'MS Word में वर्तनी और व्याकरण की जाँच कौन सी सुविधा करती है?',
    options: [
        { label: 'A', text: 'Word Count' },
        { label: 'B', text: 'Spelling & Grammar' },
        { label: 'C', text: 'Thesaurus' },
        { label: 'D', text: 'Translate' }
    ],
    correct: 1
}, {
    id: 29,
    en: 'Which feature suggests synonyms for a selected word ?',
    hi: 'चयनित शब्द के पर्यायवाची सुझाने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Spelling & Grammar' },
        { label: 'B', text: 'Thesaurus' },
        { label: 'C', text: 'Word Count' },
        { label: 'D', text: 'Translate' }
    ],
    correct: 1
}, {
    id: 30,
    en: 'Which feature counts words, characters, and paragraphs ?',
    hi: 'शब्द, अक्षर और पैराग्राफ गिनने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Word Count' },
        { label: 'B', text: 'Spelling & Grammar' },
        { label: 'C', text: 'Thesaurus' },
        { label: 'D', text: 'Translate' }
    ],
    correct: 0
}, {
    id: 31,
    en: 'Which tab is used to insert a table in MS Word ?',
    hi: 'MS Word में तालिका सम्मिलित करने के लिए किस टैब का उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'Design' },
        { label: 'D', text: 'Layout' }
    ],
    correct: 1
}, {
    id: 32,
    en: 'Which option is used to add a picture in MS Word ?',
    hi: 'MS Word में चित्र जोड़ने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Pictures' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Review > Spelling' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 33,
    en: 'Which option is used to add page numbers in MS Word ?',
    hi: 'MS Word में पृष्ठ संख्या जोड़ने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Home > Font' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Insert > Page Number' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 2
}, {
    id: 34,
    en: 'Which option is used to add a header in MS Word ?',
    hi: 'MS Word में हेडर जोड़ने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Header' },
        { label: 'B', text: 'Home > Paragraph' },
        { label: 'C', text: 'Design > Themes' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 35,
    en: 'Which option is used to add a footer in MS Word ?',
    hi: 'MS Word में फ़ुटर जोड़ने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Footer' },
        { label: 'B', text: 'Home > Paragraph' },
        { label: 'C', text: 'Design > Themes' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 36,
    en: 'Which feature is used to create a bulleted list ?',
    hi: 'बुलेटेड सूची बनाने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Bullets' },
        { label: 'B', text: 'Numbering' },
        { label: 'C', text: 'Multilevel List' },
        { label: 'D', text: 'Sort' }
    ],
    correct: 0
}, {
    id: 37,
    en: 'Which feature is used to create a numbered list ?',
    hi: 'क्रमांकित सूची बनाने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Bullets' },
        { label: 'B', text: 'Numbering' },
        { label: 'C', text: 'Multilevel List' },
        { label: 'D', text: 'Sort' }
    ],
    correct: 1
}, {
    id: 38,
    en: 'Which shortcut key is used to increase indent ?',
    hi: 'इंडेंट बढ़ाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + M' },
        { label: 'B', text: 'Ctrl + Shift + M' },
        { label: 'C', text: 'Ctrl + T' },
        { label: 'D', text: 'Ctrl + Shift + T' }
    ],
    correct: 0
}, {
    id: 39,
    en: 'Which shortcut key is used to decrease indent ?',
    hi: 'इंडेंट घटाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + M' },
        { label: 'B', text: 'Ctrl + Shift + M' },
        { label: 'C', text: 'Ctrl + T' },
        { label: 'D', text: 'Ctrl + Shift + T' }
    ],
    correct: 1
}, {
    id: 40,
    en: 'Which shortcut key is used to insert a page break ?',
    hi: 'पेज ब्रेक सम्मिलित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Enter' },
        { label: 'B', text: 'Shift + Enter' },
        { label: 'C', text: 'Alt + Enter' },
        { label: 'D', text: 'Ctrl + Shift + Enter' }
    ],
    correct: 0
}, {
    id: 41,
    en: 'Which view shows the document as it will appear when printed ?',
    hi: 'कौन सा व्यू दस्तावेज़ को वैसे दिखाता है जैसे वह प्रिंट होने पर दिखेगा?',
    options: [
        { label: 'A', text: 'Print Layout' },
        { label: 'B', text: 'Web Layout' },
        { label: 'C', text: 'Read Mode' },
        { label: 'D', text: 'Outline' }
    ],
    correct: 0
}, {
    id: 42,
    en: 'Which view is best for reading a document without editing ?',
    hi: 'संपादन के बिना दस्तावेज़ पढ़ने के लिए कौन सा व्यू सबसे अच्छा है?',
    options: [
        { label: 'A', text: 'Print Layout' },
        { label: 'B', text: 'Web Layout' },
        { label: 'C', text: 'Read Mode' },
        { label: 'D', text: 'Outline' }
    ],
    correct: 2
}, {
    id: 43,
    en: 'Which view is used to work with headings and document structure ?',
    hi: 'हेडिंग और दस्तावेज़ संरचना के साथ काम करने के लिए कौन सा व्यू उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Print Layout' },
        { label: 'B', text: 'Web Layout' },
        { label: 'C', text: 'Read Mode' },
        { label: 'D', text: 'Outline' }
    ],
    correct: 3
}, {
    id: 44,
    en: 'Which shortcut key is used to open the Navigation Pane ?',
    hi: 'नेविगेशन पैन खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + N' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 0
}, {
    id: 45,
    en: 'What is a style in MS Word ?',
    hi: 'MS Word में स्टाइल क्या है?',
    options: [
        { label: 'A', text: 'A set of formatting settings' },
        { label: 'B', text: 'A type of font' },
        { label: 'C', text: 'A type of table' },
        { label: 'D', text: 'A type of image' }
    ],
    correct: 0
}, {
    id: 46,
    en: 'Which shortcut key is used to apply the Heading 1 style ?',
    hi: 'हेडिंग 1 स्टाइल लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 3' },
        { label: 'D', text: 'Ctrl + 0' }
    ],
    correct: 0
}, {
    id: 47,
    en: 'Which shortcut key is used to apply the Heading 2 style ?',
    hi: 'हेडिंग 2 स्टाइल लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 3' },
        { label: 'D', text: 'Ctrl + 0' }
    ],
    correct: 1
}, {
    id: 48,
    en: 'Which shortcut key is used to apply the Normal style ?',
    hi: 'नॉर्मल स्टाइल लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 3' },
        { label: 'D', text: 'Ctrl + Shift + N' }
    ],
    correct: 3
}, {
    id: 49,
    en: 'Which feature is used to create a table of contents automatically ?',
    hi: 'स्वचालित रूप से विषय-सूची बनाने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'References > Table of Contents' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 50,
    en: 'Which tab contains the Table of Contents option ?',
    hi: 'विषय-सूची विकल्प किस टैब में होता है?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'References' },
        { label: 'D', text: 'Review' }
    ],
    correct: 2
}, {
    id: 51,
    en: 'Which feature is used to add footnotes in MS Word ?',
    hi: 'MS Word में फ़ुटनोट जोड़ने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'References > Insert Footnote' },
        { label: 'B', text: 'Insert > Header' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 52,
    en: 'Which feature is used to add endnotes in MS Word ?',
    hi: 'MS Word में एंडनोट जोड़ने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'References > Insert Endnote' },
        { label: 'B', text: 'Insert > Footer' },
        { label: 'C', text: 'Home > Paragraph' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 53,
    en: 'Which feature is used to add citations and bibliography ?',
    hi: 'उद्धरण और ग्रंथसूची जोड़ने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'References > Citations & Bibliography' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'Review > Track Changes' }
    ],
    correct: 0
}, {
    id: 54,
    en: 'Which feature is used to add captions to images and tables ?',
    hi: 'छवियों और तालिकाओं में कैप्शन जोड़ने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'References > Insert Caption' },
        { label: 'B', text: 'Insert > Picture' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'View > Outline' }
    ],
    correct: 0
}, {
    id: 55,
    en: 'Which feature is used to create an index in MS Word ?',
    hi: 'MS Word में इंडेक्स बनाने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'References > Insert Index' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 56,
    en: 'Which feature is used to track changes made by reviewers ?',
    hi: 'समीक्षकों द्वारा किए गए परिवर्तनों को ट्रैक करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Review > Track Changes' },
        { label: 'B', text: 'Insert > Header' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 57,
    en: 'Which feature is used to add comments to a document ?',
    hi: 'दस्तावेज़ में टिप्पणियाँ जोड़ने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Review > New Comment' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 58,
    en: 'Which feature is used to compare two versions of a document ?',
    hi: 'दस्तावेज़ के दो संस्करणों की तुलना करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Review > Compare' },
        { label: 'B', text: 'Insert > Picture' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 59,
    en: 'Which feature is used to protect a document with a password ?',
    hi: 'दस्तावेज़ को पासवर्ड से सुरक्षित करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'File > Info > Protect Document' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Insert > Table' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 60,
    en: 'Which option is used to change page orientation to landscape ?',
    hi: 'पृष्ठ की दिशा को लैंडस्केप में बदलने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Layout > Orientation > Landscape' },
        { label: 'B', text: 'Insert > Header' },
        { label: 'C', text: 'Home > Paragraph' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 0
}, {
    id: 61,
    en: 'Which option is used to set margins in MS Word ?',
    hi: 'MS Word में मार्जिन सेट करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Layout > Margins' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 62,
    en: 'Which option is used to change the paper size ?',
    hi: 'पेपर साइज़ बदलने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Layout > Size' },
        { label: 'B', text: 'Insert > Picture' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 63,
    en: 'Which option is used to add a watermark to a document ?',
    hi: 'दस्तावेज़ में वॉटरमार्क जोड़ने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Design > Watermark' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 64,
    en: 'Which option is used to change the page background color ?',
    hi: 'पृष्ठ का पृष्ठभूमि रंग बदलने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Design > Page Color' },
        { label: 'B', text: 'Insert > Header' },
        { label: 'C', text: 'Home > Paragraph' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 0
}, {
    id: 65,
    en: 'Which option is used to add page borders ?',
    hi: 'पृष्ठ सीमाएँ जोड़ने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Design > Page Borders' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'View > Outline' }
    ],
    correct: 0
}, {
    id: 66,
    en: 'Which option is used to apply a theme to a document ?',
    hi: 'दस्तावेज़ पर थीम लागू करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Design > Themes' },
        { label: 'B', text: 'Insert > Picture' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 67,
    en: 'Which option is used to insert a shape in MS Word ?',
    hi: 'MS Word में आकृति सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Shapes' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Design > Themes' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 0
}, {
    id: 68,
    en: 'Which option is used to insert a text box in MS Word ?',
    hi: 'MS Word में टेक्स्ट बॉक्स सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Text Box' },
        { label: 'B', text: 'Home > Paragraph' },
        { label: 'C', text: 'Layout > Margins' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 69,
    en: 'Which option is used to insert a hyperlink in MS Word ?',
    hi: 'MS Word में हाइपरलिंक सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Hyperlink' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Design > Themes' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 70,
    en: 'Which shortcut key is used to insert a hyperlink ?',
    hi: 'हाइपरलिंक सम्मिलित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + K' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + L' },
        { label: 'D', text: 'Ctrl + U' }
    ],
    correct: 0
}, {
    id: 71,
    en: 'Which option is used to insert a symbol in MS Word ?',
    hi: 'MS Word में प्रतीक सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Symbol' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Design > Themes' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 0
}, {
    id: 72,
    en: 'Which option is used to insert an equation in MS Word ?',
    hi: 'MS Word में समीकरण सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Insert > Equation' },
        { label: 'B', text: 'Home > Paragraph' },
        { label: 'C', text: 'Layout > Margins' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 73,
    en: 'Which shortcut key is used to insert a footnote ?',
    hi: 'फ़ुटनोट सम्मिलित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Alt + Ctrl + F' },
        { label: 'B', text: 'Alt + Ctrl + D' },
        { label: 'C', text: 'Ctrl + F' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 0
}, {
    id: 74,
    en: 'Which shortcut key is used to insert an endnote ?',
    hi: 'एंडनोट सम्मिलित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Alt + Ctrl + F' },
        { label: 'B', text: 'Alt + Ctrl + D' },
        { label: 'C', text: 'Ctrl + F' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 1
}, {
    id: 75,
    en: 'Which shortcut key is used to change the case of selected text ?',
    hi: 'चयनित टेक्स्ट का केस बदलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Shift + F3' },
        { label: 'B', text: 'Ctrl + F3' },
        { label: 'C', text: 'Alt + F3' },
        { label: 'D', text: 'F3' }
    ],
    correct: 0
}, {
    id: 76,
    en: 'Which shortcut key is used to open the Font dialog box ?',
    hi: 'फ़ॉन्ट डायलॉग बॉक्स खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + D' },
        { label: 'B', text: 'Ctrl + F' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + G' }
    ],
    correct: 0
}, {
    id: 77,
    en: 'Which shortcut key is used to open the Paragraph dialog box ?',
    hi: 'पैराग्राफ डायलॉग बॉक्स खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Alt + H, P' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + D' }
    ],
    correct: 0
}, {
    id: 78,
    en: 'Which shortcut key is used to apply double underline ?',
    hi: 'डबल अंडरलाइन लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Shift + D' },
        { label: 'B', text: 'Ctrl + D' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + Shift + U' }
    ],
    correct: 0
}, {
    id: 79,
    en: 'Which shortcut key is used to apply superscript ?',
    hi: 'सुपरस्क्रिप्ट लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Shift + +' },
        { label: 'B', text: 'Ctrl + =' },
        { label: 'C', text: 'Ctrl + Shift + =' },
        { label: 'D', text: 'Ctrl + -' }
    ],
    correct: 0
}, {
    id: 80,
    en: 'Which shortcut key is used to apply subscript ?',
    hi: 'सबस्क्रिप्ट लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + =' },
        { label: 'B', text: 'Ctrl + Shift + +' },
        { label: 'C', text: 'Ctrl + Shift + =' },
        { label: 'D', text: 'Ctrl + -' }
    ],
    correct: 0
}, {
    id: 81,
    en: 'Which shortcut key is used to clear formatting from selected text ?',
    hi: 'चयनित टेक्स्ट से फ़ॉर्मेटिंग साफ़ करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Space' },
        { label: 'B', text: 'Ctrl + Shift + N' },
        { label: 'C', text: 'Ctrl + Q' },
        { label: 'D', text: 'Ctrl + Shift + Q' }
    ],
    correct: 0
}, {
    id: 82,
    en: 'Which shortcut key is used to apply single line spacing ?',
    hi: 'सिंगल लाइन स्पेसिंग लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 5' },
        { label: 'D', text: 'Ctrl + 0' }
    ],
    correct: 0
}, {
    id: 83,
    en: 'Which shortcut key is used to apply double line spacing ?',
    hi: 'डबल लाइन स्पेसिंग लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 5' },
        { label: 'D', text: 'Ctrl + 0' }
    ],
    correct: 1
}, {
    id: 84,
    en: 'Which shortcut key is used to apply 1.5 line spacing ?',
    hi: '1.5 लाइन स्पेसिंग लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 5' },
        { label: 'D', text: 'Ctrl + 0' }
    ],
    correct: 2
}, {
    id: 85,
    en: 'Which shortcut key is used to remove space before a paragraph ?',
    hi: 'पैराग्राफ से पहले की जगह हटाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 0' },
        { label: 'B', text: 'Ctrl + 1' },
        { label: 'C', text: 'Ctrl + 2' },
        { label: 'D', text: 'Ctrl + 5' }
    ],
    correct: 0
}, {
    id: 86,
    en: 'Which feature is used to send the same document to many recipients ?',
    hi: 'एक ही दस्तावेज़ कई प्राप्तकर्ताओं को भेजने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Mail Merge' },
        { label: 'B', text: 'Track Changes' },
        { label: 'C', text: 'Compare' },
        { label: 'D', text: 'Thesaurus' }
    ],
    correct: 0
}, {
    id: 87,
    en: 'Which tab contains the Mail Merge option ?',
    hi: 'मेल मर्ज विकल्प किस टैब में होता है?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'Mailings' },
        { label: 'D', text: 'Review' }
    ],
    correct: 2
}, {
    id: 88,
    en: 'Which option is used to create envelopes in MS Word ?',
    hi: 'MS Word में लिफाफे बनाने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Mailings > Envelopes' },
        { label: 'B', text: 'Insert > Header' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 89,
    en: 'Which option is used to create labels in MS Word ?',
    hi: 'MS Word में लेबल बनाने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Mailings > Labels' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 90,
    en: 'Which feature is used to translate selected text in MS Word ?',
    hi: 'MS Word में चयनित टेक्स्ट का अनुवाद करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Review > Translate' },
        { label: 'B', text: 'Insert > Picture' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 91,
    en: 'Which feature is used to read aloud selected text in MS Word ?',
    hi: 'MS Word में चयनित टेक्स्ट को ज़ोर से पढ़ने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Review > Read Aloud' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Styles' },
        { label: 'D', text: 'View > Zoom' }
    ],
    correct: 0
}, {
    id: 92,
    en: 'Which option is used to restrict editing of a document ?',
    hi: 'दस्तावेज़ के संपादन को प्रतिबंधित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Review > Restrict Editing' },
        { label: 'B', text: 'Insert > Header' },
        { label: 'C', text: 'Home > Paragraph' },
        { label: 'D', text: 'Design > Themes' }
    ],
    correct: 0
}, {
    id: 93,
    en: 'Which option is used to mark a document as final ?',
    hi: 'दस्तावेज़ को अंतिम के रूप में चिह्नित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'File > Info > Mark as Final' },
        { label: 'B', text: 'Insert > Table' },
        { label: 'C', text: 'Home > Font' },
        { label: 'D', text: 'View > Outline' }
    ],
    correct: 0
}, {
    id: 94,
    en: 'Which option is used to inspect a document for hidden data ?',
    hi: 'छिपे हुए डेटा के लिए दस्तावेज़ का निरीक्षण करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'File > Info > Check for Issues > Inspect Document' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Insert > Picture' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 0
}, {
    id: 95,
    en: 'Which option is used to save a document as PDF ?',
    hi: 'दस्तावेज़ को PDF के रूप में सहेजने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'File > Save As > PDF' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Insert > Table' },
        { label: 'D', text: 'Review > Comments' }
    ],
    correct: 0
}, {
    id: 96,
    en: 'Which shortcut key is used to close a Word document ?',
    hi: 'Word दस्तावेज़ बंद करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + W' },
        { label: 'B', text: 'Ctrl + Q' },
        { label: 'C', text: 'Alt + F4' },
        { label: 'D', text: 'Ctrl + F4' }
    ],
    correct: 0
}, {
    id: 97,
    en: 'Which shortcut key is used to exit MS Word ?',
    hi: 'MS Word से बाहर निकलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Alt + F4' },
        { label: 'B', text: 'Ctrl + W' },
        { label: 'C', text: 'Ctrl + Q' },
        { label: 'D', text: 'Ctrl + X' }
    ],
    correct: 0
}, {
    id: 98,
    en: 'Which shortcut key is used to switch between open Word documents ?',
    hi: 'खुले Word दस्तावेज़ों के बीच स्विच करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Tab' },
        { label: 'B', text: 'Alt + Tab' },
        { label: 'C', text: 'Ctrl + F6' },
        { label: 'D', text: 'Both B & C' }
    ],
    correct: 3
}, {
    id: 99,
    en: 'Which shortcut key is used to show/hide formatting marks ?',
    hi: 'फ़ॉर्मेटिंग चिह्न दिखाने/छिपाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + *' },
        { label: 'B', text: 'Ctrl + Shift + 8' },
        { label: 'C', text: 'Both A & B' },
        { label: 'D', text: 'Ctrl + 8' }
    ],
    correct: 2
}, {
    id: 100,
    en: 'Which shortcut key is used to open the Word Options dialog box ?',
    hi: 'Word Options डायलॉग बॉक्स खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Alt + F, T' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + G' }
    ],
    correct: 0
}];
