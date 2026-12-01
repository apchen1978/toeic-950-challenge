// Original practice material, narrated with synthetic voices; not an ETS recording.
export const LESSONS = [
  {
    id: 'flight-delay', title: '航班延誤，重新安排行程', accent: '美式英語',
    audio: 'audio/lesson-flight-delay.mp3',
    transcript: 'Good morning, everyone. This is an update on the team traveling to Singapore. Their flight has been delayed because of bad weather, and they are now expected to arrive at six this evening. The client meeting will still take place tomorrow morning, but the team dinner has been moved to seven thirty. If you have a reservation for the original time, you do not need to make a new one. The hotel has already updated the booking. Please let the client know about the later arrival, and send the revised schedule to everyone on the trip. We will share another update if the airline changes the departure time again.',
    summary: '前往新加坡的團隊因天氣延誤，預計傍晚六點抵達。明早客戶會議照常，晚餐改到七點半；飯店已更改訂位。請同事通知客戶並傳送更新行程。',
    phrases: [['be delayed', '延誤'], ['is expected to arrive', '預計抵達'], ['revised schedule', '更新後的行程']]
  },
  {
    id: 'meeting-change', title: '會議改期與文件準備', accent: '英式英語',
    audio: 'audio/lesson-meeting-change.mp3',
    transcript: 'Hello, this is an announcement for everyone working on the Riverside project. The budget review has been moved from Tuesday to Thursday at ten in the morning. The change gives the finance team more time to check the latest figures. Please upload your department updates to the shared folder by Wednesday afternoon. If your figures are not final, mark them as estimates and explain what is still being checked. The meeting will be held in the usual conference room, and a video link will be sent to anyone joining remotely. Contact the project coordinator if you cannot attend, so we can arrange a short follow-up afterwards.',
    summary: 'Riverside 專案的預算檢討改到週四上午十點，讓財務團隊有更多時間核對數字。各部門週三下午前上傳資料；未定數字須標示為估計值。',
    phrases: [['budget review', '預算檢討'], ['latest figures', '最新數字'], ['follow-up', '後續跟進']]
  },
  {
    id: 'delivery-update', title: '訂單延遲與客戶通知', accent: '澳洲英語',
    audio: 'audio/lesson-delivery-update.mp3',
    transcript: 'Here is the latest update on the office furniture order. The chairs are ready to ship, but the desks will not leave the warehouse until Friday. One of the desk components arrived later than planned, so the supplier needs two extra days to finish the order. Our customer has agreed to receive the chairs first, provided that there is no additional delivery charge. The supplier has confirmed that both deliveries will be covered by the original price. Please send the customer the tracking number when the chairs are collected, and check again on Thursday that the desks will be ready for dispatch.',
    summary: '辦公椅可先出貨，桌子因零件晚到，預計週五才出倉。客戶同意先收椅子，條件是不加運費；供應商已確認原價包含兩次配送。',
    phrases: [['ready to ship', '準備出貨'], ['additional delivery charge', '額外運費'], ['tracking number', '追蹤編號'], ['ready for dispatch', '準備發送']]
  },
  {
    id: 'hotel-reservation', title: '飯店訂房與延後入住', accent: '美式英語', audio: 'audio/lesson-hotel-reservation.mp3',
    transcript: 'This is a message for Ms. Chen regarding her hotel reservation for next Monday. We understand that your train is scheduled to arrive after nine in the evening. Your room will be held for you, so there is no need to change the reservation. The front desk is open around the clock, and a member of our team will be available to help with your luggage. Breakfast is included in your room rate and is served on the second floor from six thirty. If your arrival time changes again, please contact us using the number in your confirmation email. We look forward to welcoming you.',
    summary: '飯店確認會為陳女士保留房間，晚到不必更改訂房；櫃台二十四小時開放，房價包含早餐，若抵達時間再變動可致電通知。',
    phrases: [['room will be held', '保留房間'], ['around the clock', '全天二十四小時'], ['room rate', '房價'], ['confirmation email', '確認郵件']]
  },
  {
    id: 'invoice-discrepancy', title: '發票金額核對', accent: '美式英語', audio: 'audio/lesson-invoice-discrepancy.mp3',
    transcript: 'I am calling about the invoice we received for the office supplies delivered last week. The total is higher than the amount on our purchase order because a delivery fee has been added. Our agreement includes free delivery for orders over five hundred dollars, and this order qualifies. Could you review the invoice and send us a corrected copy? We are scheduled to process payments on Friday, so receiving the revised invoice by Thursday afternoon would be helpful. If there is a reason the fee applies, please let us know and include the relevant details. Thank you for looking into this.',
    summary: '辦公用品發票多收運費，但訂單達到免運門檻。來電者請供應商核對並在週四下午前提供更正發票，以便週五付款。',
    phrases: [['purchase order', '採購單'], ['qualify for', '符合資格'], ['corrected copy', '更正後的副本'], ['process payments', '處理付款']]
  },
  {
    id: 'training-session', title: '新人培訓與線上參加', accent: '美式英語', audio: 'audio/lesson-training-session.mp3',
    transcript: 'Welcome to the customer service team. Your introductory training begins on Wednesday at nine in the morning in Room 204. During the first session, you will learn how to access customer records and send requests to the appropriate department. Please bring your laptop and make sure you can sign in before the session starts. If you are working remotely, use the meeting link in your welcome email instead. The trainer will record the presentation, and the recording will be available to registered participants afterwards. If you have any trouble accessing the system, contact the support desk before Tuesday afternoon.',
    summary: '新人培訓週三上午九點開始，內容包括查詢客戶資料與轉交需求。請事先確認筆電登入；遠端人員使用郵件連結，課後可觀看錄影。',
    phrases: [['introductory training', '入門培訓'], ['appropriate department', '相關部門'], ['sign in', '登入'], ['registered participants', '已報名參加者']]
  },
  {
    id: 'office-maintenance', title: '辦公室維修公告', accent: '英式英語', audio: 'audio/lesson-office-maintenance.mp3',
    transcript: 'Please note that maintenance work will take place on the third floor this Saturday. The building team will replace several lights and inspect the air conditioning system. During the work, the meeting rooms on that floor will be unavailable, but the first-floor meeting rooms can still be booked as usual. Employees who need to collect materials from the third floor should do so before six on Friday evening. The work is expected to finish by Sunday afternoon. If the schedule changes, an update will be posted at the main entrance and sent by email. Thank you for your cooperation.',
    summary: '週六三樓將維修照明及檢查空調，三樓會議室暫停使用，一樓會議室仍可預訂。需取用三樓物品者，請在週五下午六點前完成。',
    phrases: [['maintenance work', '維修工作'], ['unavailable', '暫時無法使用'], ['as usual', '照常'], ['main entrance', '主要入口']]
  },
  {
    id: 'conference-registration', title: '研討會報到與場地變更', accent: '澳洲英語', audio: 'audio/lesson-conference-registration.mp3',
    transcript: 'Thank you for registering for the regional business conference. Registration will open at eight thirty on Friday morning in the lobby of the Harbour Centre. Please bring the confirmation email on your phone or as a printed copy. The opening presentation will begin at nine fifteen in Hall B, rather than Hall A as listed in the original programme. Morning tea will be served just outside the hall, and lunch is included for all registered guests. If you have a dietary request that you have not yet mentioned, please contact the events team by Wednesday so they can inform the catering staff.',
    summary: '商務研討會週五上午八點半起在 Harbour Centre 大廳報到，請出示確認郵件。開場演講改到 B 廳；如有特殊飲食需求，請週三前通知活動團隊。',
    phrases: [['registration will open', '開始報到'], ['opening presentation', '開場演講'], ['rather than', '而非'], ['dietary request', '飲食需求']]
  },
  {
    id: "train-platform-change", title: "月台變更與無障礙協助", accent: "英式英語", audio: "audio/lesson-train-platform-change.mp3",
    transcript: "Good evening, passengers. This is an announcement for the eighteen-forty service to Manchester. Due to a signal fault, this train will now depart from platform nine instead of platform four. Please take care when using the stairs, as the lifts are currently being repaired. Passengers who need assistance should speak to a member of staff near the ticket office. We apologise for the inconvenience and thank you for your patience.",
    summary: "前往曼徹斯特的 18:40 班車因號誌故障，月台由四號改為九號。電梯維修中，需要協助的旅客請到售票處旁找工作人員。",
    phrases: [["depart from", "從……出發"], ["instead of", "而不是"], ["signal fault", "號誌故障"], ["ticket office", "售票處"]]
  },
  {
    id: "store-sale-announcement", title: "賣場限時促銷廣播", accent: "澳洲英語", audio: "audio/lesson-store-sale-announcement.mp3",
    transcript: "Attention shoppers. For the next two hours, all kitchen appliances on the second floor are twenty percent off. This offer applies to both small and large items, but it cannot be combined with other discounts. Customers who spend over two hundred dollars will also receive a free gift card at the checkout counter. The sale ends at five o'clock sharp, so please bring your items to the registers before then.",
    summary: "二樓廚房電器未來兩小時打八折，大小商品都適用，但不能與其他折扣合併。消費滿兩百元可在結帳櫃台領禮物卡；五點整結束。",
    phrases: [["be twenty percent off", "打八折"], ["cannot be combined with", "不能與……合併"], ["checkout counter", "結帳櫃台"], ["five o'clock sharp", "五點整"]]
  },
  {
    id: "job-interview-voicemail", title: "面試邀請語音留言", accent: "英式英語", audio: "audio/lesson-job-interview-voicemail.mp3",
    transcript: "Hello, this is Rachel Evans from Hartley Logistics. Thank you for applying for the operations coordinator position. We would like to invite you for an interview next Tuesday at two thirty. Please bring a copy of your résumé and two references. The office is on the fifth floor, and visitors must sign in at the front desk. If that time is inconvenient, please call me back to arrange another.",
    summary: "物流公司邀請應徵者下週二下午兩點半面試，請帶履歷與兩位推薦人資料；到五樓、先在櫃台登記。時間不方便可回電改期。",
    phrases: [["apply for", "應徵"], ["references", "推薦人"], ["sign in", "登記簽到"], ["arrange another time", "另約時間"]]
  },
  {
    id: "product-launch-talk", title: "新品發表會致詞", accent: "澳洲英語", audio: "audio/lesson-product-launch-talk.mp3",
    transcript: "Good morning, everyone, and thank you for joining our product launch. Today we are introducing a new line of lightweight laptops designed for people who travel frequently. The battery lasts up to fourteen hours, and the screen is brighter than in previous models. Orders will open on Monday, and customers who register in advance will receive free shipping. After my presentation, our engineers will be available to answer your questions.",
    summary: "公司發表為常出差者設計的輕薄筆電：電池可用十四小時、螢幕更亮。週一開放訂購，事先登記可免運；簡報後工程師回答問題。",
    phrases: [["product launch", "新品發表"], ["designed for", "專為……設計"], ["in advance", "事先"], ["be available to", "可以來……"]]
  },
  {
    id: "traffic-report", title: "早晨路況報導", accent: "美式英語", audio: "audio/lesson-traffic-report.mp3",
    transcript: "This is your morning traffic update. A truck has broken down on the eastbound lanes of Highway 12, causing delays of up to thirty minutes. Drivers are encouraged to use Maple Avenue as an alternative route. Meanwhile, the downtown bridge remains open, but one lane will close tonight at ten for repair work. We will bring you another report in fifteen minutes.",
    summary: "十二號公路東向因卡車拋錨，延誤最長三十分鐘，建議改走 Maple 大道。市區橋樑仍開放，但今晚十點起封閉一線道維修。十五分鐘後再報。",
    phrases: [["break down", "拋錨"], ["alternative route", "替代路線"], ["delays of up to", "最多延誤"], ["repair work", "維修工程"]]
  },
  {
    id: "museum-tour", title: "博物館導覽開場", accent: "加拿大英語", audio: "audio/lesson-museum-tour.mp3",
    transcript: "Welcome to the Harbour Science Museum. My name is Daniel, and I will be your guide today. Our tour begins in the main hall, where you can see our collection of early navigation tools. Afterward, we will move to the third floor to visit the new robotics exhibit. Please remember that photography is allowed, but flash photography is not. The tour lasts about forty minutes, and a gift shop is located next to the exit.",
    summary: "導覽員歡迎大家：先在大廳看早期航海工具，再到三樓看新的機器人展。可拍照但不能用閃光燈；導覽約四十分鐘，出口旁有禮品店。",
    phrases: [["collection", "收藏品"], ["exhibit", "展覽"], ["flash photography", "閃光燈拍照"], ["next to the exit", "出口旁"]]
  },
  {
    id: "safety-briefing", title: "班前安全叮嚀", accent: "英式英語", audio: "audio/lesson-safety-briefing.mp3",
    transcript: "Before we begin the morning shift, I would like to remind everyone of two safety rules. First, all employees must wear protective glasses in the production area, even for short visits. Second, any spill should be reported to a supervisor immediately and not cleaned up alone. New staff members will receive a safety handbook this afternoon. If you have any questions, my office is just past the loading dock.",
    summary: "班前提醒兩條安全規則：進入生產區一律戴護目鏡，即使只是短暫停留；任何溢出物要立刻通報主管，不要自己清理。新人下午領安全手冊。",
    phrases: [["protective glasses", "護目鏡"], ["production area", "生產區"], ["report to", "向……通報"], ["loading dock", "裝卸碼頭"]]
  },
  {
    id: "restaurant-special", title: "餐廳午間特餐留言", accent: "澳洲英語", audio: "audio/lesson-restaurant-special.mp3",
    transcript: "Thanks for calling Marlow's Kitchen. Our lunch special this week is grilled salmon with vegetables and a small salad for fourteen dollars. The special is available from eleven thirty to two, Monday through Friday. We also offer a private dining room for groups of up to twenty, and reservations can be made on our website. We close early on Sundays, at four in the afternoon.",
    summary: "本週午間特餐是烤鮭魚佐蔬菜與小沙拉，十四元，週一到週五十一點半到兩點供應。可預約最多二十人的包廂；週日四點提早打烊。",
    phrases: [["lunch special", "午間特餐"], ["private dining room", "包廂"], ["make a reservation", "訂位"], ["close early", "提早打烊"]]
  },
  {
    id: "software-update", title: "夜間軟體更新通知", accent: "美式英語", audio: "audio/lesson-software-update.mp3",
    transcript: "Attention all employees. Tonight at eleven, the IT department will install a security update on all office computers. Please save your work and log out before leaving the building. The update should take about an hour, and you will not need to restart your computer in the morning. If you work remotely, you will receive a notification on your screen. Contact the help desk if you notice any problems tomorrow.",
    summary: "資訊部今晚十一點為辦公室電腦安裝安全更新，離開前請存檔並登出。約一小時，明早不必重開機；遠端員工會收到螢幕通知。有問題請洽客服台。",
    phrases: [["security update", "安全更新"], ["log out", "登出"], ["work remotely", "遠端工作"], ["help desk", "客服台"]]
  },
  {
    id: "radio-ad-gym", title: "健身房新會員廣告", accent: "加拿大英語", audio: "audio/lesson-radio-ad-gym.mp3",
    transcript: "Ready to start the new year feeling stronger? Visit Northside Fitness this month and enjoy our new member offer. Join before the thirty-first, and your first two months are half price. Our modern gym is open twenty-four hours, with free classes every weekday evening. Bring a friend, and you will both receive a free personal training session. Visit our website or stop by our front desk today.",
    summary: "健身房廣告：本月三十一日前入會，前兩個月半價；全天開放，平日晚上有免費課程。帶朋友一起來，兩人各得一堂免費私人教練課。",
    phrases: [["new member offer", "新會員優惠"], ["half price", "半價"], ["free classes", "免費課程"], ["stop by", "順道拜訪"]]
  },
  {
    id: "client-visit-voicemail", title: "客戶來訪行程確認", accent: "澳洲英語", audio: "audio/lesson-client-visit-voicemail.mp3",
    transcript: "Hi Mr. Patel, it's Olivia from Brightway Consulting. I'm calling to confirm your visit to our Sydney office next Wednesday. Your first meeting is at nine with our finance director, followed by a tour of the facility at eleven. A car will pick you up from your hotel at eight fifteen. Please let me know if you have any dietary requirements for lunch. I look forward to seeing you.",
    summary: "顧問公司確認 Patel 先生下週三到雪梨辦公室：九點與財務長開會，十一點參觀設施，八點十五分派車到飯店接送。午餐若有飲食限制請告知。",
    phrases: [["confirm your visit", "確認來訪"], ["followed by", "接著是"], ["pick up from", "到……接送"], ["dietary requirements", "飲食需求"]]
  },
  {
    id: "office-relocation", title: "辦公室搬遷說明", accent: "英式英語", audio: "audio/lesson-office-relocation.mp3",
    transcript: "I would like to update everyone on next month's office move. Our team will relocate to the new building on Canal Street on the fifteenth. Packing boxes will be delivered to each department this Friday, and all items must be labelled with your name and floor number. Parking passes for the new building will be handed out on Monday. Please note that the current office will be closed for cleaning after the move.",
    summary: "下個月十五日團隊搬到 Canal 街新大樓。本週五各部門會收到紙箱，物品須標示姓名與樓層；週一發放新大樓停車證，搬完後舊辦公室關閉清潔。",
    phrases: [["relocate to", "搬遷到"], ["be labelled with", "標示上"], ["parking pass", "停車證"], ["closed for cleaning", "關閉清潔"]]
  },
  {
    id: "catering-order-change", title: "活動訂餐人數變更（兩人對話）", accent: "美式英語", audio: "audio/lesson-catering-order-change.mp3",
    transcript: "Woman: Hi Marcus, it's Dana. I'm afraid we need to change the lunch order for Thursday's workshop.\nMan: Sure, Dana. How many people are we looking at now?\nWoman: The headcount went from forty to fifty-five after two more departments signed up.\nMan: That's fine, but I'll need your list of dietary restrictions by tomorrow noon so the kitchen can prepare.\nWoman: Understood. I'll send it this afternoon. Could you also add a vegetarian option?\nMan: Of course. We'll include a pasta dish. I'll email you a revised quote within the hour.",
    summary: "活動企劃 Dana 打給外燴業者 Marcus：週四工作坊的午餐人數從四十人增為五十五人。Marcus 需要明天中午前收到飲食限制名單；Dana 要求加素食選項，Marcus 會加入義大利麵，並在一小時內寄出修正報價。",
    phrases: [["headcount", "人數"], ["dietary restrictions", "飲食限制"], ["revised quote", "修正報價"], ["sign up", "報名"]],
    questions: [
      { id: "LQ-CATER-1", prompt: "Why is the woman calling?", options: ["To order more food","To change a lunch order","To cancel an event","To ask about a price"], answer: 1, explanation: "She says they need to change the lunch order for Thursday's workshop because more people signed up." },
      { id: "LQ-CATER-2", prompt: "How many people will attend now?", options: ["Forty","Forty-five","Fifty-five","Sixty"], answer: 2, explanation: "The headcount went from forty to fifty-five." },
      { id: "LQ-CATER-3", prompt: "What will the man do within the hour?", options: ["Visit the venue","Call the kitchen","Cancel a dish","Send a revised quote"], answer: 3, explanation: "He says he will email a revised quote within the hour." }
    ]
  },
  {
    id: "printer-jam-meeting", title: "影印機故障與稽核報告（三人對話）", accent: "美式英語", audio: "audio/lesson-printer-jam-meeting.mp3",
    transcript: "Woman 1: Tom, thanks for coming up. The printer on our floor keeps jamming, and the audit reports are due on Monday.\nMan: I checked it this morning. A roller is worn out, so I need to order a replacement part. It should arrive next Wednesday.\nWoman 2: Wednesday is too late for us. Could we use the printer on the fourth floor until then?\nMan: That should work. I'll give you the access codes before lunch.\nWoman 1: Great. Priya, please print the reports in two batches so we don't overload it.\nWoman 2: Will do. And I'll ask the team to avoid color printing for now.\nMan: Good idea. I'll stop by on Thursday to make sure everything is working.",
    summary: "三樓的影印機一直卡紙，稽核報告週一要交；技師 Tom 說要換滾輪，下週三才到。Priya 說週三太晚，於是改用四樓影印機，Tom 午餐前提供存取碼，報告分兩批印、暫時避免彩色列印，Tom 週四再來檢查。",
    phrases: [["audit report", "稽核報告"], ["replacement part", "替換零件"], ["access code", "存取碼"], ["in two batches", "分兩批"]],
    questions: [
      { id: "LQ-PRINT-1", prompt: "What problem are the speakers discussing?", options: ["A printer is jamming","A computer is slow","A report is missing","A budget is late"], answer: 0, explanation: "The woman says the printer on their floor keeps jamming." },
      { id: "LQ-PRINT-2", prompt: "What will Tom give Priya before lunch?", options: ["A new printer","Access codes","A repair manual","Color cartridges"], answer: 1, explanation: "He says he will give them the access codes before lunch." },
      { id: "LQ-PRINT-3", prompt: "Why does Priya say, \"Wednesday is too late for us\"?", options: ["The part is expensive","Tom will be away","The office will be closed","The reports are due Monday"], answer: 3, explanation: "The audit reports are due on Monday, so a part arriving Wednesday is too late." }
    ]
  },
  {
    id: "client-visit-moved", title: "客戶來訪提前（三人對話）", accent: "美式英語", audio: "audio/lesson-client-visit-moved.mp3",
    transcript: "Woman 1: Thanks for joining, everyone. The Lakeside Hotels visit has moved from Thursday to Tuesday morning because their director has to travel.\nMan: That's earlier than planned. I'm not sure the new slides will be ready.\nWoman 2: I can finish the pricing section tonight if someone else prepares the product demo.\nMan: I'll take the demo. I just need the sample units from the warehouse.\nWoman 1: I'll email the warehouse now. Maria, could you also book a meeting room with a projector?\nWoman 2: Already done. Room 3B, at nine thirty.\nWoman 1: Perfect. Let's do a short rehearsal on Monday at four.",
    summary: "Lakeside Hotels 的來訪因其主管要出差，從週四提前到週二上午。Maria 今晚完成報價部分，Paul 負責產品示範並需要倉庫的樣品；經理寄信給倉庫，Maria 已訂好 3B 會議室（九點半），週一下午四點排練。",
    phrases: [["move up", "提前"], ["sample unit", "樣品"], ["book a meeting room", "預訂會議室"], ["rehearsal", "彩排"]],
    questions: [
      { id: "LQ-VISIT-1", prompt: "What has changed?", options: ["A client visit has been moved up","A hotel booking was canceled","A product was recalled","A director resigned"], answer: 0, explanation: "The visit moved from Thursday to Tuesday morning, which is earlier." },
      { id: "LQ-VISIT-2", prompt: "What does Maria mean when she says, \"Already done\"?", options: ["She forgot the projector","She will cancel the meeting","She has already reserved a room","She has finished the slides"], answer: 2, explanation: "She answers the request to book a meeting room by saying it is done: Room 3B at nine thirty." },
      { id: "LQ-VISIT-3", prompt: "What will happen on Monday at four?", options: ["A client visit","A rehearsal","A warehouse inspection","A budget review"], answer: 1, explanation: "The manager proposes a short rehearsal on Monday at four." }
    ]
  },
  {
    id: "part1-measuring-parts", title: "Part 1 照片題：量測金屬零件", accent: "澳洲英語", audio: "audio/lesson-part1-measuring-parts.mp3", image: "images/photo-16.jpg",
    transcript: "Narrator: Look at the photograph.\nA. A man is writing in a notebook.\nB. A man is measuring a metal part.\nC. Some gears are being packed into boxes.\nD. A lamp is hanging from the ceiling.",
    summary: "Part 1 照片題練習：先看照片再聽四個敘述。正解 B——照片裡的男子用游標卡尺量金屬零件。A 沒有人在寫字；C 的 are being packed 需要有人正在裝箱，但沒有；D 的燈是附在支架上，不是掛在天花板。",
    phrases: [["measure a part", "量測零件"], ["are being packed", "正被裝箱（需有人在做）"], ["hang from the ceiling", "懸掛在天花板"], ["safety glasses", "護目鏡"]],
    questions: [
      { id: "LQ-P1-1", prompt: "Which statement best describes the photo?", options: ["A man is writing in a notebook.","A man is measuring a metal part.","Some gears are being packed into boxes.","A lamp is hanging from the ceiling."], answer: 1, explanation: "He holds calipers against a small metal part. Nobody is writing or packing, and the lamp is on an arm, not hanging from the ceiling." }
    ]
  },
  {
    id: "part2-brochures", title: "Part 2 應答題：否定問句與間接回答", accent: "英式英語", audio: "audio/lesson-part2-brochures.mp3",
    transcript: "Man: Haven't the new brochures been delivered yet?\nA. Yes, the brochure cover is blue.\nB. They're supposed to come this afternoon.\nC. The printer is on the third floor.",
    summary: "Part 2 應答題：問「新型錄還沒送到嗎？」。正解 B——不直接說 yes/no，而是說下午會到（迂迴回答）。A 重複 brochure 的字但答非所問；C 提到 printer 是相關詞干擾。",
    phrases: [["be supposed to", "預計／應該"], ["be delivered", "被送達"], ["not yet", "還沒"], ["this afternoon", "今天下午"]],
    questions: [
      { id: "LQ-P2-1", prompt: "Choose the best response to the question.", options: ["Yes, the brochure cover is blue.","They're supposed to come this afternoon.","The printer is on the third floor."], answer: 1, explanation: "It answers the question indirectly with the expected time. A repeats \"brochure\" but does not answer; C is a related but unrelated fact." }
    ]
  },
  {
    id: "part3-room-double-booking", title: "Part 3 對話：會議室重複預約（澳洲）", accent: "澳洲英語", audio: "audio/lesson-part3-room-double-booking.mp3",
    transcript: "Woman: Hi Jack, I just checked the calendar. The finance team has also booked Room 5 for tomorrow at two.\nMan: Oh, I reserved it last week for the sales presentation. I never got a notice about a conflict.\nWoman: The system must have glitched. They have a client coming, so they can't move.\nMan: Then I'll switch to Room 7. It has a smaller screen, though.\nWoman: I can lend you the portable projector from my office.\nMan: That would be great. I'll pick it up this afternoon.",
    summary: "5 號會議室明天兩點被財務團隊重複預約（系統出錯）。財務有客戶不能改，男子改用 7 號室，但螢幕較小；女子借他可攜式投影機，他今天下午去拿。",
    phrases: [["double booking", "重複預約"], ["conflict", "衝突"], ["glitch", "小故障"], ["portable projector", "可攜式投影機"]],
    questions: [
      { id: "LQ-P3-1", prompt: "What problem are the speakers discussing?", options: ["A client canceled a visit","A room has been booked twice","A projector is broken","A presentation was postponed"], answer: 1, explanation: "The finance team also booked Room 5 at the same time the man had reserved it." },
      { id: "LQ-P3-2", prompt: "What is the man concerned about?", options: ["The cost of Room 7","The distance to Room 7","The size of a screen","The time of the meeting"], answer: 2, explanation: "He says Room 7 has a smaller screen." },
      { id: "LQ-P3-3", prompt: "What will the man do this afternoon?", options: ["Pick up a projector","Call the finance team","Print some slides","Move to Room 5"], answer: 0, explanation: "He says he will pick up the portable projector this afternoon." }
    ]
  },
  {
    id: "part4-parking-closure", title: "Part 4 獨白：停車場封閉公告（英式）", accent: "英式英語", audio: "audio/lesson-part4-parking-closure.mp3",
    transcript: "Attention, all employees. Starting next Monday, the main parking lot will be closed for resurfacing for two weeks. During that time, you may park in the lot behind the library, and a free shuttle will run every ten minutes between that lot and the main entrance. Carpool participants will be given priority spaces near the east gate. For more details, please check the notice board in the lobby or contact the facilities office.",
    summary: "下週一起主停車場因重鋪路面關閉兩週；員工可停在圖書館後方停車場，並有每十分鐘一班的免費接駁車到主入口。共乘者在東門附近有優先車位；詳情看大廳公佈欄或洽總務處。",
    phrases: [["resurfacing", "重鋪路面"], ["shuttle", "接駁車"], ["carpool", "共乘"], ["priority space", "優先車位"]],
    questions: [
      { id: "LQ-P4-1", prompt: "What will happen next Monday?", options: ["A library will open","A parking lot will be repaved","A shuttle service will end","A new gate will be built"], answer: 1, explanation: "The main parking lot will be closed for resurfacing starting next Monday." },
      { id: "LQ-P4-2", prompt: "What will be provided during the closure?", options: ["A free shuttle","Parking vouchers","Bicycle racks","Taxi fares"], answer: 0, explanation: "A free shuttle will run every ten minutes between the other lot and the main entrance." },
      { id: "LQ-P4-3", prompt: "Who will receive priority spaces?", options: ["Visitors","Library staff","Facilities managers","Carpool participants"], answer: 3, explanation: "Carpool participants will be given priority spaces near the east gate." }
    ]
  },
  {
    "id": "trade-ship-delay-uk",
    "title": "船公司通知：船期延誤與新到港日",
    "accent": "英式英語",
    "audio": "audio/lesson-trade-ship-delay-uk.mp3",
    "transcript": "Good morning. This is an update from the shipping line for customers with cargo on the Kestrel, which was due into Felixstowe on the fourth. Because of rough weather in the Channel, the vessel is running about two days behind schedule. The new arrival date is the sixth, although we will confirm that once the ship has left its last port. Containers will be ready for collection from the day after they are unloaded. If your delivery has to meet a deadline, please contact your account manager rather than the terminal, and we will do our best to find you an earlier slot.",
    "transcriptZh": "早安。這是船公司給 Kestrel 號貨主的通知，該船原定四日抵達費利克斯托港。由於英吉利海峽天氣惡劣，船期大約晚了兩天。新的到港日是六日，不過要等船離開最後一個港口後才會確認。貨櫃會在卸船後的隔天開放提領。如果您的交貨有時限，請聯絡您的客戶經理，而不是碼頭，我們會盡力幫您找較早的時段。",
    "summary": "船公司通知：Kestrel 號因海峽天氣惡劣晚約兩天，新到港日暫定六日，離開最後一個港口後才確認；卸船後隔天可提領。趕時間的貨主請找客戶經理，不要找碼頭。",
    "phrases": [
      [
        "running behind schedule",
        "進度落後／延誤"
      ],
      [
        "account manager",
        "客戶經理"
      ],
      [
        "collection",
        "提領／取貨"
      ],
      [
        "slot",
        "時段／艙位"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TSD-1",
        "prompt": "Why is the speaker calling customers?",
        "options": [
          "To cancel a shipment",
          "To announce that a ship will arrive later than planned",
          "To raise the price of freight",
          "To ask for payment of a deposit"
        ],
        "answer": 1,
        "explanation": "The ship is about two days behind schedule because of bad weather."
      },
      {
        "id": "LQ-TSD-2",
        "prompt": "What does the speaker say about the new arrival date?",
        "options": [
          "It is guaranteed",
          "It has been cancelled",
          "It was the fourth",
          "It will be confirmed later"
        ],
        "answer": 3,
        "explanation": "The sixth is the new date, but the speaker says it will be confirmed after the ship leaves its last port."
      },
      {
        "id": "LQ-TSD-3",
        "prompt": "What should customers with a deadline do?",
        "options": [
          "Contact their account manager",
          "Call the terminal",
          "Collect the containers early",
          "Wait for another notice"
        ],
        "answer": 0,
        "explanation": "The speaker says to contact the account manager rather than the terminal."
      }
    ]
  },
  {
    "id": "trade-sample-check-uk",
    "title": "請供應商確認樣品寄出",
    "accent": "英式英語",
    "audio": "audio/lesson-trade-sample-check-uk.mp3",
    "transcript": "Woman: Hi Tom, it's Hannah from Brightway Imports. Did the fabric samples leave your factory yesterday?\nMan: Not quite. The courier collection was moved to this afternoon, so they'll go out at four.\nWoman: Right. Our designer is presenting to the client on Monday, so we need them by Friday at the latest.\nMan: Friday should be fine. It's express, so about two working days.\nWoman: Lovely. Could you send me the tracking number as soon as you have it?\nMan: Of course. And I've put two extra colours in the parcel, in case the client wants a wider choice.\nWoman: That's helpful, thanks. Would you also confirm in writing that there's no charge for those two?\nMan: Yes, they're complimentary. I'll put that in my email with the tracking details.\nWoman: Perfect. Speak to you later, then.",
    "transcriptZh": "女：嗨 Tom，我是 Brightway Imports 的 Hannah。布料樣品昨天從你們工廠寄出了嗎？\n男：還沒完全寄出。快遞取件改到今天下午，所以四點會出貨。\n女：好。我們的設計師星期一要向客戶簡報，所以最晚星期五要收到。\n男：星期五應該沒問題。這是快遞，大約兩個工作天。\n女：太好了。你拿到追蹤編號可以馬上傳給我嗎？\n男：當然。另外我多放了兩個顏色在包裹裡，萬一客戶想有更多選擇。\n女：很貼心，謝謝。可以也書面確認那兩個顏色不收費嗎？\n男：可以，那是贈送的。我會把這件事和追蹤資訊一起寫在信裡。\n女：太好了，那晚點再聊。",
    "summary": "Hannah 打給供應商 Tom 確認布料樣品。快遞取件改到今天下午，四點出貨，預計星期五前到。Tom 多放了兩個顏色免費贈送，並會把追蹤編號與免費說明寫進郵件。",
    "phrases": [
      [
        "courier",
        "快遞"
      ],
      [
        "tracking number",
        "追蹤編號"
      ],
      [
        "complimentary",
        "免費贈送的"
      ],
      [
        "at the latest",
        "最晚"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TSC-1",
        "prompt": "Why is the woman calling?",
        "options": [
          "To order more fabric",
          "To complain about a price",
          "To find out whether some samples have been sent",
          "To change a delivery address"
        ],
        "answer": 2,
        "explanation": "She asks whether the fabric samples left the factory yesterday."
      },
      {
        "id": "LQ-TSC-2",
        "prompt": "What is the status of the samples?",
        "options": [
          "They will be collected later today",
          "They left yesterday",
          "They arrived on Friday",
          "They are waiting for the designer"
        ],
        "answer": 0,
        "explanation": "The courier collection was moved to this afternoon, with dispatch at four."
      },
      {
        "id": "LQ-TSC-3",
        "prompt": "What will the man include in his email?",
        "options": [
          "A new price list and an invoice",
          "A request for a deposit",
          "The designer's contact number",
          "The tracking details and a note that the extra colours are free"
        ],
        "answer": 3,
        "explanation": "He says the extra colours are complimentary and he will put that in the email with the tracking details."
      }
    ]
  },
  {
    "id": "trade-payment-terms-uk",
    "title": "報價單上的付款條件說明",
    "accent": "英式英語",
    "audio": "audio/lesson-trade-payment-terms-uk.mp3",
    "transcript": "Thank you for your enquiry. I'd like to go through the payment terms on the attached quotation. We ask for thirty per cent as a deposit when you confirm the order, and the remaining seventy per cent must be paid before the goods leave our warehouse. Prices are valid for thirty days from the date of the quote, after which we may need to revise them. Please note that the figures exclude shipping and any import duties, which will be arranged separately. If you would prefer a different split, such as half and half, just let me know and I will see what we can do.",
    "transcriptZh": "謝謝您的詢價。我想說明一下附件報價單上的付款條件。確認訂單時，我們請您先付百分之三十訂金，其餘百分之七十須在貨物離開我們倉庫前付清。報價自報價日起三十天內有效，之後我們可能需要調整價格。請注意，這些金額不含運費與進口關稅，那部分會另外安排。如果您希望用不同的比例，例如各付一半，請告訴我，我會看看能怎麼處理。",
    "summary": "報價單付款條件：確認訂單先付三成訂金，其餘七成須在貨物離開倉庫前付清；報價三十天有效；金額不含運費和進口關稅。若想改成各付一半，可以再談。",
    "phrases": [
      [
        "deposit",
        "訂金"
      ],
      [
        "valid for thirty days",
        "三十天內有效"
      ],
      [
        "exclude",
        "不包含"
      ],
      [
        "import duties",
        "進口關稅"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TPT-1",
        "prompt": "What is the main purpose of the message?",
        "options": [
          "To confirm an order has shipped",
          "To ask for a lower price",
          "To explain the payment terms of a quotation",
          "To announce a new product"
        ],
        "answer": 2,
        "explanation": "The speaker says she will go through the payment terms on the attached quotation."
      },
      {
        "id": "LQ-TPT-2",
        "prompt": "When must the balance be paid?",
        "options": [
          "When the order is confirmed",
          "Before the goods leave the warehouse",
          "Thirty days after the quote",
          "When the goods arrive"
        ],
        "answer": 1,
        "explanation": "The remaining seventy per cent is due before the goods leave the warehouse."
      },
      {
        "id": "LQ-TPT-3",
        "prompt": "Which costs are not included in the prices?",
        "options": [
          "The deposit and the balance",
          "Packing and labelling",
          "The thirty-day validity",
          "Shipping and import duties"
        ],
        "answer": 3,
        "explanation": "The speaker says the figures exclude shipping and any import duties."
      }
    ]
  },
  {
    "id": "trade-damaged-goods-uk",
    "title": "客戶抱怨貨物破損（客服、倉管、主管）",
    "accent": "英式英語",
    "audio": "audio/lesson-trade-damaged-goods-uk.mp3",
    "transcript": "Woman 1: Customer service, Maya speaking. Mr Okafor from Harbour Interiors says two cartons arrived with crushed corners. Dan, did the pallet look all right when it left?\nMan: It did. I checked it myself, and I've got photos from the loading. The corners were fine.\nWoman 2: Hello, it's Priya. Maya, has he sent pictures of the damage?\nWoman 1: Yes, five photos this morning. One carton is badly dented, and some of the items inside are scratched.\nWoman 2: Then I'd rather not argue about the cause just yet. Dan, do we have enough stock to replace them?\nMan: We do. I can repack and send replacements out tomorrow.\nWoman 2: Good. Maya, offer him free delivery on the replacements, and say we'll deal with the carrier ourselves.\nWoman 1: Will do. Shall I ask him to keep the damaged cartons?\nWoman 2: Yes, please, in case the carrier wants to inspect them.",
    "transcriptZh": "女 1：客服部，我是 Maya。Harbour Interiors 的 Okafor 先生說有兩箱到貨時邊角被壓壞。Dan，棧板出貨時看起來正常嗎？\n男：正常。我自己檢查過，裝貨時也有拍照，邊角都是好的。\n女 2：哈囉，我是 Priya。Maya，他有傳損壞的照片嗎？\n女 1：有，今天早上傳了五張。一個紙箱凹得很嚴重，裡面有些商品有刮痕。\n女 2：那我們先不要爭論原因。Dan，我們庫存夠換嗎？\n男：夠。我可以重新包裝，明天就寄出補發品。\n女 2：好。Maya，跟他說補發品免運費，也告訴他我們會自己和承運商處理。\n女 1：好的。要不要請他先留著壞掉的紙箱？\n女 2：要，請他留著，以防承運商要檢查。",
    "summary": "客戶收到兩箱邊角壓壞、部分商品刮傷的貨。倉管 Dan 說出貨時狀況良好並有照片。主管 Priya 決定先不追究原因，明天補發並免運費，同時請客戶保留受損紙箱供承運商檢查。",
    "phrases": [
      [
        "crushed corners",
        "邊角被壓壞"
      ],
      [
        "replacement",
        "補發品／替換品"
      ],
      [
        "carrier",
        "承運商"
      ],
      [
        "in case",
        "以防萬一"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TDG-1",
        "prompt": "What is the main problem?",
        "options": [
          "Some goods arrived damaged",
          "An order was never delivered",
          "A customer was charged twice",
          "A pallet was sent to the wrong address"
        ],
        "answer": 0,
        "explanation": "Mr Okafor says two cartons arrived with crushed corners and some items are scratched."
      },
      {
        "id": "LQ-TDG-2",
        "prompt": "What does Priya mean when she says she would rather not argue about the cause?",
        "options": [
          "She thinks the customer is wrong",
          "She believes the warehouse made a mistake",
          "She wants to solve the problem before deciding who is responsible",
          "She wants to stop the conversation"
        ],
        "answer": 2,
        "explanation": "She moves straight to replacing the goods and dealing with the carrier later."
      },
      {
        "id": "LQ-TDG-3",
        "prompt": "Why should the customer keep the damaged cartons?",
        "options": [
          "They must be returned to the factory",
          "The carrier may want to inspect them",
          "They will be recycled for credit",
          "They show the correct size"
        ],
        "answer": 1,
        "explanation": "Priya says to keep them in case the carrier wants to inspect them."
      }
    ]
  },
  {
    "id": "trade-missing-docs-au",
    "title": "貨代留言：出貨文件還缺什麼",
    "accent": "澳洲英語",
    "audio": "audio/lesson-trade-missing-docs-au.mp3",
    "transcript": "Hi Linda, it's Craig from Southern Cross Freight, calling about your shipment to Brisbane. We're ready to book the container, but we're still missing two things: a signed commercial invoice and the packing list. Without them we can't lodge the paperwork, and the cargo could be held up at the port. The supplier says the invoice is on its way, but I haven't seen the packing list at all. If you can chase both before Wednesday midday, we should still make Thursday's sailing. Give me a call back on the office line when you've got a moment. Cheers.",
    "transcriptZh": "嗨 Linda，我是 Southern Cross Freight 的 Craig，打來談你寄往布里斯本的貨。我們已準備好訂貨櫃，但還缺兩樣東西：簽署過的商業發票和裝箱單。沒有這兩份，我們無法送件報關，貨可能會在港口被耽擱。供應商說發票已經在路上，但裝箱單我完全沒看到。如果你能在星期三中午前把兩份都催來，我們還趕得上星期四的船。有空請撥辦公室專線回電給我。謝啦。",
    "summary": "貨代 Craig 留言：貨櫃可訂艙，但還缺簽署的商業發票與裝箱單，沒有文件無法報關。發票據說在途，裝箱單完全沒收到。星期三中午前補齊，就趕得上星期四的船。",
    "phrases": [
      [
        "commercial invoice",
        "商業發票"
      ],
      [
        "packing list",
        "裝箱單"
      ],
      [
        "held up",
        "被耽擱"
      ],
      [
        "sailing",
        "船期／開船班次"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TMD-1",
        "prompt": "Why is Craig calling?",
        "options": [
          "The container is damaged",
          "Some shipping documents are missing",
          "The price has gone up",
          "The ship has been cancelled"
        ],
        "answer": 1,
        "explanation": "He says they are still missing a signed commercial invoice and the packing list."
      },
      {
        "id": "LQ-TMD-2",
        "prompt": "Which document has Craig not seen at all?",
        "options": [
          "The packing list",
          "The commercial invoice",
          "The booking form",
          "The delivery order"
        ],
        "answer": 0,
        "explanation": "The invoice is on its way, but he has not seen the packing list at all."
      },
      {
        "id": "LQ-TMD-3",
        "prompt": "What will happen if both documents arrive before Wednesday midday?",
        "options": [
          "The shipment will go by air",
          "The cargo will be inspected twice",
          "The price will be reduced",
          "The shipment can still leave on Thursday"
        ],
        "answer": 3,
        "explanation": "Craig says they should still make Thursday's sailing."
      }
    ]
  },
  {
    "id": "trade-moq-leadtime-au",
    "title": "最小訂購量與交期",
    "accent": "澳洲英語",
    "audio": "audio/lesson-trade-moq-leadtime-au.mp3",
    "transcript": "Man: G'day Sarah. Thanks for the catalogue. What's the minimum order on the grey woven fabric?\nWoman: Our usual minimum is three hundred metres per colour, but for a first order we can do two hundred.\nMan: That helps. We'd probably start with two colours. How long would the lead time be?\nWoman: About five weeks from the deposit. If you can wait until after the holiday period, it's closer to four.\nMan: Five is fine, as long as it's before the end of next month.\nWoman: Then I'd confirm the order by the fifteenth to be safe.\nMan: Okay. I'll talk to my director today and email you tomorrow.\nWoman: Great. I'll hold the production slot until then.",
    "transcriptZh": "男：嗨 Sarah，謝謝你的型錄。灰色梭織布的最小訂購量是多少？\n女：我們一般是每色三百公尺，不過首次訂單可以做兩百公尺。\n男：這樣就好辦了。我們大概會先下兩個顏色。交期大概多久？\n女：從付訂金起算大約五週。如果你可以等到假期過後，會接近四週。\n男：五週可以，只要在下個月底前就好。\n女：那我建議你十五日前確認訂單，比較保險。\n男：好。我今天和主管談，明天寄信給你。\n女：太好了。我會保留生產排程到那時候。",
    "summary": "客戶詢問灰色梭織布的最小訂購量與交期。一般每色三百公尺，首次訂單可降到兩百公尺；交期約五週，假期後約四週。客戶要在十五日前確認，今天先與主管討論，明天回信，賣方保留生產排程。",
    "phrases": [
      [
        "minimum order",
        "最小訂購量"
      ],
      [
        "lead time",
        "交期／前置時間"
      ],
      [
        "per colour",
        "每個顏色"
      ],
      [
        "production slot",
        "生產排程時段"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TML-1",
        "prompt": "What is the man mainly asking about?",
        "options": [
          "The shipping route and the freight rate",
          "The payment method and the deposit",
          "The minimum order quantity and the lead time",
          "The colour range and the fabric weight"
        ],
        "answer": 2,
        "explanation": "He asks about the minimum order and then about the lead time."
      },
      {
        "id": "LQ-TML-2",
        "prompt": "What does the woman offer for a first order?",
        "options": [
          "A lower minimum quantity",
          "A free sample roll",
          "A shorter lead time",
          "A discount on shipping"
        ],
        "answer": 0,
        "explanation": "The usual minimum is three hundred metres per colour, but for a first order it can be two hundred."
      },
      {
        "id": "LQ-TML-3",
        "prompt": "What will the man do next?",
        "options": [
          "Pay the deposit today",
          "Talk to his director and send an email",
          "Visit the factory",
          "Order a third colour"
        ],
        "answer": 1,
        "explanation": "He says he will talk to his director today and email her tomorrow."
      }
    ]
  },
  {
    "id": "trade-fair-booth-au",
    "title": "展覽會場：攤位與樣品規則",
    "accent": "澳洲英語",
    "audio": "audio/lesson-trade-fair-booth-au.mp3",
    "transcript": "Good morning, exhibitors, and welcome to the Hawthorn Trade Fair. A few quick reminders about your booths. Set-up is open until six this evening, and all displays must be finished by eight tomorrow morning, when the doors open to buyers. Samples may be handed out, but please keep full-size products inside your booth, as the walkways must stay clear. Orders can be taken at your stand, though payments must go through the main office. And if you need extra power points, the technical desk near the east entrance can help. Thanks, everyone, and good luck.",
    "transcriptZh": "各位參展商早安，歡迎來到 Hawthorn 貿易展。有幾件關於攤位的提醒。佈置開放到今晚六點，所有展示必須在明早八點完成，那時會開放給買家入場。樣品可以發送，但請把全尺寸商品放在攤位內，因為走道必須保持暢通。訂單可以在攤位上接，但付款必須透過主辦公室。如果需要額外插座，東側入口附近的技術服務台可以協助。謝謝大家，祝順利。",
    "summary": "展覽場內廣播給參展商：佈置到今晚六點，明早八點前完成。樣品可發送，但全尺寸商品要放在攤位內以保持走道暢通；攤位上可接單，付款要走主辦公室；需要插座找東側入口的技術台。",
    "phrases": [
      [
        "exhibitor",
        "參展商"
      ],
      [
        "set-up",
        "佈置／架設"
      ],
      [
        "walkway",
        "走道"
      ],
      [
        "power point",
        "電源插座"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TFB-1",
        "prompt": "Who is the announcement for?",
        "options": [
          "Buyers visiting the fair",
          "Delivery drivers",
          "Technical staff",
          "People who are showing products at a fair"
        ],
        "answer": 3,
        "explanation": "The speaker addresses exhibitors and talks about their booths."
      },
      {
        "id": "LQ-TFB-2",
        "prompt": "What must be kept inside the booths?",
        "options": [
          "Samples",
          "Full-size products",
          "Order forms",
          "Power cables"
        ],
        "answer": 1,
        "explanation": "Samples may be handed out, but full-size products must stay inside the booth so the walkways stay clear."
      },
      {
        "id": "LQ-TFB-3",
        "prompt": "Where should payments be made?",
        "options": [
          "At the main office",
          "At each stand",
          "At the technical desk",
          "At the east entrance"
        ],
        "answer": 0,
        "explanation": "Orders can be taken at the stand, but payments must go through the main office."
      }
    ]
  },
  {
    "id": "trade-inspection-au",
    "title": "驗貨員回報抽檢結果",
    "accent": "澳洲英語",
    "audio": "audio/lesson-trade-inspection-au.mp3",
    "transcript": "Man: Morning Jess, I've finished the inspection of the cushion order. Want the short version?\nWoman: Please. How many did you check?\nMan: Two hundred pieces out of the three thousand, picked at random from different cartons.\nWoman: And what did you find?\nMan: Most are fine. Twelve had loose stitching on one seam, and a handful were a slightly different colour, but nothing the client would likely reject.\nWoman: Hmm. Twelve out of two hundred is a bit more than I'd like. Can the factory rework them?\nMan: They've agreed to re-stitch every affected piece, though they want to wait until the rest of the order is packed. I'd suggest we re-check before we release the goods.\nWoman: Agreed. Tell them to hold the shipment until you've done that.",
    "transcriptZh": "男：早安 Jess，抱枕訂單我驗完了。要聽簡短版嗎？\n女：好，你抽查了多少？\n男：三千個裡抽兩百個，從不同箱子隨機挑的。\n女：發現什麼？\n男：大多數沒問題。有十二個其中一條縫線鬆了，還有少數顏色略有差異，但客戶應該不至於退貨。\n女：嗯。兩百個裡有十二個，比我想要的多一點。工廠可以重工嗎？\n男：他們同意把所有受影響的重新縫過，不過想等其他貨都包裝完再做。我建議我們放貨前再複查一次。\n女：同意。告訴他們等你複查完再出貨。",
    "summary": "驗貨員從三千個抱枕中隨機抽查兩百個：大多正常，十二個縫線鬆脫，少數顏色略有差異。工廠同意重新縫製，驗貨員建議放行前再複查，主管要求工廠在複查完成前暫停出貨。",
    "phrases": [
      [
        "inspection",
        "驗貨"
      ],
      [
        "at random",
        "隨機"
      ],
      [
        "loose stitching",
        "縫線鬆脫"
      ],
      [
        "rework",
        "重工／返修"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TIN-1",
        "prompt": "What is the man reporting?",
        "options": [
          "A delay at the port",
          "A change in the order quantity",
          "The results of checking a sample of an order",
          "A complaint from the client"
        ],
        "answer": 2,
        "explanation": "He has finished the inspection of the cushion order and describes what he found."
      },
      {
        "id": "LQ-TIN-2",
        "prompt": "What was the main problem he found?",
        "options": [
          "Loose stitching on some pieces",
          "Wrong colours on most pieces",
          "Missing cartons",
          "Damaged labels"
        ],
        "answer": 0,
        "explanation": "Twelve pieces had loose stitching; only a handful had a slightly different colour."
      },
      {
        "id": "LQ-TIN-3",
        "prompt": "What does the woman want the factory to do?",
        "options": [
          "Ship at once to save time",
          "Hold the shipment until a re-check is done",
          "Replace the whole order",
          "Lower the price"
        ],
        "answer": 1,
        "explanation": "She tells him to have the factory hold the shipment until he has re-checked."
      }
    ]
  },
  {
    "id": "trade-supplier-requirements-us",
    "title": "採購主管說明本季對供應商的要求",
    "accent": "美式英語",
    "audio": "audio/lesson-trade-supplier-requirements-us.mp3",
    "transcript": "Good afternoon, team. Before we start the quarter, I want to be clear about what we expect from our suppliers. First, every purchase order must be acknowledged in writing within two business days. Second, any change to a delivery date has to be reported as soon as it is known, not on the day the shipment is due. Third, we will review each supplier's on-time record every month, and anyone who misses the mark will be asked for a written plan. Finally, please send all price changes to me, not to individual buyers, so we can compare offers fairly.",
    "transcriptZh": "各位午安。新季度開始前，我想把我們對供應商的期待講清楚。第一，每張採購單都必須在兩個工作天內書面確認。第二，任何交期變動只要一知道就要通報，而不是等到出貨當天。第三，我們每個月會檢視每家供應商的準時紀錄，沒達標的要提出書面改善計畫。最後，請把所有價格變動都送給我，不要只給個別採購，這樣我們才能公平比較報價。",
    "summary": "採購主管說明本季要求：採購單兩個工作天內書面確認；交期變動知道就要通報；每月檢視準時紀錄，未達標者要交書面改善計畫；價格變動統一交給主管，方便公平比較。",
    "phrases": [
      [
        "acknowledge in writing",
        "書面確認收到"
      ],
      [
        "business days",
        "工作天"
      ],
      [
        "on-time record",
        "準時交貨紀錄"
      ],
      [
        "compare offers",
        "比較報價"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TSR-1",
        "prompt": "What is the speaker mainly doing?",
        "options": [
          "Announcing a new supplier",
          "Explaining what the company expects from suppliers",
          "Reviewing last quarter's sales",
          "Training new buyers"
        ],
        "answer": 1,
        "explanation": "She says she wants to be clear about what the company expects from its suppliers."
      },
      {
        "id": "LQ-TSR-2",
        "prompt": "When should a change to a delivery date be reported?",
        "options": [
          "As soon as it is known",
          "On the day of shipment",
          "Within two business days of the order",
          "At the monthly review"
        ],
        "answer": 0,
        "explanation": "Changes must be reported as soon as they are known, not on the day the shipment is due."
      },
      {
        "id": "LQ-TSR-3",
        "prompt": "What will suppliers who miss the on-time target be asked to do?",
        "options": [
          "Pay a fine",
          "Lower their prices",
          "Provide a written plan",
          "Attend a meeting every week"
        ],
        "answer": 2,
        "explanation": "Anyone who misses the mark will be asked for a written plan."
      }
    ]
  },
  {
    "id": "trade-early-shipment-us",
    "title": "客戶要求提早出貨",
    "accent": "美式英語",
    "audio": "audio/lesson-trade-early-shipment-us.mp3",
    "transcript": "Woman: Hi Marcus, it's Elena at Brightline. Our promotion has been moved up, so could you ship our order a week earlier?\nMan: A week earlier? That's tight. The goods are finished, but they're still waiting for the final inspection.\nWoman: How long does the inspection take?\nMan: Usually a day, but our inspector isn't back until Thursday.\nWoman: What if we paid for air freight on part of the order?\nMan: That could work. I'd send the best-selling items by air and the rest by sea, as planned.\nWoman: Good idea. Can you send me a revised quote for the air portion?\nMan: I'll have it to you by tomorrow morning, and I'll book the inspection for Thursday afternoon.",
    "transcriptZh": "女：嗨 Marcus，我是 Brightline 的 Elena。我們的促銷提前了，你可以把我們的訂單提早一週出貨嗎？\n男：提早一週？很趕。貨已經做好了，但還在等最後檢驗。\n女：檢驗要多久？\n男：通常一天，但我們的驗貨員要到星期四才回來。\n女：如果我們付錢，讓一部分走空運呢？\n男：那可能行得通。我會把最暢銷的品項走空運，其餘照原定走海運。\n女：好主意。可以給我空運部分的修正報價嗎？\n男：明天早上前給你，我也會把檢驗排在星期四下午。",
    "summary": "客戶因促銷提前，要求提早一週出貨。貨已完成但尚未最後檢驗，驗貨員星期四才回。雙方同意最暢銷品項走空運、其餘走海運；賣方明早給空運部分的修正報價，並安排星期四下午檢驗。",
    "phrases": [
      [
        "move up",
        "提前"
      ],
      [
        "air freight",
        "空運運費"
      ],
      [
        "by sea",
        "走海運"
      ],
      [
        "revised quote",
        "修正報價"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TES-1",
        "prompt": "What does Elena ask Marcus to do?",
        "options": [
          "Cancel her order",
          "Lower the price",
          "Change the delivery address",
          "Ship her order earlier than planned"
        ],
        "answer": 3,
        "explanation": "She asks him to ship the order a week earlier because her promotion has been moved up."
      },
      {
        "id": "LQ-TES-2",
        "prompt": "Why can't the goods be shipped right away?",
        "options": [
          "They have not been produced",
          "They have not had the final inspection",
          "They are being repacked",
          "They are waiting for payment"
        ],
        "answer": 1,
        "explanation": "The goods are finished but still waiting for the final inspection."
      },
      {
        "id": "LQ-TES-3",
        "prompt": "What do the speakers agree to do?",
        "options": [
          "Send part of the order by air",
          "Send everything by air",
          "Delay the order by a week",
          "Skip the inspection"
        ],
        "answer": 0,
        "explanation": "Marcus will send the best-selling items by air and the rest by sea."
      }
    ]
  },
  {
    "id": "trade-warehouse-schedule-ca",
    "title": "倉庫收貨時段變更通知",
    "accent": "加拿大英語",
    "audio": "audio/lesson-trade-warehouse-schedule-ca.mp3",
    "transcript": "Attention, warehouse team. Starting Monday, we are changing the schedule for incoming deliveries. Trucks will now be unloaded between seven and eleven in the morning only, so the afternoon can be used for outgoing orders. Drivers who arrive after eleven will be asked to wait until the next morning, unless they have booked a late slot with the office. Please update your delivery notices, and let your regular carriers know this week. Forklift training for the new loading bay will take place on Friday at two. Thank you.",
    "transcriptZh": "倉庫團隊請注意。從星期一起，我們要調整進貨的時程。卡車現在只在早上七點到十一點之間卸貨，下午就可以用來處理出貨訂單。十一點後抵達的司機，除非已向辦公室預約晚間時段，否則請等到隔天早上。請更新您的送貨通知，並在本週告知固定合作的承運商。新裝卸區的堆高機訓練安排在星期五下午兩點。謝謝。",
    "summary": "倉庫通知：星期一起進貨卸貨只在早上七點到十一點，下午留給出貨。十一點後到的司機要等隔天，除非預約了晚間時段。請更新送貨通知並告知承運商；星期五兩點有新裝卸區的堆高機訓練。",
    "phrases": [
      [
        "incoming deliveries",
        "進貨／到貨"
      ],
      [
        "unloaded",
        "卸貨"
      ],
      [
        "carrier",
        "承運商"
      ],
      [
        "loading bay",
        "裝卸區"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TWS-1",
        "prompt": "What is changing on Monday?",
        "options": [
          "When incoming trucks are unloaded",
          "How many staff work in the morning",
          "Where orders are packed",
          "Who drives the forklifts"
        ],
        "answer": 0,
        "explanation": "Trucks will now be unloaded between seven and eleven in the morning only."
      },
      {
        "id": "LQ-TWS-2",
        "prompt": "What will happen to drivers who arrive after eleven without a booking?",
        "options": [
          "They will be unloaded in the afternoon",
          "They will be sent to another warehouse",
          "They will pay a late fee",
          "They will have to wait until the next morning"
        ],
        "answer": 3,
        "explanation": "They will be asked to wait until the next morning unless they have booked a late slot."
      },
      {
        "id": "LQ-TWS-3",
        "prompt": "What are staff asked to do this week?",
        "options": [
          "Attend forklift training today",
          "Book late slots for every driver",
          "Tell their regular carriers about the new times",
          "Move the loading bay"
        ],
        "answer": 2,
        "explanation": "The speaker asks staff to update delivery notices and let regular carriers know this week."
      }
    ]
  },
  {
    "id": "trade-new-supplier-call-ca",
    "title": "新供應商初次電話介紹",
    "accent": "加拿大英語",
    "audio": "audio/lesson-trade-new-supplier-call-ca.mp3",
    "transcript": "Man: Hello, is this Rachel Wong? It's Daniel Cho from Maple Ridge Packaging. Ms. Singh suggested I give you a call.\nWoman: Oh yes, Daniel. She mentioned you. What do you make?\nMan: We make corrugated boxes and custom inserts for furniture and home décor. Most of our customers order between five and ten thousand pieces at a time.\nWoman: Our volumes are smaller than that, around two thousand per order. Would that still work?\nMan: We can look at it. The price per box would be a bit higher, but I'd rather earn your business than turn it away.\nWoman: Fair enough. Could you send a price list and a few sample boxes?\nMan: Absolutely. If you tell me the sizes, I'll have samples made and shipped next week.\nWoman: I'll email you the dimensions this afternoon.",
    "transcriptZh": "男：您好，請問是 Rachel Wong 嗎？我是 Maple Ridge Packaging 的 Daniel Cho。Singh 女士建議我打給您。\n女：喔對，Daniel，她提過你。你們做什麼的？\n男：我們做瓦楞紙箱和客製內襯，用在家具和居家裝飾品。大部分客戶一次訂五千到一萬個。\n女：我們的量比那少，每次大約兩千個。這樣還可以嗎？\n男：可以研究看看。每個紙箱的單價會稍微高一點，但我寧可爭取您的生意，也不想把它推掉。\n女：有道理。你可以寄價目表和幾個樣品箱給我嗎？\n男：當然。您告訴我尺寸，我會讓人做好樣品，下週寄出。\n女：我今天下午會把尺寸用郵件寄給你。",
    "summary": "新供應商 Daniel 打電話自我介紹，生產家具與家飾用的瓦楞紙箱和內襯。客戶 Rachel 每次只訂約兩千個，比他一般客戶的量少；Daniel 說單價會稍高但願意談。雙方同意寄價目表和樣品，Rachel 今天下午先寄尺寸。",
    "phrases": [
      [
        "corrugated box",
        "瓦楞紙箱"
      ],
      [
        "custom insert",
        "客製內襯"
      ],
      [
        "volume",
        "訂購量"
      ],
      [
        "price list",
        "價目表"
      ]
    ],
    "questions": [
      {
        "id": "LQ-TNS-1",
        "prompt": "Why is Daniel calling?",
        "options": [
          "To complain about a late payment",
          "To confirm an existing order",
          "To introduce his company to a possible customer",
          "To ask for a refund"
        ],
        "answer": 2,
        "explanation": "Daniel introduces his company after Ms. Singh suggested he call Rachel."
      },
      {
        "id": "LQ-TNS-2",
        "prompt": "What could be a problem for the two companies?",
        "options": [
          "Rachel needs a faster delivery time",
          "Rachel's orders are smaller than Daniel's usual orders",
          "Daniel does not make boxes",
          "Rachel wants a lower quality"
        ],
        "answer": 1,
        "explanation": "Most of Daniel's customers order five to ten thousand pieces, while Rachel orders about two thousand."
      },
      {
        "id": "LQ-TNS-3",
        "prompt": "What will Rachel do this afternoon?",
        "options": [
          "Send the box sizes by email",
          "Visit the factory",
          "Place an order",
          "Pay for the samples"
        ],
        "answer": 0,
        "explanation": "She says she will email Daniel the dimensions this afternoon."
      }
    ]
  }
];
