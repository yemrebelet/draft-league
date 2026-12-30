// OYUNCU VERİSİ
// Satır biçimi: Ad|Mevki|Genel güç|(isteğe bağlı) hız,şut,pas,dribling,defans,fizik
// Mevkiler: GK LB CB RB DM CM AM LW RW ST
// Puanlar bu oyun için verilmiştir; başka bir oyundan alınmamıştır. İstediğin gibi değiştir, sonra "npm run build".
const RAW = {
'Galatasaray': `Uğurcan Çakır|GK|82
Günay Güvenç|GK|70
Jankat Yılmaz|GK|61
Davinson Sánchez|CB|83
Abdülkerim Bardakcı|CB|79
Wilfried Singo|RB|81|86,58,69,74,80,84
Chadaille Bitshiabu|CB|74
Ismail Jakobs|LB|77
Eren Elmalı|LB|76
Roland Sallai|RB|79|83,75,75,78,72,76
Kaan Ayhan|CB|73
Kazımcan Karataş|LB|68
Arda Ünyay|CB|64
Lucas Torreira|DM|83|72,68,81,79,85,79
Mario Lemina|DM|79
Lesley Ugochukwu|DM|77
Gabriel Sara|CM|82
İlkay Gündoğan|CM|81|56,77,87,82,68,66
Aleksey Batrakov|AM|80
Renato Nhaga|CM|70
Armando Güner|AM|66
Berat Luş|CM|60
Leroy Sané|RW|83|88,80,80,86,40,68
Rafael Leão|LW|86|92,81,78,89,30,79
Yunus Akgün|RW|79
Barış Yılmaz|LW|82|91,77,72,79,56,88
Victor Osimhen|ST|88|90,89,68,80,43,87
Deniz Gül|ST|71`,
'Fenerbahçe': `Ederson|GK|86
Mert Günok|GK|76
Tarık Çetin|GK|64
Milan Škriniar|CB|83
Nathan Aké|CB|82
Jayden Oosterwolde|CB|80
Kojo Peprah Oppong|CB|73
Yiğit Demir|CB|66
Nélson Semedo|RB|80
Mert Müldür|RB|76
Ognjen Mimović|RB|70
Archie Brown|LB|78
Levent Mercan|LB|71
N'Golo Kanté|DM|82|73,66,77,79,86,78
İsmail Yüksek|DM|79
Mattéo Guendouzi|CM|82
Bartuğ Elmaz|CM|68
Marco Asensio|AM|84|72,86,85,84,42,64
İrfan Kahveci|AM|78
Mason Greenwood|RW|86|84,88,79,87,36,71
Kerem Aktürkoğlu|LW|81
Dorgeles Nene|RW|79|90,74,70,82,44,72
Oğuz Aydın|RW|75
Amara Diouf|LW|70
Romelu Lukaku|ST|82|68,84,72,73,37,86
Vedat Muriqi|ST|81|65,83,67,69,46,88`,
'Beşiktaş': `Alexander Nübel|GK|80
Doğan Alemdar|GK|71
Emir Yaşar|GK|60
Emmanuel Agbadou|CB|79
Tiago Djaló|CB|77
Emirhan Topçu|CB|75
Yasin Özcan|CB|74
Ümit Akdağ|CB|71
Amir Murillo|RB|79
Taylan Bulut|RB|73
Rıdvan Yılmaz|LB|76
Kassoum Ouattara|LB|75
Azem Yortaç|CB|60
Wilfred Ndidi|DM|81|66,63,73,71,84,83
Salih Özcan|DM|76
Kartal Yılmaz|CM|71
Orkun Kökçü|CM|83|70,81,87,81,68,71
Fabio Miretti|CM|76
Junior Olaitan|AM|75
Leandro Trossard|LW|84|80,84,82,85,48,67
Václav Černý|RW|78
Milot Rashica|RW|76
Ernest Poku|LW|77|91,73,69,79,36,68
Can Keleş|LW|67
Dušan Vlahović|ST|85|76,88,65,76,35,83
Oh Hyeon-gyu|ST|79
Semih Kılıçsoy|ST|75
Mustafa Hekimoğlu|ST|71
İlhan Fakılı|ST|67`,
'Trabzonspor': `André Onana|GK|82
Onuralp Çevikkan|GK|66
Ahmet Doğan Yıldırım|GK|62
Stefan Savić|CB|77
Arseniy Batahov|CB|77
Chibuike Nwaiwu|CB|75
Samet Akaydin|CB|72
Cenk Özkacar|CB|73
Wagner Pina|RB|76
Sidny Lopes Cabral|LB|75
Mustafa Eskihellaç|LB|73
Fabinho|DM|80|56,66,79,73,84,79
Batista Mendy|DM|76
Okay Yokuşlu|DM|74
Benjamin Bouchouari|CM|75
Tim Jabol-Folcarelli|CM|75
Ozan Tufan|CM|74
Ruslan Malinovskyi|CM|77|64,84,81,74,60,73
Ernest Muçi|AM|78
Cihan Çanak|AM|69
Melih Kabasakal|CM|64
Mohamed Salah|RW|88|85,89,85,87,42,73
Aral Şimşir|LW|76
Noah Saviolo|LW|72
Metehan Mimaroğlu|RW|65
Paul Onuachu|ST|82|60,84,64,66,45,90
Richarlison|ST|80
Franculino|ST|78
Umut Nayir|ST|70`,
'Başakşehir': `Muhammed Şengezer|GK|75
Volkan Babacan|GK|67
Deniz Dilmen|GK|63
Jerome Opoku|CB|76
Ousseynou Ba|CB|74
Emin Bayram|CB|69
Hamza Güreler|CB|66
Onur Bulut|RB|72
Ömer Ali Şahiner|RB|70
Christopher Opéri|LB|73
Michał Karbownik|LB|73
Saba Kharebashvili|LB|68
Onur Ergün|DM|69
Umut Güneş|DM|72
Olivier Kemen|CM|75
Jakub Kałuziński|CM|73
Berkay Özcan|CM|73
Abbosbek Fayzullaev|AM|77
Edin Višća|RW|73|68,75,80,75,45,58
Yusuf Sarı|RW|73
Andreas Skov Olsen|RW|76
Ivan Brnić|LW|71
Eldor Shomurodov|ST|80
Davie Selke|ST|74
Bertuğ Yıldırım|ST|72
Umut Bozok|ST|69`,
'Amed': `Alban Lafont|GK|77
Burak Bozan|GK|66
Veysel Sapan|GK|60
Lumbardh Dellova|CB|74
David Bates|CB|70
Amadou Cissé|CB|69
Mehmet Yeşil|CB|67
Miraç Acer|CB|63
Umut Meraş|LB|72
Kahraman Demirtaş|RB|68
Ali Turap Bülbül|RB|63
Rayan Raveloson|DM|75
Gökhan Gül|DM|70
Cem Üstündağ|CM|70
Furkan Soyalp|CM|71
Berk Kızıldemir|CM|63
Rayan Lutin|AM|71
Dia Saba|AM|76
Ermal Krasniqi|LW|76
Samuel Ballet|LW|74
Yira Sor|RW|75
Dilhan Demir|RW|64
Mohamed Khalil|ST|66
Muhammed Yıldırım|ST|63
Mbaye Diagne|ST|74
Gift Orban|ST|82|87,85,66,79,34,80`,
'Kocaelispor': `Aleksandar Jovanović|GK|74
Onurcan Piri|GK|64
Serhat Öztaşdelen|GK|62
Matej Maglica|CB|74
Tanguy Zoukrou|CB|72
Emir Ortakaya|CB|66
Anfernee Dijksteel|RB|72
Uğur Kaan Yıldız|RB|64
Massadio Haïdara|LB|72
Muharrem Cinan|LB|66
Onur Öztonga|LB|62
Show|DM|75
Mahamadou Susoho|DM|70
Berkan Kutlu|CM|73
Haydar Karataş|CM|65
Tayfur Bingöl|CM|72
Ege Bilim|CM|62
Tobias Gulliksen|AM|75
Makana Baku|RW|73
Gonçalo Sousa|LW|71
Arda Özyar|RW|64
Dan Agyei|RW|73
Rigoberto Rivas|LW|73
Bruno Petković|ST|77
Florian Ayé|ST|72
Metehan Altunbaş|ST|66`,
'Kasımpaşa': `Andreas Gianniotis|GK|74
Ali Emre Yanar|GK|63
Şant Kazancı|GK|60
Rodrigo Becão|CB|76
Adem Arous|CB|71
Nicholas Opoku|CB|72
Berkay Muratoğlu|CB|62
Cláudio Winck|RB|73
Kamil Çörekçi|RB|66
Godfried Frimpong|LB|70
Mortadha Ben Ouanes|LB|72
Emre Taşdemir|LB|67
Cafú|DM|73
Andri Baldursson|DM|71
Eyüp Aydın|CM|71
Kerem Demirbay|CM|75
Burak Gültekin|CM|62
Taylan Utku Aydın|CM|63
Haris Hajradinović|AM|74
Ali Yavuz Kol|LW|66
Fousseni Diabaté|LW|72
Jim Allevinah|RW|73
Adrian Benedyczak|ST|78
Pape Habib Guèye|ST|73
Yusuf Barası|ST|70
Cenk Tosun|ST|70
Kubilay Kanatsızkuş|ST|68`,
'Rizespor': `Yahia Fofana|GK|76
Zafer Görgen|GK|63
Efe Doğan|GK|60
Attila Mocsi|CB|74
Modibo Sagnan|CB|75
Husniddin Aliqulov|CB|72
Siaka Bakayoko|CB|69
Tayyip Talha Sanuç|CB|70
Muhammet Taha Şahin|RB|70
Zakaria Ariss|RB|69
Mithat Pala|LB|70
Umut Erdem|LB|62
Moussa Diakité|DM|72
Taylan Antalyalı|DM|71
Qazim Laçi|CM|76
Dal Varešanović|AM|74
Ibrahim Olawoyin|AM|77
Emirhan Yılmaz|CM|61
Valentin Mihăilă|LW|76
Adedire Mebude|RW|73
Iustin Doicaru|RW|68
Emrecan Bulut|RW|65
Ali Sowe|ST|76
Mame Mor Faye|ST|71
Ahmed Kutucu|ST|73`,
'Göztepe': `Luka Gugeshashvili|GK|73
Arda Özçimen|GK|65
Mehmet Şamil Öztürk|GK|61
Allan Godói|CB|75
Malcom Bokele|CB|75
Taha Altıkardeş|CB|72
Furkan Bayır|CB|68
Noah Sonko Sundberg|CB|70
Arda Okan Kurtulan|RB|74
Ogün Bayrak|RB|66
Richard Akonnor|LB|68
Novatus Miroshi|DM|75
Rhaldney|DM|74
Alex Matos|CM|72
Alexis Antunes|CM|74
Tino Anjorin|AM|74
Efkan Bekiroğlu|AM|72
Gökdeniz Bayrakdar|LW|71
Bekir Turaç Böke|LW|64
Ibrahim Sabra|RW|71
Juan|ST|79
Janderson|ST|75
André Henrique|ST|72
Sinclair Armstrong|ST|72`,
'Gençlerbirliği': `Gökhan Akkan|GK|71
İrfan Can Eğribayat|GK|73
Berk Deniz Çukurcu|GK|60
Dimitrios Goutas|CB|75
Thalisson|CB|72
Metehan Baltacı|CB|70
Arda Çağan Çelik|CB|63
Pedro Pereira|RB|73
Fıratcan Üzüm|RB|66
Kévin Rodrigues|LB|73
Abdurrahim Dursun|LB|67
Ensar Çavuşoğlu|LB|62
Peter Etebo|DM|74
Cheikh Niasse|DM|74
Oğulcan Ülgün|DM|71
Rafael Luís|CM|71
Salih Uçan|CM|73
Ousmane Diabaté|CM|69
Adama Traoré|AM|74
Franco Tongya|AM|73
Göktuğ Erdem|CM|61
Tiago Gouveia|LW|75
Victor Orakpo|RW|70
Erk Aslan|RW|61
Sékou Koïta|ST|75
Pedro Mendes|ST|72
Prince Martor Jr.|ST|68`,
'Konyaspor': `Deniz Ertaş|GK|74
Bahadır Han Güngördü|GK|66
Egemen Aydın|GK|60
Adil Demirbağ|CB|74
Uğurcan Yazğılı|CB|70
Josip Ćalušić|CB|71
Rayyan Baniya|CB|71
Adamo Nagalo|CB|72
Riechedly Bazoer|CB|73
Yhoan Andzouana|RB|71
Guilherme|LB|73
Yasir Subaşı|LB|65
Arif Boşluk|LB|68
Marko Jevtović|DM|73
Ufuk Akyol|DM|66
Morten Bjørlo|CM|72
Jo Jin-ho|CM|69
Melih İbrahimoğlu|CM|68
Enis Bardhi|AM|75
Pedrinho|AM|73
Deniz Türüç|AM|71
Diogo Gonçalves|RW|74
Kazeem Olaigbe|LW|73
Sander Svendsen|LW|69
Tunahan Taşçı|RW|67
Blaž Kramer|ST|74
Jackson Muleka|ST|74`,
'Çorum': `Marcos Felipe|GK|73
Erhan Erentürk|GK|65
Çağlar Söyüncü|CB|77
Alexandre Penetra|CB|75
Hrvoje Smolčić|CB|74
Serdar Saatçı|CB|71
Arda Şengül|CB|66
Gökhan Sazdağı|RB|72
Hüseyin Bulut|RB|62
Andrei Borza|LB|72
Cemali Sertel|LB|67
Ylber Ramadani|DM|76
Berat Özdemir|DM|72
Mohamed Diomande|CM|76
Ermin Mahmić|CM|75
Markus Karlsbakk|CM|70
Atakan Akkaynak|CM|69
Ahmed Ildız|CM|67
Fredy|AM|73
Göktan Gürpüz|AM|70
Emircan Gürlük|LW|69
Cengiz Ünder|RW|77|82,79,77,81,38,58
Alexandros Kyziridis|LW|74
Youssoufa Moukoko|ST|76
Mame Thiam|ST|72
Jesús Ramírez|ST|73`,
'Erzurumspor': `Matija Orbanić|GK|70
Ertuğrul Taşkıran|GK|66
Erkan Anapa|GK|60
Nihad Mujakić|CB|73
Amar Gërxhaliu|CB|71
Mustafa Yumlu|CB|67
Cengizhan Bayrak|CB|63
Festy Ebosele|RB|74|89,62,67,75,68,76
Orhan Ovacıklı|RB|67
Guram Giorbelidze|LB|71
Yakup Kırtay|LB|64
Elisha Owusu|DM|73
Brandon Baiye|DM|71
Lawrence Agyekum|CM|71
Sefa Akgün|CM|67
Emirhan Acar|CM|60
Miguel Cardoso|LW|72
Martín Rodríguez|LW|70
Gyrano Kerk|RW|72
Nariman Akhundzade|RW|70
Ibrahim Diabate|ST|73
Eren Tozlu|ST|67
Mustafa Fettahoğlu|ST|65`,
'Alanyaspor': `Paulo Victor|GK|71
Mert Bayram|GK|62
Nuno Lima|CB|73
Fidan Aliti|CB|73
Fatih Aksoy|CB|71
Bedirhan Özyurt|CB|65
Bilal Demirağ|CB|60
Florent Hadergjonaj|RB|74
Ruan|RB|70
Yusuf Özdemir|LB|71
Gaius Makouta|DM|75
Maestro|DM|71
Arouna Soro|CM|67
Enes Keskin|CM|66
İzzet Çelik|CM|66
Ianis Hagi|AM|77
Emre Demir|AM|68
İbrahim Kaya|RW|70
Paolo Fernandes|RW|72
Meschak Elia|LW|76
Omar Ben Ali|LW|66
Hwang Ui-jo|ST|73
Iván Cédric|ST|70
Arda Usluoğlu|ST|61`,
'Samsunspor': `Okan Kocuk|GK|76
Bilal Bayazıt|GK|66
Efe Yiğit Üstün|GK|60
Strahinja Eraković|CB|75
Igor Drapiński|CB|72
Gabriele Guarino|CB|73
Bedirhan Çetin|CB|64
Yunus Emre Çift|CB|66
Joe Mendes|RB|73
Mustafa Tan|RB|62
Logi Tómasson|LB|73
Enes Albak|LB|64
Celil Yüksel|DM|72
Elliot Watt|CM|72
Yalçın Kayan|CM|72
Samed Onur|CM|64
Anto Sekongo|CM|66
Oskar Øhlenschlæger|AM|72
Afonso Sousa|AM|77
Emre Kılınç|LW|73
Tanguy Coulibaly|LW|74
Jaurès Assoumou|LW|71
Elayis Tavşan|RW|74
Saikuba Jarju|ST|68
Fatih Kaya|ST|69
Mohamed Bayo|ST|75`,
'Gaziantep': `Kacper Tobiasz|GK|75
Ataberk Dadakdeniz|GK|62
Cemilhan Aslan|GK|60
Myenty Abena|CB|73
Arda Kızıldağ|CB|72
Abakar Sylla|CB|74
Efe Sarıkaya|CB|61
Luis Pérez|RB|72
Nazım Sangaré|RB|65
Deian Sorescu|RB|73
Florin Ștefan|LB|70
Kerim Çalhanoğlu|LB|68
Drissa Camara|DM|71
Karamba Gassama|DM|69
Ulrich Meleke|DM|67
Juninho Bacuna|CM|73
Victor Gidado|CM|68
Ogün Özçiçek|CM|69
Kacper Kozłowski|AM|75
Alexandru Maxim|AM|74|52,76,82,75,42,55
Mirza Cihan|LW|65
Sontje Hansen|RW|73
Enver Kulašin|RW|70
Halil Dervişoğlu|ST|71
Trivante Stewart|ST|69
Serdar Dursun|ST|67`,
'Eyüpspor': `Horațiu Moldovan|GK|74
Emre Bilgin|GK|65
Umut Keseci|GK|60
Jawad El Yamiq|CB|72
Zak Jules|CB|67
Anıl Yaşar|CB|67
Ömer Ceyhan|CB|60
Berhan Şatlı|CB|61
Talha Ülvan|RB|67
Arda Yavuz|RB|62
Simone Giordano|LB|70
Diabel Ndoye|LB|65
Charles-André Raux-Yao|DM|69
Chandrel Massanga|DM|69
Taşkın İlter|CM|66
David Costa|CM|69
Hamza Akman|CM|68
Mete Demir|CM|60
Abdelhamid Sabiri|AM|74
Konrad Michalak|RW|70
Lenny Pintor|RW|70
Bilal Boutobba|LW|70
Christ Sadia|LW|65
Ahmed Abdullahi|ST|71
Abdou Khadre Sy|ST|65
Musa Eren Karakaş|ST|60`,
};
// İkinci ve üçüncü mevkiler (ilk mevki yukarıdaki satırdan gelir). Burada olmayanlara yakın mevki tahmini verilir.
const ALT = Object.fromEntries(`Wilfried Singo:CB|Ismail Jakobs:LW|Roland Sallai:RW,LW|Kaan Ayhan:DM,RB|Lucas Torreira:CM|Mario Lemina:CM|Lesley Ugochukwu:CM|Gabriel Sara:AM|İlkay Gündoğan:DM,AM|Aleksey Batrakov:CM|Renato Nhaga:DM|Armando Güner:LW|Leroy Sané:LW|Rafael Leão:ST|Yunus Akgün:AM,LW|Barış Yılmaz:RW,ST|Nathan Aké:LB|Jayden Oosterwolde:LB|Nélson Semedo:LB|Mert Müldür:LB,CB|Ognjen Mimović:RW|Archie Brown:LW|Levent Mercan:LW|N'Golo Kanté:CM|İsmail Yüksek:CM|Mattéo Guendouzi:DM|Bartuğ Elmaz:DM|Marco Asensio:RW,ST|İrfan Kahveci:RW,CM|Mason Greenwood:ST,AM|Kerem Aktürkoğlu:AM,ST|Dorgeles Nene:LW,ST|Oğuz Aydın:LW|Amara Diouf:RW|Tiago Djaló:RB|Emirhan Topçu:LB|Yasin Özcan:LB|Ümit Akdağ:RB|Amir Murillo:RW|Taylan Bulut:RW|Rıdvan Yılmaz:LW|Kassoum Ouattara:LW|Wilfred Ndidi:CM,CB|Salih Özcan:CM|Kartal Yılmaz:DM|Orkun Kökçü:AM|Fabio Miretti:AM|Junior Olaitan:CM|Leandro Trossard:AM,ST|Václav Černý:LW|Milot Rashica:LW|Ernest Poku:RW|Can Keleş:RW|Semih Kılıçsoy:LW|Mustafa Hekimoğlu:RW|Chibuike Nwaiwu:RB|Cenk Özkacar:LB|Sidny Lopes Cabral:RB,LW|Mustafa Eskihellaç:LW|Fabinho:CB,CM|Batista Mendy:CM,CB|Okay Yokuşlu:CM|Benjamin Bouchouari:DM|Tim Jabol-Folcarelli:DM|Ozan Tufan:RB,RW|Ruslan Malinovskyi:AM|Ernest Muçi:LW|Cihan Çanak:LW|Mohamed Salah:ST|Aral Şimşir:RW|Noah Saviolo:RW|Richarlison:LW|Onur Bulut:RW|Ömer Ali Şahiner:LB|Michał Karbownik:RB,CM|Umut Güneş:CM,RB|Olivier Kemen:DM|Jakub Kałuziński:AM|Berkay Özcan:AM|Abbosbek Fayzullaev:LW,RW|Edin Višća:LW|Yusuf Sarı:LW|Andreas Skov Olsen:AM|Ivan Brnić:RW|Eldor Shomurodov:LW|Umut Bozok:RW|Rayan Raveloson:CM|Gökhan Gül:CB|Dia Saba:ST|Ermal Krasniqi:RW|Samuel Ballet:RW|Yira Sor:LW|Gift Orban:LW|Anfernee Dijksteel:CB|Show:CM|Berkan Kutlu:DM|Tayfur Bingöl:RB,LB|Tobias Gulliksen:LW|Makana Baku:LW|Dan Agyei:ST,LW|Rigoberto Rivas:ST,RW|Cláudio Winck:RW|Mortadha Ben Ouanes:LW|Cafú:CM|Kerem Demirbay:AM|Haris Hajradinović:LW|Fousseni Diabaté:RW|Jim Allevinah:ST,LW|Qazim Laçi:AM|Dal Varešanović:CM|Ibrahim Olawoyin:CM,RW|Valentin Mihăilă:RW|Ahmed Kutucu:RW,LW|Taylan Antalyalı:CM|Novatus Miroshi:LB,CB|Tino Anjorin:CM|Alexis Antunes:AM|Efkan Bekiroğlu:CM|Gökdeniz Bayrakdar:RW|Malcom Bokele:RB|Sékou Koïta:LW,RW|Adama Traoré:CM|Peter Etebo:CM|Cheikh Niasse:CM|Tiago Gouveia:RW|Salih Uçan:DM|Kévin Rodrigues:LW|Pedro Pereira:LB|Franco Tongya:CM,LW|Metehan Baltacı:DM|Riechedly Bazoer:DM,CM|Enis Bardhi:CM|Pedrinho:RW|Deniz Türüç:LW,RW|Diogo Gonçalves:LW,AM|Guilherme:LW|Kazeem Olaigbe:RW|Sander Svendsen:ST|Jackson Muleka:RW|Marko Jevtović:CM|Morten Bjørlo:DM|Cengiz Ünder:AM|Hrvoje Smolčić:LB|Mohamed Diomande:DM|Ylber Ramadani:CM|Berat Özdemir:CM|Mame Thiam:LW|Alexandros Kyziridis:RW|Fredy:LW|Festy Ebosele:RW|Elisha Owusu:CM|Lawrence Agyekum:DM|Miguel Cardoso:RW|Martín Rodríguez:RW|Gyrano Kerk:LW|Nariman Akhundzade:ST|Brandon Baiye:CM|Ianis Hagi:CM,RW|Meschak Elia:ST,RW|Hwang Ui-jo:LW|Florent Hadergjonaj:LB|Gaius Makouta:CM|Fidan Aliti:LB|Fatih Aksoy:DM|Ruan:RW|Yusuf Özdemir:LW|Afonso Sousa:CM|Emre Kılınç:RW,AM|Tanguy Coulibaly:RW|Elayis Tavşan:LW|Logi Tómasson:LW|Igor Drapiński:LB|Jaurès Assoumou:RW|Kacper Kozłowski:CM,LW|Juninho Bacuna:RB,RW|Alexandru Maxim:CM|Deian Sorescu:RW|Sontje Hansen:LW|Halil Dervişoğlu:LW|Enver Kulašin:LW|Drissa Camara:CM|Kerim Çalhanoğlu:LW|Abdelhamid Sabiri:CM|Bilal Boutobba:RW,AM|Lenny Pintor:LW,ST|Konrad Michalak:LW|Charles-André Raux-Yao:CB`.split('|').map(x => { const [n, l] = x.split(':'); return [n, l.split(',')]; }));
const BONUS = { 'Ruslan Malinovskyi': { dur: 88, uzs: 88 }, 'Orkun Kökçü': { dur: 85, uzs: 83 }, 'Marco Asensio': { dur: 84, uzs: 87 }, 'Alexandru Maxim': { dur: 85 }, 'Enis Bardhi': { dur: 86 }, 'Leandro Trossard': { bit: 85 }, 'Paul Onuachu': { kaf: 94, sic: 86 }, 'Vedat Muriqi': { kaf: 91 }, 'Victor Osimhen': { kaf: 90, sic: 92 }, 'Romelu Lukaku': { guc: 92, kaf: 83 }, "N'Golo Kanté": { cal: 95, day: 88, kap: 89 }, 'Lucas Torreira': { cal: 92, kap: 88 }, 'Mohamed Salah': { bit: 90, kos: 91 }, 'İlkay Gündoğan': { viz: 88, sog: 88 }, 'Barış Yılmaz': { day: 90, cal: 90 }, 'Mason Greenwood': { uzs: 87 } };
const PROFILE = { //  hız şut pas drb def fiz (genel güce göre fark)
  GK:[0,-2,-10,-1,1,0], CB:[-9,-32,-9,-14,3,4], LB:[5,-18,-2,0,-2,-1], RB:[5,-18,-2,0,-2,-1],
  DM:[-7,-14,1,-3,2,3], CM:[-4,-5,4,2,-9,-3], AM:[-1,0,4,4,-28,-11], LW:[7,-1,-2,5,-34,-10],
  RW:[7,-1,-2,5,-34,-10], ST:[1,4,-11,-1,-38,3] };
export const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const PLAYERS = [];
// Ayrıntılı özellikler: anahtar, ad
export const DET = { Teknik: [['bit','Bitiricilik'],['uzs','Uzaktan şut'],['kps','Kısa pas'],['ups','Uzun pas'],['ort','Orta'],['knt','Top kontrolü'],['drb','Dribling'],['kaf','Kafa vuruşu'],['dur','Duran top']], Zihinsel: [['viz','Oyun görüşü'],['sog','Soğukkanlılık'],['yer','Yer tutma'],['kos','Topsuz koşu'],['cal','Çalışkanlık'],['mar','Markaj'],['kap','Top kapma']], Fiziksel: [['hiz','Hız'],['ivm','Hızlanma'],['day','Dayanıklılık'],['guc','Güç'],['sic','Sıçrama'],['cev','Çeviklik']] };
export const DET_GK = { Kalecilik: [['ref','Refleks'],['ucu','Uzanma'],['elk','Elle kontrol'],['brb','Bire bir'],['yan','Yan toplar'],['ayk','Ayakla oyun']], Zihinsel: [['yer','Yer tutma'],['sog','Soğukkanlılık'],['kps','Kısa pas'],['ups','Uzun pas']], Fiziksel: [['hiz','Hız'],['guc','Güç'],['sic','Sıçrama'],['cev','Çeviklik']] };
const W4 = { LB: 1, RB: 1, LW: 1, RW: 1 }, GUESS = { DM: ['CM', .8], CM: ['DM', .6], AM: ['CM', .6], LW: ['RW', .65], RW: ['LW', .65], LB: ['LW', .3], RB: ['RW', .3], CB: ['DM', .12], ST: ['LW', .15] };
function detail(name, pos, o, [h, s, ps, d, f, z], r) {
  const n = (k = 9) => (r() - .5) * k, c = v => Math.round(Math.max(18, Math.min(95, v))), at = pos in { ST: 1, LW: 1, RW: 1, AM: 1 }, kf = { CB: 2, ST: 0, DM: -7, CM: -13, LB: -12, RB: -12, LW: -20, RW: -20, AM: -20, GK: -40 }[pos];
  const x = pos === 'GK' ? { ref: h, ucu: s, elk: o + n(), brb: (h + d) / 2 + n(), yan: d + n(), ayk: ps, yer: f, sog: o + n(12), kps: ps + n(6), ups: ps + n(8), hiz: o * .5 + 14 + n(12), guc: z, sic: (z + s) / 2 + n(), cev: h + n(8), bit: 22, uzs: 24, ort: 25, knt: ps - 6, drb: 30, kaf: 30, dur: 28, viz: ps, kos: 22, cal: o - 8, mar: 30, kap: 30, ivm: o * .6 + 8, day: o - 8 }
    : { bit: s + n(5), uzs: s * .7 + ps * .3 + (pos === 'CM' || pos === 'AM' ? 3 : pos === 'ST' ? -4 : 0) + n(), kps: ps + 2 + n(4), ups: ps - (at ? 5 : 1) + n(), ort: ps + (W4[pos] ? 4 : pos === 'CB' || pos === 'ST' ? -9 : -3) + n(), knt: d * .6 + ps * .4 + 2 + n(6), drb: d + n(4), kaf: o + kf + (z - o) * .5 + n(12), dur: ps * .65 + s * .35 - 7 + n(20), viz: ps + (pos === 'AM' || pos === 'CM' ? 2 : -4) + n(), sog: o + n(13), yer: at ? f * .5 + o * .4 + n() : f * .45 + o * .55 + n(7), kos: o + (at ? 2 : pos === 'CM' ? -4 : W4[pos] ? -7 : -20) + n(), cal: o + (at ? -5 : 3) + n(16), mar: f + n(5), kap: f + n(5), hiz: h + n(3), ivm: h + n(7), day: o * .6 + z * .4 + n(12), guc: z + n(5), sic: z * .5 + o * .5 + kf * .25 + n(12), cev: h * .5 + d * .5 + n(8) };
  for (const k in x) x[k] = c(x[k]); return Object.assign(x, BONUS[name] || {});
}
const TYPES = [['GK', x => x.ayk - x.ref + 8, 'Oyun kuran kaleci'], ['GK', x => x.ref - x.ayk - 5, 'Çizgi kalecisi'], ['CB', x => x.kps + x.ups - x.guc - 48, 'Oyun kuran stoper'], ['CB', x => x.hiz - 66, 'Süpürücü stoper'], ['CB', x => x.kaf - 74, 'Hava hakimi'], ['LBRB', x => x.ort + x.hiz - x.mar - 72, 'Hücumcu bek'], ['LBRB', x => x.mar + x.kap - x.ort - 74, 'Savunmacı bek'], ['DM', x => x.kap - x.viz + 2, 'Top kesici'], ['DM', x => x.viz - x.kap + 4, 'Derin oyun kurucu'], ['CM', x => x.viz - 72, 'Oyun kurucu'], ['CM', x => (x.day + x.cal) / 2 - 71, 'İki yönlü orta saha'], ['CM', x => x.uzs - 71, 'Şutör orta saha'], ['AM', x => x.viz - 74, 'On numara'], ['AM', x => x.bit - 73, 'Gizli forvet'], ['LWRW', x => x.hiz - x.ort + 2, 'Çizgi hızcısı'], ['LWRW', x => x.bit - x.ort + 4, 'İçe kateden kanat'], ['LWRW', x => x.ort - x.bit + 3, 'Klasik kanat'], ['ST', x => x.kaf + x.guc - x.hiz - 74, 'Pivot forvet'], ['ST', x => x.hiz - x.guc + 2, 'Arkaya koşan forvet'], ['ST', x => x.bit - 74, 'Ceza sahası golcüsü']];
for (const [club, txt] of Object.entries(RAW)) for (const line of txt.split('\n')) {
  const [name, pos, o, at] = line.trim().split('|'); const ovr = +o, r = rng(hash(name + club));
  const a = at ? at.split(',').map(Number) : PROFILE[pos].map(d => Math.max(22, Math.min(95, Math.round(ovr + d + (r() - .5) * 13))));
  const price = Math.max(1, Math.round(1.6 * Math.exp((ovr - 62) * .18))), x = detail(name, pos, ovr, a, r), g = GUESS[pos], poss = [pos, ...(ALT[name] || (g && r() < g[1] ? [g[0]] : []))];
  const type = TYPES.filter(t => pos === t[0] || t[0].length > 2 && t[0].includes(pos)).map(t => [t[1](x), t[2]]).sort((p, q) => q[0] - p[0])[0][1];
  PLAYERS.push({ id: PLAYERS.length, name, club, pos, poss, ovr, a, x, price, type });
}
export const P = id => PLAYERS[id];
export const POS_TR = { GK:'KL', LB:'SLB', CB:'STP', RB:'SĞB', DM:'DOS', CM:'OS', AM:'OOS', LW:'SLK', RW:'SĞK', ST:'SF' };
export const POS_FULL = { GK:'Kaleci', LB:'Sol bek', CB:'Stoper', RB:'Sağ bek', DM:'Defansif orta saha', CM:'Orta saha', AM:'Ofansif orta saha', LW:'Sol kanat', RW:'Sağ kanat', ST:'Santrfor' };
export const ATTR = ['Hız','Şut','Pas','Dribling','Defans','Fizik'];
export const ATTR_GK = ['Refleks','Uzanma','Ayakla oyun','Çıkış','Yer tutma','Fizik'];
export const GROUP = { GK:'GK', LB:'D', CB:'D', RB:'D', DM:'M', CM:'M', AM:'M', LW:'F', RW:'F', ST:'F' };
