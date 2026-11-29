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
  }
];
