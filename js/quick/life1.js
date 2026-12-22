(window.QUICK ||= []).push(`
# eat|At the Restaurant|餐廳吃飯|life
resto finn:服務生 h|入座|Good evening! Do you have a reservation?|晚安！請問有訂位嗎？
Yes, a table for two, under Lee.|有，兩位，姓李。|Right this way, please.|這邊請。
No, but I have a very sad face.|沒有，但我有一張很可憐的臉。|Oh dear. Follow me.|天啊，跟我來。
resto finn:服務生 n|點餐|Are you ready to order?|可以點餐了嗎？
Not yet. What do you recommend?|還沒，你推薦什麼？|The grilled fish is excellent.|烤魚非常棒。
Yes. One of everything, and a nap.|好了，每樣來一份，再加一個午覺。|We're out of naps.|午覺賣完了。
resto finn:服務生 n|幾分熟|How would you like your steak?|牛排要幾分熟？
Medium, please.|五分熟，謝謝。|And would you like fries?|要搭配薯條嗎？
On a plate, if possible.|可以的話，放在盤子上。|I walked into that one.|我自己討的。
resto finn:服務生 w|送錯餐|Here's your seafood pasta. Enjoy!|這是您的海鮮義大利麵，請慢用！
Excuse me, I ordered the mushroom one.|不好意思，我點的是蘑菇的。|I'm so sorry! I'll change it.|非常抱歉！我幫您換。
These are the fishiest mushrooms ever.|這是我吃過最腥的蘑菇。|Oh! Wrong table!|喔！送錯桌了！
resto gus:老闆 w|湯裡有頭髮|Is everything all right with the soup?|湯還可以嗎？
I'm afraid there's a hair in it.|恐怕裡面有根頭髮。|I'll bring a new one right away.|我馬上換一碗新的。
It needs a haircut.|它該剪頭髮了。|How embarrassing. It's mine.|好丟臉，是我的。
resto finn:服務生 h|吃不完|Are you still working on that?|您還在用餐嗎？
I'm full. Could I get a box, please?|我飽了，可以給我打包盒嗎？|Of course. One moment.|當然，請稍等。
I'm not eating it. I'm fighting it.|我不是在吃，我是在跟它搏鬥。|The noodles are winning.|麵條快贏了。
resto finn:服務生 n|結帳|Would you like anything else?|還需要什麼嗎？
Just the bill, please. Can I pay by card?|結帳就好，可以刷卡嗎？|Yes, card is fine.|可以刷卡。
Could I get someone else's bill?|可以給我別人的帳單嗎？|Only if they agree.|要對方同意才行。
resto tara:朋友 n|食物過敏|Try this! It's to die for.|吃吃看！好吃到爆。
Does it have nuts? I'm allergic.|裡面有堅果嗎？我過敏。|Yes! Don't touch it!|有！別碰！
"To die for" is what I'm afraid of.|我怕的就是「吃了會死」。|Good point. Have some rice.|有道理，吃點白飯吧。
resto rose:隔壁桌客人 h|隔壁桌搭話|Excuse me, what are you having? It smells great.|不好意思，你吃的是什麼？好香。
It's the beef noodles. I highly recommend it.|是牛肉麵，我強力推薦。|I'll order that, then!|那我點這個！
It's mine. Look away.|是我的，別看。|I only wanted the name!|我只是想知道名字！
resto gus:老闆 h|熟客|The usual, my friend?|老樣子嗎，朋友？
Yes, please. You know me too well.|對，謝謝，你太了解我了。|Extra chilli, coming up!|加辣，馬上來！
Surprise me. Give me the usual.|給我驚喜，來份老樣子。|That's not a surprise.|這不算驚喜。
# brew|At the Café|咖啡店|life
cafe finn:咖啡師 h|點咖啡|Hi! What can I get for you?|嗨！要點什麼？
A large latte with oat milk, please.|大杯燕麥奶拿鐵，謝謝。|Hot or iced?|熱的還是冰的？
Something that tastes like Friday.|來杯有星期五味道的。|One iced latte, extra joy.|一杯冰拿鐵，加倍快樂。
cafe finn:咖啡師 n|內用外帶|For here or to go?|內用還是外帶？
To go, please. I'm in a hurry.|外帶，謝謝，我趕時間。|It'll be two minutes.|兩分鐘就好。
Both. I'll drink half here.|都要，我在這裡喝一半。|I'll give you a lid.|我給你一個杯蓋。
cafe finn:咖啡師 n|名字拼錯|Coffee for... "Brain"?|「Brain」（大腦）的咖啡？
That's me. It's Brian, but never mind.|是我，是 Brian，不過沒關係。|Sorry! Enjoy, Brian.|抱歉！請慢用，Brian。
Finally, somebody noticed.|終於有人注意到了。|Your coffee, Professor.|教授，您的咖啡。
cafe sam:客人 n|借座位|Is anyone sitting here?|這裡有人坐嗎？
No, go ahead. It's free.|沒有，請坐，是空的。|Thanks. It's packed today.|謝謝，今天好擠。
Only my imaginary friend.|只有我的幻想朋友。|Tell him to move over.|叫他坐過去一點。
cafe emma:客人 h|幫忙顧東西|Could you watch my bag for a minute?|可以幫我看一下包包嗎？
Sure. I'll be here for a while.|好，我還會待一陣子。|Thanks a million!|太感謝了！
I'll guard it with my life.|我會用生命守護它。|It's only got a banana in it.|裡面只有一根香蕉。
cafe finn:咖啡師 w|做錯飲料|Oh no, I gave you a hot one, didn't I?|糟糕，我給你熱的，對吧？
Yes, but don't worry. I'll keep it.|對，不過沒關係，我喝這個。|You're so nice. Have a cookie.|你人真好，送你一塊餅乾。
It'll be cold by winter.|到冬天它就冷了。|I'll make a new one now!|我現在就重做！
cafe finn:咖啡師 h|集點卡|Do you have a loyalty card?|你有集點卡嗎？
No, but I'd like one. How does it work?|沒有，但想辦一張，怎麼集？|Buy nine, get one free.|買九送一。
I'm loyal in my heart.|我的忠誠放在心裡。|The heart gets no free coffee.|放心裡可沒有免費咖啡。
cafe leo:朋友 w|咖啡店太吵|I can't hear myself think in here!|這裡吵到我無法思考！
Shall we find somewhere quieter?|我們找個安靜點的地方？|Yes, please. Follow me.|好，跟我來。
What? You drink in here?|什麼？你在這裡喝酒？|THINK! I said THINK!|思考！我說思考！
cafe emma:店員 h|推薦甜點|Can I tempt you with some cheesecake?|要不要來點起司蛋糕？
Go on, then. Just a small slice.|好吧，一小片就好。|Good choice. It's fresh.|選得好，剛做的。
You had me at "cheese."|你一說「起司」我就投降了。|I'll cut you a big one.|我切大塊的給你。
cafe finn:咖啡師 n|打烊了|We're closing in five minutes.|我們五分鐘後打烊。
Okay, I'll pack up. Thanks for today.|好，我收拾一下，今天謝謝。|See you tomorrow!|明天見！
I live here. Didn't they tell you?|我住這裡，他們沒告訴你嗎？|Rent is due, then.|那該繳房租了。
# market|At the Supermarket|超市購物|life
shop maya:店員 n|找商品|Are you finding everything okay?|東西都找得到嗎？
Actually, where can I find the eggs?|其實，雞蛋在哪裡？|Aisle five, next to the milk.|第五走道，牛奶旁邊。
I came for eggs. I have eleven candles.|我是來買蛋的，結果拿了十一根蠟燭。|The eggs are in aisle five.|雞蛋在第五走道。
shop sam:收銀員 n|要袋子嗎|Do you need a bag today?|今天需要袋子嗎？
No, thanks. I brought my own.|不用，謝謝，我自己有帶。|Great. The planet says thanks.|很好，地球感謝你。
No. I'll carry it all in one trip.|不用，我一趟全部抱走。|There are twenty cans.|有二十罐耶。
shop hank:客人 a|有人插隊|Hey, I just have one thing. Can I go first?|嘿，我只有一樣，可以先結嗎？
Sure, go ahead. I'm not in a hurry.|好，請，我不趕時間。|Thanks! You're all right.|謝啦！你人不錯。
I've been in this line since childhood.|我從小就在這裡排隊了。|Okay, okay. I'll wait.|好啦好啦，我等。
shop sam:收銀員 s|價格不對|That comes to forty-two dollars.|總共四十二美元。
I think this was on sale. Could you check?|這個好像有特價，可以查一下嗎？|You're right. It's thirty-five.|你說得對，是三十五。
For one onion?|一顆洋蔥？|And everything under it.|還有底下的所有東西。
shop maya:試吃人員 h|試吃|Would you like to try our new cheese?|要試吃我們的新起司嗎？
Yes, please. Mmm, it's really creamy.|好，嗯，口感很滑順。|It's on aisle two.|在第二走道。
I've tried it six times. I'm still not sure.|我試了六次，還是不確定。|Sir, that's my whole tray.|客人，那是我的整盤。
shop rose:老太太 w|拿不到高處|Excuse me, could you reach that jar for me?|不好意思，可以幫我拿那個罐子嗎？
Of course. Is it this one?|當然，是這個嗎？|Yes, thank you, dear.|對，謝謝你，親愛的。
Let's both jump.|我們一起跳吧。|I'm eighty-one!|我八十一歲了！
shop tara:朋友 n|餓著逛超市|Why is your cart full of chips?|你的推車怎麼都是洋芋片？
I shouldn't shop when I'm hungry.|我不該餓著肚子買東西。|Put half of them back.|放一半回去。
They're vegetables. They're potatoes.|它們是蔬菜，是馬鈴薯。|I can't argue with that.|我無法反駁。
shop sam:收銀員 n|信用卡被拒|I'm sorry, your card was declined.|抱歉，您的卡被拒絕了。
That's odd. Let me try another one.|奇怪，我試另一張。|That one worked. All set.|這張可以，好了。
It's shy around strangers.|它在陌生人面前很害羞。|Do you have any cash?|您有現金嗎？
shop gus:攤販 h|挑水果|Sweet mangoes! Do you want to try one?|好甜的芒果！要試一個嗎？
How do I know if it's ripe?|怎麼知道熟了沒？|Press it gently. It should be soft.|輕輕按，要軟軟的。
Does it know karate?|它會空手道嗎？|It's a mango, my friend.|這是芒果，朋友。
shop maya:店員 w|小孩哭鬧|Is this little boy with you?|這個小男孩是跟你來的嗎？
No. Let's help him find his mum.|不是，我們幫他找媽媽吧。|I'll make an announcement.|我去廣播。
No, but he has my snacks.|不是，但他拿著我的零食。|He's sharing. How sweet.|他在分享耶，好可愛。
# clothes|Buying Clothes|買衣服|life
shop nina:店員 h|只是看看|Hello! Can I help you find anything?|你好！要幫忙找什麼嗎？
I'm just browsing, thanks.|我只是看看，謝謝。|Take your time. I'm right here.|慢慢看，我就在這。
Yes. My lost youth.|有，我失去的青春。|Second floor, next to the hats.|二樓，帽子旁邊。
shop nina:店員 n|試穿|How does it fit?|合身嗎？
It's a bit tight. Do you have a larger size?|有點緊，有大一號的嗎？|I'll go and check.|我去查查。
I'm in, but I can't get out.|我穿進去了，但脫不下來。|Stay calm. I'll get scissors.|別緊張，我去拿剪刀。
shop tara:朋友 n|給朋友意見|Be honest. Does this look good on me?|老實說，我穿這件好看嗎？
I like the blue one better. It suits you.|我比較喜歡藍色的，很適合你。|Blue it is!|那就藍色！
You look like a very happy sofa.|你看起來像一張很開心的沙發。|I'm buying it anyway.|我還是要買。
shop nina:店員 n|問折扣|This one is brand new this season.|這件是本季新品。
It's lovely. Will it go on sale soon?|很漂亮，最近會打折嗎？|Next week, but I didn't say that.|下星期，但我沒說過。
The price is wearing me out.|這價格讓我好累。|We take cards, too.|我們也可以刷卡。
shop nina:店員 h|找試衣間|Would you like to try those on?|要試穿嗎？
Yes, please. Where's the fitting room?|好，試衣間在哪裡？|Straight ahead, on the right.|直走，右手邊。
All nineteen? Yes.|十九件嗎？對。|I'll bring you some water.|我幫你準備一些水。
shop leo:朋友 w|買鞋|My feet hurt, but these shoes are so cool.|我的腳好痛，但這雙鞋好酷。
Don't buy them. You'll never wear them.|別買，你不會穿的。|You're right. Comfort first.|你說得對，舒服最重要。
Just don't walk. Ever.|只要永遠不走路就好。|I'll need a skateboard, too.|那我還需要滑板。
shop nina:店員 n|褲子太長|The trousers are a little long on you.|這條褲子你穿有點長。
Can you shorten them for me?|可以幫我改短嗎？|Sure. They'll be ready on Friday.|可以，星期五會好。
I'll grow into them.|我會長高的。|How old are you?|你幾歲了？
shop rose:媽媽 h|跟媽媽逛街|Try this! You can never have too many sweaters.|試試這件！毛衣永遠不嫌多。
Mum, I have twelve already!|媽，我已經有十二件了！|Then you need a new closet.|那你需要新衣櫃。
It's thirty-five degrees outside!|外面三十五度耶！|It's cold on the bus.|公車上冷。
shop nina:店員 n|禮物包裝|Is this a gift for someone?|這是要送人的嗎？
Yes. Could you wrap it, please?|對，可以幫我包裝嗎？|Of course. Red or gold paper?|當然，紅色還是金色紙？
Yes, for me, from me.|對，我送給我自己。|Would you like a card, too?|要附卡片嗎？
shop zoe:路人 a|搶最後一件|Excuse me, I saw it first!|不好意思，是我先看到的！
Oh, sorry. You can have it.|喔抱歉，給你吧。|Really? That's so sweet of you.|真的？你人真好。
We could each wear one arm.|我們可以一人穿一隻袖子。|Ha! Okay, you take it.|哈！好吧，給你。
# refund|Returns and Complaints|退貨與客訴|life
shop maya:店員 n|想退貨|What seems to be the problem?|有什麼問題嗎？
I'd like to return this. Here's my receipt.|我想退這個，這是收據。|No problem. Cash or card?|沒問題，退現金還是刷卡？
It looked at me funny.|它用奇怪的眼神看我。|It's a toaster.|它是烤麵包機。
shop maya:店員 n|沒有收據|I can't give you a refund without a receipt.|沒有收據不能退款。
Could I exchange it for another size?|那可以換尺寸嗎？|Yes, that's fine.|可以，沒問題。
My dog ate it. I can bring the dog.|被我的狗吃了，我可以把狗帶來。|Please don't bring the dog.|請不要帶狗來。
shop sam:店員 w|買到壞的|Did it work when you opened it?|打開時能用嗎？
No, it's been broken since day one.|不能，第一天就是壞的。|I'm sorry. I'll get you a new one.|很抱歉，我換新的給您。
It worked great, until I used it.|很好用，直到我用了它。|How did you use it?|您是怎麼用的？
living felix:客服 n|包裹沒到|It says your package was delivered.|系統顯示您的包裹已送達。
I never got it. Could you look into it?|我沒收到，可以幫我查嗎？|Yes. Give me two days.|可以，給我兩天。
Then somebody has very nice socks now.|那現在有人穿著很棒的襪子。|We'll send you new ones.|我們會補寄給您。
hotel crane:旅館櫃檯 n|房間太吵|How was your first night?|第一晚睡得如何？
The room was noisy. Could I change rooms?|房間很吵，可以換房嗎？|Yes, I have a quiet one upstairs.|可以，樓上有安靜的。
I sang along with the pipes.|我跟著水管合唱。|They're known for their voice.|它們以歌喉聞名。
living brown:電信客服 n|帳單有問題|How can I help you today?|今天能為您做什麼？
I was charged twice this month.|我這個月被重複收費。|I see it. I'll refund you now.|我看到了，馬上退款。
Your bill made me cry on the bus.|你們的帳單害我在公車上哭。|Which bus? I'm joking. Let me look.|哪一班？開玩笑的，我看看。
resto gus:老闆 w|食物沒熟|Is something wrong with the chicken?|雞肉有什麼問題嗎？
I'm afraid it's still pink inside.|恐怕裡面還是粉紅色的。|Don't eat it! I'll replace it.|別吃！我幫您換。
It just said hello to me.|它剛剛跟我打招呼。|Back to the oven it goes!|送回烤箱去！
shop maya:店員 h|意見調查|How was your shopping experience?|您的購物體驗如何？
Great. Your staff were very helpful.|很好，你們的員工很熱心。|That's so nice to hear!|真高興聽到您這麼說！
I got lost and made three friends.|我迷路了，還交到三個朋友。|That's five stars, then?|那就是五顆星囉？
shop hank:店長 a|找經理|You asked for the manager?|您要找經理？
Yes. I'd like to praise one of your staff.|對，我想表揚你們一位員工。|Oh! That's a first.|喔！這還是頭一次。
I didn't think you'd really come.|我沒想到你真的會來。|Well, here I am.|嗯，我來了。
shop sam:店員 n|過期商品|Can I help you with that yogurt?|那瓶優格有什麼問題嗎？
It's past its date. You should remove it.|它過期了，你們該下架。|Thank you for telling me!|謝謝您告訴我！
It's older than my car.|它比我的車還老。|I'll take it away. Slowly.|我把它拿走，慢慢地。
# rent|Finding an Apartment|租房看屋|life
living carlos:房東 h|看房|So, what do you think of the place?|覺得這地方如何？
I like it. How much is the rent?|我喜歡，房租多少？|Eight hundred a month.|一個月八百。
It's cosy. I can touch every wall.|很溫馨，我摸得到每一面牆。|And the kitchen is under the bed.|廚房就在床底下。
living carlos:房東 n|問包含什麼|Any questions about the rent?|房租有什麼問題嗎？
Are water and electricity included?|含水電嗎？|Water, yes. Electricity, no.|含水，不含電。
Is the ghost included?|鬼也包含在內嗎？|The ghost pays half.|鬼會付一半。
living carlos:房東 n|可以養寵物嗎|Do you have any pets?|你有養寵物嗎？
I have a small cat. Is that allowed?|我有一隻小貓，可以嗎？|One cat is fine.|一隻貓可以。
Only a horse. He's very quiet.|只有一匹馬，很安靜。|Is he house-trained?|牠受過居家訓練嗎？
room hank:房東 a|漏水報修|What is it this time?|這次又怎麼了？
The ceiling is leaking. Could you send someone?|天花板漏水，可以派人來嗎？|I'll call the plumber now.|我現在打給水電工。
I have an indoor pool now.|我現在有室內泳池了。|That's extra.|那要加錢。
living carlos:房東 n|押金|The deposit is two months' rent.|押金是兩個月房租。
When do I get it back?|什麼時候可以拿回來？|Two weeks after you move out.|搬走後兩星期。
Do you accept hugs?|你收擁抱嗎？|Only bank transfers.|只收銀行轉帳。
street tara:朋友 h|搬家幫忙|I came to help! Where do I start?|我來幫忙了！從哪裡開始？
You're the best. Could you take the lamp?|你最棒了，可以拿檯燈嗎？|Easy. What about the piano?|簡單，那鋼琴呢？
Fourth floor. No lift. Good luck.|四樓，沒電梯，祝好運。|I just remembered I'm busy.|我突然想起我很忙。
living emma:樓下鄰居 n|認識新鄰居|Oh, are you the new neighbour?|喔，你是新鄰居嗎？
Yes, I just moved in. Nice to meet you!|對，我剛搬來，很高興認識你！|Knock if you need anything.|需要什麼就來敲門。
No, I'm a very confident burglar.|不是，我是很有自信的小偷。|Ha! The TV is on the left.|哈！電視在左邊。
living hank:房東 n|房租要漲|I'm raising the rent next year.|我明年要漲房租。
By how much? I've been a good tenant.|漲多少？我一直是好房客。|True. Just two percent, then.|確實，那就漲百分之二吧。
I'm lowering my standards, then.|那我只好降低我的標準。|So the heating is fine?|所以暖氣沒問題囉？
living max:室友 n|分攤家事|Who's cleaning the bathroom this week?|這星期誰打掃浴室？
You did it last week, so it's my turn.|你上週掃過，輪到我了。|You're a good roommate.|你真是好室友。
The rain. I left the window open.|雨水，我窗戶沒關。|That explains the frog.|難怪有青蛙。
living carlos:房東 h|簽租約|Ready to sign the lease?|準備簽租約了嗎？
I'd like to read it carefully first.|我想先仔細看過。|Smart. Take it home tonight.|明智，今晚帶回去看。
Does "forever" mean forever?|「永遠」是真的永遠嗎？|That's a typo. One year.|那是打錯字，是一年。
# next|Neighbours|鄰居|life
living hank:鄰居 a|太吵了|Do you know how late it is?|你知道現在多晚了嗎？
I'm so sorry. I'll turn it down.|非常抱歉，我把音量轉小。|Thank you. Good night.|謝謝，晚安。
Late enough to dance?|晚到可以跳舞了嗎？|Do not test me.|別考驗我。
living rose:鄰居 h|送點心|I baked too many cookies. Want some?|我餅乾烤太多了，要嗎？
Yes, please! That's so kind of you.|要！您真好。|Bring the plate back any time.|盤子隨時還我就好。
There's no such thing as too many.|沒有「太多」這回事。|You're my favourite neighbour.|你是我最喜歡的鄰居。
living maya:鄰居 w|借東西|Could I borrow a cup of sugar?|可以借我一杯糖嗎？
Sure, come in. What are you making?|好，進來吧，你要做什麼？|An apple pie. I'll save you a slice.|蘋果派，我留一片給你。
Is this a film from the fifties?|這是五〇年代的電影嗎？|I have a spare egg to trade.|我可以拿一顆蛋交換。
street joe:鄰居 n|停車位|Is this your car? It's in my spot.|這是你的車嗎？停在我的車位了。
Sorry! I'll move it right now.|抱歉！我現在就移。|No harm done.|沒關係。
It's just visiting.|它只是來作客。|Visiting hours are over.|會客時間結束了。
living hank:鄰居 n|垃圾分類|Did you put glass in the paper bin?|你把玻璃丟進紙類了嗎？
Oops, my mistake. I'll sort it out.|哎呀，是我的錯，我來分類。|Thanks. Green bin for glass.|謝謝，玻璃丟綠色桶。
It identified as paper.|它自認為是紙。|Move it, please.|請拿出來。
living emma:鄰居 h|幫忙澆花|I'm away next week. Could you water my plants?|我下星期不在，可以幫我澆花嗎？
Happy to. How often do they need it?|很樂意，多久澆一次？|Every two days. Thank you!|兩天一次，謝謝！
I've killed a plastic one before.|我連塑膠花都養死過。|I'll ask someone else.|我問別人好了。
living rose:鄰居 w|狗一直叫|Your dog barks all day when you're out.|你出門時，狗整天都在叫。
I had no idea. I'll find a dog sitter.|我完全不知道，我會找人照顧牠。|He's lonely, poor thing.|牠很寂寞，好可憐。
He's practising for the opera.|他在練歌劇。|He's a little flat.|他有點走音。
living sam:鄰居 s|被鎖在門外|I locked myself out in my pyjamas!|我穿著睡衣被鎖在門外了！
Come in and call a locksmith from here.|進來吧，從這裡打給鎖匠。|You're a lifesaver!|你真是救星！
Nice ducks. Very fashionable.|鴨子圖案不錯，很時髦。|Please let me in.|拜託讓我進去。
street ben:鄰居 h|社區活動|We're having a street party on Saturday. Coming?|星期六有社區派對，要來嗎？
I'd love to. What should I bring?|很想去，要帶什麼？|A salad, or just yourself.|沙拉，或人來就好。
Will there be free food? Then yes.|有免費食物嗎？有就去。|Honest. I like it.|很誠實，我喜歡。
living gus:樓上鄰居 n|拿到別人的信|I think I got your mail by mistake.|我好像誤收了你的信。
Oh, thanks for bringing it over!|喔，謝謝你拿過來！|It looks like a birthday card.|看起來像生日卡。
Keep the bills. Give me the card.|帳單你留著，卡片給我。|Nice try.|想得美。
# fixit|Things That Break|家裡壞東西|life
living joe:水電工 n|水管漏水|So, where's the leak?|哪裡漏水？
Under the sink. It started last night.|水槽下面，昨晚開始的。|I'll take a look.|我看一下。
Can you swim?|你會游泳嗎？|That bad, huh?|這麼嚴重啊？
living max:室友 s|自己修|You're going to fix it yourself?|你要自己修？
I watched a video. I think I can do it.|我看了影片，我覺得我可以。|I'll hold the light.|我來拿燈。
How hard can it be?|能有多難？|Famous last words.|這是有名的遺言。
living joe:水電工 n|問價錢|I can fix it today, no problem.|我今天可以修好，沒問題。
How much will it cost, roughly?|大概要多少錢？|About ninety dollars, with parts.|含零件大約九十美元。
Say the price slowly and gently.|請慢慢、溫柔地說出價格。|Niiinety... dollars.|九……十……美元。
living tara:朋友 w|沒熱水|Why is your hair full of soap?|你頭髮怎麼都是泡沫？
The hot water stopped. Can I use your shower?|熱水停了，可以借用你的浴室嗎？|Of course. Come on in.|當然，進來吧。
It's the new style.|這是新造型。|It's dripping on my shoes.|滴到我的鞋子了。
living hank:師傅 n|冷氣不冷|What's wrong with the air conditioner?|冷氣怎麼了？
It's running, but the air isn't cold.|有在運轉，但風不冷。|The filter is dirty. Easy.|濾網髒了，很簡單。
It breathes on me like a dog.|它像狗一樣對我哈氣。|Eww. Let's fix that.|噁，趕快修好它。
living max:室友 w|停電了|Did we forget to pay the bill?|我們忘了繳電費嗎？
No, the whole street is dark.|沒有，整條街都黑了。|I'll find the candles.|我去找蠟燭。
Let's tell ghost stories.|我們來講鬼故事吧。|I'm holding your arm.|我要抓著你的手臂。
living joe:傢俱工人 n|組裝傢俱|You have two screws left over.|你還剩兩顆螺絲。
Let me check the instructions again.|我再看一次說明書。|Step nine. You missed step nine.|第九步，你漏了第九步。
They're bonus screws.|那是贈品螺絲。|Don't sit on it.|千萬別坐上去。
living sam:朋友 w|手機螢幕摔裂|Ouch! Is your phone okay?|好痛！你的手機還好嗎？
The screen is cracked, but it still works.|螢幕裂了，但還能用。|I know a cheap repair shop.|我知道一家便宜的維修店。
It has more lines, like me.|它多了些皺紋，跟我一樣。|It suits you both.|你們倆都很適合。
living joe:鎖匠 n|鑰匙斷在門裡|How did you break the key?|鑰匙怎麼會斷掉？
It got stuck, and I turned it too hard.|卡住了，我轉太用力。|It happens in cold weather.|天冷時常這樣。
I don't know my own strength.|我不知道自己這麼有力氣。|Try opening this jar.|那幫我開這個罐子。
living rose:媽媽 h|打給媽媽求救|The washing machine is doing what?|洗衣機怎麼了？
It's shaking and walking across the floor!|它在晃，還在地板上走路！|You put too much in, dear.|你放太多了，親愛的。
It's trying to leave me.|它想離開我。|Turn it off and talk to it.|把它關掉，跟它談談。
# taxi|Taking a Taxi|搭計程車|life
street joe:司機 n|說目的地|Where are you headed?|要去哪裡？
To the train station, please.|火車站，麻煩了。|Sure. Ten minutes.|好，十分鐘。
Away from my problems.|離我的問題遠一點。|That's a long drive.|那要開很久。
street joe:司機 n|選路線|Highway or city streets?|走高速公路還是市區？
Whichever is faster at this hour.|這個時間哪個快就走哪個。|Highway, then.|那走高速公路。
Whichever has more ice cream shops.|哪邊冰淇淋店多就走哪邊。|I like your style.|我喜歡你的作風。
street joe:司機 h|愛聊天的司機|So, are you married? Any kids?|你結婚了嗎？有小孩嗎？
Ha, that's a bit personal. How's your day?|哈，這有點私人，你今天過得如何？|Fair enough! Busy day.|有道理！今天很忙。
Forty-one kids. I'm a teacher.|四十一個小孩，我是老師。|Bless you!|辛苦您了！
street joe:司機 w|開太快|Don't worry, I'll get you there fast!|別擔心，我很快就送你到！
Could you slow down a little, please?|可以請你開慢一點嗎？|Sorry. Safety first.|抱歉，安全第一。
I can see my grandparents waving.|我看到我的祖先在揮手。|Okay, okay! Slowing down.|好好好！我開慢點。
street joe:司機 n|付錢找零|That'll be eighteen fifty.|一共十八塊五。
Here's twenty. Keep the change.|這是二十，不用找了。|Thanks! Have a good night.|謝謝！晚安。
Here's a hundred. Sorry.|這是一百，抱歉。|I have nineteen coins.|我有十九個硬幣。
street joe:司機 s|東西掉車上|You left something in my car!|你有東西掉在我車上！
My phone! Thank you so much!|我的手機！太感謝了！|It rang eleven times.|它響了十一次。
Is it my dignity?|是我的尊嚴嗎？|No, it's an umbrella.|不是，是雨傘。
street joe:司機 n|趕飛機|What time is your flight?|你幾點的飛機？
At nine. Do you think we'll make it?|九點，你覺得來得及嗎？|Easily. Relax.|很輕鬆，放心。
In four minutes.|四分鐘後。|I drive a taxi, not a rocket.|我開的是計程車，不是火箭。
street joe:司機 h|司機放音樂|Do you like this song?|你喜歡這首歌嗎？
It's nice. Could you turn it down a bit?|不錯，可以小聲一點嗎？|Sure thing.|沒問題。
Turn it up! I know all the words!|開大聲！歌詞我全會！|La la la! Together now!|啦啦啦！一起唱！
street joe:司機 n|停哪裡|Where should I let you out?|在哪裡讓你下車？
Just past the lights is perfect.|過紅綠燈那裡就可以。|Here we are.|到了。
Drive into my living room.|開進我的客廳。|Is there parking?|有停車位嗎？
street joe:司機 w|不認得路|Hmm. I think we're lost.|嗯，我們好像迷路了。
Let me open the map on my phone.|我用手機開地圖。|Ah, we needed that left turn.|啊，剛剛該左轉。
Excellent. I was bored.|太好了，我正無聊。|I'll stop the meter.|我先停表。
# bus|Bus and Train|公車與火車|life
train finn:站務員 n|買票|Hello. Where would you like to go?|你好，要去哪裡？
Two tickets to the city centre, please.|兩張到市中心的票。|One way or return?|單程還是來回？
Somewhere with sand and no emails.|有沙灘、沒有信件的地方。|Platform three.|第三月台。
train rose:乘客 h|讓座|Oh, my poor knees.|喔，我可憐的膝蓋。
Please take my seat. I'm getting off soon.|請坐我的位子，我快下車了。|How kind! Thank you.|你人真好！謝謝。
You can sit on my suitcase. It's strong.|您可以坐我的行李箱，很堅固。|What an adventure!|真是刺激！
train sam:乘客 n|坐過站|Is this the stop for the museum?|這站是去博物館的嗎？
No, it's the next one. I'll tell you.|不是，是下一站，我會告訴你。|Thank you so much.|非常感謝。
It was. Three stops ago.|是，三站之前。|Oh no! Let me out!|糟糕！讓我下車！
train hank:乘客 a|佔位子|Is your bag paying for that seat?|你的包包有買那個座位的票嗎？
Sorry! I'll move it for you.|抱歉！我幫您移開。|Thank you. Long day.|謝謝，今天好累。
It's pregnant.|它懷孕了。|Congratulations. Move it.|恭喜，請移開。
train finn:查票員 n|查票|Tickets, please.|請出示車票。
Here you are. It's on my phone.|在這裡，在我的手機上。|Perfect. Have a nice trip.|很好，旅途愉快。
I ate it. By accident.|我不小心吃掉了。|That's a new one.|這理由我第一次聽到。
street maya:路人 w|公車不來|How long have you been waiting?|你等多久了？
Twenty minutes. The app says it's coming.|二十分鐘，應用程式說快來了。|Fingers crossed.|希望如此。
Since last winter.|從去年冬天就在等。|Did you bring snacks?|你有帶零食嗎？
train mia:朋友 w|太擠了|I can't move my arms!|我的手臂動不了！
Let's get off and wait for the next one.|我們下車等下一班吧。|Yes, please. I need air.|好，我需要空氣。
We're family with everyone here now.|我們現在跟大家都是一家人了。|Hello, cousin's elbow.|你好，表哥的手肘。
train sam:乘客 n|手機外放|Ha ha! This video is so funny!|哈哈！這影片好好笑！
Excuse me, could you use headphones, please?|不好意思，可以請你戴耳機嗎？|Oops, sorry about that.|哎呀，抱歉。
Turn the screen. I want to watch, too.|螢幕轉過來，我也要看。|It's a cat on a boat!|是貓在船上！
train finn:站務員 n|遺失物|Lost and found. Can I help you?|失物招領處，需要幫忙嗎？
I left a black umbrella on the train.|我把黑色雨傘忘在車上了。|We have two hundred of those.|我們有兩百把。
I lost my way in life.|我在人生路上迷失了。|Second door on the left.|左邊第二扇門。
train emma:乘客 h|跟陌生人聊天|Are you going far?|你要去很遠嗎？
To the last stop. I'm visiting my parents.|到終點站，我去看爸媽。|How lovely. Me, too.|真好，我也是。
To the end of this book, I hope.|希望能到這本書的結尾。|Oh! I'll let you read.|喔！那你慢慢看。
# fly|At the Airport|機場與飛機|life
airport amy:地勤 h|報到選位|Would you like a window or an aisle seat?|您要靠窗還是靠走道？
A window seat, please, if there's one left.|如果還有，請給我靠窗。|There's one in row twelve.|第十二排有一個。
The pilot's seat, please.|請給我機長的座位。|That one is taken.|那個有人坐了。
airport hank:安檢人員 n|安檢|Any liquids or laptops in the bag?|包包裡有液體或筆電嗎？
Yes, a laptop. I'll take it out.|有，筆電，我拿出來。|Thank you. Step through.|謝謝，請通過。
Just soup. For the road.|只有湯，路上喝的。|No soup, sorry.|抱歉，湯不行。
airport reed:海關人員 n|入境目的|What's the purpose of your visit?|你入境的目的是什麼？
I'm here on holiday for ten days.|我來度假，待十天。|Enjoy your stay.|祝您旅途愉快。
I'd like to pet every dog.|我想摸遍每一隻狗。|Is that a holiday?|這算度假嗎？
train finn:空服員 h|選餐|Chicken or pasta?|雞肉還是義大利麵？
Pasta, please. And some water.|義大利麵，謝謝，再來一杯水。|Here you go. Careful, it's hot.|給您，小心燙。
What's the difference?|有什麼差別嗎？|Honestly? The colour.|老實說？顏色。
train sam:鄰座乘客 w|想出去|Sorry, I need to get out. Again.|抱歉，我要出去，又一次。
No problem at all. Let me stand up.|完全沒問題，我站起來。|I drank too much juice.|我果汁喝太多了。
There's a fee after three times.|三次以後要收費。|I'll pay in peanuts.|我用花生付。
airport amy:地勤 w|行李遺失|Your suitcase didn't arrive, I'm afraid.|恐怕您的行李箱沒到。
When will you know where it is?|什麼時候會知道在哪？|By tonight. We'll call you.|今晚前，我們會打給您。
It always wanted to see Paris.|它一直想去看巴黎。|It's in Oslo.|它在奧斯陸。
train rose:鄰座乘客 w|害怕坐飛機|I hate flying. My hands are sweating.|我討厭坐飛機，手一直流汗。
Take slow breaths. It'll be over soon.|慢慢呼吸，很快就到了。|Thank you. You're very calm.|謝謝，你好冷靜。
Hold my hand. I'm scared, too.|握住我的手，我也很怕。|Oh good. I mean, oh no!|太好了，我是說，糟糕！
airport amy:地勤 s|走錯登機門|This is gate nine. You want gate ninety!|這裡是九號門，您要去九十號門！
Oh no! What's the fastest way there?|糟了！最快怎麼去？|Take the train by the shops.|搭商店旁的電車。
Can this plane go to my city, too?|這架飛機可以順便去我的城市嗎？|It's not a bus. Run!|這不是公車，快跑！
airport amy:地勤 h|升等|Good news! We've moved you to business class.|好消息！我們幫您升等商務艙。
Really? That's wonderful! Thank you!|真的嗎？太棒了！謝謝！|Enjoy the big seat.|好好享受大座位。
I can never go back now.|我從此回不去了。|That's what they all say.|大家都這麼說。
airport tara:朋友 h|接機|Welcome home! You look tired!|歡迎回家！你看起來好累！
I am, but I'm so happy to see you.|是啊，但見到你好開心。|Give me that bag.|包包給我。
I've been awake for two days. Who are you?|我兩天沒睡了，你是誰？|Get in the car, silly.|上車吧，傻瓜。
# hotel|At the Hotel|飯店住宿|life
hotel crane:飯店櫃檯 h|辦理入住|Checking in? May I see your passport?|辦理入住嗎？可以看一下護照嗎？
Sure. What time is breakfast?|好，早餐幾點？|From seven to ten, downstairs.|七點到十點，在樓下。
Only if you don't look at the photo.|只要你不看照片就行。|I've seen worse.|我看過更糟的。
hotel crane:飯店櫃檯 n|太早到|Your room won't be ready until three.|您的房間三點才會好。
Can I leave my bags here until then?|行李可以先寄放嗎？|Of course. Here's a tag.|當然，這是行李牌。
I'll just become part of the lobby.|那我就成為大廳的一部分。|The fern will show you how.|盆栽會教你怎麼做。
hotel crane:飯店櫃檯 n|房卡失效|Is there a problem with your key?|房卡有問題嗎？
It stopped working. Could you reset it?|不能用了，可以重設嗎？|Don't keep it next to your phone.|不要跟手機放一起。
My door doesn't love me anymore.|我的門不再愛我了。|Try this one. It's charming.|試試這張，它很迷人。
room maya:客房服務 h|要毛巾|Housekeeping! Do you need anything?|客房服務！需要什麼嗎？
Two more towels, please. Thank you.|再兩條毛巾，謝謝。|Here you are. Have a good day.|給您，祝您愉快。
A friend. And a sandwich.|一個朋友，還有一個三明治。|I can do the sandwich.|三明治我可以。
hotel crane:飯店櫃檯 n|問景點|What are you planning to see today?|今天打算去哪裡玩？
What would you suggest for half a day?|半天的行程你建議去哪？|The old market is lovely.|老市場很棒。
The inside of my blanket.|我棉被的內側。|A classic choice.|經典的選擇。
room hank:隔壁房客 a|敲錯門|Why are you trying to open my door?|你為什麼在開我的門？
Sorry! I'm on the wrong floor.|抱歉！我走錯樓層了。|It happens. Good night.|難免的，晚安。
Why are you in my room?|你為什麼在我房間？|This is 402. You're in 302.|這是 402，你是 302。
hotel crane:飯店櫃檯 n|叫醒服務|Would you like a wake-up call?|需要叫醒服務嗎？
Yes, at six thirty, please.|要，六點半，謝謝。|Six thirty. No problem.|六點半，沒問題。
Yes, but be gentle.|要，但請溫柔一點。|I'll whisper.|我會輕聲細語。
hotel crane:飯店櫃檯 n|延後退房|Check-out is at eleven.|退房時間是十一點。
Is it possible to stay until one?|可以延到一點嗎？|Yes, at no extra charge.|可以，不另收費。
Never heard of it.|從沒聽過這回事。|Eleven. In the morning.|早上，十一點。
hotel crane:飯店櫃檯 n|迷你吧帳單|Did you take anything from the minibar?|您有用迷你吧的東西嗎？
Yes, one water and some nuts.|有，一瓶水和一些堅果。|Thank you for being honest.|謝謝您的誠實。
The minibar took something from me.|是迷你吧拿走了我的東西。|What did it take?|它拿了什麼？
hotel crane:飯店櫃檯 h|退房道別|We hope you enjoyed your stay.|希望您住得愉快。
Very much. The bed was so comfortable.|非常愉快，床好舒服。|Please come back soon!|歡迎再來！
I packed the bed. Is that okay?|我把床打包了，可以嗎？|So that's why your bag is square.|難怪你的行李是方的。
`);
