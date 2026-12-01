// Keep both languages together so feature and media sections stay aligned.
window.audioShiftContent = {
  en: {
    title: "Audio Shift — Features & guide", nav: ["Features", "Video guides", "Installation", "FAQ"],
    heading: "Watch with your favourite commentary",
    intro: "Keep the satellite picture, pick your commentary and adjust the timing until they match. That’s Audio Shift.",
    explore: "Explore the features", install: "Installation guide",
    draft: "",
    more: "More Details",
    start: "From live TV to your commentary", startLead: "Keep the channel you want to watch and choose the audio you want to hear.",
    steps: [
      ["Tune your channel", "Open a live satellite channel, then launch Audio Shift from the Plugin Browser, Extensions menu or Audio menu."],
      ["Choose a source", "Select a commentary stream from your playlists. Audio Shift plays the IP audio while you continue watching the channel."],
      ["Bring it into sync", "Adjust audio or video delay, or use Auto sync where available. Enable channel memory to recall your source and delay next time."]
    ],
    featuresTitle: "What can you do with it?", featuresLead: "Here are the main features. Open any section if you’d like the details.",
    features: [
      { id: "sync", title: "Match the sound to the picture", text: "IP commentary and satellite TV can arrive at different times. The Sync screen gives you separate audio and video delay controls to close the gap.", bullets: ["Delay the audio when the commentary arrives first, or delay the picture when the commentary arrives later.", "Fine-tune in steps of 0.1, 0.2, 0.5 or 1 second; the current source exposes up to 90 seconds of delay.", "Apply changes, reset the delay or stop playback from the Sync screen.", "Press Auto sync to have the delay set for you, then fine-tune it if you like."], note: "Video delay needs a receiver and image that support it. If Auto sync does not succeed, set the delay manually." },
{"id": "autosync", "title": "Let Auto sync line it up", "text": "Start a commentary stream on your channel, then press YELLOW (Auto Sync) on the main screen, or BLUE inside the Sync screen. Audio Shift sets the delay for you in a few seconds.", "bullets": ["A panel shows the progress while Auto sync works: Listen, Match, Apply, Verify.", "When it finishes you see Synced, and the panel closes by itself.", "Press EXIT at any time to cancel.", "You can still fine-tune the result on the Sync screen."], "note": "If Auto sync does not succeed, try again a little later or set the delay manually on the Sync screen."},
      { id: "sources", title: "Keep your audio sources together", text: "Browse commentary streams in a grid or a compact list, with stream names and channel logos to help you find the right one.", bullets: ["Add individual stream URLs or import an M3U playlist.", "Use an IPTV source from a playlist URL or an Xtream account and select the streams you need.", "Refresh playlists as sources change, and choose a local playlist file from Setup.", "Control commentary volume using the receiver’s normal volume keys."] },
      { id: "providers", title: "Set up your commentary services", text: "Setup includes dedicated entries for supported audio services, alongside your own playlists and stream URLs.", bullets: ["Enter a token or URL for SatFamily, Orange, Best or AnisFM.", "Add or refresh the FoxFM playlist from its dedicated setting.", "Manage service playlists and their streams through the web manager."], note: "A service may require its own valid subscription or credentials. Availability and stream content are controlled by the provider." },
      { id: "epg", title: "See what is on", text: "Connect a commentary source with channel guide information so it is easier to identify the event or programme you want.", bullets: ["Map EPG using Online EPG, Favourite Bouquets or Satellite Bouquets.", "Use Auto-link Online EPG to help connect recognized channels.", "Display programme information for mapped streams where guide data is available.", "Manage channel associations and logos from the web manager."], note: "Guide coverage depends on the channel, mapping and online data source. Not every stream has EPG." },
      { id: "web", title: "Manage everything from your browser", text: "Open the receiver’s Audio Shift web manager on a phone or computer connected to the same network. The QR code in Setup opens its address.", bullets: ["Search streams by name, URL or linked channel; switch between comfortable and compact rows.", "Add, edit, reorder and delete streams, with selection tools for batch actions.", "Import and refresh playlists, and manage IPTV sources.", "Review channels using a stream, change logo mappings and undo supported delete actions.", "Use the default web port 7777 or change it in Setup."] },
      { id: "appearance", title: "Make the receiver view your own", text: "Choose a clear layout and colour scheme that works with your TV setup.", bullets: ["Switch between Grid and List layouts.", "Choose Charcoal, Midnight blue, Graphite or Plum.", "Use custom picons from a folder, matched by stream name.", "Select English, Arabic or the receiver’s language."] },
      { id: "setup", title: "Remember your setup and stay current", text: "Save the choices you use repeatedly, choose your delay storage and check for updates from the plugin.", bullets: ["Remember the source and delay per channel, and restore them when you return.", "Choose Automatic storage, your own timeshift storage or a RAM buffer where supported.", "Select a RAM buffer size from 128 MB to 512 MB; achievable delay depends on channel bitrate and free memory.", "Enable automatic update checks or check manually, read the release notes and install a matching update.", "Check for stream URL and picon updates where supported by your build."] }
    ],
    everyday: "During everyday viewing", extras: [
      ["Saved channel profiles", "Each channel can recall its own commentary source and delay. You can disable this in Setup when you prefer to choose manually."],
      ["Pause and return", "Pause the picture whenever you need to; the commentary keeps playing. When you resume, Audio Shift brings the two back in line, and the delay shown includes the pause."],
      ["Stop commentary", "Press RED (Stop) to end the commentary and return to the channel’s normal sound."],
      ["Remote control keys", "Main screen: RED stops and returns to normal TV, GREEN resets only the audio delay, YELLOW starts Auto sync and BLUE opens the Sync controls. Keys 1/3 change the audio delay and 4/6 the video delay; MENU opens Setup and INFO opens EPG Mapping."]
    ],
    videosTitle: "Watch how it works", videosLead: "Video spaces are ready. Real recordings will be added in the next step.",
    videos: [
      {id:"quick-start",title:"Start with your first channel",text:"Open Audio Shift, choose commentary and return to watching."},
      {id:"sync-demo",title:"Adjust audio and video timing",text:"Demonstrate both delay directions, fine adjustments and Auto sync where available."},
      {id:"web-demo",title:"Use the web manager",text:"Scan the QR code, import a playlist and organize streams from a phone or computer."}
    ],
    compatibility: "Ready to try it?", compatibilityLead: "Choose the package that matches your receiver and Python version.",
    columns: ["Image / platform", "Architecture", "Package"], platforms: [["DreamOS", "ARM64", ".deb"], ["OE-Alliance · Python 3.13", "Cortex-A15", ".ipk"], ["OE-Alliance · Python 3.14", "Cortex-A15", ".ipk"], ["OE-Alliance · Python 3.14", "AArch64", ".ipk"]],
    compatibilityNote: "Features vary with your installed build, receiver and image. Update to the latest version to get Auto sync and the newest options.",
    installHeading: "Install on the receiver", installText: "Run this command through SSH or Telnet. The installer detects a supported platform and downloads the matching latest package.",
    restart: "Installation restarts Enigma2 and interrupts viewing. To skip the automatic restart, append: sh -s -- --no-restart instead of the final sh.",
    copy: "Copy command", copied: "Copied", copyFailed: "Select and copy the command", releases: "View release packages", changelog: "Release notes", metadata:"Update information",
    faqTitle: "Questions before you start", faq: [
      ["Does Audio Shift replace the TV picture?", "Its main use is to keep the satellite channel picture while playing separate IP commentary. You can also delay the picture when the commentary arrives late."],
      ["Do I need an internet connection?", "IP streams, online EPG, provider playlists and update downloads need a network connection. The web manager is reached through your receiver’s local network address."],
      ["Do I need a hard disk?", "A RAM buffer can provide video delay without a disk on supported receivers and images. Otherwise, configure suitable timeshift storage. The maximum usable delay depends on the system and the stream."],
      ["What if Auto sync cannot find a match?", "Use the manual audio and video delay controls. Try Auto sync again a little later in the match, or pick another commentary source."],
      ["Are commentary subscriptions included?", "Audio Shift manages and plays your configured sources. Any required subscription, token or access to an external service is separate."]
    ],
    screenshot: "Screenshot to be added", video: "Video to be added", capture: "Planned capture", overviewCaption:"Main screen while a commentary stream plays: services on the left, streams with live EPG, and engine, buffer and delay status on top.",
    captures: {"overview": "Main screen while a commentary stream plays: services on the left, streams with live EPG, and engine, buffer and delay status on top.", "sync": "Sync screen: video and audio delay with Stop, Apply, Reset and Auto sync.", "autosync": "Auto sync on screen (Arabic interface): progress steps, then Synced.", "sources": "Audio sources in Grid layout (left) and List layout (right).", "providers": "Web manager › Playlists: known services, FoxFM and Online EPG auto-link (token hidden).", "epg": "EPG Mapping: choose a stream, then the guide channel to link it to.", "web": "Web manager › Streams: services, stream URLs, EPG links and reordering.", "appearance": "Grid layout in Charcoal beside List layout in Midnight blue.", "setup": "Setup screen with the web manager QR code (token hidden)."},
    footer: "Audio Shift for Enigma2", footerNote:"English & Arabic feature guide · Version 1.6.4"
  },
  ar: {
    title:"Audio Shift — المميزات ودليل الاستخدام", nav:["المميزات","شروحات الفيديو","التثبيت","الأسئلة الشائعة"],
    heading:"شاهد القناة بالتعليق اللي تحبه",
    intro:"خلّ الصورة من القناة الفضائية، واختر التعليق اللي يناسبك. اضبط التوقيت بينهما، واستمتع بالمشاهدة مع Audio Shift.",
    explore:"استعرض المميزات",install:"دليل التثبيت",
    draft:"",
    more:"تفاصيل أكثر",
    start:"ابدأ بثلاث خطوات",startLead:"افتح قناتك، اختر التعليق، واضبط التوقيت.",
    steps:[
      ["افتح القناة","انتقل إلى قناة فضائية مباشرة، ثم افتح Audio Shift من قائمة الإضافات أو قائمة الملحقات أو قائمة الصوت."],
      ["اختر مصدر الصوت","اختر بث التعليق من قوائمك. تشغّل الإضافة الصوت عبر الإنترنت مع استمرار مشاهدة صورة القناة."],
      ["اضبط المزامنة","اضبط تأخير الصوت أو الصورة، أو استخدم المزامنة التلقائية إذا كانت متاحة. فعّل تذكّر الإعدادات لاستعادة المصدر والتأخير عند العودة للقناة."]
    ],
    featuresTitle:"وش تقدر تسوي بالإضافة؟",featuresLead:"هذه أهم المميزات، وتقدر تفتح التفاصيل لأي ميزة تهمك.",
    features:[
      {id:"sync",title:"زامن التعليق مع الصورة",text:"قد يصل التعليق عبر الإنترنت في وقت مختلف عن البث الفضائي. تمنحك شاشة المزامنة تحكماً مستقلاً في تأخير الصوت والصورة لتقريب التوقيت بينهما.",bullets:["أخّر الصوت إذا سبق التعليق الصورة، أو أخّر الصورة إذا وصل التعليق بعدها.","اضبط التوقيت بخطوات 0.1 أو 0.2 أو 0.5 أو ثانية واحدة؛ وتتيح الشيفرة الحالية تأخيراً يصل إلى 90 ثانية.","طبّق التغييرات أو صفّر التأخير أو أوقف التشغيل من شاشة المزامنة.","اضغط المزامنة التلقائية ليُضبط التأخير عنك، ثم عدّله بدقة إذا أردت."],note:"يحتاج تأخير الصورة إلى جهاز وصورة نظام يدعمانه. وإذا لم تنجح المزامنة التلقائية، اضبط التأخير يدوياً."},
{"id": "autosync", "title": "خلّ المزامنة التلقائية تضبطها عنك", "text": "شغّل مصدر التعليق على قناتك، ثم اضغط الأصفر (مزامنة تلقائية) في الشاشة الرئيسية، أو الأزرق داخل شاشة المزامنة. تضبط الإضافة التأخير عنك خلال ثوانٍ.", "bullets": ["تظهر لوحة تعرض التقدّم أثناء العمل: استماع، مطابقة، تطبيق، تحقق.", "عند الانتهاء تظهر «تمت المزامنة» وتُغلق اللوحة تلقائياً.", "اضغط EXIT في أي وقت للإلغاء.", "يمكنك تعديل النتيجة بدقة من شاشة المزامنة."], "note": "إذا لم تنجح المزامنة التلقائية، أعد المحاولة بعد قليل أو اضبط التأخير يدوياً من شاشة المزامنة."},
      {id:"sources",title:"اجمع مصادر الصوت في مكان واحد",text:"تصفح مصادر التعليق بعرض شبكي أو قائمة مختصرة، مع أسماء المصادر وشعارات القنوات لتسهيل الاختيار.",bullets:["أضف رابط بث منفرداً أو استورد قائمة M3U.","أضف مصدر IPTV برابط قائمة أو حساب Xtream واختر مصادر البث التي تحتاجها.","حدّث القوائم عند تغيّر المصادر، واختر ملف قائمة محلياً من الإعدادات.","تحكم بمستوى صوت التعليق باستخدام أزرار الصوت المعتادة في الريموت."]},
      {id:"providers",title:"أعدّ خدمات التعليق الخاصة بك",text:"تضم الإعدادات خيارات مخصصة لخدمات الصوت المدعومة، إلى جانب قوائمك وروابط البث الخاصة بك.",bullets:["أدخل الرمز أو الرابط لخدمات SatFamily أو Orange أو Best أو AnisFM.","أضف قائمة FoxFM أو حدّثها من الخيار المخصص لها.","أدر قوائم الخدمات ومصادرها عبر مدير الويب."],note:"قد تتطلب الخدمة اشتراكاً مستقلاً أو بيانات دخول صالحة. ويتحكم مزوّد الخدمة في توفر البث ومحتواه."},
      {id:"epg",title:"اعرف ما يُعرض الآن",text:"اربط مصدر التعليق ببيانات دليل البرامج لتسهيل معرفة المباراة أو البرنامج الذي تريد متابعته.",bullets:["اربط دليل البرامج من الدليل عبر الإنترنت أو باقات المفضلة أو باقات القمر الصناعي.","استخدم الربط التلقائي للدليل عبر الإنترنت للمساعدة في ربط القنوات المعروفة.","اعرض معلومات البرامج للمصادر المرتبطة عند توفر البيانات.","أدر ربط القنوات والشعارات من مدير الويب."],note:"تعتمد تغطية الدليل على القناة والربط ومصدر البيانات عبر الإنترنت. ولا تتوفر بيانات برامج لكل مصدر صوت."},
      {id:"web",title:"أدر مصادرك من المتصفح",text:"افتح مدير ويب Audio Shift من هاتف أو كمبيوتر متصل بالشبكة نفسها. يمكنك مسح رمز QR في الإعدادات للوصول إلى عنوانه.",bullets:["ابحث باسم المصدر أو الرابط أو القناة المرتبطة، واختر عرضاً مريحاً أو مختصراً للصفوف.","أضف المصادر وعدّلها ورتّبها واحذفها، مع أدوات تحديد لتنفيذ إجراءات جماعية.","استورد القوائم وحدّثها وأدر مصادر IPTV.","راجع القنوات التي تستخدم مصدراً معيناً، وعدّل ربط الشعارات وتراجع عن عمليات الحذف المدعومة.","استخدم المنفذ الافتراضي 7777 أو غيّره من الإعدادات."]},
      {id:"appearance",title:"اختر المظهر المناسب لك",text:"اختر طريقة عرض وألواناً واضحة تناسب شاشة التلفزيون وتجربة المشاهدة.",bullets:["بدّل بين العرض الشبكي وعرض القائمة.","اختر ألوان Charcoal أو Midnight blue أو Graphite أو Plum.","استخدم شعارات Picons من مجلد مخصص، مع مطابقتها حسب اسم المصدر.","اختر الإنجليزية أو العربية أو لغة جهاز الاستقبال."]},
      {id:"setup",title:"احفظ إعداداتك وتابع التحديثات",text:"احفظ اختياراتك المتكررة، وحدد مكان التخزين المؤقت للتأخير، وتحقق من التحديثات من داخل الإضافة.",bullets:["تذكّر مصدر الصوت والتأخير لكل قناة واستعدهما عند العودة إليها.","اختر التخزين التلقائي أو مساحة التايم شيفت الخاصة بك أو الذاكرة العشوائية عند دعمها.","اختر حجماً للذاكرة المؤقتة من 128 إلى 512 ميجابايت؛ ويتوقف التأخير الفعلي على معدل بث القناة والذاكرة المتاحة.","فعّل التحقق التلقائي من التحديثات أو تحقق يدوياً، واقرأ ملاحظات الإصدار وثبّت التحديث المناسب.","تحقق من تحديثات روابط البث والشعارات إذا كان إصدارك يدعمها."]}
    ],
    everyday:"أثناء المشاهدة اليومية",extras:[
      ["إعدادات محفوظة لكل قناة","يمكن لكل قناة استعادة مصدر التعليق والتأخير الخاصين بها. ويمكنك تعطيل هذا الخيار إذا كنت تفضّل الاختيار اليدوي."],
      ["الإيقاف المؤقت والاستئناف","أوقف الصورة مؤقتاً متى احتجت، ويستمر التعليق. عند الاستئناف تعيد الإضافة التوافق بينهما، ويشمل التأخير المعروض مدة الإيقاف."],
      ["إيقاف التعليق","اضغط الأحمر (إيقاف) لإنهاء التعليق والعودة إلى صوت القناة المعتاد."],
      ["أزرار الريموت","في الشاشة الرئيسية: الأحمر يوقف التعليق ويرجعك للقناة، والأخضر يصفّر تأخير الصوت فقط، والأصفر يبدأ المزامنة التلقائية، والأزرق يفتح شاشة المزامنة. الأزرار 1/3 تغيّر تأخير الصوت و4/6 تأخير الصورة، وMENU يفتح الإعدادات، وINFO يفتح ربط دليل البرامج."]
    ],
    videosTitle:"شاهد طريقة الاستخدام",videosLead:"أماكن الفيديوهات جاهزة. سنضيف تسجيلات فعلية في الخطوة التالية.",
    videos:[{id:"quick-start",title:"ابدأ مع قناتك الأولى",text:"افتح Audio Shift واختر التعليق ثم تابع المشاهدة."},{id:"sync-demo",title:"اضبط توقيت الصوت والصورة",text:"شرح تأخير الصوت وتأخير الصورة والضبط الدقيق والمزامنة التلقائية عند توفرها."},{id:"web-demo",title:"استخدم مدير الويب",text:"امسح رمز QR واستورد قائمة ورتّب المصادر من الهاتف أو الكمبيوتر."}],
    compatibility:"جاهز تجربها؟",compatibilityLead:"اختر الحزمة المناسبة لجهازك وإصدار Python عندك.",
    columns:["النظام / المنصة","المعمارية","الحزمة"],platforms:[["DreamOS","ARM64",".deb"],["OE-Alliance · Python 3.13","Cortex-A15",".ipk"],["OE-Alliance · Python 3.14","Cortex-A15",".ipk"],["OE-Alliance · Python 3.14","AArch64",".ipk"]],
    compatibilityNote:"قد تختلف المميزات حسب إصدار الإضافة وجهازك وصورة النظام. حدّث إلى آخر إصدار لتحصل على المزامنة التلقائية وأحدث الخيارات.",
    installHeading:"التثبيت على جهاز الاستقبال",installText:"نفّذ الأمر التالي عبر SSH أو Telnet. يتعرف المثبّت على المنصة المدعومة ويحمّل أحدث حزمة مناسبة.",
    restart:"يعيد التثبيت تشغيل Enigma2 ويقطع المشاهدة. لتجاوز إعادة التشغيل التلقائية، استبدل sh الأخيرة بـ sh -s -- --no-restart.",
    copy:"نسخ الأمر",copied:"تم النسخ",copyFailed:"حدد الأمر وانسخه",releases:"عرض حزم الإصدارات",changelog:"ملاحظات الإصدارات",metadata:"معلومات التحديث",
    faqTitle:"أسئلة قبل البدء",faq:[
      ["هل تستبدل الإضافة صورة القناة؟","الاستخدام الأساسي هو الاحتفاظ بصورة القناة الفضائية وتشغيل تعليق منفصل عبر الإنترنت. ويمكنك أيضاً تأخير الصورة إذا وصل التعليق متأخراً."],
      ["هل أحتاج إلى اتصال بالإنترنت؟","تحتاج مصادر البث ودليل البرامج عبر الإنترنت وقوائم الخدمات وتنزيل التحديثات إلى اتصال بالشبكة. أما مدير الويب فيُفتح عبر عنوان جهاز الاستقبال داخل الشبكة المحلية."],
      ["هل أحتاج إلى قرص صلب؟","يمكن استخدام الذاكرة العشوائية لتأخير الصورة دون قرص على الأجهزة وصور النظام المدعومة. وإلا، جهّز مساحة مناسبة للتايم شفت. وتعتمد مدة التأخير المتاحة على النظام والبث."],
      ["ماذا لو لم تجد المزامنة التلقائية تطابقاً؟","استخدم التحكم اليدوي بتأخير الصوت والصورة. أو أعد المحاولة بعد قليل من المباراة، أو اختر مصدر تعليق آخر."],
      ["هل تتضمن الإضافة اشتراكات التعليق؟","تدير Audio Shift المصادر التي تضيفها وتشغّلها. وأي اشتراك أو رمز أو صلاحية وصول مطلوبة لخدمة خارجية تكون منفصلة."]
    ],
    screenshot:"ستُضاف لقطة الشاشة هنا",video:"سيُضاف الفيديو هنا",capture:"اللقطة المطلوبة",overviewCaption:"الشاشة الرئيسية أثناء تشغيل التعليق: الخدمات على اليمين، والمصادر مع دليل البرامج، وحالة المحرك والمخزن والتأخير في الأعلى.",
    captures:{"overview": "الشاشة الرئيسية أثناء تشغيل التعليق: الخدمات على اليمين، والمصادر مع دليل البرامج، وحالة المحرك والمخزن والتأخير في الأعلى.", "sync": "شاشة المزامنة: تأخير الصورة والصوت مع أزرار الإيقاف والتطبيق والتصفير والمزامنة التلقائية.", "autosync": "المزامنة التلقائية على الشاشة: خطوات التقدّم ثم «تمت المزامنة».", "sources": "مصادر الصوت بالعرض الشبكي (يمين) وبالقائمة (يسار).", "providers": "مدير الويب › قوائم التشغيل: الخوادم المعروفة وقائمة FoxFM والربط التلقائي بدليل البرامج (الرمز مخفي).", "epg": "ربط دليل البرامج: اختر المصدر ثم قناة الدليل التي تريد ربطه بها.", "web": "مدير الويب › المصادر: الخدمات وروابط البث وربط الدليل والترتيب.", "appearance": "العرض الشبكي بالألوان الفحمية بجانب العرض كقائمة بالأزرق الليلي.", "setup": "شاشة الإعدادات مع رمز QR لمدير الويب (الرمز مخفي)."},
    footer:"Audio Shift لأجهزة Enigma2",footerNote:"دليل المميزات بالعربية والإنجليزية · الإصدار 1.6.4"
  }
};
