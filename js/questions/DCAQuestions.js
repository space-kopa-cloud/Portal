const QUESTIONS = [
{
    id: 1,
    en: 'What is the full form of CPU ?',
    hi: 'CPU का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Control Processing Unit' },
        { label: 'B', text: 'Central Processing Unit' },
        { label: 'C', text: 'Computer Personal Unit' },
        { label: 'D', text: 'Central Program Unit' }
    ],
    correct: 1
}, {
    id: 2,
    en: 'Which of the following is an input device ?',
    hi: 'निम्नलिखित में से कौन सा इनपुट डिवाइस है?',
    options: [
        { label: 'A', text: 'Keyboard' },
        { label: 'B', text: 'Monitor' },
        { label: 'C', text: 'Printer' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 0
}, {
    id: 3,
    en: 'Which of the following is an output device ?',
    hi: 'निम्नलिखित में से कौन सा आउटपुट डिवाइस है?',
    options: [
        { label: 'A', text: 'Keyboard' },
        { label: 'B', text: 'Monitor' },
        { label: 'C', text: 'Mouse' },
        { label: 'D', text: 'Scanner' }
    ],
    correct: 1
}, {
    id: 4,
    en: 'Which of the following is primary memory ?',
    hi: 'निम्नलिखित में से कौन सी प्राथमिक मेमोरी है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'Hard Disk' },
        { label: 'C', text: 'DVD' },
        { label: 'D', text: 'Pen Drive' }
    ],
    correct: 0
}, {
    id: 5,
    en: 'Which of the following is secondary memory ?',
    hi: 'निम्नलिखित में से कौन सी द्वितीयक मेमोरी है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'ROM' },
        { label: 'C', text: 'Hard Disk' },
        { label: 'D', text: 'Cache' }
    ],
    correct: 2
}, {
    id: 6,
    en: 'What is the full form of RAM ?',
    hi: 'RAM का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Random Access Memory' },
        { label: 'B', text: 'Read Access Memory' },
        { label: 'C', text: 'Run Access Memory' },
        { label: 'D', text: 'Read Only Memory' }
    ],
    correct: 0
}, {
    id: 7,
    en: 'What is the full form of ROM ?',
    hi: 'ROM का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Random Only Memory' },
        { label: 'B', text: 'Read Only Memory' },
        { label: 'C', text: 'Read Access Memory' },
        { label: 'D', text: 'Run Only Memory' }
    ],
    correct: 1
}, {
    id: 8,
    en: 'Which of the following is not an operating system ?',
    hi: 'निम्नलिखित में से कौन ऑपरेटिंग सिस्टम नहीं है?',
    options: [
        { label: 'A', text: 'Windows' },
        { label: 'B', text: 'Linux' },
        { label: 'C', text: 'MS Word' },
        { label: 'D', text: 'macOS' }
    ],
    correct: 2
}, {
    id: 9,
    en: 'What is the full form of OS ?',
    hi: 'OS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Operating System' },
        { label: 'B', text: 'Open System' },
        { label: 'C', text: 'Output System' },
        { label: 'D', text: 'Office System' }
    ],
    correct: 0
}, {
    id: 10,
    en: 'Which of the following is a programming language ?',
    hi: 'निम्नलिखित में से कौन सी प्रोग्रामिंग भाषा है?',
    options: [
        { label: 'A', text: 'Python' },
        { label: 'B', text: 'MS Excel' },
        { label: 'C', text: 'Windows' },
        { label: 'D', text: 'Google' }
    ],
    correct: 0
}, {
    id: 11,
    en: 'Which unit performs arithmetic and logic operations ?',
    hi: 'कौन सी इकाई अंकगणितीय और तार्किक संचालन करती है?',
    options: [
        { label: 'A', text: 'Control Unit' },
        { label: 'B', text: 'ALU' },
        { label: 'C', text: 'RAM' },
        { label: 'D', text: 'ROM' }
    ],
    correct: 1
}, {
    id: 12,
    en: 'Which of the following is volatile memory ?',
    hi: 'निम्नलिखित में से कौन सी वोलेटाइल मेमोरी है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'ROM' },
        { label: 'C', text: 'Hard Disk' },
        { label: 'D', text: 'SSD' }
    ],
    correct: 0
}, {
    id: 13,
    en: '1 byte is equal to how many bits ?',
    hi: '1 बाइट कितने बिट के बराबर होता है?',
    options: [
        { label: 'A', text: '4' },
        { label: 'B', text: '8' },
        { label: 'C', text: '16' },
        { label: 'D', text: '32' }
    ],
    correct: 1
}, {
    id: 14,
    en: '1 KB is equal to how many bytes ?',
    hi: '1 KB कितने बाइट के बराबर होता है?',
    options: [
        { label: 'A', text: '1000' },
        { label: 'B', text: '1024' },
        { label: 'C', text: '512' },
        { label: 'D', text: '2048' }
    ],
    correct: 1
}, {
    id: 15,
    en: 'Which of the following is system software ?',
    hi: 'निम्नलिखित में से कौन सा सिस्टम सॉफ्टवेयर है?',
    options: [
        { label: 'A', text: 'MS Word' },
        { label: 'B', text: 'Windows' },
        { label: 'C', text: 'Excel' },
        { label: 'D', text: 'PowerPoint' }
    ],
    correct: 1
}, {
    id: 16,
    en: 'Which of the following is application software ?',
    hi: 'निम्नलिखित में से कौन सा एप्लिकेशन सॉफ्टवेयर है?',
    options: [
        { label: 'A', text: 'Windows' },
        { label: 'B', text: 'Linux' },
        { label: 'C', text: 'MS Word' },
        { label: 'D', text: 'BIOS' }
    ],
    correct: 2
}, {
    id: 17,
    en: 'Which device is used to point and click ?',
    hi: 'किस डिवाइस का उपयोग पॉइंट और क्लिक करने के लिए किया जाता है?',
    options: [
        { label: 'A', text: 'Mouse' },
        { label: 'B', text: 'Monitor' },
        { label: 'C', text: 'Printer' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 0
}, {
    id: 18,
    en: 'Which of the following is not a type of computer ?',
    hi: 'निम्नलिखित में से कौन कंप्यूटर का प्रकार नहीं है?',
    options: [
        { label: 'A', text: 'Supercomputer' },
        { label: 'B', text: 'Mainframe' },
        { label: 'C', text: 'Minicomputer' },
        { label: 'D', text: 'Calculator' }
    ],
    correct: 3
}, {
    id: 19,
    en: 'What is the full form of ICT ?',
    hi: 'ICT का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Information Computer Technology' },
        { label: 'B', text: 'Information and Communication Technology' },
        { label: 'C', text: 'Internet Communication Technology' },
        { label: 'D', text: 'Integrated Computer Technology' }
    ],
    correct: 1
}, {
    id: 20,
    en: 'Which of the following is an example of cloud storage ?',
    hi: 'निम्नलिखित में से कौन क्लाउड स्टोरेज का उदाहरण है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'ROM' },
        { label: 'C', text: 'Google Drive' },
        { label: 'D', text: 'CPU' }
    ],
    correct: 2
}, {
    id: 21,
    en: 'What does WWW stand for ?',
    hi: 'WWW का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'World Wide Web' },
        { label: 'B', text: 'World Web Wide' },
        { label: 'C', text: 'Wide World Web' },
        { label: 'D', text: 'Web World Wide' }
    ],
    correct: 0
}, {
    id: 22,
    en: 'Which of the following is a search engine ?',
    hi: 'निम्नलिखित में से कौन सर्च इंजन है?',
    options: [
        { label: 'A', text: 'Google' },
        { label: 'B', text: 'Gmail' },
        { label: 'C', text: 'Chrome' },
        { label: 'D', text: 'Windows' }
    ],
    correct: 0
}, {
    id: 23,
    en: 'Which of the following is an email service ?',
    hi: 'निम्नलिखित में से कौन ईमेल सेवा है?',
    options: [
        { label: 'A', text: 'Google' },
        { label: 'B', text: 'Gmail' },
        { label: 'C', text: 'Chrome' },
        { label: 'D', text: 'Windows' }
    ],
    correct: 1
}, {
    id: 24,
    en: 'Which of the following is not hardware ?',
    hi: 'निम्नलिखित में से कौन हार्डवेयर नहीं है?',
    options: [
        { label: 'A', text: 'Monitor' },
        { label: 'B', text: 'Keyboard' },
        { label: 'C', text: 'Windows' },
        { label: 'D', text: 'Mouse' }
    ],
    correct: 2
}, {
    id: 25,
    en: 'Which of the following is not software ?',
    hi: 'निम्नलिखित में से कौन सॉफ्टवेयर नहीं है?',
    options: [
        { label: 'A', text: 'Windows' },
        { label: 'B', text: 'MS Word' },
        { label: 'C', text: 'Keyboard' },
        { label: 'D', text: 'Excel' }
    ],
    correct: 2
}, {
    id: 26,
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
    id: 27,
    en: 'What is the default file extension of a Word document ?',
    hi: 'Word दस्तावेज़ का डिफ़ॉल्ट फ़ाइल एक्सटेंशन क्या है?',
    options: [
        { label: 'A', text: '.xlsx' },
        { label: 'B', text: '.docx' },
        { label: 'C', text: '.pptx' },
        { label: 'D', text: '.txt' }
    ],
    correct: 1
}, {
    id: 28,
    en: 'Which shortcut key is used to save a document ?',
    hi: 'दस्तावेज़ सहेजने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + O' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 0
}, {
    id: 29,
    en: 'Which shortcut key is used to copy ?',
    hi: 'कॉपी करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + V' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 1
}, {
    id: 30,
    en: 'Which shortcut key is used to paste ?',
    hi: 'पेस्ट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + V' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 0
}, {
    id: 31,
    en: 'Which shortcut key is used to cut ?',
    hi: 'कट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + C' },
        { label: 'B', text: 'Ctrl + V' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 2
}, {
    id: 32,
    en: 'Which shortcut key is used to undo ?',
    hi: 'अंडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + U' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 3
}, {
    id: 33,
    en: 'Which shortcut key is used to redo ?',
    hi: 'रीडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + Z' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 0
}, {
    id: 34,
    en: 'Which shortcut key is used to print ?',
    hi: 'प्रिंट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 2
}, {
    id: 35,
    en: 'Which shortcut key is used to select all ?',
    hi: 'सभी का चयन करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + A' },
        { label: 'B', text: 'Ctrl + S' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + D' }
    ],
    correct: 0
}, {
    id: 36,
    en: 'Which shortcut key is used to make text bold ?',
    hi: 'टेक्स्ट को बोल्ड करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + I' },
        { label: 'B', text: 'Ctrl + B' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 1
}, {
    id: 37,
    en: 'Which shortcut key is used to make text italic ?',
    hi: 'टेक्स्ट को इटैलिक करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + I' },
        { label: 'B', text: 'Ctrl + B' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 0
}, {
    id: 38,
    en: 'Which shortcut key is used to underline text ?',
    hi: 'टेक्स्ट को रेखांकित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + B' },
        { label: 'B', text: 'Ctrl + I' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + A' }
    ],
    correct: 2
}, {
    id: 39,
    en: 'Which tab contains font formatting options in MS Word ?',
    hi: 'MS Word में फ़ॉन्ट फ़ॉर्मेटिंग विकल्प किस टैब में होते हैं?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'Design' },
        { label: 'D', text: 'Review' }
    ],
    correct: 0
}, {
    id: 40,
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
    id: 41,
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
    id: 42,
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
    id: 43,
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
    id: 44,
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
    id: 45,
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
    id: 46,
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
    id: 47,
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
    id: 48,
    en: 'Which shortcut key is used for Find ?',
    hi: 'Find के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 0
}, {
    id: 49,
    en: 'Which shortcut key is used for Replace ?',
    hi: 'Replace के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 1
}, {
    id: 50,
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
    id: 51,
    en: 'What is the full form of MS Excel ?',
    hi: 'MS Excel का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Microsoft Excel' },
        { label: 'B', text: 'Micro Excel' },
        { label: 'C', text: 'MS Spreadsheet' },
        { label: 'D', text: 'Excel Microsoft' }
    ],
    correct: 0
}, {
    id: 52,
    en: 'What is the default file extension of an Excel workbook ?',
    hi: 'Excel वर्कबुक का डिफ़ॉल्ट फ़ाइल एक्सटेंशन क्या है?',
    options: [
        { label: 'A', text: '.docx' },
        { label: 'B', text: '.xlsx' },
        { label: 'C', text: '.pptx' },
        { label: 'D', text: '.csv' }
    ],
    correct: 1
}, {
    id: 53,
    en: 'What is a cell in Excel ?',
    hi: 'Excel में सेल क्या है?',
    options: [
        { label: 'A', text: 'Intersection of row and column' },
        { label: 'B', text: 'A row' },
        { label: 'C', text: 'A column' },
        { label: 'D', text: 'A worksheet' }
    ],
    correct: 0
}, {
    id: 54,
    en: 'What is the default name of the first cell in Excel ?',
    hi: 'Excel में पहली सेल का डिफ़ॉल्ट नाम क्या है?',
    options: [
        { label: 'A', text: 'A1' },
        { label: 'B', text: 'B1' },
        { label: 'C', text: '1A' },
        { label: 'D', text: 'Row1' }
    ],
    correct: 0
}, {
    id: 55,
    en: 'How many rows are there in Excel 2007 and later ?',
    hi: 'Excel 2007 और बाद में कितनी पंक्तियाँ होती हैं?',
    options: [
        { label: 'A', text: '65,536' },
        { label: 'B', text: '1,000,000' },
        { label: 'C', text: '1,048,576' },
        { label: 'D', text: '16,384' }
    ],
    correct: 2
}, {
    id: 56,
    en: 'How many columns are there in Excel 2007 and later ?',
    hi: 'Excel 2007 और बाद में कितने कॉलम होते हैं?',
    options: [
        { label: 'A', text: '256' },
        { label: 'B', text: '1,024' },
        { label: 'C', text: '4,096' },
        { label: 'D', text: '16,384' }
    ],
    correct: 3
}, {
    id: 57,
    en: 'Which shortcut key is used to save an Excel workbook ?',
    hi: 'Excel वर्कबुक सहेजने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + O' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 0
}, {
    id: 58,
    en: 'Which shortcut key is used to copy in Excel ?',
    hi: 'Excel में कॉपी करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + V' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 1
}, {
    id: 59,
    en: 'Which shortcut key is used to paste in Excel ?',
    hi: 'Excel में पेस्ट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + V' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 0
}, {
    id: 60,
    en: 'Which shortcut key is used to cut in Excel ?',
    hi: 'Excel में कट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + C' },
        { label: 'B', text: 'Ctrl + V' },
        { label: 'C', text: 'Ctrl + X' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 2
}, {
    id: 61,
    en: 'Which shortcut key is used to undo in Excel ?',
    hi: 'Excel में अंडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + U' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 3
}, {
    id: 62,
    en: 'Which shortcut key is used to redo in Excel ?',
    hi: 'Excel में रीडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + Z' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 0
}, {
    id: 63,
    en: 'Which shortcut key selects an entire column in Excel ?',
    hi: 'Excel में पूरा कॉलम चुनने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Shift + Space' },
        { label: 'B', text: 'Ctrl + Space' },
        { label: 'C', text: 'Alt + Space' },
        { label: 'D', text: 'Ctrl + A' }
    ],
    correct: 1
}, {
    id: 64,
    en: 'Which shortcut key selects an entire row in Excel ?',
    hi: 'Excel में पूरी पंक्ति चुनने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Shift + Space' },
        { label: 'B', text: 'Ctrl + Space' },
        { label: 'C', text: 'Alt + Space' },
        { label: 'D', text: 'Ctrl + A' }
    ],
    correct: 0
}, {
    id: 65,
    en: 'Which function is used to add numbers in Excel ?',
    hi: 'Excel में संख्याएँ जोड़ने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'SUM' },
        { label: 'B', text: 'AVERAGE' },
        { label: 'C', text: 'COUNT' },
        { label: 'D', text: 'MAX' }
    ],
    correct: 0
}, {
    id: 66,
    en: 'Which function returns the average of numbers in Excel ?',
    hi: 'Excel में संख्याओं का औसत लौटाने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'SUM' },
        { label: 'B', text: 'AVERAGE' },
        { label: 'C', text: 'COUNT' },
        { label: 'D', text: 'MAX' }
    ],
    correct: 1
}, {
    id: 67,
    en: 'Which function returns the largest number in Excel ?',
    hi: 'Excel में सबसे बड़ी संख्या लौटाने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'MIN' },
        { label: 'B', text: 'SUM' },
        { label: 'C', text: 'MAX' },
        { label: 'D', text: 'COUNT' }
    ],
    correct: 2
}, {
    id: 68,
    en: 'Which function returns the smallest number in Excel ?',
    hi: 'Excel में सबसे छोटी संख्या लौटाने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'MIN' },
        { label: 'B', text: 'SUM' },
        { label: 'C', text: 'MAX' },
        { label: 'D', text: 'COUNT' }
    ],
    correct: 0
}, {
    id: 69,
    en: 'Which function counts numeric cells in Excel ?',
    hi: 'Excel में संख्यात्मक सेल गिनने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'SUM' },
        { label: 'B', text: 'COUNT' },
        { label: 'C', text: 'AVERAGE' },
        { label: 'D', text: 'IF' }
    ],
    correct: 1
}, {
    id: 70,
    en: 'Which function is used for conditional logic in Excel ?',
    hi: 'Excel में सशर्त तर्क के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'SUM' },
        { label: 'B', text: 'COUNT' },
        { label: 'C', text: 'IF' },
        { label: 'D', text: 'AVERAGE' }
    ],
    correct: 2
}, {
    id: 71,
    en: 'What is the formula bar used for in Excel ?',
    hi: 'Excel में फ़ॉर्मूला बार किस लिए उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Enter/edit formulas and data' },
        { label: 'B', text: 'Print' },
        { label: 'C', text: 'Save' },
        { label: 'D', text: 'Close' }
    ],
    correct: 0
}, {
    id: 72,
    en: 'Which shortcut key is used to edit a cell in Excel ?',
    hi: 'Excel में सेल संपादित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'F1' },
        { label: 'B', text: 'F2' },
        { label: 'C', text: 'F3' },
        { label: 'D', text: 'F4' }
    ],
    correct: 1
}, {
    id: 73,
    en: 'Which symbol starts a formula in Excel ?',
    hi: 'Excel में फ़ॉर्मूला किस प्रतीक से शुरू होता है?',
    options: [
        { label: 'A', text: '=' },
        { label: 'B', text: '+' },
        { label: 'C', text: '@' },
        { label: 'D', text: '#' }
    ],
    correct: 0
}, {
    id: 74,
    en: 'Which error appears when a formula divides by zero in Excel ?',
    hi: 'Excel में शून्य से विभाजित करने पर कौन सी त्रुटि दिखाई देती है?',
    options: [
        { label: 'A', text: '#N/A' },
        { label: 'B', text: '#VALUE!' },
        { label: 'C', text: '#DIV/0!' },
        { label: 'D', text: '#REF!' }
    ],
    correct: 2
}, {
    id: 75,
    en: 'Which chart type is best for showing parts of a whole ?',
    hi: 'पूर्ण के भागों को दिखाने के लिए कौन सा चार्ट प्रकार सबसे अच्छा है?',
    options: [
        { label: 'A', text: 'Line' },
        { label: 'B', text: 'Pie' },
        { label: 'C', text: 'Bar' },
        { label: 'D', text: 'Scatter' }
    ],
    correct: 1
}, {
    id: 76,
    en: 'What is the full form of MS PowerPoint ?',
    hi: 'MS PowerPoint का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Microsoft PowerPoint' },
        { label: 'B', text: 'Micro PowerPoint' },
        { label: 'C', text: 'MS Presentation' },
        { label: 'D', text: 'PowerPoint Microsoft' }
    ],
    correct: 0
}, {
    id: 77,
    en: 'What is the default file extension of a PowerPoint presentation ?',
    hi: 'PowerPoint प्रेजेंटेशन का डिफ़ॉल्ट फ़ाइल एक्सटेंशन क्या है?',
    options: [
        { label: 'A', text: '.docx' },
        { label: 'B', text: '.xlsx' },
        { label: 'C', text: '.pptx' },
        { label: 'D', text: '.pdf' }
    ],
    correct: 2
}, {
    id: 78,
    en: 'What is a single page in PowerPoint called ?',
    hi: 'PowerPoint में एक पृष्ठ को क्या कहा जाता है?',
    options: [
        { label: 'A', text: 'Slide' },
        { label: 'B', text: 'Sheet' },
        { label: 'C', text: 'Page' },
        { label: 'D', text: 'Worksheet' }
    ],
    correct: 0
}, {
    id: 79,
    en: 'Which shortcut key starts a slideshow from the beginning ?',
    hi: 'कौन सी शॉर्टकट कुंजी स्लाइडशो को शुरुआत से शुरू करती है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'Shift + F5' },
        { label: 'C', text: 'Ctrl + F5' },
        { label: 'D', text: 'Alt + F5' }
    ],
    correct: 0
}, {
    id: 80,
    en: 'Which shortcut key starts a slideshow from the current slide ?',
    hi: 'कौन सी शॉर्टकट कुंजी स्लाइडशो को वर्तमान स्लाइड से शुरू करती है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'Shift + F5' },
        { label: 'C', text: 'Ctrl + F5' },
        { label: 'D', text: 'Alt + F5' }
    ],
    correct: 1
}, {
    id: 81,
    en: 'Which shortcut key is used to save a PowerPoint presentation ?',
    hi: 'PowerPoint प्रेजेंटेशन सहेजने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + O' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 0
}, {
    id: 82,
    en: 'Which shortcut key is used to create a new slide in PowerPoint ?',
    hi: 'PowerPoint में नई स्लाइड बनाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + N' },
        { label: 'B', text: 'Ctrl + S' },
        { label: 'C', text: 'Ctrl + M' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 2
}, {
    id: 83,
    en: 'Which shortcut key is used to duplicate a slide in PowerPoint ?',
    hi: 'PowerPoint में स्लाइड डुप्लिकेट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + D' },
        { label: 'B', text: 'Ctrl + M' },
        { label: 'C', text: 'Ctrl + C' },
        { label: 'D', text: 'Ctrl + V' }
    ],
    correct: 0
}, {
    id: 84,
    en: 'Which tab is used to add a new slide in PowerPoint ?',
    hi: 'PowerPoint में नई स्लाइड जोड़ने के लिए किस टैब का उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'Design' },
        { label: 'D', text: 'View' }
    ],
    correct: 0
}, {
    id: 85,
    en: 'Which view is used to arrange slides in PowerPoint ?',
    hi: 'PowerPoint में स्लाइड व्यवस्थित करने के लिए कौन सा व्यू उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Normal' },
        { label: 'B', text: 'Slide Sorter' },
        { label: 'C', text: 'Reading View' },
        { label: 'D', text: 'Notes Page' }
    ],
    correct: 1
}, {
    id: 86,
    en: 'Which tab adds animation to objects in PowerPoint ?',
    hi: 'PowerPoint में ऑब्जेक्ट्स में एनिमेशन जोड़ने के लिए कौन सा टैब है?',
    options: [
        { label: 'A', text: 'Transitions' },
        { label: 'B', text: 'Design' },
        { label: 'C', text: 'Animations' },
        { label: 'D', text: 'Slide Show' }
    ],
    correct: 2
}, {
    id: 87,
    en: 'Which feature controls slide-to-slide effects ?',
    hi: 'कौन सी सुविधा स्लाइड-दर-स्लाइड प्रभावों को नियंत्रित करती है?',
    options: [
        { label: 'A', text: 'Transitions' },
        { label: 'B', text: 'Animations' },
        { label: 'C', text: 'Design' },
        { label: 'D', text: 'Insert' }
    ],
    correct: 0
}, {
    id: 88,
    en: 'What is a transition in PowerPoint ?',
    hi: 'PowerPoint में ट्रांज़िशन क्या है?',
    options: [
        { label: 'A', text: 'Effect between slides' },
        { label: 'B', text: 'Effect on objects' },
        { label: 'C', text: 'Slide layout' },
        { label: 'D', text: 'Theme' }
    ],
    correct: 0
}, {
    id: 89,
    en: 'What is an animation in PowerPoint ?',
    hi: 'PowerPoint में एनिमेशन क्या है?',
    options: [
        { label: 'A', text: 'Effect between slides' },
        { label: 'B', text: 'Effect on objects within a slide' },
        { label: 'C', text: 'Slide layout' },
        { label: 'D', text: 'Theme' }
    ],
    correct: 1
}, {
    id: 90,
    en: 'Which tab contains themes in PowerPoint ?',
    hi: 'PowerPoint में थीम किस टैब में होते हैं?',
    options: [
        { label: 'A', text: 'Home' },
        { label: 'B', text: 'Insert' },
        { label: 'C', text: 'Design' },
        { label: 'D', text: 'View' }
    ],
    correct: 2
}, {
    id: 91,
    en: 'Which pane is used to add speaker notes in PowerPoint ?',
    hi: 'PowerPoint में स्पीकर नोट्स जोड़ने के लिए कौन सा पैन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Slide pane' },
        { label: 'B', text: 'Notes pane' },
        { label: 'C', text: 'Outline pane' },
        { label: 'D', text: 'Status bar' }
    ],
    correct: 1
}, {
    id: 92,
    en: 'What is the default slide size in recent versions of PowerPoint ?',
    hi: 'PowerPoint के हालिया संस्करणों में डिफ़ॉल्ट स्लाइड आकार क्या है?',
    options: [
        { label: 'A', text: '16:9' },
        { label: 'B', text: '4:3' },
        { label: 'C', text: '16:10' },
        { label: 'D', text: '5:4' }
    ],
    correct: 0
}, {
    id: 93,
    en: 'Which key stops a slideshow in PowerPoint ?',
    hi: 'PowerPoint में स्लाइडशो रोकने के लिए कौन सी कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Enter' },
        { label: 'B', text: 'Space' },
        { label: 'C', text: 'F5' },
        { label: 'D', text: 'Esc' }
    ],
    correct: 3
}, {
    id: 94,
    en: 'Which key advances to the next slide during a slideshow ?',
    hi: 'स्लाइडशो के दौरान अगली स्लाइड पर जाने के लिए कौन सी कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Space' },
        { label: 'B', text: 'Esc' },
        { label: 'C', text: 'F1' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 0
}, {
    id: 95,
    en: 'Which option is used to insert a chart in PowerPoint ?',
    hi: 'PowerPoint में चार्ट सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Home > Chart' },
        { label: 'B', text: 'Insert > Chart' },
        { label: 'C', text: 'Design > Chart' },
        { label: 'D', text: 'Animations > Chart' }
    ],
    correct: 1
}, {
    id: 96,
    en: 'Which option is used to insert a hyperlink in PowerPoint ?',
    hi: 'PowerPoint में हाइपरलिंक सम्मिलित करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Home > Hyperlink' },
        { label: 'B', text: 'Design > Hyperlink' },
        { label: 'C', text: 'Insert > Hyperlink' },
        { label: 'D', text: 'View > Hyperlink' }
    ],
    correct: 2
}, {
    id: 97,
    en: 'Which option is used to record narration in PowerPoint ?',
    hi: 'PowerPoint में नैरेशन रिकॉर्ड करने के लिए कौन सा विकल्प उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Slide Show > Record Slide Show' },
        { label: 'B', text: 'Home > Font' },
        { label: 'C', text: 'Insert > Table' },
        { label: 'D', text: 'Review > Spelling' }
    ],
    correct: 0
}, {
    id: 98,
    en: 'Which file format opens a presentation directly in slideshow mode ?',
    hi: 'कौन सा फ़ाइल फ़ॉर्मेट प्रेजेंटेशन को सीधे स्लाइडशो मोड में खोलता है?',
    options: [
        { label: 'A', text: '.ppsx' },
        { label: 'B', text: '.docx' },
        { label: 'C', text: '.xlsx' },
        { label: 'D', text: '.txt' }
    ],
    correct: 0
}, {
    id: 99,
    en: 'What is a Slide Master in PowerPoint ?',
    hi: 'PowerPoint में स्लाइड मास्टर क्या है?',
    options: [
        { label: 'A', text: 'A single slide' },
        { label: 'B', text: 'Template that controls layout and formatting' },
        { label: 'C', text: 'A chart' },
        { label: 'D', text: 'A transition' }
    ],
    correct: 1
}, {
    id: 100,
    en: 'Which shortcut key is used to close PowerPoint ?',
    hi: 'PowerPoint बंद करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + Q' },
        { label: 'D', text: 'Alt + F4' }
    ],
    correct: 3
}];
