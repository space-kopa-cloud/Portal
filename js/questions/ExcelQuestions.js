const QUESTIONS = [
{
    id: 1,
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
    id: 2,
    en: 'What is the default file extension of an Excel workbook (2007 and later) ?',
    hi: 'Excel वर्कबुक (2007 और बाद) का डिफ़ॉल्ट फ़ाइल एक्सटेंशन क्या है?',
    options: [
        { label: 'A', text: '.docx' },
        { label: 'B', text: '.xlsx' },
        { label: 'C', text: '.pptx' },
        { label: 'D', text: '.csv' }
    ],
    correct: 1
}, {
    id: 3,
    en: 'What is a cell in Excel ?',
    hi: 'Excel में सेल क्या है?',
    options: [
        { label: 'A', text: 'Intersection of a row and a column' },
        { label: 'B', text: 'A row' },
        { label: 'C', text: 'A column' },
        { label: 'D', text: 'A worksheet' }
    ],
    correct: 0
}, {
    id: 4,
    en: 'What is the name of the first cell in a worksheet ?',
    hi: 'वर्कशीट में पहली सेल का नाम क्या है?',
    options: [
        { label: 'A', text: 'A1' },
        { label: 'B', text: 'B1' },
        { label: 'C', text: '1A' },
        { label: 'D', text: 'Row1' }
    ],
    correct: 0
}, {
    id: 5,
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
    id: 6,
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
    id: 7,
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
    id: 8,
    en: 'Which shortcut key is used to open an existing workbook ?',
    hi: 'मौजूदा वर्कबुक खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + N' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 1
}, {
    id: 9,
    en: 'Which shortcut key is used to create a new workbook ?',
    hi: 'नई वर्कबुक बनाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + N' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 2
}, {
    id: 10,
    en: 'Which shortcut key is used to print a workbook ?',
    hi: 'वर्कबुक प्रिंट करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + S' },
        { label: 'B', text: 'Ctrl + O' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + N' }
    ],
    correct: 2
}, {
    id: 11,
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
    id: 12,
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
    id: 13,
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
    id: 14,
    en: 'Which shortcut key is used to undo the last action in Excel ?',
    hi: 'Excel में अंतिम क्रिया को अंडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + U' },
        { label: 'C', text: 'Ctrl + P' },
        { label: 'D', text: 'Ctrl + Z' }
    ],
    correct: 3
}, {
    id: 15,
    en: 'Which shortcut key is used to redo the last undone action in Excel ?',
    hi: 'Excel में अंतिम अंडू क्रिया को रीडू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + Y' },
        { label: 'B', text: 'Ctrl + Z' },
        { label: 'C', text: 'Ctrl + R' },
        { label: 'D', text: 'Ctrl + H' }
    ],
    correct: 0
}, {
    id: 16,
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
    id: 17,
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
    id: 18,
    en: 'Which shortcut key is used to edit the active cell in Excel ?',
    hi: 'Excel में सक्रिय सेल संपादित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'F1' },
        { label: 'B', text: 'F2' },
        { label: 'C', text: 'F3' },
        { label: 'D', text: 'F4' }
    ],
    correct: 1
}, {
    id: 19,
    en: 'Which symbol must a formula start with in Excel ?',
    hi: 'Excel में फ़ॉर्मूला किस प्रतीक से शुरू होना चाहिए?',
    options: [
        { label: 'A', text: '=' },
        { label: 'B', text: '+' },
        { label: 'C', text: '@' },
        { label: 'D', text: '#' }
    ],
    correct: 0
}, {
    id: 20,
    en: 'Which function adds numbers in Excel ?',
    hi: 'Excel में संख्याएँ जोड़ने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'SUM' },
        { label: 'B', text: 'AVERAGE' },
        { label: 'C', text: 'COUNT' },
        { label: 'D', text: 'MAX' }
    ],
    correct: 0
}, {
    id: 21,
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
    id: 22,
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
    id: 23,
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
    id: 24,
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
    id: 25,
    en: 'Which function counts non-empty cells in Excel ?',
    hi: 'Excel में गैर-रिक्त सेल गिनने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'COUNT' },
        { label: 'B', text: 'COUNTA' },
        { label: 'C', text: 'COUNTIF' },
        { label: 'D', text: 'SUM' }
    ],
    correct: 1
}, {
    id: 26,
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
    id: 27,
    en: 'Which function counts cells that meet a single condition ?',
    hi: 'कौन सा फ़ंक्शन उन सेल की गिनती करता है जो एक शर्त पूरी करते हैं?',
    options: [
        { label: 'A', text: 'COUNTIF' },
        { label: 'B', text: 'COUNT' },
        { label: 'C', text: 'COUNTA' },
        { label: 'D', text: 'SUMIF' }
    ],
    correct: 0
}, {
    id: 28,
    en: 'Which function adds cells that meet a single condition ?',
    hi: 'कौन सा फ़ंक्शन उन सेल को जोड़ता है जो एक शर्त पूरी करते हैं?',
    options: [
        { label: 'A', text: 'SUM' },
        { label: 'B', text: 'SUMIF' },
        { label: 'C', text: 'COUNTIF' },
        { label: 'D', text: 'AVERAGEIF' }
    ],
    correct: 1
}, {
    id: 29,
    en: 'Which function returns the current date in Excel ?',
    hi: 'Excel में वर्तमान तिथि लौटाने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'NOW' },
        { label: 'B', text: 'TODAY' },
        { label: 'C', text: 'DATE' },
        { label: 'D', text: 'TIME' }
    ],
    correct: 1
}, {
    id: 30,
    en: 'Which function returns the current date and time in Excel ?',
    hi: 'Excel में वर्तमान तिथि और समय लौटाने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'NOW' },
        { label: 'B', text: 'TODAY' },
        { label: 'C', text: 'DATE' },
        { label: 'D', text: 'TIME' }
    ],
    correct: 0
}, {
    id: 31,
    en: 'Which function is used to join two or more text strings ?',
    hi: 'दो या अधिक टेक्स्ट स्ट्रिंग जोड़ने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'CONCATENATE' },
        { label: 'B', text: 'SUM' },
        { label: 'C', text: 'COUNT' },
        { label: 'D', text: 'AVERAGE' }
    ],
    correct: 0
}, {
    id: 32,
    en: 'Which function converts text to uppercase ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट को अपरकेस में बदलता है?',
    options: [
        { label: 'A', text: 'LOWER' },
        { label: 'B', text: 'UPPER' },
        { label: 'C', text: 'PROPER' },
        { label: 'D', text: 'TRIM' }
    ],
    correct: 1
}, {
    id: 33,
    en: 'Which function converts text to lowercase ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट को लोअरकेस में बदलता है?',
    options: [
        { label: 'A', text: 'LOWER' },
        { label: 'B', text: 'UPPER' },
        { label: 'C', text: 'PROPER' },
        { label: 'D', text: 'TRIM' }
    ],
    correct: 0
}, {
    id: 34,
    en: 'Which function removes extra spaces from text ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट से अतिरिक्त स्पेस हटाता है?',
    options: [
        { label: 'A', text: 'LOWER' },
        { label: 'B', text: 'UPPER' },
        { label: 'C', text: 'PROPER' },
        { label: 'D', text: 'TRIM' }
    ],
    correct: 3
}, {
    id: 35,
    en: 'Which function returns the number of characters in a text string ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट स्ट्रिंग में अक्षरों की संख्या लौटाता है?',
    options: [
        { label: 'A', text: 'LEN' },
        { label: 'B', text: 'LEFT' },
        { label: 'C', text: 'RIGHT' },
        { label: 'D', text: 'MID' }
    ],
    correct: 0
}, {
    id: 36,
    en: 'Which function extracts characters from the left side of text ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट के बाईं ओर से अक्षर निकालता है?',
    options: [
        { label: 'A', text: 'LEN' },
        { label: 'B', text: 'LEFT' },
        { label: 'C', text: 'RIGHT' },
        { label: 'D', text: 'MID' }
    ],
    correct: 1
}, {
    id: 37,
    en: 'Which function extracts characters from the right side of text ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट के दाईं ओर से अक्षर निकालता है?',
    options: [
        { label: 'A', text: 'LEN' },
        { label: 'B', text: 'LEFT' },
        { label: 'C', text: 'RIGHT' },
        { label: 'D', text: 'MID' }
    ],
    correct: 2
}, {
    id: 38,
    en: 'Which function extracts characters from the middle of text ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट के बीच से अक्षर निकालता है?',
    options: [
        { label: 'A', text: 'LEN' },
        { label: 'B', text: 'LEFT' },
        { label: 'C', text: 'RIGHT' },
        { label: 'D', text: 'MID' }
    ],
    correct: 3
}, {
    id: 39,
    en: 'What does the VLOOKUP function do ?',
    hi: 'VLOOKUP फ़ंक्शन क्या करता है?',
    options: [
        { label: 'A', text: 'Searches vertically in the first column' },
        { label: 'B', text: 'Searches horizontally in the first row' },
        { label: 'C', text: 'Adds numbers' },
        { label: 'D', text: 'Counts cells' }
    ],
    correct: 0
}, {
    id: 40,
    en: 'What does the HLOOKUP function do ?',
    hi: 'HLOOKUP फ़ंक्शन क्या करता है?',
    options: [
        { label: 'A', text: 'Searches vertically in the first column' },
        { label: 'B', text: 'Searches horizontally in the first row' },
        { label: 'C', text: 'Adds numbers' },
        { label: 'D', text: 'Counts cells' }
    ],
    correct: 1
}, {
    id: 41,
    en: 'Which function returns a value from a table using row and column numbers ?',
    hi: 'कौन सा फ़ंक्शन पंक्ति और स्तंभ संख्याओं का उपयोग करके तालिका से मान लौटाता है?',
    options: [
        { label: 'A', text: 'INDEX' },
        { label: 'B', text: 'MATCH' },
        { label: 'C', text: 'VLOOKUP' },
        { label: 'D', text: 'HLOOKUP' }
    ],
    correct: 0
}, {
    id: 42,
    en: 'Which function returns the relative position of an item in a range ?',
    hi: 'कौन सा फ़ंक्शन किसी श्रेणी में आइटम की सापेक्ष स्थिति लौटाता है?',
    options: [
        { label: 'A', text: 'INDEX' },
        { label: 'B', text: 'MATCH' },
        { label: 'C', text: 'VLOOKUP' },
        { label: 'D', text: 'HLOOKUP' }
    ],
    correct: 1
}, {
    id: 43,
    en: 'Which function combines INDEX and MATCH for advanced lookups ?',
    hi: 'उन्नत लुकअप के लिए कौन सा संयोजन INDEX और MATCH का उपयोग करता है?',
    options: [
        { label: 'A', text: 'INDEX-MATCH' },
        { label: 'B', text: 'VLOOKUP-HLOOKUP' },
        { label: 'C', text: 'SUM-IF' },
        { label: 'D', text: 'COUNT-COUNTA' }
    ],
    correct: 0
}, {
    id: 44,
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
    id: 45,
    en: 'Which error appears when a cell reference is invalid in Excel ?',
    hi: 'Excel में अमान्य सेल संदर्भ होने पर कौन सी त्रुटि दिखाई देती है?',
    options: [
        { label: 'A', text: '#N/A' },
        { label: 'B', text: '#VALUE!' },
        { label: 'C', text: '#DIV/0!' },
        { label: 'D', text: '#REF!' }
    ],
    correct: 3
}, {
    id: 46,
    en: 'Which error appears when a value is not available to a function ?',
    hi: 'जब किसी फ़ंक्शन के लिए मान उपलब्ध न हो तो कौन सी त्रुटि दिखाई देती है?',
    options: [
        { label: 'A', text: '#N/A' },
        { label: 'B', text: '#VALUE!' },
        { label: 'C', text: '#DIV/0!' },
        { label: 'D', text: '#REF!' }
    ],
    correct: 0
}, {
    id: 47,
    en: 'Which error appears when text is used in a numeric calculation ?',
    hi: 'जब संख्यात्मक गणना में टेक्स्ट का उपयोग किया जाता है तो कौन सी त्रुटि दिखाई देती है?',
    options: [
        { label: 'A', text: '#N/A' },
        { label: 'B', text: '#VALUE!' },
        { label: 'C', text: '#DIV/0!' },
        { label: 'D', text: '#REF!' }
    ],
    correct: 1
}, {
    id: 48,
    en: 'What does the #NAME? error indicate in Excel ?',
    hi: 'Excel में #NAME? त्रुटि क्या दर्शाती है?',
    options: [
        { label: 'A', text: 'Unrecognized function or name' },
        { label: 'B', text: 'Division by zero' },
        { label: 'C', text: 'Invalid reference' },
        { label: 'D', text: 'Wrong data type' }
    ],
    correct: 0
}, {
    id: 49,
    en: 'Which function is used to round a number to a specified number of digits ?',
    hi: 'किसी संख्या को निर्दिष्ट अंकों तक पूर्णांकित करने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'ROUND' },
        { label: 'B', text: 'SUM' },
        { label: 'C', text: 'AVERAGE' },
        { label: 'D', text: 'COUNT' }
    ],
    correct: 0
}, {
    id: 50,
    en: 'Which function returns the integer part of a number ?',
    hi: 'कौन सा फ़ंक्शन किसी संख्या का पूर्णांक भाग लौटाता है?',
    options: [
        { label: 'A', text: 'ROUND' },
        { label: 'B', text: 'INT' },
        { label: 'C', text: 'MOD' },
        { label: 'D', text: 'ABS' }
    ],
    correct: 1
}, {
    id: 51,
    en: 'Which function returns the remainder after division ?',
    hi: 'विभाजन के बाद शेष लौटाने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'ROUND' },
        { label: 'B', text: 'INT' },
        { label: 'C', text: 'MOD' },
        { label: 'D', text: 'ABS' }
    ],
    correct: 2
}, {
    id: 52,
    en: 'Which function returns the absolute value of a number ?',
    hi: 'कौन सा फ़ंक्शन किसी संख्या का निरपेक्ष मान लौटाता है?',
    options: [
        { label: 'A', text: 'ROUND' },
        { label: 'B', text: 'INT' },
        { label: 'C', text: 'MOD' },
        { label: 'D', text: 'ABS' }
    ],
    correct: 3
}, {
    id: 53,
    en: 'Which function calculates the square root of a number ?',
    hi: 'कौन सा फ़ंक्शन किसी संख्या का वर्गमूल निकालता है?',
    options: [
        { label: 'A', text: 'SQRT' },
        { label: 'B', text: 'POWER' },
        { label: 'C', text: 'EXP' },
        { label: 'D', text: 'LOG' }
    ],
    correct: 0
}, {
    id: 54,
    en: 'Which function raises a number to a power ?',
    hi: 'कौन सा फ़ंक्शन किसी संख्या को घात में बढ़ाता है?',
    options: [
        { label: 'A', text: 'SQRT' },
        { label: 'B', text: 'POWER' },
        { label: 'C', text: 'EXP' },
        { label: 'D', text: 'LOG' }
    ],
    correct: 1
}, {
    id: 55,
    en: 'Which function returns the current date without time ?',
    hi: 'कौन सा फ़ंक्शन बिना समय के वर्तमान तिथि लौटाता है?',
    options: [
        { label: 'A', text: 'NOW' },
        { label: 'B', text: 'TODAY' },
        { label: 'C', text: 'DATE' },
        { label: 'D', text: 'TIME' }
    ],
    correct: 1
}, {
    id: 56,
    en: 'Which function returns the day of a date ?',
    hi: 'कौन सा फ़ंक्शन किसी तिथि का दिन लौटाता है?',
    options: [
        { label: 'A', text: 'DAY' },
        { label: 'B', text: 'MONTH' },
        { label: 'C', text: 'YEAR' },
        { label: 'D', text: 'WEEKDAY' }
    ],
    correct: 0
}, {
    id: 57,
    en: 'Which function returns the month of a date ?',
    hi: 'कौन सा फ़ंक्शन किसी तिथि का महीना लौटाता है?',
    options: [
        { label: 'A', text: 'DAY' },
        { label: 'B', text: 'MONTH' },
        { label: 'C', text: 'YEAR' },
        { label: 'D', text: 'WEEKDAY' }
    ],
    correct: 1
}, {
    id: 58,
    en: 'Which function returns the year of a date ?',
    hi: 'कौन सा फ़ंक्शन किसी तिथि का वर्ष लौटाता है?',
    options: [
        { label: 'A', text: 'DAY' },
        { label: 'B', text: 'MONTH' },
        { label: 'C', text: 'YEAR' },
        { label: 'D', text: 'WEEKDAY' }
    ],
    correct: 2
}, {
    id: 59,
    en: 'Which function returns the day of the week for a date ?',
    hi: 'कौन सा फ़ंक्शन किसी तिथि के लिए सप्ताह का दिन लौटाता है?',
    options: [
        { label: 'A', text: 'DAY' },
        { label: 'B', text: 'MONTH' },
        { label: 'C', text: 'YEAR' },
        { label: 'D', text: 'WEEKDAY' }
    ],
    correct: 3
}, {
    id: 60,
    en: 'Which function is used to look up a value in a one-row or one-column range ?',
    hi: 'एक पंक्ति या एक स्तंभ श्रेणी में मान खोजने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'LOOKUP' },
        { label: 'B', text: 'SUM' },
        { label: 'C', text: 'COUNT' },
        { label: 'D', text: 'AVERAGE' }
    ],
    correct: 0
}, {
    id: 61,
    en: 'Which function returns the position of a value in a list ?',
    hi: 'कौन सा फ़ंक्शन सूची में किसी मान की स्थिति लौटाता है?',
    options: [
        { label: 'A', text: 'MATCH' },
        { label: 'B', text: 'INDEX' },
        { label: 'C', text: 'VLOOKUP' },
        { label: 'D', text: 'HLOOKUP' }
    ],
    correct: 0
}, {
    id: 62,
    en: 'Which function is used to find the position of a character in text ?',
    hi: 'टेक्स्ट में किसी अक्षर की स्थिति खोजने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'FIND' },
        { label: 'B', text: 'SEARCH' },
        { label: 'C', text: 'LEFT' },
        { label: 'D', text: 'RIGHT' }
    ],
    correct: 0
}, {
    id: 63,
    en: 'Which function is case-insensitive when searching text ?',
    hi: 'टेक्स्ट खोजते समय कौन सा फ़ंक्शन केस-असंवेदनशील होता है?',
    options: [
        { label: 'A', text: 'FIND' },
        { label: 'B', text: 'SEARCH' },
        { label: 'C', text: 'LEFT' },
        { label: 'D', text: 'RIGHT' }
    ],
    correct: 1
}, {
    id: 64,
    en: 'Which function replaces characters within text ?',
    hi: 'कौन सा फ़ंक्शन टेक्स्ट के भीतर अक्षरों को बदलता है?',
    options: [
        { label: 'A', text: 'REPLACE' },
        { label: 'B', text: 'SUBSTITUTE' },
        { label: 'C', text: 'CONCATENATE' },
        { label: 'D', text: 'TRIM' }
    ],
    correct: 0
}, {
    id: 65,
    en: 'Which function substitutes specific text with new text ?',
    hi: 'कौन सा फ़ंक्शन विशिष्ट टेक्स्ट को नए टेक्स्ट से बदलता है?',
    options: [
        { label: 'A', text: 'REPLACE' },
        { label: 'B', text: 'SUBSTITUTE' },
        { label: 'C', text: 'CONCATENATE' },
        { label: 'D', text: 'TRIM' }
    ],
    correct: 1
}, {
    id: 66,
    en: 'Which function is used to combine text from multiple cells with a delimiter ?',
    hi: 'किस फ़ंक्शन का उपयोग कई सेल के टेक्स्ट को डेलिमीटर के साथ जोड़ने के लिए किया जाता है?',
    options: [
        { label: 'A', text: 'CONCAT' },
        { label: 'B', text: 'TEXTJOIN' },
        { label: 'C', text: 'CONCATENATE' },
        { label: 'D', text: 'JOIN' }
    ],
    correct: 1
}, {
    id: 67,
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
    id: 68,
    en: 'Which chart type is best for showing trends over time ?',
    hi: 'समय के साथ रुझान दिखाने के लिए कौन सा चार्ट प्रकार सबसे अच्छा है?',
    options: [
        { label: 'A', text: 'Pie' },
        { label: 'B', text: 'Line' },
        { label: 'C', text: 'Doughnut' },
        { label: 'D', text: 'Radar' }
    ],
    correct: 1
}, {
    id: 69,
    en: 'Which chart type compares values across categories ?',
    hi: 'कौन सा चार्ट प्रकार श्रेणियों के बीच मानों की तुलना करता है?',
    options: [
        { label: 'A', text: 'Bar' },
        { label: 'B', text: 'Pie' },
        { label: 'C', text: 'Line' },
        { label: 'D', text: 'Scatter' }
    ],
    correct: 0
}, {
    id: 70,
    en: 'Which chart type shows the relationship between two numeric variables ?',
    hi: 'कौन सा चार्ट प्रकार दो संख्यात्मक चर के बीच संबंध दिखाता है?',
    options: [
        { label: 'A', text: 'Pie' },
        { label: 'B', text: 'Line' },
        { label: 'C', text: 'Scatter' },
        { label: 'D', text: 'Bar' }
    ],
    correct: 2
}, {
    id: 71,
    en: 'What is a Pivot Table used for ?',
    hi: 'Pivot Table किस लिए उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Summarizing and analyzing data' },
        { label: 'B', text: 'Printing' },
        { label: 'C', text: 'Saving' },
        { label: 'D', text: 'Formatting fonts' }
    ],
    correct: 0
}, {
    id: 72,
    en: 'Which feature is used to filter data in Excel ?',
    hi: 'Excel में डेटा फ़िल्टर करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Sort' },
        { label: 'B', text: 'Filter' },
        { label: 'C', text: 'Find' },
        { label: 'D', text: 'Replace' }
    ],
    correct: 1
}, {
    id: 73,
    en: 'Which feature is used to arrange data in ascending or descending order ?',
    hi: 'डेटा को आरोही या अवरोही क्रम में व्यवस्थित करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Sort' },
        { label: 'B', text: 'Filter' },
        { label: 'C', text: 'Find' },
        { label: 'D', text: 'Replace' }
    ],
    correct: 0
}, {
    id: 74,
    en: 'Which feature is used to highlight cells based on rules ?',
    hi: 'नियमों के आधार पर सेल हाइलाइट करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Conditional Formatting' },
        { label: 'B', text: 'Data Validation' },
        { label: 'C', text: 'Sort' },
        { label: 'D', text: 'Filter' }
    ],
    correct: 0
}, {
    id: 75,
    en: 'Which feature restricts the type of data entered in a cell ?',
    hi: 'कौन सी सुविधा सेल में दर्ज डेटा के प्रकार को प्रतिबंधित करती है?',
    options: [
        { label: 'A', text: 'Conditional Formatting' },
        { label: 'B', text: 'Data Validation' },
        { label: 'C', text: 'Sort' },
        { label: 'D', text: 'Filter' }
    ],
    correct: 1
}, {
    id: 76,
    en: 'Which feature is used to remove duplicate values from a range ?',
    hi: 'किसी श्रेणी से डुप्लिकेट मान हटाने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Remove Duplicates' },
        { label: 'B', text: 'Filter' },
        { label: 'C', text: 'Sort' },
        { label: 'D', text: 'Find' }
    ],
    correct: 0
}, {
    id: 77,
    en: 'Which feature is used to split text into multiple columns ?',
    hi: 'टेक्स्ट को कई कॉलम में विभाजित करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Text to Columns' },
        { label: 'B', text: 'Merge Cells' },
        { label: 'C', text: 'Wrap Text' },
        { label: 'D', text: 'Freeze Panes' }
    ],
    correct: 0
}, {
    id: 78,
    en: 'Which feature is used to keep rows or columns visible while scrolling ?',
    hi: 'स्क्रॉल करते समय पंक्तियों या स्तंभों को दृश्यमान रखने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Freeze Panes' },
        { label: 'B', text: 'Split' },
        { label: 'C', text: 'Hide' },
        { label: 'D', text: 'Group' }
    ],
    correct: 0
}, {
    id: 79,
    en: 'Which feature is used to combine multiple cells into one cell ?',
    hi: 'कई सेल को एक सेल में संयोजित करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Merge Cells' },
        { label: 'B', text: 'Split Cells' },
        { label: 'C', text: 'Wrap Text' },
        { label: 'D', text: 'Text to Columns' }
    ],
    correct: 0
}, {
    id: 80,
    en: 'Which feature is used to display long text on multiple lines within a cell ?',
    hi: 'सेल के भीतर लंबे टेक्स्ट को कई पंक्तियों में प्रदर्शित करने के लिए कौन सी सुविधा उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Merge Cells' },
        { label: 'B', text: 'Wrap Text' },
        { label: 'C', text: 'Split Cells' },
        { label: 'D', text: 'Text to Columns' }
    ],
    correct: 1
}, {
    id: 81,
    en: 'What is the full form of CSV ?',
    hi: 'CSV का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Comma Separated Values' },
        { label: 'B', text: 'Column Separated Values' },
        { label: 'C', text: 'Comma System Values' },
        { label: 'D', text: 'Column System Values' }
    ],
    correct: 0
}, {
    id: 82,
    en: 'Which file format stores only values and not formulas ?',
    hi: 'कौन सा फ़ाइल फ़ॉर्मेट केवल मान संग्रहीत करता है, सूत्र नहीं?',
    options: [
        { label: 'A', text: '.xlsx' },
        { label: 'B', text: '.xlsm' },
        { label: 'C', text: '.csv' },
        { label: 'D', text: '.xlsb' }
    ],
    correct: 2
}, {
    id: 83,
    en: 'What is the full form of XLSX ?',
    hi: 'XLSX का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Excel XML Spreadsheet' },
        { label: 'B', text: 'Excel Extended Spreadsheet' },
        { label: 'C', text: 'Excel XML Sheet' },
        { label: 'D', text: 'Excel Extended Sheet' }
    ],
    correct: 0
}, {
    id: 84,
    en: 'Which shortcut key is used to insert a new worksheet ?',
    hi: 'नई वर्कशीट सम्मिलित करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Shift + F11' },
        { label: 'B', text: 'Ctrl + F11' },
        { label: 'C', text: 'Alt + F11' },
        { label: 'D', text: 'F11' }
    ],
    correct: 0
}, {
    id: 85,
    en: 'Which shortcut key opens the Format Cells dialog box ?',
    hi: 'Format Cells डायलॉग बॉक्स खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + 1' },
        { label: 'B', text: 'Ctrl + 2' },
        { label: 'C', text: 'Ctrl + 3' },
        { label: 'D', text: 'Ctrl + 4' }
    ],
    correct: 0
}, {
    id: 86,
    en: 'Which shortcut key applies bold formatting in Excel ?',
    hi: 'Excel में बोल्ड फ़ॉर्मेटिंग लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + I' },
        { label: 'B', text: 'Ctrl + B' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 1
}, {
    id: 87,
    en: 'Which shortcut key applies italic formatting in Excel ?',
    hi: 'Excel में इटैलिक फ़ॉर्मेटिंग लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + I' },
        { label: 'B', text: 'Ctrl + B' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + S' }
    ],
    correct: 0
}, {
    id: 88,
    en: 'Which shortcut key applies underline formatting in Excel ?',
    hi: 'Excel में अंडरलाइन फ़ॉर्मेटिंग लागू करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + B' },
        { label: 'B', text: 'Ctrl + I' },
        { label: 'C', text: 'Ctrl + U' },
        { label: 'D', text: 'Ctrl + A' }
    ],
    correct: 2
}, {
    id: 89,
    en: 'Which shortcut key is used for Find in Excel ?',
    hi: 'Excel में Find के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 0
}, {
    id: 90,
    en: 'Which shortcut key is used for Replace in Excel ?',
    hi: 'Excel में Replace के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 1
}, {
    id: 91,
    en: 'Which shortcut key is used to go to a specific cell in Excel ?',
    hi: 'Excel में किसी विशिष्ट सेल पर जाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + F' },
        { label: 'B', text: 'Ctrl + H' },
        { label: 'C', text: 'Ctrl + G' },
        { label: 'D', text: 'Ctrl + R' }
    ],
    correct: 2
}, {
    id: 92,
    en: 'Which shortcut key is used to enter the current date in a cell ?',
    hi: 'सेल में वर्तमान तिथि दर्ज करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + ;' },
        { label: 'B', text: 'Ctrl + Shift + ;' },
        { label: 'C', text: 'Ctrl + D' },
        { label: 'D', text: 'Ctrl + T' }
    ],
    correct: 0
}, {
    id: 93,
    en: 'Which shortcut key is used to enter the current time in a cell ?',
    hi: 'सेल में वर्तमान समय दर्ज करने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + ;' },
        { label: 'B', text: 'Ctrl + Shift + ;' },
        { label: 'C', text: 'Ctrl + D' },
        { label: 'D', text: 'Ctrl + T' }
    ],
    correct: 1
}, {
    id: 94,
    en: 'Which shortcut key fills the active cell with the content of the cell above ?',
    hi: 'सक्रिय सेल को ऊपर की सेल की सामग्री से भरने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + D' },
        { label: 'B', text: 'Ctrl + R' },
        { label: 'C', text: 'Ctrl + F' },
        { label: 'D', text: 'Ctrl + G' }
    ],
    correct: 0
}, {
    id: 95,
    en: 'Which shortcut key fills the active cell with the content of the cell to the left ?',
    hi: 'सक्रिय सेल को बाईं ओर की सेल की सामग्री से भरने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Ctrl + D' },
        { label: 'B', text: 'Ctrl + R' },
        { label: 'C', text: 'Ctrl + F' },
        { label: 'D', text: 'Ctrl + G' }
    ],
    correct: 1
}, {
    id: 96,
    en: 'What does the $ symbol do in a cell reference ?',
    hi: 'सेल संदर्भ में $ प्रतीक क्या करता है?',
    options: [
        { label: 'A', text: 'Makes the reference absolute' },
        { label: 'B', text: 'Makes the reference relative' },
        { label: 'C', text: 'Deletes the reference' },
        { label: 'D', text: 'Formats the cell' }
    ],
    correct: 0
}, {
    id: 97,
    en: 'What is a relative cell reference in Excel ?',
    hi: 'Excel में सापेक्ष सेल संदर्भ क्या है?',
    options: [
        { label: 'A', text: 'Reference that changes when copied' },
        { label: 'B', text: 'Reference that never changes' },
        { label: 'C', text: 'Reference that is always absolute' },
        { label: 'D', text: 'Reference that is invalid' }
    ],
    correct: 0
}, {
    id: 98,
    en: 'What is an absolute cell reference in Excel ?',
    hi: 'Excel में निरपेक्ष सेल संदर्भ क्या है?',
    options: [
        { label: 'A', text: 'Reference that changes when copied' },
        { label: 'B', text: 'Reference that does not change when copied' },
        { label: 'C', text: 'Reference that is always relative' },
        { label: 'D', text: 'Reference that is invalid' }
    ],
    correct: 1
}, {
    id: 99,
    en: 'Which function is used to sum values based on multiple conditions ?',
    hi: 'कई शर्तों के आधार पर मानों का योग करने के लिए कौन सा फ़ंक्शन उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'SUMIF' },
        { label: 'B', text: 'SUMIFS' },
        { label: 'C', text: 'COUNTIF' },
        { label: 'D', text: 'COUNTIFS' }
    ],
    correct: 1
}, {
    id: 100,
    en: 'Which function counts cells that meet multiple conditions ?',
    hi: 'कौन सा फ़ंक्शन उन सेल की गिनती करता है जो कई शर्तें पूरी करते हैं?',
    options: [
        { label: 'A', text: 'COUNTIF' },
        { label: 'B', text: 'COUNTIFS' },
        { label: 'C', text: 'SUMIF' },
        { label: 'D', text: 'SUMIFS' }
    ],
    correct: 1
}];
