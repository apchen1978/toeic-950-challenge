// 商務說與寫（Speak & Write）：原創練習題、參考範例與自評清單，中英對照。
// 寫作：自己打字作答，草稿只存在這台裝置；口說：用麥克風錄音後回放，錄音不上傳、不保存。
// 範例僅供模仿結構與句型，不是標準答案；個人整理。

export const SW_NOTE_EN = "Business Speak & Write · practise real workplace messages. Your drafts and recordings stay on this device.";
export const SW_NOTE_ZH = "商務說與寫：練真實的職場訊息。你的草稿與錄音只留在這台裝置，不上傳。";

export const SW_WRITING = [
  {
    id: "w-reschedule", kind: "email", minutes: 10, words: "80–120",
    title: "Reply to a client: reschedule a meeting", titleZh: "回覆客戶：更改會議時間",
    incoming: ["From: Ms. Hart (Client)", "Subject: Thursday meeting", "", "Hello,", "Something urgent has come up and I cannot attend our Thursday 10:00 meeting. Could we move it to Friday? Please let me know what works for you and what we will cover."],
    incomingZh: ["寄件者：Hart 女士（客戶）", "主旨：週四的會議", "", "您好，", "我臨時有急事，無法參加週四 10:00 的會議。可以改到週五嗎？請告訴我您方便的時間，以及我們會談哪些內容。"],
    tasks: ["Agree to move the meeting", "Offer two possible times on Friday", "Say what the agenda will be"],
    tasksZh: ["同意改期", "提供週五兩個可行的時間", "說明會議議程"],
    model: ["Dear Ms. Hart,", "", "Thank you for letting me know. Of course, we can move the meeting to Friday.", "I am available at 9:30 or at 2:00 in the afternoon. Please tell me which time suits you better.", "We will review the project schedule, confirm the budget, and agree on the next steps. I will send the agenda by Thursday morning.", "", "Best regards,", "Paul"],
    modelZh: ["親愛的 Hart 女士：", "", "謝謝您告知。當然可以把會議改到週五。", "我 9:30 或下午 2:00 都有空，請告訴我哪個時間比較適合您。", "我們會檢視專案時程、確認預算，並決定下一步。我會在週四早上寄出議程。", "", "順頌商祺", "Paul"],
    phrases: [["Thank you for letting me know.", "謝謝您告知。"], ["I am available at …", "我在……有空。"], ["Please tell me which time suits you better.", "請告訴我哪個時間比較適合您。"], ["I will send the agenda by …", "我會在……前寄出議程。"]],
    checklist: ["Greeting and thanks", "All three points covered", "Clear times and dates", "Polite closing"],
    checklistZh: ["問候與感謝", "三個重點都回應了", "時間日期清楚", "禮貌的結尾"]
  },
  {
    id: "w-late-shipment", kind: "email", minutes: 10, words: "80–120",
    title: "Write to a supplier: a late shipment", titleZh: "寫給供應商：貨物延遲",
    incoming: ["Situation: Your order of 200 chairs was due on May 5. It has not arrived, and a customer is waiting.", "", "Write an email to the supplier."],
    incomingZh: ["情境：你訂的 200 張椅子應在 5 月 5 日到貨，但還沒到，客戶正在等。", "", "請寫一封 email 給供應商。"],
    tasks: ["Say the shipment has not arrived", "Ask for a new delivery date", "Ask how they can make up for the delay"],
    tasksZh: ["說明貨還沒到", "詢問新的送貨日期", "詢問他們如何補償延遲"],
    model: ["Dear Mr. Lin,", "", "I am writing about our order of 200 chairs, which was due on May 5. It has not arrived yet, and our customer is waiting.", "Could you please confirm the new delivery date as soon as possible? If the goods cannot arrive by May 12, we may need to find another solution.", "We would also like to know how you can make up for the delay, for example with a discount on this order.", "", "I look forward to your reply.", "", "Kind regards,", "Paul"],
    modelZh: ["親愛的林先生：", "", "來信是想詢問我們訂的 200 張椅子，原訂 5 月 5 日到貨，但至今尚未收到，我們的客戶正在等待。", "能否請您盡快確認新的送貨日期？如果貨物無法在 5 月 12 日前送到，我們可能需要另尋解決方式。", "我們也想知道貴公司如何彌補這次延遲，例如這張訂單的折扣。", "", "期待您的回覆。", "", "敬祝順心", "Paul"],
    phrases: [["I am writing about …", "來信是關於……。"], ["It has not arrived yet.", "還沒到貨。"], ["Could you please confirm … as soon as possible?", "能否請您盡快確認……？"], ["make up for the delay", "彌補延遲"]],
    checklist: ["States the problem in the first sentence", "Asks clearly for a date", "Asks about compensation politely", "Firm but polite tone"],
    checklistZh: ["第一句就說明問題", "清楚詢問日期", "禮貌地詢問補償", "語氣堅定但有禮"]
  },
  {
    id: "w-invoice-error", kind: "email", minutes: 10, words: "80–120",
    title: "Answer a customer: an invoice error", titleZh: "回覆客戶：發票錯誤",
    incoming: ["From: Mr. Brooks (Customer)", "Subject: Wrong amount on invoice 4471", "", "Hi,", "My invoice shows $1,450, but our agreed price was $1,250. Please correct it. I need the right invoice before Friday to process payment."],
    incomingZh: ["寄件者：Brooks 先生（客戶）", "主旨：發票 4471 金額有誤", "", "您好，", "我的發票顯示 1,450 美元，但我們約定的價格是 1,250 美元。請更正。我需要在週五前拿到正確的發票才能付款。"],
    tasks: ["Apologize for the mistake", "Say when the corrected invoice will be sent", "Offer to help with anything else"],
    tasksZh: ["為錯誤道歉", "說明何時寄出更正後的發票", "表示願意協助其他事項"],
    model: ["Dear Mr. Brooks,", "", "Thank you for pointing this out, and I apologize for the mistake on invoice 4471.", "You are right: the agreed price is $1,250. I have asked our accounting team to correct it, and you will receive the new invoice by tomorrow afternoon, well before Friday.", "If there is anything else I can help with, please let me know.", "", "Sincerely,", "Paul"],
    modelZh: ["親愛的 Brooks 先生：", "", "謝謝您指出這個問題，對於發票 4471 的錯誤，我深表歉意。", "您說得對，約定的價格是 1,250 美元。我已請會計團隊更正，您會在明天下午前收到新發票，遠早於週五。", "如果還有其他需要協助的地方，請隨時告訴我。", "", "謹上", "Paul"],
    phrases: [["Thank you for pointing this out.", "謝謝您指出這點。"], ["I apologize for the mistake.", "對於這個錯誤我深表歉意。"], ["You are right.", "您說得對。"], ["well before Friday", "遠早於週五"]],
    checklist: ["Apology is sincere and short", "Confirms the correct amount", "Gives a specific time", "Offers further help"],
    checklistZh: ["道歉誠懇簡短", "確認正確金額", "給出明確時間", "表示願意再協助"]
  },
  {
    id: "o-remote-work", kind: "essay", minutes: 15, words: "150–200",
    title: "Opinion: working from home", titleZh: "意見短文：在家工作",
    incoming: ["Do you agree or disagree with this statement?", "\"Employees work better when they can work from home some days of the week.\"", "Give reasons and examples."],
    incomingZh: ["你同意或不同意下面的說法？", "「員工若每週有幾天可以在家工作，表現會更好。」", "請說明理由並舉例。"],
    tasks: ["State your opinion in the first sentence", "Give two reasons, each with an example", "End with a short conclusion"],
    tasksZh: ["第一句說明你的立場", "提出兩個理由，各附一個例子", "用簡短的結論收尾"],
    model: ["I agree that employees work better when they can work from home some days of the week.", "First, working from home saves time. A colleague of mine used to spend two hours commuting every day. Now she uses that time to finish her reports early, so she is less stressed at work.", "Second, home can be a quiet place for deep work. In the office, people often interrupt each other with short questions. At home, I can finish a difficult proposal without interruptions, and the quality is usually better.", "Of course, teams still need to meet face to face to build trust. For that reason, a mix of office days and home days works best.", "In conclusion, flexible work helps people save time and focus better, which leads to better results."],
    modelZh: ["我同意：員工若每週有幾天可以在家工作，表現會更好。", "第一，在家工作能節省時間。我有位同事以前每天通勤兩小時，現在她用這些時間提早完成報告，所以工作時壓力較小。", "第二，家裡可以是適合深度工作的安靜地方。在辦公室裡，大家常用簡短的問題互相打斷；在家我能不受打擾地完成一份困難的提案，品質通常更好。", "當然，團隊仍需要面對面開會來建立信任，因此辦公室日與在家日混合最理想。", "總之，彈性工作讓人節省時間、更能專心，帶來更好的成果。"],
    phrases: [["I agree that …", "我同意……。"], ["First, … Second, …", "第一……第二……"], ["Of course, …", "當然，……"], ["In conclusion, …", "總之，……"]],
    checklist: ["Opinion is clear", "Two reasons with examples", "Linking words (First, Second, However)", "Short conclusion"],
    checklistZh: ["立場清楚", "兩個理由與例子", "連接詞（First、Second、However）", "簡短結論"]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-rfq",
    "title": "Ask a supplier for a quote",
    "titleZh": "向供應商詢價",
    "incoming": [
      "Situation: You work for a small importer. You found a supplier's catalogue online and want a price for 500 cotton cushion covers.",
      "",
      "Write an email to the supplier."
    ],
    "incomingZh": [
      "情境：你在一家小型進口商工作。你在網路上看到某供應商的型錄，想詢問 500 個棉質抱枕套的價格。",
      "",
      "請寫一封 email 給供應商。"
    ],
    "tasks": [
      "Say what you want and how many",
      "Ask for the unit price, minimum order and lead time",
      "Ask for samples and say when you need a reply"
    ],
    "tasksZh": [
      "說明你要什麼、要多少",
      "詢問單價、最小訂購量和交期",
      "索取樣品，並說明你希望何時收到回覆"
    ],
    "model": [
      "Dear Ms. Reyes,",
      "",
      "I found your catalogue online and I am interested in your cotton cushion covers, item CC-20. We would like a quote for 500 pieces in two colours, grey and sand.",
      "Could you please let me know the unit price, the minimum order quantity and the usual lead time? We would also like to see a sample of each colour before we place a firm order.",
      "If possible, I would appreciate a reply by Friday, as we are planning our spring range.",
      "",
      "Thank you for your help.",
      "",
      "Kind regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Reyes 女士：",
      "",
      "我在網路上看到貴公司的型錄，對棉質抱枕套（型號 CC-20）很感興趣。我們想詢問 500 個、兩種顏色（灰色與沙色）的報價。",
      "能否請您告知單價、最小訂購量和一般交期？在正式下單前，我們也想先看每個顏色的樣品。",
      "如果可以，希望能在週五前收到回覆，因為我們正在規劃春季系列。",
      "",
      "謝謝您的協助。",
      "",
      "敬祝順心",
      "Paul"
    ],
    "phrases": [
      [
        "I am interested in …",
        "我對……感興趣。"
      ],
      [
        "We would like a quote for …",
        "我們想詢問……的報價。"
      ],
      [
        "the minimum order quantity",
        "最小訂購量"
      ],
      [
        "before we place a firm order",
        "在我們正式下單之前"
      ]
    ],
    "checklist": [
      "Says clearly what and how many",
      "Asks about price, minimum order and lead time",
      "Asks for samples",
      "Gives a reply date politely"
    ],
    "checklistZh": [
      "清楚說明品項與數量",
      "問到價格、最小訂購量與交期",
      "要求樣品",
      "禮貌地給出回覆期限"
    ]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-quote-terms",
    "title": "Reply to a quote enquiry: payment terms",
    "titleZh": "回覆報價詢問：說明付款條件",
    "incoming": [
      "From: Mr. Alvarez (Buyer)",
      "Subject: Quote 2208",
      "",
      "Hello,",
      "Thank you for the quote. Before I confirm, could you explain how payment works? Do we need to pay everything in advance?"
    ],
    "incomingZh": [
      "寄件者：Alvarez 先生（買家）",
      "主旨：報價單 2208",
      "",
      "您好，",
      "謝謝您的報價。在我確認之前，能否說明付款方式？我們需要全部預付嗎？"
    ],
    "tasks": [
      "Thank him for his message",
      "Explain the deposit and the balance",
      "Mention how long the quote is valid and that shipping is extra"
    ],
    "tasksZh": [
      "感謝他的來信",
      "說明訂金與尾款",
      "提到報價有效期限，以及運費另計"
    ],
    "model": [
      "Dear Mr. Alvarez,",
      "",
      "Thank you for your message. Payment works in two steps: forty per cent as a deposit when you confirm the order, and the remaining sixty per cent before the goods leave our warehouse.",
      "Please note that the quote is valid for thirty days, and the prices do not include shipping.",
      "I have attached the quote again for your convenience. If you would prefer a different arrangement, just tell me and I will see what we can do.",
      "",
      "Kind regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Alvarez 先生：",
      "",
      "謝謝您的來信。付款分兩個步驟：確認訂單時先付百分之四十作為訂金，其餘百分之六十在貨物離開我們倉庫前付清。",
      "請注意，報價有效期限為三十天，價格不含運費。",
      "我再次附上報價單供您參考。如果您希望用不同的安排，請告訴我，我會看看能怎麼處理。",
      "",
      "順頌商祺",
      "Paul"
    ],
    "phrases": [
      [
        "Payment works in two steps.",
        "付款分兩個步驟。"
      ],
      [
        "a deposit",
        "訂金"
      ],
      [
        "the remaining … per cent",
        "其餘百分之……"
      ],
      [
        "The quote is valid for … days.",
        "報價有效期限為……天。"
      ]
    ],
    "checklist": [
      "Answers the question in the first lines",
      "Deposit and balance are clear",
      "Validity and shipping mentioned",
      "Leaves room to discuss"
    ],
    "checklistZh": [
      "開頭就回答問題",
      "訂金與尾款說得清楚",
      "提到有效期限與運費",
      "留下討論空間"
    ]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-price-negotiation",
    "title": "Reply to a request for a lower price",
    "titleZh": "禮貌回覆殺價要求",
    "incoming": [
      "From: Ms. Kim (Buyer)",
      "Subject: Price",
      "",
      "Hi,",
      "We like the samples, but your price is higher than another offer we have. Can you reduce the unit price by ten per cent?"
    ],
    "incomingZh": [
      "寄件者：Kim 女士（買家）",
      "主旨：價格",
      "",
      "您好，",
      "我們喜歡樣品，但你們的價格比我們手上另一份報價高。可以把單價降低百分之十嗎？"
    ],
    "tasks": [
      "Thank her and show you understand",
      "Say politely that you cannot go that low, and why",
      "Offer another option and ask for her view"
    ],
    "tasksZh": [
      "感謝她並表示理解",
      "禮貌說明無法降到那麼低，以及原因",
      "提出另一個選項並詢問她的看法"
    ],
    "model": [
      "Dear Ms. Kim,",
      "",
      "Thank you for your feedback on the samples. I am glad you like them, and I understand that price is important.",
      "A ten per cent reduction is not possible at this quantity, because it would take us below our cost. However, if you increase the order to 1,000 pieces, I can offer a five per cent discount.",
      "Would that work for you? I am also happy to talk about a longer delivery window, which could help us lower the shipping cost.",
      "",
      "Best regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Kim 女士：",
      "",
      "謝謝您對樣品的回饋。很高興您喜歡，我也理解價格很重要。",
      "以這個數量，降價百分之十是不可能的，因為那會讓我們低於成本。不過，如果您把訂單增加到 1,000 個，我可以提供百分之五的折扣。",
      "這樣可以嗎？我也樂意討論放寬交貨時間，那樣有助於我們降低運費。",
      "",
      "順頌商祺",
      "Paul"
    ],
    "phrases": [
      [
        "I understand that price is important.",
        "我理解價格很重要。"
      ],
      [
        "is not possible at this quantity",
        "以這個數量來說不可能"
      ],
      [
        "However, if you …, I can offer …",
        "不過，如果您……，我可以提供……"
      ],
      [
        "Would that work for you?",
        "這樣可以嗎？"
      ]
    ],
    "checklist": [
      "Starts with thanks and understanding",
      "Says no politely with a reason",
      "Offers a concrete alternative",
      "Ends with a question"
    ],
    "checklistZh": [
      "先感謝並表示理解",
      "禮貌拒絕並給理由",
      "提出具體替代方案",
      "以問句收尾"
    ]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-payment-reminder",
    "title": "Remind a customer about an overdue payment",
    "titleZh": "禮貌催收逾期款項",
    "incoming": [
      "Situation: Invoice 3317 for $4,800 was due on March 10. Today is March 20 and no payment has arrived. The customer is usually reliable.",
      "",
      "Write a polite reminder."
    ],
    "incomingZh": [
      "情境：發票 3317（4,800 美元）應在 3 月 10 日付款。今天是 3 月 20 日，還沒收到款項。這位客戶一向可靠。",
      "",
      "請寫一封禮貌的提醒信。"
    ],
    "tasks": [
      "Mention the invoice and the due date",
      "Ask when you can expect payment, or whether there is a problem",
      "Keep the tone friendly and offer help"
    ],
    "tasksZh": [
      "提到發票與到期日",
      "詢問何時能收到款項，或是否有問題",
      "語氣友善並表示願意協助"
    ],
    "model": [
      "Dear Mr. Novak,",
      "",
      "I hope you are well. I am writing about invoice 3317 for $4,800, which was due on March 10. Our records show that we have not received payment yet.",
      "It may have crossed with your transfer, in which case please ignore this message. If not, could you let me know when we can expect it? I have attached a copy of the invoice for your convenience.",
      "If there is any problem, please tell me and we can work it out together.",
      "",
      "Kind regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Novak 先生：",
      "",
      "希望您一切順利。來信是關於發票 3317（4,800 美元），到期日為 3 月 10 日。我們的紀錄顯示尚未收到款項。",
      "也許是和您的匯款錯開了，若是如此，請忽略這封信。若不是，能否告訴我們何時可以收到？我附上發票副本供您參考。",
      "如果有任何問題，請告訴我，我們可以一起解決。",
      "",
      "順頌商祺",
      "Paul"
    ],
    "phrases": [
      [
        "I am writing about invoice …",
        "來信是關於發票……。"
      ],
      [
        "Our records show that …",
        "我們的紀錄顯示……"
      ],
      [
        "It may have crossed with your transfer.",
        "也許和您的匯款錯開了。"
      ],
      [
        "we can work it out together",
        "我們可以一起解決"
      ]
    ],
    "checklist": [
      "Invoice number, amount and date are clear",
      "Not accusing; leaves a door open",
      "Asks for a specific answer",
      "Friendly closing"
    ],
    "checklistZh": [
      "發票號碼、金額與日期清楚",
      "不指責，留有餘地",
      "要求具體的回覆",
      "友善的結尾"
    ]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-delay-notice",
    "title": "Tell a customer about a shipping delay",
    "titleZh": "通知客戶出貨延遲並提出補救",
    "incoming": [
      "Situation: Your customer's order of 800 mugs was due to ship on June 12. The factory needs five more days because of a machine problem.",
      "",
      "Write an email to the customer."
    ],
    "incomingZh": [
      "情境：客戶訂的 800 個馬克杯原定 6 月 12 日出貨。因為機器故障，工廠還需要五天。",
      "",
      "請寫一封 email 給客戶。"
    ],
    "tasks": [
      "Apologise and give the reason in one sentence",
      "Give the new shipping date",
      "Offer a way to help, such as a partial shipment"
    ],
    "tasksZh": [
      "道歉並用一句話說明原因",
      "告知新的出貨日期",
      "提出補救辦法，例如分批出貨"
    ],
    "model": [
      "Dear Ms. Hall,",
      "",
      "I am sorry to tell you that your order of 800 mugs will be delayed. A machine at the factory broke down, and they need five more days to finish it.",
      "The new shipping date is June 17. If you need some of the mugs sooner, I can ship 300 pieces on June 12 and send the rest on the 17th, at no extra cost to you.",
      "Please let me know which option you prefer. Again, I apologise for the inconvenience.",
      "",
      "Best regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Hall 女士：",
      "",
      "很抱歉通知您，您訂的 800 個馬克杯會延遲。工廠有一台機器故障，還需要五天才能完成。",
      "新的出貨日期是 6 月 17 日。如果您需要提早拿到一部分，我可以在 6 月 12 日先出 300 個，其餘在 17 日寄出，不會額外向您收費。",
      "請告訴我您偏好哪一種。再次為造成的不便致歉。",
      "",
      "順頌商祺",
      "Paul"
    ],
    "phrases": [
      [
        "I am sorry to tell you that …",
        "很抱歉通知您……"
      ],
      [
        "The new shipping date is …",
        "新的出貨日期是……"
      ],
      [
        "a partial shipment",
        "分批出貨"
      ],
      [
        "at no extra cost to you",
        "不會額外向您收費"
      ]
    ],
    "checklist": [
      "Apology and reason are short",
      "New date is clear",
      "Gives an option, not only an excuse",
      "Asks for the customer's choice"
    ],
    "checklistZh": [
      "道歉與原因簡短",
      "新日期清楚",
      "提供選項，不只是藉口",
      "詢問客戶的選擇"
    ]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-sample-followup",
    "title": "Follow up after sending samples",
    "titleZh": "寄出樣品後的跟進",
    "incoming": [
      "Situation: You sent samples to a new buyer last week. They should have arrived on Monday. Today is Thursday and you have not heard anything.",
      "",
      "Write a short follow-up email."
    ],
    "incomingZh": [
      "情境：你上週寄了樣品給一位新買家，應該星期一就到了。今天是星期四，你還沒收到任何消息。",
      "",
      "請寫一封簡短的跟進信。"
    ],
    "tasks": [
      "Ask whether the samples arrived",
      "Offer to answer questions about them",
      "Suggest a next step, such as a short call"
    ],
    "tasksZh": [
      "詢問樣品是否收到",
      "表示願意回答關於樣品的問題",
      "提出下一步，例如簡短通話"
    ],
    "model": [
      "Dear Mr. Ito,",
      "",
      "I hope you are well. I am writing to check that you received the samples we sent last week. According to the tracking, they arrived on Monday. I hope the quality meets your expectations.",
      "If you have any questions about the materials, sizes or colours, I would be happy to help.",
      "Would you be free for a ten-minute call next Tuesday or Wednesday to talk about the next step? Please tell me what time suits you.",
      "",
      "Kind regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Ito 先生：",
      "",
      "希望您一切順利。來信是想確認您是否收到我們上週寄出的樣品。根據追蹤紀錄，樣品星期一就到了。希望品質符合您的期待。",
      "如果您對材質、尺寸或顏色有任何問題，我很樂意協助。",
      "下週二或週三您方便進行一通十分鐘的電話，談談下一步嗎？請告訴我哪個時間適合您。",
      "",
      "順頌商祺",
      "Paul"
    ],
    "phrases": [
      [
        "I am writing to check that …",
        "來信是想確認……"
      ],
      [
        "According to the tracking, …",
        "根據追蹤紀錄，……"
      ],
      [
        "I would be happy to help.",
        "我很樂意協助。"
      ],
      [
        "Please tell me what time suits you.",
        "請告訴我哪個時間適合您。"
      ]
    ],
    "checklist": [
      "Polite, not pushy",
      "Mentions the tracking facts",
      "Offers help with specific topics",
      "Suggests a concrete next step"
    ],
    "checklistZh": [
      "有禮貌、不催逼",
      "提到追蹤的事實",
      "針對具體主題表示願意協助",
      "提出具體的下一步"
    ]
  },
  {
    "kind": "email",
    "minutes": 10,
    "words": "80–120",
    "group": "trade",
    "id": "tw-order-confirmation",
    "title": "Confirm the details of an order",
    "titleZh": "確認訂單細節（數量、規格、交期）",
    "incoming": [
      "Situation: After a phone call, you agree an order with a customer: 600 sets of dinner plates, 400 in blue and 200 in white, $8.50 per set, delivery by April 30.",
      "",
      "Write an email to confirm the details in writing."
    ],
    "incomingZh": [
      "情境：電話談妥後，你與客戶確認了訂單：600 套餐盤，400 套藍色、200 套白色，每套 8.50 美元，4 月 30 日前交貨。",
      "",
      "請寫一封 email，用文字確認這些細節。"
    ],
    "tasks": [
      "Thank the customer for the call and list the quantity and colours",
      "Confirm the price and the delivery date",
      "Ask the customer to reply to confirm"
    ],
    "tasksZh": [
      "感謝客戶來電，並列出數量與顏色",
      "確認價格與交貨日期",
      "請客戶回信確認"
    ],
    "model": [
      "Dear Ms. Dubois,",
      "",
      "Thank you for your call today. I would like to confirm the details of our agreement:",
      "- 600 sets of dinner plates: 400 in blue and 200 in white",
      "- Price: $8.50 per set",
      "- Delivery: by April 30",
      "Please check the quantities and colours carefully, as production will start as soon as we hear from you. Could you please reply to this email to confirm that everything is correct? Once I have your confirmation, I will send the invoice.",
      "",
      "Kind regards,",
      "Paul"
    ],
    "modelZh": [
      "親愛的 Dubois 女士：",
      "",
      "謝謝您今天來電。我想確認我們達成的協議細節：",
      "- 600 套餐盤：400 套藍色、200 套白色",
      "- 價格：每套 8.50 美元",
      "- 交貨：4 月 30 日前",
      "請仔細核對數量和顏色，因為收到您的回覆後我們就會開始生產。能否請您回覆這封信，確認一切正確？收到您的確認後，我會寄出發票。",
      "",
      "順頌商祺",
      "Paul"
    ],
    "phrases": [
      [
        "I would like to confirm …",
        "我想確認……"
      ],
      [
        "Could you please reply to confirm …?",
        "能否請您回覆確認……？"
      ],
      [
        "by April 30",
        "4 月 30 日前"
      ],
      [
        "Once I have your confirmation, …",
        "收到您的確認後，……"
      ]
    ],
    "checklist": [
      "Quantity and colours are correct",
      "Price and date are correct",
      "Easy to scan (a short list)",
      "Asks for a reply"
    ],
    "checklistZh": [
      "數量與顏色正確",
      "價格與日期正確",
      "容易掃讀（簡短清單）",
      "要求對方回覆"
    ]
  },
  {
    "kind": "essay",
    "minutes": 15,
    "words": "150–200",
    "group": "trade",
    "id": "to-supplier-visit",
    "title": "Opinion: is visiting a supplier worth the time?",
    "titleZh": "意見短文：拜訪供應商值得花時間嗎？",
    "incoming": [
      "Do you agree or disagree with this statement?",
      "\"Visiting a supplier in person is worth the time and cost.\"",
      "Give reasons and examples."
    ],
    "incomingZh": [
      "你同意或不同意下面的說法？",
      "「親自拜訪供應商值得花時間和費用。」",
      "請說明理由並舉例。"
    ],
    "tasks": [
      "State your opinion in the first sentence",
      "Give two reasons, each with an example",
      "End with a short conclusion"
    ],
    "tasksZh": [
      "第一句說明你的立場",
      "提出兩個理由，各附一個例子",
      "用簡短的結論收尾"
    ],
    "model": [
      "I agree that visiting a supplier in person is worth the time and cost, at least for important partners.",
      "First, you can see things that photos and emails do not show. For example, a buyer who visits a factory can check how goods are packed and how clean the production area is. A small problem that is easy to see on site may take weeks to discover by email.",
      "Second, a visit builds trust. When a supplier meets you, you are no longer just a name on an order. In my experience, suppliers answer faster and try harder to solve problems for people they know.",
      "Of course, a visit is expensive, so it is not necessary for every small order. A video call may be enough for simple repeat purchases.",
      "In conclusion, for key suppliers and new partners, a visit is a good investment because it reduces risk and strengthens the relationship."
    ],
    "modelZh": [
      "我同意：親自拜訪供應商值得花時間和費用，至少對重要的夥伴是如此。",
      "第一，你能看到照片和 email 看不到的東西。例如，買家到工廠可以檢查貨物怎麼包裝、生產區有多乾淨。一個在現場很容易看出來的小問題，用 email 可能要花幾週才會發現。",
      "第二，拜訪能建立信任。供應商見過你之後，你就不再只是訂單上的一個名字。依我的經驗，供應商對認識的人回覆更快，也更努力解決問題。",
      "當然，拜訪費用不低，所以不是每筆小訂單都需要。對於單純的重複採購，視訊通話可能就夠了。",
      "總之，對關鍵供應商和新夥伴而言，拜訪是很好的投資，因為它能降低風險並強化關係。"
    ],
    "phrases": [
      [
        "I agree that …",
        "我同意……"
      ],
      [
        "First, … Second, …",
        "第一……第二……"
      ],
      [
        "Of course, …",
        "當然，……"
      ],
      [
        "In conclusion, …",
        "總之，……"
      ]
    ],
    "checklist": [
      "Opinion is clear",
      "Two reasons with examples",
      "Admits one limit (Of course, …)",
      "Short conclusion"
    ],
    "checklistZh": [
      "立場清楚",
      "兩個理由與例子",
      "承認一個限制（Of course, …）",
      "簡短結論"
    ]
  }
];

export const SW_SPEAKING = [
  {
    id: "s-prepare-meeting", kind: "respond", prepSec: 15, speakSec: 30,
    title: "Respond to a question", titleZh: "回答問題",
    prompt: ["What do you usually do to prepare for an important meeting?"],
    promptZh: ["你通常怎麼為重要的會議做準備？"],
    model: ["Before an important meeting, I first check the agenda and decide what I want to achieve. Then I read the documents again and prepare two or three questions. I also arrive ten minutes early, so I can set up the room and feel calm."],
    modelZh: ["在重要會議之前，我會先看議程，決定我想達成什麼。接著我會再讀一次文件，準備兩三個問題。我也會提早十分鐘到，這樣可以布置會議室，讓自己心情平靜。"],
    phrases: [["Before …, I first …", "在……之前，我先……"], ["Then I …", "接著我……"], ["I also …", "我也……"], ["so I can …", "這樣我就可以……"]],
    checklist: ["Answered in the first sentence", "Two or three clear steps", "Smooth pace, no long pauses", "Finished within 30 seconds"],
    checklistZh: ["第一句就回答問題", "有兩三個清楚的步驟", "語速平順、沒有長停頓", "30 秒內說完"]
  },
  {
    id: "s-conference-schedule", kind: "info", prepSec: 30, speakSec: 15,
    title: "Answer using the information", titleZh: "依照資訊回答",
    table: { caption: "Conference schedule", headers: ["Time", "Session", "Room"], rows: [["9:00", "Welcome and keynote", "Hall A"], ["10:30", "Coffee break", "Lobby"], ["11:00", "Workshop: Writing clear emails", "Room 204"], ["12:30", "Lunch", "Cafeteria"], ["2:00", "Panel: Working across cultures", "Hall A"]] },
    prompt: ["Question 1: What time does the workshop start, and where is it?", "Question 2: I will arrive at 10:45. What will I miss?", "Question 3: Which session is about working with people from other countries?"],
    promptZh: ["問題 1：工作坊幾點開始、在哪裡？", "問題 2：我 10:45 才到，會錯過什麼？", "問題 3：哪個場次是關於和外國人共事？"],
    model: ["1. The workshop starts at eleven o'clock, and it is in Room 204.", "2. You will miss the welcome and keynote at nine, and the coffee break, which ends at eleven.", "3. That is the panel called \"Working across cultures\". It begins at two o'clock in Hall A."],
    modelZh: ["1. 工作坊十一點開始，在 204 教室。", "2. 你會錯過九點的歡迎與主題演講，以及十一點結束的咖啡時間。", "3. 那是名為「跨文化共事」的座談，兩點在 A 廳開始。"],
    phrases: [["starts at …, and it is in …", "……開始，在……"], ["You will miss …", "你會錯過……"], ["That is the … called …", "那是名為……的……"]],
    checklist: ["Complete sentences", "Correct times and rooms", "Answer first, then details", "Clear numbers"],
    checklistZh: ["使用完整句子", "時間與地點正確", "先答、再補細節", "數字清楚"]
  },
  {
    id: "s-describe-table", kind: "picture", prepSec: 30, speakSec: 45, image: "images/photo-18.jpg",
    title: "Describe a picture", titleZh: "描述照片",
    prompt: ["Describe the picture in as much detail as you can."],
    promptZh: ["請盡可能詳細地描述這張照片。"],
    model: ["In this picture, two workers are setting up a folding table. Each of them is holding one side of the table. They seem to be working together carefully. Behind them, there are some boxes, so I think they may be preparing for a market or an event. It looks like a busy but organized place."],
    modelZh: ["在這張照片裡，兩位工作人員正在架設一張折疊桌，各自扶著桌子的一邊，看起來他們正在小心地合作。後面有一些箱子，所以我猜他們可能在為市集或活動做準備。這看起來是個忙碌但有條理的地方。"],
    phrases: [["In this picture, …", "在這張照片裡，……"], ["Each of them is …-ing", "他們每個人都正在……"], ["They seem to be …", "他們似乎在……"], ["so I think …", "所以我認為……"]],
    checklist: ["Main action first", "Two or three details", "Present continuous (is/are + -ing)", "A guess about the place or purpose"],
    checklistZh: ["先說主要動作", "兩三個細節", "使用現在進行式", "對地點或目的做個推測"]
  },
  {
    id: "s-feedback-opinion", kind: "opinion", prepSec: 30, speakSec: 60,
    title: "Express an opinion", titleZh: "表達意見",
    prompt: ["Do you prefer to give feedback to a colleague in writing or face to face? Explain why."],
    promptZh: ["你比較喜歡以書面還是面對面的方式給同事回饋？請說明原因。"],
    model: ["I prefer to give feedback face to face. First, a conversation lets me explain my tone, so the other person does not misunderstand me. For example, a short written comment can sound too strong, but when I speak, I can smile and show that I want to help. Second, I can listen right away. If my colleague disagrees, we can solve the problem in the same meeting. For these reasons, I choose to talk in person, and then I send a short written summary."],
    modelZh: ["我比較喜歡面對面給回饋。第一，談話能讓我說明語氣，對方比較不會誤會。例如，簡短的書面意見可能聽起來太強硬，但說話時我可以微笑，表示我想幫忙。第二，我可以馬上傾聽。如果同事不同意，我們可以在同一場會談中解決。基於這些原因，我選擇當面談，然後再寄一份簡短的書面摘要。"],
    phrases: [["I prefer to … because …", "我比較喜歡……因為……"], ["First, … Second, …", "第一……第二……"], ["For example, …", "例如，……"], ["For these reasons, …", "基於這些原因，……"]],
    checklist: ["Opinion in the first sentence", "Two reasons", "One example", "A closing sentence within 60 seconds"],
    checklistZh: ["第一句說明立場", "兩個理由", "一個例子", "60 秒內收尾"]
  },
  {
    id: "s-voicemail-solution", kind: "solution", prepSec: 30, speakSec: 60,
    title: "Propose a solution", titleZh: "提出解決方案",
    prompt: ["Listen situation (read it): A customer left a voicemail. She ordered a laptop for a presentation on Monday, but the delivery will arrive on Tuesday. She is upset.", "Leave a reply voicemail: show you understand the problem, and suggest a solution."],
    promptZh: ["情境（請閱讀）：一位客戶留了語音留言。她訂了一台筆電要在週一簡報用，但貨會在週二才到，她很不高興。", "請回覆語音留言：表示你理解問題，並提出解決方案。"],
    model: ["Hello Ms. Chen, this is Paul from the customer service team. I understand that you need the laptop for your presentation on Monday, and I am very sorry about the delay. Here is what I can do. First, I can send a laptop from our local store by courier tomorrow, so you will have it on Saturday. Second, if you prefer, you can pick it up yourself this afternoon. Please call me back at your earliest convenience, and I will arrange it right away. Thank you for your patience."],
    modelZh: ["陳女士您好，我是客服團隊的 Paul。我了解您需要這台筆電在週一簡報使用，對於延誤我非常抱歉。我可以這樣處理：第一，我可以明天從本地門市以快遞寄出一台筆電，您週六就會收到。第二，如果您願意，也可以今天下午自己來取。請盡早回電給我，我會立刻安排。謝謝您的耐心。"],
    phrases: [["I understand that …", "我了解……"], ["I am very sorry about …", "對於……我非常抱歉。"], ["Here is what I can do.", "我可以這樣處理。"], ["at your earliest convenience", "盡早（方便時）"]],
    checklist: ["Greeting and who you are", "Shows understanding and apologizes", "Two clear options", "Next step and thanks"],
    checklistZh: ["問候並自我介紹", "表示理解並道歉", "兩個清楚的選項", "下一步與感謝"]
  },
  {
    "group": "trade",
    "id": "ts-confirm-ship-date",
    "kind": "respond",
    "prepSec": 15,
    "speakSec": 30,
    "title": "Respond to a question: confirm a shipping date",
    "titleZh": "回答問題：電話確認出貨日",
    "prompt": [
      "Situation: A customer phones you. Her order is ready and will ship by sea this Thursday.",
      "Customer: \"Can you confirm when my order will ship, and when I can expect to receive it?\""
    ],
    "promptZh": [
      "情境：一位客戶打電話給你。她的訂單已備妥，這個星期四會走海運出貨。",
      "客戶：「你能確認我的訂單何時出貨，我大約何時會收到嗎？」"
    ],
    "model": [
      "Yes, of course. Your order is ready, and it will ship by sea this Thursday. Sea freight usually takes about three weeks, so you can expect it in the middle of next month. I will send you the tracking number on Thursday afternoon, and if the schedule changes, I will let you know right away."
    ],
    "modelZh": [
      "當然可以。您的訂單已經備妥，這個星期四會走海運出貨。海運通常需要大約三週，所以您大概會在下個月中旬收到。我會在星期四下午寄追蹤編號給您，如果時程有變，我會馬上通知您。"
    ],
    "phrases": [
      [
        "Your order will ship on …",
        "您的訂單會在……出貨。"
      ],
      [
        "usually takes about …",
        "通常需要大約……"
      ],
      [
        "you can expect it …",
        "您大概會在……收到"
      ],
      [
        "I will let you know right away.",
        "我會馬上通知您。"
      ]
    ],
    "checklist": [
      "Answers the shipping date first",
      "Gives the expected arrival",
      "Promises a next step (tracking)",
      "Finished within 30 seconds"
    ],
    "checklistZh": [
      "先回答出貨日",
      "給出預計到貨時間",
      "承諾下一步（追蹤編號）",
      "30 秒內說完"
    ]
  },
  {
    "group": "trade",
    "id": "ts-delay-two-options",
    "kind": "solution",
    "prepSec": 30,
    "speakSec": 60,
    "title": "Propose a solution: explain a delay with two options",
    "titleZh": "提出解決方案：向客戶解釋延遲並提出兩個選項",
    "prompt": [
      "Situation: A customer's order of 500 lamps will be one week late because a part arrived late at the factory. The customer has a shop opening in ten days.",
      "Call the customer: explain the delay and offer two options."
    ],
    "promptZh": [
      "情境：客戶訂的 500 盞燈因為零件晚到工廠，會延遲一週。客戶的店面十天後開幕。",
      "請打電話給客戶：說明延遲，並提出兩個選項。"
    ],
    "model": [
      "Hello Mr. Evans, this is Paul. I am calling about your order of 500 lamps, and I am afraid there is a delay. A part arrived late at the factory, so the order will be one week late. I know your shop opens in ten days, so here are two options. First, we can send 200 lamps by air this week at our cost, and the rest will follow by sea. Second, you can wait for the full order, and I will give you a five per cent discount for the delay. Which option would work better for you? I can arrange either one today."
    ],
    "modelZh": [
      "Evans 先生您好，我是 Paul。我打來是關於您訂的 500 盞燈，恐怕有延遲。有個零件晚到工廠，所以訂單會晚一週。我知道您的店十天後開幕，所以有兩個選項。第一，我們這週先以空運寄出 200 盞，費用由我們負擔，其餘走海運隨後送到。第二，您等全部貨品一起到，我會為這次延遲給您百分之五的折扣。哪個選項對您比較合適？兩種我今天都可以安排。"
    ],
    "phrases": [
      [
        "I am afraid there is a delay.",
        "恐怕有延遲。"
      ],
      [
        "I know that …, so here are two options.",
        "我知道……，所以有兩個選項。"
      ],
      [
        "at our cost",
        "費用由我們負擔"
      ],
      [
        "Which option would work better for you?",
        "哪個選項對您比較合適？"
      ]
    ],
    "checklist": [
      "States the problem and reason briefly",
      "Shows you know the customer's deadline",
      "Two clear options",
      "Asks which one they prefer"
    ],
    "checklistZh": [
      "簡短說明問題與原因",
      "顯示你知道客戶的期限",
      "兩個清楚的選項",
      "詢問對方偏好"
    ]
  },
  {
    "group": "trade",
    "id": "ts-vessel-timetable",
    "kind": "info",
    "prepSec": 30,
    "speakSec": 15,
    "title": "Answer using the information: a shipping timetable",
    "titleZh": "依照資訊回答：出貨時間表",
    "table": {
      "caption": "Vessel schedule (March)",
      "headers": [
        "Vessel",
        "Departs",
        "Arrives",
        "Documents due"
      ],
      "rows": [
        [
          "Kestrel",
          "March 4",
          "March 22",
          "March 1"
        ],
        [
          "Harbour Star",
          "March 11",
          "March 27",
          "March 8"
        ],
        [
          "Southern Light",
          "March 18",
          "April 3",
          "March 15"
        ]
      ]
    },
    "prompt": [
      "Question 1: When does the Harbour Star leave, and when does it arrive?",
      "Question 2: Our documents will be ready on March 9. Which ship can we use?",
      "Question 3: Which ship arrives first?"
    ],
    "promptZh": [
      "問題 1：Harbour Star 幾號開航、幾號抵達？",
      "問題 2：我們的文件 3 月 9 日才備妥，可以搭哪一班船？",
      "問題 3：哪一班船最早抵達？"
    ],
    "model": [
      "1. The Harbour Star leaves on March 11 and arrives on March 27.",
      "2. You can use the Southern Light. The Harbour Star needs the documents by March 8, so it is too late for that one.",
      "3. The Kestrel arrives first, on March 22."
    ],
    "modelZh": [
      "1. Harbour Star 在 3 月 11 日開航，3 月 27 日抵達。",
      "2. 你們可以搭 Southern Light。Harbour Star 要在 3 月 8 日前交文件，所以趕不上。",
      "3. Kestrel 最早抵達，在 3 月 22 日。"
    ],
    "phrases": [
      [
        "leaves on … and arrives on …",
        "……開航，……抵達"
      ],
      [
        "needs the documents by …",
        "文件要在……前交"
      ],
      [
        "it is too late for that one",
        "那一班來不及了"
      ]
    ],
    "checklist": [
      "Complete sentences",
      "Correct dates and ship names",
      "Answer first, then the reason",
      "Clear numbers"
    ],
    "checklistZh": [
      "使用完整句子",
      "日期與船名正確",
      "先答、再說理由",
      "數字清楚"
    ]
  },
  {
    "group": "trade",
    "id": "ts-price-or-lead-time",
    "kind": "opinion",
    "prepSec": 30,
    "speakSec": 60,
    "title": "Express an opinion: price or delivery time?",
    "titleZh": "表達意見：價格與交期，哪個更重要？",
    "prompt": [
      "When you choose a supplier, which is more important to you: a lower price or a shorter delivery time? Explain why."
    ],
    "promptZh": [
      "選擇供應商時，對你來說哪個更重要：較低的價格，還是較短的交期？請說明原因。"
    ],
    "model": [
      "For me, delivery time is usually more important than price. First, a late shipment can cost more than a small saving. For example, if goods miss a sales season, we may not be able to sell them at all, and then the low price does not help. Second, a reliable delivery time lets us plan. We can promise dates to our own customers and avoid urgent, expensive air freight. Of course, price matters when the goods are standard and there is no hurry. But when I must choose, I prefer a supplier who delivers on time, even if the price is a little higher."
    ],
    "modelZh": [
      "對我來說，交期通常比價格更重要。第一，延遲出貨的損失可能比省下的小錢更多。例如，貨如果錯過銷售旺季，可能根本賣不出去，那低價就沒有幫助。第二，可靠的交期讓我們能夠規劃，可以向自己的客戶承諾日期，也避免緊急又昂貴的空運。當然，如果是標準品而且不趕時間，價格就很重要。但必須選擇時，我偏好準時交貨的供應商，即使價格稍高。"
    ],
    "phrases": [
      [
        "is usually more important than …",
        "通常比……更重要"
      ],
      [
        "For example, if …, …",
        "例如，如果……，……"
      ],
      [
        "Of course, … matters when …",
        "當然，在……時，……很重要。"
      ],
      [
        "even if …",
        "即使……"
      ]
    ],
    "checklist": [
      "Opinion in the first sentence",
      "Two reasons",
      "One example",
      "Closes within 60 seconds"
    ],
    "checklistZh": [
      "第一句說明立場",
      "兩個理由",
      "一個例子",
      "60 秒內收尾"
    ]
  }
];
