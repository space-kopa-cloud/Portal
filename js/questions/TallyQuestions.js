const QUESTIONS = [
{
    id: 1,
    en: 'Which shortcut key is used to create a company in Tally Prime ?',
    hi: 'Tally Prime में कंपनी बनाने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'F3' },
        { label: 'B', text: 'Alt + F3' },
        { label: 'C', text: 'Ctrl + F3' },
        { label: 'D', text: 'F11' }
    ],
    correct: 1
}, {
    id: 2,
    en: 'Which shortcut key is used to select a company in Tally Prime ?',
    hi: 'Tally Prime में कंपनी चुनने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'F1' },
        { label: 'B', text: 'F2' },
        { label: 'C', text: 'F3' },
        { label: 'D', text: 'F4' }
    ],
    correct: 2
}, {
    id: 3,
    en: 'Which shortcut key is used to open the Features menu ?',
    hi: 'Features मेन्यू खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'F10' },
        { label: 'B', text: 'F11' },
        { label: 'C', text: 'F12' },
        { label: 'D', text: 'F9' }
    ],
    correct: 1
}, {
    id: 4,
    en: 'Which shortcut key is used to open the Configuration menu ?',
    hi: 'Configuration मेन्यू खोलने के लिए कौन सी शॉर्टकट कुंजी उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'F10' },
        { label: 'B', text: 'F11' },
        { label: 'C', text: 'F12' },
        { label: 'D', text: 'F9' }
    ],
    correct: 2
}, {
    id: 5,
    en: 'Which voucher is used to deposit cash into the bank ?',
    hi: 'बैंक में नकद जमा करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Contra Voucher' },
        { label: 'D', text: 'Journal Voucher' }
    ],
    correct: 2
}, {
    id: 6,
    en: 'Which voucher is used to withdraw cash from the bank ?',
    hi: 'बैंक से नकद निकालने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Contra Voucher' },
        { label: 'D', text: 'Journal Voucher' }
    ],
    correct: 2
}, {
    id: 7,
    en: 'Which voucher is used to record a credit sale ?',
    hi: 'उधार बिक्री दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Sales Voucher' },
        { label: 'D', text: 'Purchase Voucher' }
    ],
    correct: 2
}, {
    id: 8,
    en: 'Which voucher is used to record a credit purchase ?',
    hi: 'उधार खरीद दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Sales Voucher' },
        { label: 'D', text: 'Purchase Voucher' }
    ],
    correct: 3
}, {
    id: 9,
    en: 'Which voucher is used to record a journal entry ?',
    hi: 'जर्नल प्रविष्टि दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Contra Voucher' },
        { label: 'B', text: 'Payment Voucher' },
        { label: 'C', text: 'Receipt Voucher' },
        { label: 'D', text: 'Journal Voucher' }
    ],
    correct: 3
}, {
    id: 10,
    en: 'What is the shortcut key of Sales Voucher in Tally Prime ?',
    hi: 'Tally Prime में सेल्स वाउचर की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'F6' },
        { label: 'C', text: 'F8' },
        { label: 'D', text: 'F9' }
    ],
    correct: 2
}, {
    id: 11,
    en: 'What is the shortcut key of Purchase Voucher in Tally Prime ?',
    hi: 'Tally Prime में पर्चेज वाउचर की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'F6' },
        { label: 'C', text: 'F8' },
        { label: 'D', text: 'F9' }
    ],
    correct: 3
}, {
    id: 12,
    en: 'What is the shortcut key of Payment Voucher in Tally Prime ?',
    hi: 'Tally Prime में पेमेंट वाउचर की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'F6' },
        { label: 'C', text: 'F7' },
        { label: 'D', text: 'F4' }
    ],
    correct: 0
}, {
    id: 13,
    en: 'What is the shortcut key of Receipt Voucher in Tally Prime ?',
    hi: 'Tally Prime में रिसीप्ट वाउचर की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'F6' },
        { label: 'C', text: 'F7' },
        { label: 'D', text: 'F4' }
    ],
    correct: 1
}, {
    id: 14,
    en: 'What is the shortcut key of Journal Voucher in Tally Prime ?',
    hi: 'Tally Prime में जर्नल वाउचर की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F5' },
        { label: 'B', text: 'F6' },
        { label: 'C', text: 'F7' },
        { label: 'D', text: 'F4' }
    ],
    correct: 2
}, {
    id: 15,
    en: 'What is the shortcut key of Contra Voucher in Tally Prime ?',
    hi: 'Tally Prime में कंट्रा वाउचर की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F4' },
        { label: 'B', text: 'F5' },
        { label: 'C', text: 'F6' },
        { label: 'D', text: 'F7' }
    ],
    correct: 0
}, {
    id: 16,
    en: 'What is the shortcut key of Debit Note in Tally Prime ?',
    hi: 'Tally Prime में डेबिट नोट की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + F5' },
        { label: 'B', text: 'Alt + F6' },
        { label: 'C', text: 'Alt + F7' },
        { label: 'D', text: 'Alt + F8' }
    ],
    correct: 0
}, {
    id: 17,
    en: 'What is the shortcut key of Credit Note in Tally Prime ?',
    hi: 'Tally Prime में क्रेडिट नोट की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + F5' },
        { label: 'B', text: 'Alt + F6' },
        { label: 'C', text: 'Alt + F7' },
        { label: 'D', text: 'Alt + F8' }
    ],
    correct: 1
}, {
    id: 18,
    en: 'What is the shortcut key of Stock Journal in Tally Prime ?',
    hi: 'Tally Prime में स्टॉक जर्नल की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + F5' },
        { label: 'B', text: 'Alt + F6' },
        { label: 'C', text: 'Alt + F7' },
        { label: 'D', text: 'Alt + F8' }
    ],
    correct: 2
}, {
    id: 19,
    en: 'What is the shortcut key of Delivery Note in Tally Prime ?',
    hi: 'Tally Prime में डिलीवरी नोट की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + F7' },
        { label: 'B', text: 'Alt + F8' },
        { label: 'C', text: 'Alt + F9' },
        { label: 'D', text: 'Alt + F10' }
    ],
    correct: 1
}, {
    id: 20,
    en: 'What is the shortcut key of Receipt Note in Tally Prime ?',
    hi: 'Tally Prime में रिसीप्ट नोट की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + F7' },
        { label: 'B', text: 'Alt + F8' },
        { label: 'C', text: 'Alt + F9' },
        { label: 'D', text: 'Alt + F10' }
    ],
    correct: 2
}, {
    id: 21,
    en: 'What is the full form of GST ?',
    hi: 'GST का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Goods & Sales Tax' },
        { label: 'B', text: 'Goods & Service Tax' },
        { label: 'C', text: 'General Sales Tax' },
        { label: 'D', text: 'Gross Sales Tax' }
    ],
    correct: 1
}, {
    id: 22,
    en: 'Which tax is levied on an intra-state sale ?',
    hi: 'राज्य के अंदर की बिक्री पर कौन सा कर लगाया जाता है?',
    options: [
        { label: 'A', text: 'IGST' },
        { label: 'B', text: 'CGST' },
        { label: 'C', text: 'SGST' },
        { label: 'D', text: 'Both CGST & SGST' }
    ],
    correct: 3
}, {
    id: 23,
    en: 'Which tax is levied on an inter-state sale ?',
    hi: 'अंतर-राज्यीय बिक्री पर कौन सा कर लगाया जाता है?',
    options: [
        { label: 'A', text: 'IGST' },
        { label: 'B', text: 'CGST' },
        { label: 'C', text: 'SGST' },
        { label: 'D', text: 'Both CGST & SGST' }
    ],
    correct: 0
}, {
    id: 24,
    en: 'What is the e-Way bill threshold limit ?',
    hi: 'ई-वे बिल की सीमा कितनी है?',
    options: [
        { label: 'A', text: 'Rs. 10,000' },
        { label: 'B', text: 'Rs. 25,000' },
        { label: 'C', text: 'Rs. 50,000' },
        { label: 'D', text: 'Rs. 1,00,000' }
    ],
    correct: 2
}, {
    id: 25,
    en: 'What is the full form of ITC ?',
    hi: 'ITC का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Income Tax Credit' },
        { label: 'B', text: 'Input Tax Credit' },
        { label: 'C', text: 'Input Trade Credit' },
        { label: 'D', text: 'Internal Tax Credit' }
    ],
    correct: 1
}, {
    id: 26,
    en: 'What is the full form of HSN ?',
    hi: 'HSN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Harmonized System of Nomenclature' },
        { label: 'B', text: 'High Speed Number' },
        { label: 'C', text: 'Harmonized Sales Number' },
        { label: 'D', text: 'Home Sales Number' }
    ],
    correct: 0
}, {
    id: 27,
    en: 'What is the full form of SAC ?',
    hi: 'SAC का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Service Accounting Code' },
        { label: 'B', text: 'Sales Accounting Code' },
        { label: 'C', text: 'Service Amount Code' },
        { label: 'D', text: 'Sales Amount Code' }
    ],
    correct: 0
}, {
    id: 28,
    en: 'What is the full form of GSTR ?',
    hi: 'GSTR का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Goods & Service Tax Return' },
        { label: 'B', text: 'General Sales Tax Return' },
        { label: 'C', text: 'Gross Sales Tax Return' },
        { label: 'D', text: 'Goods Sales Tax Rate' }
    ],
    correct: 0
}, {
    id: 29,
    en: 'What is the full form of TDS ?',
    hi: 'TDS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Tax Deducted at Source' },
        { label: 'B', text: 'Tax Deposited at Source' },
        { label: 'C', text: 'Total Deducted at Source' },
        { label: 'D', text: 'Tax Deduction System' }
    ],
    correct: 0
}, {
    id: 30,
    en: 'What is the full form of TCS ?',
    hi: 'TCS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Tax Collected at Source' },
        { label: 'B', text: 'Tax Credit at Source' },
        { label: 'C', text: 'Total Collected at Source' },
        { label: 'D', text: 'Tax Collection System' }
    ],
    correct: 0
}, {
    id: 31,
    en: 'What is the accounting equation ?',
    hi: 'लेखांकन समीकरण क्या है?',
    options: [
        { label: 'A', text: 'Assets = Liabilities + Capital' },
        { label: 'B', text: 'Assets = Capital - Liabilities' },
        { label: 'C', text: 'Liabilities = Assets + Capital' },
        { label: 'D', text: 'Capital = Assets + Liabilities' }
    ],
    correct: 0
}, {
    id: 32,
    en: 'Capital is a ____ .',
    hi: 'पूंजी एक ____ है।',
    options: [
        { label: 'A', text: 'Asset' },
        { label: 'B', text: 'Liability' },
        { label: 'C', text: 'Expense' },
        { label: 'D', text: 'Income' }
    ],
    correct: 1
}, {
    id: 33,
    en: 'Drawings are deducted from ____ .',
    hi: 'आहरण ____ से घटाया जाता है।',
    options: [
        { label: 'A', text: 'Assets' },
        { label: 'B', text: 'Liabilities' },
        { label: 'C', text: 'Capital' },
        { label: 'D', text: 'Income' }
    ],
    correct: 2
}, {
    id: 34,
    en: 'What is the golden rule for personal accounts ?',
    hi: 'व्यक्तिगत खातों का सुनहरा नियम क्या है?',
    options: [
        { label: 'A', text: 'Debit the receiver, credit the giver' },
        { label: 'B', text: 'Debit what comes in, credit what goes out' },
        { label: 'C', text: 'Debit all expenses, credit all incomes' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 0
}, {
    id: 35,
    en: 'What is the golden rule for real accounts ?',
    hi: 'वास्तविक खातों का सुनहरा नियम क्या है?',
    options: [
        { label: 'A', text: 'Debit the receiver, credit the giver' },
        { label: 'B', text: 'Debit what comes in, credit what goes out' },
        { label: 'C', text: 'Debit all expenses, credit all incomes' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 1
}, {
    id: 36,
    en: 'What is the golden rule for nominal accounts ?',
    hi: 'नाममात्र खातों का सुनहरा नियम क्या है?',
    options: [
        { label: 'A', text: 'Debit the receiver, credit the giver' },
        { label: 'B', text: 'Debit what comes in, credit what goes out' },
        { label: 'C', text: 'Debit all expenses and losses, credit all incomes and gains' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 2
}, {
    id: 37,
    en: 'Cash A/c is a ____ account .',
    hi: 'नकद खाता एक ____ खाता है।',
    options: [
        { label: 'A', text: 'Personal' },
        { label: 'B', text: 'Real' },
        { label: 'C', text: 'Nominal' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 1
}, {
    id: 38,
    en: 'Salary A/c is a ____ account .',
    hi: 'वेतन खाता एक ____ खाता है।',
    options: [
        { label: 'A', text: 'Personal' },
        { label: 'B', text: 'Real' },
        { label: 'C', text: 'Nominal' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 2
}, {
    id: 39,
    en: 'Ram A/c is a ____ account .',
    hi: 'राम खाता एक ____ खाता है।',
    options: [
        { label: 'A', text: 'Personal' },
        { label: 'B', text: 'Real' },
        { label: 'C', text: 'Nominal' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 0
}, {
    id: 40,
    en: 'Under which group is the Cash ledger ?',
    hi: 'नकद लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Bank Accounts' },
        { label: 'B', text: 'Cash-in-Hand' },
        { label: 'C', text: 'Sundry Debtors' },
        { label: 'D', text: 'Current Assets' }
    ],
    correct: 1
}, {
    id: 41,
    en: 'Under which group is the Bank ledger ?',
    hi: 'बैंक लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Bank Accounts' },
        { label: 'B', text: 'Cash-in-Hand' },
        { label: 'C', text: 'Sundry Creditors' },
        { label: 'D', text: 'Loans' }
    ],
    correct: 0
}, {
    id: 42,
    en: 'Under which group is the Capital ledger ?',
    hi: 'पूंजी लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Capital Account' },
        { label: 'B', text: 'Loans' },
        { label: 'C', text: 'Reserves & Surplus' },
        { label: 'D', text: 'Current Liabilities' }
    ],
    correct: 0
}, {
    id: 43,
    en: 'Under which group is the Salary ledger ?',
    hi: 'वेतन लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Direct Expenses' },
        { label: 'B', text: 'Indirect Expenses' },
        { label: 'C', text: 'Direct Incomes' },
        { label: 'D', text: 'Indirect Incomes' }
    ],
    correct: 1
}, {
    id: 44,
    en: 'Under which group is the Wages ledger ?',
    hi: 'मजदूरी लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Direct Expenses' },
        { label: 'B', text: 'Indirect Expenses' },
        { label: 'C', text: 'Direct Incomes' },
        { label: 'D', text: 'Indirect Incomes' }
    ],
    correct: 0
}, {
    id: 45,
    en: 'Under which group is the Sales ledger ?',
    hi: 'बिक्री लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Sales Accounts' },
        { label: 'B', text: 'Purchase Accounts' },
        { label: 'C', text: 'Direct Expenses' },
        { label: 'D', text: 'Indirect Incomes' }
    ],
    correct: 0
}, {
    id: 46,
    en: 'Under which group is the Purchase ledger ?',
    hi: 'खरीद लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Sales Accounts' },
        { label: 'B', text: 'Purchase Accounts' },
        { label: 'C', text: 'Direct Expenses' },
        { label: 'D', text: 'Indirect Incomes' }
    ],
    correct: 1
}, {
    id: 47,
    en: 'Under which group is the Debtors ledger ?',
    hi: 'देनदार लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Sundry Creditors' },
        { label: 'B', text: 'Sundry Debtors' },
        { label: 'C', text: 'Cash-in-Hand' },
        { label: 'D', text: 'Bank Accounts' }
    ],
    correct: 1
}, {
    id: 48,
    en: 'Under which group is the Creditors ledger ?',
    hi: 'लेनदार लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Sundry Creditors' },
        { label: 'B', text: 'Sundry Debtors' },
        { label: 'C', text: 'Cash-in-Hand' },
        { label: 'D', text: 'Bank Accounts' }
    ],
    correct: 0
}, {
    id: 49,
    en: 'Under which group is the Fixed Asset ledger ?',
    hi: 'स्थायी संपत्ति लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Current Assets' },
        { label: 'B', text: 'Fixed Assets' },
        { label: 'C', text: 'Investments' },
        { label: 'D', text: 'Loans & Advances' }
    ],
    correct: 1
}, {
    id: 50,
    en: 'Under which group is the Rent ledger ?',
    hi: 'किराया लेजर किस समूह के अंतर्गत आता है?',
    options: [
        { label: 'A', text: 'Direct Expenses' },
        { label: 'B', text: 'Indirect Expenses' },
        { label: 'C', text: 'Direct Incomes' },
        { label: 'D', text: 'Indirect Incomes' }
    ],
    correct: 1
}, {
    id: 51,
    en: 'Which report shows the financial position of a business ?',
    hi: 'कौन सी रिपोर्ट व्यवसाय की वित्तीय स्थिति दिखाती है?',
    options: [
        { label: 'A', text: 'Trial Balance' },
        { label: 'B', text: 'Balance Sheet' },
        { label: 'C', text: 'Profit & Loss A/c' },
        { label: 'D', text: 'Day Book' }
    ],
    correct: 1
}, {
    id: 52,
    en: 'Which report shows the profit or loss of a business ?',
    hi: 'कौन सी रिपोर्ट व्यवसाय का लाभ या हानि दिखाती है?',
    options: [
        { label: 'A', text: 'Trial Balance' },
        { label: 'B', text: 'Balance Sheet' },
        { label: 'C', text: 'Profit & Loss A/c' },
        { label: 'D', text: 'Day Book' }
    ],
    correct: 2
}, {
    id: 53,
    en: 'Which report shows all ledger balances ?',
    hi: 'कौन सी रिपोर्ट सभी लेजर शेष दिखाती है?',
    options: [
        { label: 'A', text: 'Trial Balance' },
        { label: 'B', text: 'Balance Sheet' },
        { label: 'C', text: 'Profit & Loss A/c' },
        { label: 'D', text: 'Day Book' }
    ],
    correct: 0
}, {
    id: 54,
    en: 'Which report shows all vouchers date-wise ?',
    hi: 'कौन सी रिपोर्ट सभी वाउचर तिथि-वार दिखाती है?',
    options: [
        { label: 'A', text: 'Trial Balance' },
        { label: 'B', text: 'Balance Sheet' },
        { label: 'C', text: 'Day Book' },
        { label: 'D', text: 'Stock Summary' }
    ],
    correct: 2
}, {
    id: 55,
    en: 'Which report shows the stock position ?',
    hi: 'कौन सी रिपोर्ट स्टॉक की स्थिति दिखाती है?',
    options: [
        { label: 'A', text: 'Stock Summary' },
        { label: 'B', text: 'Day Book' },
        { label: 'C', text: 'Trial Balance' },
        { label: 'D', text: 'Balance Sheet' }
    ],
    correct: 0
}, {
    id: 56,
    en: 'Which report is used to reconcile bank statements ?',
    hi: 'बैंक विवरणों का मिलान करने के लिए कौन सी रिपोर्ट उपयोग की जाती है?',
    options: [
        { label: 'A', text: 'Bank Reconciliation Statement' },
        { label: 'B', text: 'Trial Balance' },
        { label: 'C', text: 'Day Book' },
        { label: 'D', text: 'Cash Book' }
    ],
    correct: 0
}, {
    id: 57,
    en: 'What is the shortcut key to open the calculator ?',
    hi: 'कैलकुलेटर खोलने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Ctrl + N' },
        { label: 'B', text: 'Ctrl + C' },
        { label: 'C', text: 'Ctrl + V' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 0
}, {
    id: 58,
    en: 'What is the shortcut key to change the date ?',
    hi: 'तिथि बदलने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'F1' },
        { label: 'B', text: 'F2' },
        { label: 'C', text: 'F3' },
        { label: 'D', text: 'F4' }
    ],
    correct: 1
}, {
    id: 59,
    en: 'What is the shortcut key to change the period ?',
    hi: 'अवधि बदलने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + F1' },
        { label: 'B', text: 'Alt + F2' },
        { label: 'C', text: 'Alt + F3' },
        { label: 'D', text: 'Alt + F4' }
    ],
    correct: 1
}, {
    id: 60,
    en: 'What is the shortcut key to accept a voucher ?',
    hi: 'वाउचर स्वीकार करने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Ctrl + A' },
        { label: 'B', text: 'Ctrl + S' },
        { label: 'C', text: 'Ctrl + Q' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 0
}, {
    id: 61,
    en: 'What is the shortcut key to quit Tally ?',
    hi: 'Tally से बाहर निकलने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Ctrl + A' },
        { label: 'B', text: 'Ctrl + S' },
        { label: 'C', text: 'Ctrl + Q' },
        { label: 'D', text: 'Ctrl + P' }
    ],
    correct: 2
}, {
    id: 62,
    en: 'What is the shortcut key to create a ledger ?',
    hi: 'लेजर बनाने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + C' },
        { label: 'B', text: 'Alt + D' },
        { label: 'C', text: 'Alt + A' },
        { label: 'D', text: 'Alt + E' }
    ],
    correct: 0
}, {
    id: 63,
    en: 'What is the shortcut key to alter a ledger ?',
    hi: 'लेजर बदलने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + C' },
        { label: 'B', text: 'Alt + D' },
        { label: 'C', text: 'Alt + A' },
        { label: 'D', text: 'Alt + E' }
    ],
    correct: 2
}, {
    id: 64,
    en: 'What is the shortcut key to delete a ledger ?',
    hi: 'लेजर हटाने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + C' },
        { label: 'B', text: 'Alt + D' },
        { label: 'C', text: 'Alt + A' },
        { label: 'D', text: 'Alt + E' }
    ],
    correct: 1
}, {
    id: 65,
    en: 'What is the shortcut key to print a report in Tally Prime ?',
    hi: 'Tally Prime में रिपोर्ट प्रिंट करने की शॉर्टकट कुंजी क्या है?',
    options: [
        { label: 'A', text: 'Alt + P' },
        { label: 'B', text: 'Ctrl + P' },
        { label: 'C', text: 'Ctrl + Alt + P' },
        { label: 'D', text: 'F12' }
    ],
    correct: 0
}, {
    id: 66,
    en: 'Which company develops Tally ?',
    hi: 'Tally किस कंपनी द्वारा विकसित किया गया है?',
    options: [
        { label: 'A', text: 'Microsoft' },
        { label: 'B', text: 'Tally Solutions Pvt. Ltd.' },
        { label: 'C', text: 'Intuit' },
        { label: 'D', text: 'SAP' }
    ],
    correct: 1
}, {
    id: 67,
    en: 'What is the latest version of Tally ?',
    hi: 'Tally का नवीनतम संस्करण क्या है?',
    options: [
        { label: 'A', text: 'Tally ERP 9' },
        { label: 'B', text: 'Tally Prime' },
        { label: 'C', text: 'Tally 7.2' },
        { label: 'D', text: 'Tally 9' }
    ],
    correct: 1
}, {
    id: 68,
    en: 'What is a Stock Group ?',
    hi: 'स्टॉक समूह क्या है?',
    options: [
        { label: 'A', text: 'A group of similar stock items' },
        { label: 'B', text: 'A group of ledgers' },
        { label: 'C', text: 'A group of vouchers' },
        { label: 'D', text: 'A group of companies' }
    ],
    correct: 0
}, {
    id: 69,
    en: 'What is a Godown ?',
    hi: 'गोदाम क्या है?',
    options: [
        { label: 'A', text: 'A physical location where stock is stored' },
        { label: 'B', text: 'A type of ledger' },
        { label: 'C', text: 'A type of voucher' },
        { label: 'D', text: 'A type of report' }
    ],
    correct: 0
}, {
    id: 70,
    en: 'What is a Unit of Measure ?',
    hi: 'मापन इकाई क्या है?',
    options: [
        { label: 'A', text: 'A unit used to measure stock items' },
        { label: 'B', text: 'A unit of currency' },
        { label: 'C', text: 'A unit of time' },
        { label: 'D', text: 'A unit of tax' }
    ],
    correct: 0
}, {
    id: 71,
    en: 'Which voucher is used for sales returns ?',
    hi: 'बिक्री वापसी के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Debit Note' },
        { label: 'B', text: 'Credit Note' },
        { label: 'C', text: 'Payment Voucher' },
        { label: 'D', text: 'Receipt Voucher' }
    ],
    correct: 1
}, {
    id: 72,
    en: 'Which voucher is used for purchase returns ?',
    hi: 'खरीद वापसी के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Debit Note' },
        { label: 'B', text: 'Credit Note' },
        { label: 'C', text: 'Payment Voucher' },
        { label: 'D', text: 'Receipt Voucher' }
    ],
    correct: 0
}, {
    id: 73,
    en: 'Which voucher is used to record depreciation ?',
    hi: 'मूल्यह्रास दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Journal Voucher' },
        { label: 'D', text: 'Contra Voucher' }
    ],
    correct: 2
}, {
    id: 74,
    en: 'Which voucher is used to record bad debts ?',
    hi: 'अशोध्य ऋण दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Journal Voucher' },
        { label: 'D', text: 'Contra Voucher' }
    ],
    correct: 2
}, {
    id: 75,
    en: 'Which voucher is used to record salary paid ?',
    hi: 'भुगतान किया गया वेतन दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Journal Voucher' },
        { label: 'D', text: 'Contra Voucher' }
    ],
    correct: 0
}, {
    id: 76,
    en: 'Which voucher is used to record interest received ?',
    hi: 'प्राप्त ब्याज दर्ज करने के लिए कौन सा वाउचर उपयोग किया जाता है?',
    options: [
        { label: 'A', text: 'Payment Voucher' },
        { label: 'B', text: 'Receipt Voucher' },
        { label: 'C', text: 'Journal Voucher' },
        { label: 'D', text: 'Contra Voucher' }
    ],
    correct: 1
}, {
    id: 77,
    en: 'What is the full form of BRS ?',
    hi: 'BRS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Bank Reconciliation Statement' },
        { label: 'B', text: 'Balance Reconciliation Statement' },
        { label: 'C', text: 'Bank Receipt Statement' },
        { label: 'D', text: 'Balance Receipt Statement' }
    ],
    correct: 0
}, {
    id: 78,
    en: 'What is a Suspense Account ?',
    hi: 'सस्पेंस खाता क्या है?',
    options: [
        { label: 'A', text: 'An account used temporarily for unbalanced entries' },
        { label: 'B', text: 'An account for expenses' },
        { label: 'C', text: 'An account for income' },
        { label: 'D', text: 'An account for assets' }
    ],
    correct: 0
}, {
    id: 79,
    en: 'What is the full form of FY ?',
    hi: 'FY का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Financial Year' },
        { label: 'B', text: 'Fiscal Year' },
        { label: 'C', text: 'Both A & B' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 2
}, {
    id: 80,
    en: 'What is the default financial year in Tally Prime ?',
    hi: 'Tally Prime में डिफ़ॉल्ट वित्तीय वर्ष क्या है?',
    options: [
        { label: 'A', text: '1 January to 31 December' },
        { label: 'B', text: '1 April to 31 March' },
        { label: 'C', text: '1 July to 30 June' },
        { label: 'D', text: '1 October to 30 September' }
    ],
    correct: 1
}, {
    id: 81,
    en: 'What is the full form of PAN ?',
    hi: 'PAN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Permanent Account Number' },
        { label: 'B', text: 'Personal Account Number' },
        { label: 'C', text: 'Primary Account Number' },
        { label: 'D', text: 'Public Account Number' }
    ],
    correct: 0
}, {
    id: 82,
    en: 'What is the full form of TAN ?',
    hi: 'TAN का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Tax Account Number' },
        { label: 'B', text: 'Tax Deduction Account Number' },
        { label: 'C', text: 'Total Account Number' },
        { label: 'D', text: 'Tax Assessment Number' }
    ],
    correct: 1
}, {
    id: 83,
    en: 'Which of the following is not a type of GST ?',
    hi: 'निम्नलिखित में से कौन GST का प्रकार नहीं है?',
    options: [
        { label: 'A', text: 'CGST' },
        { label: 'B', text: 'SGST' },
        { label: 'C', text: 'IGST' },
        { label: 'D', text: 'VAT' }
    ],
    correct: 3
}, {
    id: 84,
    en: 'What is the full form of VAT ?',
    hi: 'VAT का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Value Added Tax' },
        { label: 'B', text: 'Value Assessment Tax' },
        { label: 'C', text: 'Variable Added Tax' },
        { label: 'D', text: 'Value Added Tariff' }
    ],
    correct: 0
}, {
    id: 85,
    en: 'What is the full form of CST ?',
    hi: 'CST का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Central Sales Tax' },
        { label: 'B', text: 'Central Service Tax' },
        { label: 'C', text: 'Current Sales Tax' },
        { label: 'D', text: 'Central Sales Tariff' }
    ],
    correct: 0
}, {
    id: 86,
    en: 'What is the full form of e-Invoice ?',
    hi: 'ई-इनवॉइस का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Electronic Invoice' },
        { label: 'B', text: 'Easy Invoice' },
        { label: 'C', text: 'External Invoice' },
        { label: 'D', text: 'Estimated Invoice' }
    ],
    correct: 0
}, {
    id: 87,
    en: 'What is the e-Invoice threshold limit (recent) ?',
    hi: 'ई-इनवॉइस की सीमा (हाल ही में) कितनी है?',
    options: [
        { label: 'A', text: 'Rs. 1 crore' },
        { label: 'B', text: 'Rs. 5 crore' },
        { label: 'C', text: 'Rs. 10 crore' },
        { label: 'D', text: 'Rs. 50 crore' }
    ],
    correct: 1
}, {
    id: 88,
    en: 'What is a Ledger ?',
    hi: 'लेजर क्या है?',
    options: [
        { label: 'A', text: 'A book of accounts' },
        { label: 'B', text: 'A group of accounts' },
        { label: 'C', text: 'A voucher' },
        { label: 'D', text: 'A report' }
    ],
    correct: 0
}, {
    id: 89,
    en: 'What is a Group in Tally ?',
    hi: 'Tally में समूह क्या है?',
    options: [
        { label: 'A', text: 'A collection of ledgers' },
        { label: 'B', text: 'A collection of vouchers' },
        { label: 'C', text: 'A collection of companies' },
        { label: 'D', text: 'A collection of reports' }
    ],
    correct: 0
}, {
    id: 90,
    en: 'Which of the following is a current asset ?',
    hi: 'निम्नलिखित में से कौन सा चालू संपत्ति है?',
    options: [
        { label: 'A', text: 'Sundry Debtors' },
        { label: 'B', text: 'Sundry Creditors' },
        { label: 'C', text: 'Capital' },
        { label: 'D', text: 'Loans' }
    ],
    correct: 0
}, {
    id: 91,
    en: 'Which of the following is a current liability ?',
    hi: 'निम्नलिखित में से कौन सा चालू देनदारी है?',
    options: [
        { label: 'A', text: 'Sundry Debtors' },
        { label: 'B', text: 'Sundry Creditors' },
        { label: 'C', text: 'Fixed Assets' },
        { label: 'D', text: 'Investments' }
    ],
    correct: 1
}, {
    id: 92,
    en: 'Which of the following is a fixed asset ?',
    hi: 'निम्नलिखित में से कौन सा स्थायी संपत्ति है?',
    options: [
        { label: 'A', text: 'Cash' },
        { label: 'B', text: 'Debtors' },
        { label: 'C', text: 'Machinery' },
        { label: 'D', text: 'Stock' }
    ],
    correct: 2
}, {
    id: 93,
    en: 'Which of the following is an intangible asset ?',
    hi: 'निम्नलिखित में से कौन सा अमूर्त संपत्ति है?',
    options: [
        { label: 'A', text: 'Machinery' },
        { label: 'B', text: 'Goodwill' },
        { label: 'C', text: 'Building' },
        { label: 'D', text: 'Furniture' }
    ],
    correct: 1
}, {
    id: 94,
    en: 'Which of the following is a direct expense ?',
    hi: 'निम्नलिखित में से कौन सा प्रत्यक्ष व्यय है?',
    options: [
        { label: 'A', text: 'Rent' },
        { label: 'B', text: 'Salary' },
        { label: 'C', text: 'Wages' },
        { label: 'D', text: 'Advertisement' }
    ],
    correct: 2
}, {
    id: 95,
    en: 'Which of the following is an indirect expense ?',
    hi: 'निम्नलिखित में से कौन सा अप्रत्यक्ष व्यय है?',
    options: [
        { label: 'A', text: 'Wages' },
        { label: 'B', text: 'Carriage Inward' },
        { label: 'C', text: 'Rent' },
        { label: 'D', text: 'Freight Inward' }
    ],
    correct: 2
}, {
    id: 96,
    en: 'Which of the following is a direct income ?',
    hi: 'निम्नलिखित में से कौन सा प्रत्यक्ष आय है?',
    options: [
        { label: 'A', text: 'Sales' },
        { label: 'B', text: 'Interest Received' },
        { label: 'C', text: 'Rent Received' },
        { label: 'D', text: 'Discount Received' }
    ],
    correct: 0
}, {
    id: 97,
    en: 'Which of the following is an indirect income ?',
    hi: 'निम्नलिखित में से कौन सा अप्रत्यक्ष आय है?',
    options: [
        { label: 'A', text: 'Sales' },
        { label: 'B', text: 'Interest Received' },
        { label: 'C', text: 'Wages' },
        { label: 'D', text: 'Purchase' }
    ],
    correct: 1
}, {
    id: 98,
    en: 'What is the full form of COGS ?',
    hi: 'COGS का पूरा रूप क्या है?',
    options: [
        { label: 'A', text: 'Cost of Goods Sold' },
        { label: 'B', text: 'Cost of General Sales' },
        { label: 'C', text: 'Cost of Gross Sales' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 0
}, {
    id: 99,
    en: 'What is the formula for Gross Profit ?',
    hi: 'सकल लाभ का सूत्र क्या है?',
    options: [
        { label: 'A', text: 'Sales - COGS' },
        { label: 'B', text: 'Sales + COGS' },
        { label: 'C', text: 'COGS - Sales' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 0
}, {
    id: 100,
    en: 'What is the formula for Net Profit ?',
    hi: 'शुद्ध लाभ का सूत्र क्या है?',
    options: [
        { label: 'A', text: 'Gross Profit - Expenses' },
        { label: 'B', text: 'Gross Profit + Expenses' },
        { label: 'C', text: 'Sales - Expenses' },
        { label: 'D', text: 'None of these' }
    ],
    correct: 0
}];