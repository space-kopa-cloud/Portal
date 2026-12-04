const QUESTIONS = [
{
    id: 1,
    en: 'What is a computer ?',
    hi: 'कंप्यूटर क्या है?',
    options: [
        { label: 'A', text: 'An electronic device that processes data' },
        { label: 'B', text: 'A mechanical device only' },
        { label: 'C', text: 'A type of printer' },
        { label: 'D', text: 'A storage disk' }
    ],
    correct: 0
}, {
    id: 2,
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
    id: 3,
    en: 'Which part of the computer is called the "brain" ?',
    hi: 'कंप्यूटर का कौन सा भाग "मस्तिष्क" कहलाता है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'CPU' },
        { label: 'C', text: 'Hard Disk' },
        { label: 'D', text: 'Monitor' }
    ],
    correct: 1
}, {
    id: 4,
    en: 'Which of the following is an input device ?',
    hi: 'निम्नलिखित में से कौन सा इनपुट डिवाइस है?',
    options: [
        { label: 'A', text: 'Monitor' },
        { label: 'B', text: 'Printer' },
        { label: 'C', text: 'Keyboard' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 2
}, {
    id: 5,
    en: 'Which of the following is an output device ?',
    hi: 'निम्नलिखित में से कौन सा आउटपुट डिवाइस है?',
    options: [
        { label: 'A', text: 'Mouse' },
        { label: 'B', text: 'Keyboard' },
        { label: 'C', text: 'Scanner' },
        { label: 'D', text: 'Monitor' }
    ],
    correct: 3
}, {
    id: 6,
    en: 'Which of the following is both an input and output device ?',
    hi: 'निम्नलिखित में से कौन सा इनपुट और आउटपुट दोनों डिवाइस है?',
    options: [
        { label: 'A', text: 'Keyboard' },
        { label: 'B', text: 'Touch Screen' },
        { label: 'C', text: 'Printer' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 1
}, {
    id: 7,
    en: 'What is the full form of RAM ?',
    hi: 'RAM का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Read Access Memory' },
        { label: 'B', text: 'Random Access Memory' },
        { label: 'C', text: 'Run Access Memory' },
        { label: 'D', text: 'Read Only Memory' }
    ],
    correct: 1
}, {
    id: 8,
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
    id: 9,
    en: 'Which memory is volatile ?',
    hi: 'कौन सी मेमोरी वोलेटाइल है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'ROM' },
        { label: 'C', text: 'Hard Disk' },
        { label: 'D', text: 'DVD' }
    ],
    correct: 0
}, {
    id: 10,
    en: 'Which memory is non-volatile ?',
    hi: 'कौन सी मेमोरी नॉन-वोलेटाइल है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'Cache' },
        { label: 'C', text: 'ROM' },
        { label: 'D', text: 'Register' }
    ],
    correct: 2
}, {
    id: 11,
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
    id: 12,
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
    id: 13,
    en: '1 MB is equal to how many KB ?',
    hi: '1 MB कितने KB के बराबर होता है?',
    options: [
        { label: 'A', text: '1000' },
        { label: 'B', text: '1024' },
        { label: 'C', text: '512' },
        { label: 'D', text: '2048' }
    ],
    correct: 1
}, {
    id: 14,
    en: '1 GB is equal to how many MB ?',
    hi: '1 GB कितने MB के बराबर होता है?',
    options: [
        { label: 'A', text: '1000' },
        { label: 'B', text: '1024' },
        { label: 'C', text: '512' },
        { label: 'D', text: '2048' }
    ],
    correct: 1
}, {
    id: 15,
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
    id: 16,
    en: 'Which of the following is primary memory ?',
    hi: 'निम्नलिखित में से कौन सी प्राथमिक मेमोरी है?',
    options: [
        { label: 'A', text: 'Hard Disk' },
        { label: 'B', text: 'RAM' },
        { label: 'C', text: 'Pen Drive' },
        { label: 'D', text: 'DVD' }
    ],
    correct: 1
}, {
    id: 17,
    en: 'Which unit performs arithmetic and logical operations ?',
    hi: 'कौन सी इकाई अंकगणितीय और तार्किक संचालन करती है?',
    options: [
        { label: 'A', text: 'Control Unit' },
        { label: 'B', text: 'ALU' },
        { label: 'C', text: 'RAM' },
        { label: 'D', text: 'ROM' }
    ],
    correct: 1
}, {
    id: 18,
    en: 'Which unit controls the flow of data in a computer ?',
    hi: 'कंप्यूटर में डेटा के प्रवाह को कौन सी इकाई नियंत्रित करती है?',
    options: [
        { label: 'A', text: 'ALU' },
        { label: 'B', text: 'Control Unit' },
        { label: 'C', text: 'RAM' },
        { label: 'D', text: 'Hard Disk' }
    ],
    correct: 1
}, {
    id: 19,
    en: 'What is the full form of ALU ?',
    hi: 'ALU का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Arithmetic Logic Unit' },
        { label: 'B', text: 'Arithmetic Logical Unit' },
        { label: 'C', text: 'Advanced Logic Unit' },
        { label: 'D', text: 'Arithmetic Local Unit' }
    ],
    correct: 0
}, {
    id: 20,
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
    id: 21,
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
    id: 22,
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
    id: 23,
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
    id: 24,
    en: 'What is the full form of GUI ?',
    hi: 'GUI का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Graphical User Interface' },
        { label: 'B', text: 'General User Interface' },
        { label: 'C', text: 'Graphical Utility Interface' },
        { label: 'D', text: 'Global User Interface' }
    ],
    correct: 0
}, {
    id: 25,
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
    id: 26,
    en: 'Which of the following is a high-level language ?',
    hi: 'निम्नलिखित में से कौन सी उच्च-स्तरीय भाषा है?',
    options: [
        { label: 'A', text: 'Machine Language' },
        { label: 'B', text: 'Assembly Language' },
        { label: 'C', text: 'C Language' },
        { label: 'D', text: 'Binary Language' }
    ],
    correct: 2
}, {
    id: 27,
    en: 'Which of the following is a low-level language ?',
    hi: 'निम्नलिखित में से कौन सी निम्न-स्तरीय भाषा है?',
    options: [
        { label: 'A', text: 'Python' },
        { label: 'B', text: 'Java' },
        { label: 'C', text: 'Assembly Language' },
        { label: 'D', text: 'C++' }
    ],
    correct: 2
}, {
    id: 28,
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
    id: 29,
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
    id: 30,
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
    id: 31,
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
    id: 32,
    en: 'What is the full form of URL ?',
    hi: 'URL का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Uniform Resource Locator' },
        { label: 'B', text: 'Universal Resource Locator' },
        { label: 'C', text: 'Uniform Resource Link' },
        { label: 'D', text: 'Universal Resource Link' }
    ],
    correct: 0
}, {
    id: 33,
    en: 'What is the full form of HTTP ?',
    hi: 'HTTP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'HyperText Transfer Protocol' },
        { label: 'B', text: 'HyperText Transmission Protocol' },
        { label: 'C', text: 'High Transfer Text Protocol' },
        { label: 'D', text: 'Hyper Transfer Text Protocol' }
    ],
    correct: 0
}, {
    id: 34,
    en: 'What is the full form of HTTPS ?',
    hi: 'HTTPS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'HyperText Transfer Protocol Secure' },
        { label: 'B', text: 'HyperText Transmission Protocol Secure' },
        { label: 'C', text: 'High Transfer Text Protocol Secure' },
        { label: 'D', text: 'Hyper Transfer Text Protocol System' }
    ],
    correct: 0
}, {
    id: 35,
    en: 'What is the full form of IP ?',
    hi: 'IP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Internet Protocol' },
        { label: 'B', text: 'Internal Protocol' },
        { label: 'C', text: 'Internet Program' },
        { label: 'D', text: 'Internal Program' }
    ],
    correct: 0
}, {
    id: 36,
    en: 'What is the full form of ISP ?',
    hi: 'ISP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Internet Service Provider' },
        { label: 'B', text: 'Internal Service Provider' },
        { label: 'C', text: 'Internet System Provider' },
        { label: 'D', text: 'Internal System Provider' }
    ],
    correct: 0
}, {
    id: 37,
    en: 'What is the full form of LAN ?',
    hi: 'LAN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Local Area Network' },
        { label: 'B', text: 'Large Area Network' },
        { label: 'C', text: 'Long Area Network' },
        { label: 'D', text: 'Local Access Network' }
    ],
    correct: 0
}, {
    id: 38,
    en: 'What is the full form of WAN ?',
    hi: 'WAN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Wide Area Network' },
        { label: 'B', text: 'World Area Network' },
        { label: 'C', text: 'Wireless Area Network' },
        { label: 'D', text: 'Wide Access Network' }
    ],
    correct: 0
}, {
    id: 39,
    en: 'What is the full form of MAN ?',
    hi: 'MAN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Metropolitan Area Network' },
        { label: 'B', text: 'Main Area Network' },
        { label: 'C', text: 'Multiple Area Network' },
        { label: 'D', text: 'Metro Access Network' }
    ],
    correct: 0
}, {
    id: 40,
    en: 'Which of the following is a web browser ?',
    hi: 'निम्नलिखित में से कौन वेब ब्राउज़र है?',
    options: [
        { label: 'A', text: 'Google' },
        { label: 'B', text: 'Chrome' },
        { label: 'C', text: 'Gmail' },
        { label: 'D', text: 'Windows' }
    ],
    correct: 1
}, {
    id: 41,
    en: 'Which device is used to connect a computer to the Internet ?',
    hi: 'कंप्यूटर को इंटरनेट से जोड़ने के लिए कौन सा डिवाइस उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Printer' },
        { label: 'B', text: 'Modem' },
        { label: 'C', text: 'Scanner' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 1
}, {
    id: 42,
    en: 'What is the full form of USB ?',
    hi: 'USB का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Universal Serial Bus' },
        { label: 'B', text: 'Universal System Bus' },
        { label: 'C', text: 'Unified Serial Bus' },
        { label: 'D', text: 'Universal Serial Board' }
    ],
    correct: 0
}, {
    id: 43,
    en: 'Which of the following is a storage device ?',
    hi: 'निम्नलिखित में से कौन स्टोरेज डिवाइस है?',
    options: [
        { label: 'A', text: 'Monitor' },
        { label: 'B', text: 'Keyboard' },
        { label: 'C', text: 'Pen Drive' },
        { label: 'D', text: 'Printer' }
    ],
    correct: 2
}, {
    id: 44,
    en: 'Which of the following is an optical storage device ?',
    hi: 'निम्नलिखित में से कौन ऑप्टिकल स्टोरेज डिवाइस है?',
    options: [
        { label: 'A', text: 'Hard Disk' },
        { label: 'B', text: 'Pen Drive' },
        { label: 'C', text: 'CD/DVD' },
        { label: 'D', text: 'SSD' }
    ],
    correct: 2
}, {
    id: 45,
    en: 'Which of the following is a magnetic storage device ?',
    hi: 'निम्नलिखित में से कौन चुंबकीय स्टोरेज डिवाइस है?',
    options: [
        { label: 'A', text: 'CD' },
        { label: 'B', text: 'Hard Disk' },
        { label: 'C', text: 'DVD' },
        { label: 'D', text: 'Pen Drive' }
    ],
    correct: 1
}, {
    id: 46,
    en: 'What is the full form of SSD ?',
    hi: 'SSD का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Solid State Drive' },
        { label: 'B', text: 'Solid Storage Drive' },
        { label: 'C', text: 'System State Drive' },
        { label: 'D', text: 'Secure State Drive' }
    ],
    correct: 0
}, {
    id: 47,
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
    id: 48,
    en: 'Which computer is the most powerful ?',
    hi: 'कौन सा कंप्यूटर सबसे शक्तिशाली है?',
    options: [
        { label: 'A', text: 'Microcomputer' },
        { label: 'B', text: 'Minicomputer' },
        { label: 'C', text: 'Mainframe' },
        { label: 'D', text: 'Supercomputer' }
    ],
    correct: 3
}, {
    id: 49,
    en: 'Which computer is used for personal work ?',
    hi: 'कौन सा कंप्यूटर व्यक्तिगत कार्य के लिए उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Supercomputer' },
        { label: 'B', text: 'Mainframe' },
        { label: 'C', text: 'Microcomputer' },
        { label: 'D', text: 'Minicomputer' }
    ],
    correct: 2
}, {
    id: 50,
    en: 'Which generation of computers used vacuum tubes ?',
    hi: 'कंप्यूटर की किस पीढ़ी में वैक्यूम ट्यूब का उपयोग किया गया था?',
    options: [
        { label: 'A', text: 'First' },
        { label: 'B', text: 'Second' },
        { label: 'C', text: 'Third' },
        { label: 'D', text: 'Fourth' }
    ],
    correct: 0
}, {
    id: 51,
    en: 'Which generation of computers used transistors ?',
    hi: 'कंप्यूटर की किस पीढ़ी में ट्रांजिस्टर का उपयोग किया गया था?',
    options: [
        { label: 'A', text: 'First' },
        { label: 'B', text: 'Second' },
        { label: 'C', text: 'Third' },
        { label: 'D', text: 'Fourth' }
    ],
    correct: 1
}, {
    id: 52,
    en: 'Which generation of computers used integrated circuits ?',
    hi: 'कंप्यूटर की किस पीढ़ी में एकीकृत परिपथ का उपयोग किया गया था?',
    options: [
        { label: 'A', text: 'First' },
        { label: 'B', text: 'Second' },
        { label: 'C', text: 'Third' },
        { label: 'D', text: 'Fourth' }
    ],
    correct: 2
}, {
    id: 53,
    en: 'Which generation of computers used microprocessors ?',
    hi: 'कंप्यूटर की किस पीढ़ी में माइक्रोप्रोसेसर का उपयोग किया गया था?',
    options: [
        { label: 'A', text: 'First' },
        { label: 'B', text: 'Second' },
        { label: 'C', text: 'Third' },
        { label: 'D', text: 'Fourth' }
    ],
    correct: 3
}, {
    id: 54,
    en: 'What is the full form of AI ?',
    hi: 'AI का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Artificial Intelligence' },
        { label: 'B', text: 'Automatic Intelligence' },
        { label: 'C', text: 'Advanced Intelligence' },
        { label: 'D', text: 'Applied Intelligence' }
    ],
    correct: 0
}, {
    id: 55,
    en: 'What is the full form of IoT ?',
    hi: 'IoT का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Internet of Things' },
        { label: 'B', text: 'Internet of Technology' },
        { label: 'C', text: 'Internal of Things' },
        { label: 'D', text: 'Internet of Transfer' }
    ],
    correct: 0
}, {
    id: 56,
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
    id: 57,
    en: 'What is the full form of PDF ?',
    hi: 'PDF का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Portable Document Format' },
        { label: 'B', text: 'Personal Document Format' },
        { label: 'C', text: 'Portable Data Format' },
        { label: 'D', text: 'Personal Data Format' }
    ],
    correct: 0
}, {
    id: 58,
    en: 'What is the full form of JPG ?',
    hi: 'JPG का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Joint Photographic Experts Group' },
        { label: 'B', text: 'Joint Picture Group' },
        { label: 'C', text: 'Java Picture Group' },
        { label: 'D', text: 'Joint Photo Group' }
    ],
    correct: 0
}, {
    id: 59,
    en: 'What is the full form of PNG ?',
    hi: 'PNG का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Portable Network Graphics' },
        { label: 'B', text: 'Personal Network Graphics' },
        { label: 'C', text: 'Portable Net Graphics' },
        { label: 'D', text: 'Personal Net Graphics' }
    ],
    correct: 0
}, {
    id: 60,
    en: 'What is the full form of MP3 ?',
    hi: 'MP3 का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'MPEG Audio Layer 3' },
        { label: 'B', text: 'MPEG Audio Level 3' },
        { label: 'C', text: 'Music Player 3' },
        { label: 'D', text: 'MPEG Picture Layer 3' }
    ],
    correct: 0
}, {
    id: 61,
    en: 'What is the full form of MP4 ?',
    hi: 'MP4 का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'MPEG-4 Part 14' },
        { label: 'B', text: 'MPEG-4 Part 4' },
        { label: 'C', text: 'Movie Player 4' },
        { label: 'D', text: 'MPEG Picture 4' }
    ],
    correct: 0
}, {
    id: 62,
    en: 'What is the full form of BIOS ?',
    hi: 'BIOS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Basic Input Output System' },
        { label: 'B', text: 'Basic Internal Output System' },
        { label: 'C', text: 'Basic Input Output Software' },
        { label: 'D', text: 'Basic Internal Output Software' }
    ],
    correct: 0
}, {
    id: 63,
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
    id: 64,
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
    id: 65,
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
    id: 66,
    en: 'Which device is used to scan documents ?',
    hi: 'दस्तावेज़ों को स्कैन करने के लिए किस डिवाइस का उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Printer' },
        { label: 'B', text: 'Scanner' },
        { label: 'C', text: 'Monitor' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 1
}, {
    id: 67,
    en: 'Which device is used to produce hard copy ?',
    hi: 'हार्ड कॉपी बनाने के लिए किस डिवाइस का उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Monitor' },
        { label: 'B', text: 'Printer' },
        { label: 'C', text: 'Scanner' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 1
}, {
    id: 68,
    en: 'Which of the following is a soft copy output device ?',
    hi: 'निम्नलिखित में से कौन सॉफ्ट कॉपी आउटपुट डिवाइस है?',
    options: [
        { label: 'A', text: 'Printer' },
        { label: 'B', text: 'Monitor' },
        { label: 'C', text: 'Plotter' },
        { label: 'D', text: 'Scanner' }
    ],
    correct: 1
}, {
    id: 69,
    en: 'What is the full form of LCD ?',
    hi: 'LCD का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Liquid Crystal Display' },
        { label: 'B', text: 'Light Crystal Display' },
        { label: 'C', text: 'Liquid Color Display' },
        { label: 'D', text: 'Light Color Display' }
    ],
    correct: 0
}, {
    id: 70,
    en: 'What is the full form of LED ?',
    hi: 'LED का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Light Emitting Diode' },
        { label: 'B', text: 'Liquid Emitting Diode' },
        { label: 'C', text: 'Light Energy Diode' },
        { label: 'D', text: 'Liquid Energy Diode' }
    ],
    correct: 0
}, {
    id: 71,
    en: 'Which of the following is a type of printer ?',
    hi: 'निम्नलिखित में से कौन प्रिंटर का प्रकार है?',
    options: [
        { label: 'A', text: 'Laser' },
        { label: 'B', text: 'Monitor' },
        { label: 'C', text: 'Scanner' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 0
}, {
    id: 72,
    en: 'Which printer uses ink cartridges ?',
    hi: 'कौन सा प्रिंटर इंक कार्ट्रिज का उपयोग करता है?',
    options: [
        { label: 'A', text: 'Laser Printer' },
        { label: 'B', text: 'Inkjet Printer' },
        { label: 'C', text: 'Dot Matrix Printer' },
        { label: 'D', text: 'Plotter' }
    ],
    correct: 1
}, {
    id: 73,
    en: 'Which printer uses toner powder ?',
    hi: 'कौन सा प्रिंटर टोनर पाउडर का उपयोग करता है?',
    options: [
        { label: 'A', text: 'Laser Printer' },
        { label: 'B', text: 'Inkjet Printer' },
        { label: 'C', text: 'Dot Matrix Printer' },
        { label: 'D', text: 'Plotter' }
    ],
    correct: 0
}, {
    id: 74,
    en: 'Which of the following is a pointing device ?',
    hi: 'निम्नलिखित में से कौन पॉइंटिंग डिवाइस है?',
    options: [
        { label: 'A', text: 'Keyboard' },
        { label: 'B', text: 'Mouse' },
        { label: 'C', text: 'Printer' },
        { label: 'D', text: 'Monitor' }
    ],
    correct: 1
}, {
    id: 75,
    en: 'Which of the following is a biometric device ?',
    hi: 'निम्नलिखित में से कौन बायोमेट्रिक डिवाइस है?',
    options: [
        { label: 'A', text: 'Fingerprint Scanner' },
        { label: 'B', text: 'Monitor' },
        { label: 'C', text: 'Printer' },
        { label: 'D', text: 'Speaker' }
    ],
    correct: 0
}, {
    id: 76,
    en: 'What is the full form of OCR ?',
    hi: 'OCR का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Optical Character Recognition' },
        { label: 'B', text: 'Optical Character Reader' },
        { label: 'C', text: 'Optical Code Recognition' },
        { label: 'D', text: 'Optical Code Reader' }
    ],
    correct: 0
}, {
    id: 77,
    en: 'What is the full form of OMR ?',
    hi: 'OMR का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Optical Mark Recognition' },
        { label: 'B', text: 'Optical Mark Reader' },
        { label: 'C', text: 'Optical Machine Recognition' },
        { label: 'D', text: 'Optical Machine Reader' }
    ],
    correct: 0
}, {
    id: 78,
    en: 'What is the full form of MICR ?',
    hi: 'MICR का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Magnetic Ink Character Recognition' },
        { label: 'B', text: 'Magnetic Ink Code Reader' },
        { label: 'C', text: 'Magnetic Image Character Recognition' },
        { label: 'D', text: 'Magnetic Image Code Reader' }
    ],
    correct: 0
}, {
    id: 79,
    en: 'Which of the following is a volatile memory ?',
    hi: 'निम्नलिखित में से कौन वोलेटाइल मेमोरी है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'ROM' },
        { label: 'C', text: 'Hard Disk' },
        { label: 'D', text: 'SSD' }
    ],
    correct: 0
}, {
    id: 80,
    en: 'Which memory is used to store the BIOS ?',
    hi: 'BIOS को संग्रहीत करने के लिए कौन सी मेमोरी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'ROM' },
        { label: 'C', text: 'Cache' },
        { label: 'D', text: 'Hard Disk' }
    ],
    correct: 1
}, {
    id: 81,
    en: 'Which memory is the fastest ?',
    hi: 'कौन सी मेमोरी सबसे तेज़ है?',
    options: [
        { label: 'A', text: 'RAM' },
        { label: 'B', text: 'Cache' },
        { label: 'C', text: 'Hard Disk' },
        { label: 'D', text: 'DVD' }
    ],
    correct: 1
}, {
    id: 82,
    en: 'What is the full form of SRAM ?',
    hi: 'SRAM का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Static Random Access Memory' },
        { label: 'B', text: 'System Random Access Memory' },
        { label: 'C', text: 'Static Read Access Memory' },
        { label: 'D', text: 'System Read Access Memory' }
    ],
    correct: 0
}, {
    id: 83,
    en: 'What is the full form of DRAM ?',
    hi: 'DRAM का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Dynamic Random Access Memory' },
        { label: 'B', text: 'Direct Random Access Memory' },
        { label: 'C', text: 'Dynamic Read Access Memory' },
        { label: 'D', text: 'Direct Read Access Memory' }
    ],
    correct: 0
}, {
    id: 84,
    en: 'What is the full form of HDD ?',
    hi: 'HDD का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Hard Disk Drive' },
        { label: 'B', text: 'Hard Drive Disk' },
        { label: 'C', text: 'High Disk Drive' },
        { label: 'D', text: 'High Drive Disk' }
    ],
    correct: 0
}, {
    id: 85,
    en: 'What is the full form of FDD ?',
    hi: 'FDD का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Floppy Disk Drive' },
        { label: 'B', text: 'Floppy Drive Disk' },
        { label: 'C', text: 'Fast Disk Drive' },
        { label: 'D', text: 'Fast Drive Disk' }
    ],
    correct: 0
}, {
    id: 86,
    en: 'Which of the following is a type of software ?',
    hi: 'निम्नलिखित में से कौन सॉफ्टवेयर का प्रकार है?',
    options: [
        { label: 'A', text: 'System Software' },
        { label: 'B', text: 'Application Software' },
        { label: 'C', text: 'Both A & B' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 2
}, {
    id: 87,
    en: 'Which software is used to run the computer ?',
    hi: 'कंप्यूटर चलाने के लिए कौन सा सॉफ्टवेयर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Application Software' },
        { label: 'B', text: 'System Software' },
        { label: 'C', text: 'Utility Software' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 1
}, {
    id: 88,
    en: 'Which software is used for a specific task ?',
    hi: 'किसी विशिष्ट कार्य के लिए कौन सा सॉफ्टवेयर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Application Software' },
        { label: 'B', text: 'System Software' },
        { label: 'C', text: 'Firmware' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 0
}, {
    id: 89,
    en: 'What is the full form of DBMS ?',
    hi: 'DBMS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Database Management System' },
        { label: 'B', text: 'Database Management Software' },
        { label: 'C', text: 'Data Management System' },
        { label: 'D', text: 'Data Management Software' }
    ],
    correct: 0
}, {
    id: 90,
    en: 'What is the full form of SQL ?',
    hi: 'SQL का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Structured Query Language' },
        { label: 'B', text: 'Simple Query Language' },
        { label: 'C', text: 'Structured Question Language' },
        { label: 'D', text: 'Simple Question Language' }
    ],
    correct: 0
}, {
    id: 91,
    en: 'What is the full form of HTML ?',
    hi: 'HTML का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'HyperText Markup Language' },
        { label: 'B', text: 'HyperText Machine Language' },
        { label: 'C', text: 'High Text Markup Language' },
        { label: 'D', text: 'High Text Machine Language' }
    ],
    correct: 0
}, {
    id: 92,
    en: 'What is the full form of CSS ?',
    hi: 'CSS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Cascading Style Sheets' },
        { label: 'B', text: 'Computer Style Sheets' },
        { label: 'C', text: 'Cascading System Sheets' },
        { label: 'D', text: 'Computer System Sheets' }
    ],
    correct: 0
}, {
    id: 93,
    en: 'What is the full form of XML ?',
    hi: 'XML का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'eXtensible Markup Language' },
        { label: 'B', text: 'eXternal Markup Language' },
        { label: 'C', text: 'eXtensible Machine Language' },
        { label: 'D', text: 'eXternal Machine Language' }
    ],
    correct: 0
}, {
    id: 94,
    en: 'What is the full form of JSON ?',
    hi: 'JSON का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'JavaScript Object Notation' },
        { label: 'B', text: 'Java Object Notation' },
        { label: 'C', text: 'JavaScript Online Notation' },
        { label: 'D', text: 'Java Online Notation' }
    ],
    correct: 0
}, {
    id: 95,
    en: 'What is the full form of API ?',
    hi: 'API का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Application Programming Interface' },
        { label: 'B', text: 'Application Program Interface' },
        { label: 'C', text: 'Applied Programming Interface' },
        { label: 'D', text: 'Applied Program Interface' }
    ],
    correct: 0
}, {
    id: 96,
    en: 'What is the full form of VPN ?',
    hi: 'VPN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Virtual Private Network' },
        { label: 'B', text: 'Virtual Public Network' },
        { label: 'C', text: 'Variable Private Network' },
        { label: 'D', text: 'Variable Public Network' }
    ],
    correct: 0
}, {
    id: 97,
    en: 'What is the full form of FTP ?',
    hi: 'FTP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'File Transfer Protocol' },
        { label: 'B', text: 'File Transmission Protocol' },
        { label: 'C', text: 'Fast Transfer Protocol' },
        { label: 'D', text: 'Fast Transmission Protocol' }
    ],
    correct: 0
}, {
    id: 98,
    en: 'What is the full form of SMTP ?',
    hi: 'SMTP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Simple Mail Transfer Protocol' },
        { label: 'B', text: 'Simple Message Transfer Protocol' },
        { label: 'C', text: 'Secure Mail Transfer Protocol' },
        { label: 'D', text: 'Secure Message Transfer Protocol' }
    ],
    correct: 0
}, {
    id: 99,
    en: 'What is the full form of POP ?',
    hi: 'POP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Post Office Protocol' },
        { label: 'B', text: 'Post Office Program' },
        { label: 'C', text: 'Public Office Protocol' },
        { label: 'D', text: 'Public Office Program' }
    ],
    correct: 0
}, {
    id: 100,
    en: 'What is the full form of IMAP ?',
    hi: 'IMAP का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Internet Message Access Protocol' },
        { label: 'B', text: 'Internet Mail Access Protocol' },
        { label: 'C', text: 'Internal Message Access Protocol' },
        { label: 'D', text: 'Internal Mail Access Protocol' }
    ],
    correct: 0
}];
