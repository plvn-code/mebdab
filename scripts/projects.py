"""
Realizacje (projects) — the single source for src/data/projects.json.
Facts come ONLY from the client's Instagram captions (research/captions.txt) and mebdab.pl texts.
Images: "ig:<CODE>_<i>" (research/stage/ig) or "site:<name>" (research/stage/site). First image = cover.
Video: Instagram reel code (research/stage/video/<code>.mp4), poster = its ig cover.
Categories: kuchnie, szafy, lazienki, salon, wnetrza.
"""

PROJECTS = [
    dict(
        slug="wyspa-z-forniru",
        cats=["kuchnie", "wnetrza"],
        featured=True,
        title=["Kuchnia z fornirowaną wyspą", "Kitchen with a veneered island"],
        lead=[
            "Fornir, ryflowane i zaoblone boki w lakierze, złoty cokół. Wyspa, która stała się sercem domu.",
            "Veneer, fluted rounded lacquered sides and a gold plinth. An island that became the heart of the house.",
        ],
        body=[
            [
                "Są projekty, które wymagają nie tylko precyzji wykonania, ale również odwagi w realizacji nietuzinkowych pomysłów. W tym domu wykonaliśmy meble na wymiar do wszystkich pomieszczeń.",
                "Największą ozdobą kuchni jest wyspa: wykonana z forniru, wykończona zaoblonymi, ryflowanymi bokami lakierowanymi oraz eleganckim cokołem w złotym kolorze. Za koncepcję i projekt odpowiada studio Szyk Studio — naszym zadaniem było przełożenie tej wizji na rzeczywistość.",
            ],
            [
                "Some projects call not only for precise workmanship but also for the courage to build unconventional ideas. In this house we made bespoke furniture for every room.",
                "The kitchen's centrepiece is the island: veneered, finished with rounded, fluted lacquered sides and an elegant gold-coloured plinth. Concept and design by Szyk Studio — our job was to turn that vision into reality.",
            ],
        ],
        facts=[
            [["Zakres", "Scope"], ["Meble do całego domu", "Furniture for the whole house"]],
            [["Materiały", "Materials"], ["Fornir naturalny, fronty lakierowane, ryflowanie", "Natural veneer, lacquered fronts, fluting"]],
            [["Projekt", "Design"], ["Szyk Studio", "Szyk Studio"]],
            [["Publikacja", "Featured in"], ["Magazyn „Wnętrza Domów”", "„Wnętrza Domów” magazine"]],
        ],
        press=True,
        imgs=["ig:DZCfuRVDDWP_0", "ig:DZCfuRVDDWP_2", "ig:DZCfuRVDDWP_1", "ig:DZCfuRVDDWP_3", "ig:DZCfuRVDDWP_4",
              "ig:DZCfuRVDDWP_5", "ig:DZCfuRVDDWP_6", "ig:DZCfuRVDDWP_7", "ig:DZCfuRVDDWP_8"],
    ),
    dict(
        slug="ponadczasowe-mieszkanie",
        cats=["wnetrza", "kuchnie", "lazienki"],
        featured=True,
        title=["Ponadczasowe mieszkanie", "A timeless apartment"],
        lead=[
            "Kuchnia, łazienka, salon i sypialnia — spójne wnętrze wykonane kompleksowo przez naszą firmę.",
            "Kitchen, bathroom, living room and bedroom — one coherent interior, made entirely by us.",
        ],
        body=[
            [
                "Tworzymy spójne i funkcjonalne wnętrza, od kuchni, łazienek i garderób, po szafy oraz zabudowy na wymiar. To realizacja, która mimo upływu czasu nie traci na aktualności.",
                "Wnętrze zaprojektowało i wystylizowało Szyk Studio, a realizacja została opublikowana w magazynie „Wnętrza Domów”.",
            ],
            [
                "We create coherent, functional interiors — from kitchens, bathrooms and walk-in closets to wardrobes and bespoke built-ins. This is a project that still feels current years later.",
                "Interior design and styling by Szyk Studio; the project was published in „Wnętrza Domów” magazine.",
            ],
        ],
        facts=[
            [["Zakres", "Scope"], ["Kompleksowa zabudowa mieszkania", "Complete apartment fit-out"]],
            [["Projekt i stylizacja", "Design & styling"], ["Szyk Studio", "Szyk Studio"]],
            [["Publikacja", "Featured in"], ["Magazyn „Wnętrza Domów”", "„Wnętrza Domów” magazine"]],
        ],
        press=True,
        imgs=["site:IMGP9219-1", "site:IMGP9267-1", "site:IMGP9147-1", "site:IMGP9162", "site:IMGP9234", "site:IMGP9243",
              "site:IMGP9168", "site:IMGP9159", "site:IMGP9362", "ig:DYUlmMgDIcz_0"],
    ),
    dict(
        slug="zielona-wyspa",
        cats=["kuchnie", "salon"],
        featured=True,
        title=["Zielona wyspa i domowa biblioteka", "A green island and a home library"],
        lead=[
            "Zieleń, która nadaje wnętrzu charakter — i przeszklona witryna porządkująca strefę salonu.",
            "Green that gives the room its character — and a glazed cabinet that organises the living area.",
        ],
        body=[
            [
                "Główną rolę gra tu zielona wyspa kuchenna, która pięknie kontrastuje z jasną zabudową.",
                "Całość uzupełnia przeszklona witryna, która porządkuje strefę salonu i eksponuje domową biblioteczkę.",
            ],
            [
                "The lead role goes to the green kitchen island, set against light cabinetry.",
                "A glazed display cabinet completes the space — it organises the living area and shows off the family library.",
            ],
        ],
        facts=[
            [["Zakres", "Scope"], ["Kuchnia z wyspą, witryna w salonie", "Kitchen with island, living-room display cabinet"]],
            [["Wykończenie", "Finish"], ["Fronty lakierowane", "Lacquered fronts"]],
        ],
        imgs=["ig:DZ4hBNBDO8M_0", "site:386033c2-9140-410f-9054-c7bb36e043cc-1", "ig:DZ4hBNBDO8M_1", "ig:DZ4hBNBDO8M_2",
              "ig:DZ4hBNBDO8M_3"],
    ),
    dict(
        slug="kuchnia-targowa-2025",
        cats=["kuchnie"],
        featured=True,
        title=["Fornir, jasny lakier i zaoblone formy", "Veneer, pale lacquer and rounded forms"],
        lead=[
            "Kuchnia, którą prezentowaliśmy na targach Warsaw Home Furniture w Nadarzynie.",
            "The kitchen we showed at the Warsaw Home Furniture fair in Nadarzyn.",
        ],
        body=[
            [
                "Jedna z naszych ulubionych realizacji, dopracowana w każdym detalu. Połączenie naturalnego forniru, jasnego lakieru i zaoblonych form okazało się strzałem w dziesiątkę — stoisko przyciągało spojrzenia przez wszystkie dni targów.",
                "Projekt i wykonanie: MEB DĄB.",
            ],
            [
                "One of our favourite projects, refined down to the last detail. Natural veneer, pale lacquer and rounded forms proved a perfect match — the stand drew attention throughout the fair.",
                "Design and build: MEB DĄB.",
            ],
        ],
        facts=[
            [["Materiały", "Materials"], ["Fornir naturalny, fronty lakierowane i zaoblone", "Natural veneer, lacquered and rounded fronts"]],
            [["Projekt", "Design"], ["MEB DĄB", "MEB DĄB"]],
            [["Pokaz", "Shown at"], ["Warsaw Home Furniture, Nadarzyn", "Warsaw Home Furniture, Nadarzyn"]],
        ],
        imgs=["ig:DZxPJpIDLMZ_0", "ig:DZxPJpIDLMZ_3", "ig:DZxPJpIDLMZ_4", "ig:DZxPJpIDLMZ_1", "ig:DZxPJpIDLMZ_2"],
    ),
    dict(
        slug="kuchnia-targowa-2026",
        cats=["kuchnie"],
        title=["Kuchnia z targów Warsaw Home 2026", "Kitchen from Warsaw Home 2026"],
        lead=[
            "Nasza tegoroczna kuchnia targowa — dostała od Was mnóstwo komplementów.",
            "This year's fair kitchen — it earned a lot of compliments from you.",
        ],
        body=[
            [
                "Kuchnię prezentowaliśmy na targach Warsaw Home Furniture w Nadarzynie. Ekspozycja została wystawiona na sprzedaż w wyjątkowej ofercie cenowej — zapytaj nas o szczegóły i dostępność.",
            ],
            [
                "We presented this kitchen at the Warsaw Home Furniture fair in Nadarzyn. The display kitchen was offered for sale at a special price — ask us about details and availability.",
            ],
        ],
        facts=[
            [["Pokaz", "Shown at"], ["Warsaw Home Furniture 2026", "Warsaw Home Furniture 2026"]],
            [["Oferta", "Offer"], ["Ekspozycja — zapytaj o dostępność", "Display kitchen — ask about availability"]],
        ],
        video="De39uMhC5aW",
        imgs=["ig:De39uMhC5aW_0"],
    ),
    dict(
        slug="fornir-i-swiatlo",
        cats=["kuchnie"],
        title=["Naturalny fornir i podświetlana witryna", "Natural veneer and a lit display cabinet"],
        lead=[
            "Piękne usłojenie stało się prawdziwą ozdobą tej kuchni.",
            "The beautiful grain became the true ornament of this kitchen.",
        ],
        body=[
            [
                "W tej realizacji postawiliśmy na naturalny fornir. Witrynka to efekt niezwykle misternej i precyzyjnej pracy — zobaczcie, jak pracuje w niej światło.",
                "W takich detalach kryje się magia dobrze zaprojektowanych i wykonanych mebli.",
            ],
            [
                "Here we went for natural veneer. The display cabinet is the result of intricate, precise work — watch how the light plays inside it.",
                "That is where the magic of well-designed, well-made furniture lies: in the details.",
            ],
        ],
        facts=[[["Materiały", "Materials"], ["Fornir naturalny, szkło, podświetlenie", "Natural veneer, glass, lighting"]]],
        video="DfPSkgAide3",
        imgs=["ig:DfPSkgAide3_0", "ig:Ddv8RyjgnL5_0", "ig:Ddv8RyjgnL5_1"],
    ),
    dict(
        slug="forest-hub-popowo",
        cats=["kuchnie"],
        featured=True,
        title=["Kuchnia w domu Forest Hub Popowo", "Kitchen at Forest Hub Popowo"],
        lead=[
            "Trwała, funkcjonalna zabudowa do intensywnie użytkowanego domu wypoczynkowego na wynajem.",
            "Durable, practical cabinetry for a busy holiday rental house.",
        ],
        body=[
            [
                "Odpowiadaliśmy za kompleksowe wykonanie zabudowy meblowej na podstawie projektu architekta. Celem była przestrzeń trwała, funkcjonalna i estetyczna — taka, która sprawdzi się w domu na wynajem.",
                "Naturalne dekory drewna, otwarte półki oraz minimalistyczne fronty stworzyły lekką i spójną zabudowę, która współgra z aranżacją wnętrza i otaczającą naturą.",
            ],
            [
                "We carried out the complete furniture build to the architect's design. The goal: a durable, functional and beautiful space that works in a rental house.",
                "Natural wood decors, open shelving and minimal fronts make a light, coherent kitchen that fits the interior and the forest around it.",
            ],
        ],
        facts=[
            [["Zakres", "Scope"], ["Kompleksowa zabudowa kuchni", "Complete kitchen build"]],
            [["Projekt", "Design"], ["Projekt architekta", "Architect's design"]],
        ],
        imgs=["site:08F1F50F-5152-4BF5-8561-DC384669FFD5", "site:7E67FF4E-C88B-46D5-BD51-D69F946F29B0",
              "site:EC9F61F8-F3AF-4DD4-B789-9082B1B1C0A3", "site:FE6CF44D-3352-401E-9087-30CB838E66D5",
              "site:F1942730-120C-47CB-95AA-479DF4EEA9C0-1"],
    ),
    dict(
        slug="ryflowana-wyspa",
        cats=["kuchnie", "wnetrza"],
        title=["Ryflowana, zaokrąglona wyspa", "A fluted, rounded island"],
        lead=[
            "Nie każda realizacja od razu wygląda jak z katalogu — pokazujemy także proces.",
            "Not every project looks like a catalogue straight away — we show the process too.",
        ],
        body=[
            [
                "Meble są już zamontowane: kuchnia z ryflowaną, zaokrągloną wyspą, pojemne zabudowy oraz meble sypialni. Na zdjęciach kuchnia czeka jeszcze na blaty i ostatnie prace wykończeniowe.",
            ],
            [
                "The furniture is installed: a kitchen with a fluted, rounded island, generous storage and bedroom furniture. In the photos the kitchen is still waiting for its worktops and final finishing.",
            ],
        ],
        facts=[[["Zakres", "Scope"], ["Kuchnia, zabudowy, sypialnia", "Kitchen, built-ins, bedroom"]]],
        imgs=["ig:DcxwevLgtfI_1", "ig:DcxwevLgtfI_0", "ig:DcxwevLgtfI_2", "ig:DcxwevLgtfI_3", "ig:DcxwevLgtfI_4",
              "ig:DcxwevLgtfI_5"],
    ),
    dict(
        slug="nowoczesnie-i-otulajaco",
        cats=["kuchnie"],
        title=["Nowocześnie, ale otulająco", "Modern, yet cosy"],
        lead=["Zestawienie kolorów, które jest nowoczesne i przytulne zarazem.", "A colour pairing that is modern and cosy at once."],
        body=[
            ["Nasza kolejna realizacja i zestawienie kolorów, które otula wnętrze. Na zdjęciach kuchnia czeka jeszcze na blaty, które postawią kropkę nad „i”."],
            ["Another project of ours, with a colour palette that wraps the room in warmth. In the photos the kitchen is still waiting for the worktops that will finish it off."],
        ],
        facts=[[["Zakres", "Scope"], ["Zabudowa kuchenna", "Kitchen cabinetry"]]],
        imgs=["ig:Dd3ZWLHguv6_0", "ig:Dd3ZWLHguv6_1", "ig:Dd3ZWLHguv6_2", "ig:Dd3ZWLHguv6_3"],
    ),
    dict(
        slug="cieplo-i-czern",
        cats=["kuchnie", "lazienki"],
        title=["Ciepła kolorystyka i czarne dodatki", "Warm tones, black accents"],
        lead=["Połączenie, które tworzy ponadczasową i harmonijną aranżację.", "A combination that makes for a timeless, harmonious interior."],
        body=[
            ["Przytulne wnętrze, ciepła kolorystyka i eleganckie czarne dodatki. Kuchnia, łazienka i zabudowy — zawsze dopasowane do przestrzeni, potrzeb i stylu domowników."],
            ["A cosy interior, warm colours and elegant black accents. Kitchen, bathroom and built-ins — always fitted to the space, the household's needs and its style."],
        ],
        facts=[[["Zakres", "Scope"], ["Kuchnia, łazienka, zabudowy", "Kitchen, bathroom, built-ins"]]],
        imgs=["ig:DcQXmfyAja2_0", "ig:DcQXmfyAja2_1", "ig:DcQXmfyAja2_2", "ig:DcQXmfyAja2_3"],
    ),
    dict(
        slug="prostota-z-witryna",
        cats=["kuchnie"],
        title=["Piękno w prostocie", "Beauty in simplicity"],
        lead=["Minimalistyczna, funkcjonalna kuchnia z witrynką, która przełamuje zabudowę.", "A minimal, functional kitchen with a display cabinet that breaks up the run."],
        body=[
            ["Dużo miejsca na przechowywanie, spokojna forma i piękna witrynka, która nadaje zabudowie lekkości."],
            ["Plenty of storage, a calm form and a beautiful display cabinet that lightens the whole run of units."],
        ],
        facts=[[["Zakres", "Scope"], ["Zabudowa kuchenna z witryną", "Kitchen with display cabinet"]]],
        imgs=["ig:DdQxiqgAmJU_0", "ig:DdQxiqgAmJU_2", "ig:DdQxiqgAmJU_3", "ig:DdQxiqgAmJU_1"],
    ),
    dict(
        slug="lesny-dekor",
        cats=["kuchnie"],
        title=["Dekor inspirowany lasem", "A forest-inspired decor"],
        lead=["Prosta forma, minimalistyczna zabudowa i dekor inspirowany leśnym krajobrazem.", "A simple form, minimal cabinetry and a decor inspired by a forest landscape."],
        body=[
            ["Zdjęcia nadesłane przez naszych zadowolonych Klientów — dziękujemy!"],
            ["Photos sent in by our happy clients — thank you!"],
        ],
        facts=[[["Zakres", "Scope"], ["Zabudowa kuchenna", "Kitchen cabinetry"]]],
        imgs=["ig:DegnozSgm9j_0", "ig:DegnozSgm9j_1", "ig:DegnozSgm9j_2"],
    ),
    dict(
        slug="fronty-frezowane",
        cats=["kuchnie"],
        title=["Klasyka frontów frezowanych", "Classic profiled fronts"],
        lead=["Frezowane fronty lakierowane, witryny i ryflowana wyspa ze złotym detalem.", "Profiled lacquered fronts, glazed cabinets and a fluted island with a gold detail."],
        body=[
            ["Klasyczna forma w wydaniu na wymiar: frezowane fronty z naszej lakierni, przeszklone witryny z podświetleniem i wyspa z ryflowanym bokiem."],
            ["A classic look, made to measure: profiled fronts from our own paint shop, lit glazed cabinets and an island with a fluted side."],
        ],
        facts=[[["Wykończenie", "Finish"], ["Fronty lakierowane frezowane", "Profiled lacquered fronts"]]],
        imgs=["site:IMG_2495-1", "site:IMG_2494", "site:IMG_1787", "site:IMG_1744", "site:IMG_1745", "site:IMG_1741"],
    ),
    dict(
        slug="biel-i-czarny-blat",
        cats=["kuchnie"],
        title=["Biel z czarnym blatem", "White with a black worktop"],
        lead=["Klasyczne białe fronty, czarne blaty i wyspa w centrum kuchni.", "Classic white fronts, black worktops and an island at the centre."],
        body=[
            ["Jasna, klasyczna zabudowa z wyspą i szafami na sprzęt w zabudowie."],
            ["Light, classic cabinetry with an island and tall units for built-in appliances."],
        ],
        facts=[[["Zakres", "Scope"], ["Zabudowa kuchenna z wyspą", "Kitchen with island"]]],
        imgs=["site:IMG_1930", "site:IMG_1780"],
    ),
    dict(
        slug="biel-drewno-spizarnia",
        cats=["kuchnie"],
        title=["Biel, drewno i ukryta spiżarnia", "White, wood and a hidden pantry"],
        lead=["Duża, przestronna kuchnia z akcentem betonu i czarnej witryny.", "A large, airy kitchen with touches of concrete and a black display cabinet."],
        body=[
            [
                "Kuchnia w odcieniach bieli i ciepłego drewna z delikatnym akcentem betonu oraz czarnej witryny.",
                "Za zabudową ścienną idealnie schowana spiżarnia, która pomieści wiele sprzętów oraz artykułów spożywczych.",
            ],
            [
                "A kitchen in white and warm wood, with a subtle concrete accent and a black display cabinet.",
                "Behind the wall of tall units hides a pantry with room for appliances and plenty of supplies.",
            ],
        ],
        facts=[[["Zakres", "Scope"], ["Kuchnia ze spiżarnią", "Kitchen with walk-in pantry"]]],
        imgs=["ig:CMC-zmXJsuk_0", "ig:CMC-zmXJsuk_1", "ig:CMC-zmXJsuk_2", "ig:CMC-zmXJsuk_3", "ig:CMC-zmXJsuk_4",
              "ig:CMC-zmXJsuk_5", "ig:CMC-zmXJsuk_6", "ig:CMC-zmXJsuk_7", "ig:CMDQVWzpUdJ_2", "ig:CMEc_bOpbn3_1"],
    ),
    dict(
        slug="szafy-lakierowane",
        cats=["szafy"],
        featured=True,
        title=["Szafy z lakierowanymi frontami", "Wardrobes with lacquered fronts"],
        lead=["Dokładnie takie, jakie sobie wymarzysz.", "Exactly the way you imagine them."],
        body=[
            ["Zaoblone boki, gładkie fronty, fronty lustrzane albo delikatne frezowania… Ty masz pomysł, a my działamy. Fronty lakierujemy we własnej lakierni."],
            ["Rounded sides, flat fronts, mirrored fronts or subtle profiling… You bring the idea, we make it happen. Fronts are lacquered in our own paint shop."],
        ],
        facts=[[["Wykończenie", "Finish"], ["Lakier, zaoblenia, frezowania, lustra", "Lacquer, rounded edges, profiling, mirrors"]]],
        imgs=["ig:DdWYG5yApQS_1", "ig:DdWYG5yApQS_0", "ig:DdWYG5yApQS_4", "ig:DdWYG5yApQS_2", "ig:DdWYG5yApQS_3",
              "ig:DdWYG5yApQS_5", "ig:DdWYG5yApQS_6"],
    ),
    dict(
        slug="szafy-na-wymiar",
        cats=["szafy"],
        title=["Szafy i garderoby na wymiar", "Made-to-measure wardrobes and walk-ins"],
        lead=["Trwałe i spersonalizowane — to Ty decydujesz o każdej półce.", "Durable and personal — you decide on every shelf."],
        body=[
            [
                "Dużą zaletą szaf na wymiar jest trwałość oraz możliwość personalizacji wyglądu. Dostępne są różne kolory, materiały, fronty, lustra oraz systemy otwierania drzwi.",
                "Użytkownik sam decyduje o układzie półek, szuflad, drążków czy koszy — a my chętnie pomagamy w doborze materiałów, kolorystyki i funkcjonalności.",
            ],
            [
                "The great advantage of made-to-measure wardrobes is durability and a look you can personalise. Choose from various colours, materials, fronts, mirrors and door systems.",
                "You decide on the layout of shelves, drawers, rails and baskets — and we are happy to help you pick materials, colours and fittings.",
            ],
        ],
        facts=[[["Zakres", "Scope"], ["Szafy wnękowe, przesuwne, garderoby", "Built-in and sliding wardrobes, walk-ins"]]],
        imgs=["ig:DYXBmktjJpR_3", "ig:DYXBmktjJpR_0", "ig:DYXBmktjJpR_1", "ig:DYXBmktjJpR_2", "ig:DYXBmktjJpR_4",
              "ig:DYXBmktjJpR_5", "site:garberoda-mebdab"],
    ),
    dict(
        slug="drewno-i-czern",
        cats=["szafy", "salon"],
        title=["Ciepłe drewno i czerń", "Warm wood and black"],
        lead=["Lustrzana szafa wnękowa w czarnej, metalowej ramie z poziomymi szprosami.", "A mirrored built-in wardrobe in a black metal frame with horizontal glazing bars."],
        body=[
            [
                "W tym projekcie połączyliśmy ciepły dekor drewna z czernią. W realizacji znalazły się m.in. zabudowy w dekorze drewnopodobnym, maskownica grzejnika, ścianka tapicerowana i lamele ścienne.",
                "Kluczowym elementem jest szafa w metalowej ramie — wprowadza loftowy akcent, nie odbierając wnętrzu przytulności.",
            ],
            [
                "Here we paired a warm wood decor with black. The project includes wood-effect built-ins, a radiator cover, an upholstered wall panel and wall slats.",
                "The key piece is the wardrobe in a metal frame — a loft accent that keeps the room cosy.",
            ],
        ],
        facts=[[["Zakres", "Scope"], ["Szafa wnękowa, zabudowy, lamele, panel tapicerowany", "Built-in wardrobe, cabinetry, slats, upholstered panel"]]],
        imgs=["ig:DZcQz7djNh7_0", "ig:DZcQz7djNh7_1", "ig:DZcQz7djNh7_2", "ig:DZcQz7djNh7_3", "ig:DZcQz7djNh7_4",
              "ig:DZcQz7djNh7_5"],
    ),
    dict(
        slug="dwie-lazienki",
        cats=["lazienki"],
        featured=True,
        title=["Dwie łazienki, jedna koncepcja", "Two bathrooms, one concept"],
        lead=["Naturalny fornir i lakierowany MDF — z efektownym zaobleniem szafki pod umywalką.", "Natural veneer and lacquered MDF — with a striking rounded vanity unit."],
        body=[
            [
                "Zabudowy wykonaliśmy na wymiar z naturalnego forniru oraz lakierowanego MDF-u.",
                "Fornirowany MDF pozwolił nam wykonać efektowne zaoblenie szafki pod umywalką, które nadaje jej zupełnie nowy charakter i wizualną lekkość.",
            ],
            [
                "We made the units to measure from natural veneer and lacquered MDF.",
                "Veneered MDF let us create the rounded vanity unit, which gives it a whole new character and visual lightness.",
            ],
        ],
        facts=[[["Materiały", "Materials"], ["Fornir naturalny, lakierowany MDF", "Natural veneer, lacquered MDF"]]],
        imgs=["ig:DctCjrOAhwA_1", "ig:DctCjrOAhwA_0", "ig:DctCjrOAhwA_2", "ig:DctCjrOAhwA_3"],
    ),
    dict(
        slug="lazienka-drewno-czern",
        cats=["lazienki"],
        title=["Łazienka: drewno i czerń", "Bathroom in wood and black"],
        lead=["Minimalistyczne połączenie drewna i koloru czarnego.", "A minimal pairing of wood and black."],
        body=[["Propozycja mebli łazienkowych na wymiar — wisząca szafka pod blat z dwiema umywalkami."], ["Made-to-measure bathroom furniture — a wall-hung vanity for a double basin."]],
        facts=[[["Zakres", "Scope"], ["Meble łazienkowe", "Bathroom furniture"]]],
        imgs=["ig:CMHwxHWJeTE_0", "ig:CMHwxHWJeTE_1", "ig:CMHwxHWJeTE_2"],
    ),
    dict(
        slug="rtv-fornir-szklo",
        cats=["salon"],
        featured=True,
        title=["Zabudowa RTV z forniru i szkła miodowego", "Veneer media wall with honey glass"],
        lead=["Minimalistyczna forma, zintegrowana z wysoką witryną.", "A minimal form, integrated with a tall display cabinet."],
        body=[
            ["Zabudowa RTV z naturalnego forniru, zintegrowana z wysoką witryną. Eleganckie połączenie drewna ze szkłem miodowym."],
            ["A media wall in natural veneer, integrated with a tall display cabinet. An elegant pairing of wood and honey-tinted glass."],
        ],
        facts=[[["Materiały", "Materials"], ["Fornir naturalny, szkło miodowe", "Natural veneer, honey glass"]]],
        imgs=["ig:Dc5npbTgm6w_0", "ig:Dc5npbTgm6w_1"],
    ),
    dict(
        slug="witryna-idealna",
        cats=["salon"],
        title=["Witrynka idealna", "The perfect display cabinet"],
        lead=["Od projektu, przez detale, aż po finalny efekt — wszystko dopasowane do wnętrza Klientki.", "From design through details to the final result — all fitted to our client's interior."],
        body=[
            ["Marzy Ci się mebel, którego nie możesz znaleźć gotowego? Napisz do nas — stworzymy go razem."],
            ["Dreaming of a piece you can't find ready-made? Write to us — we'll create it together."],
        ],
        facts=[[["Zakres", "Scope"], ["Witryna na wymiar", "Made-to-measure display cabinet"]]],
        imgs=["ig:DdJfnUuKqCQ_0"],
    ),
    dict(
        slug="lamele-konsola-biuro",
        cats=["salon"],
        title=["Lamele, konsola i biuro", "Slats, a console and a home office"],
        lead=["Nie tylko kuchnie i łazienki — także meble pokojowe, biurowe i dekoracje.", "Not just kitchens and bathrooms — living-room and office furniture, and decor too."],
        body=[
            [
                "Lamele ścienne z szafką RTV, minimalistyczna konsola na metalowych nogach — piękno ukryte w prostocie.",
                "Zabudowa biurowa wykonana w białym macie z dodatkiem okleiny naturalnej.",
            ],
            [
                "Wall slats with a media unit, and a minimal console on metal legs — beauty in simplicity.",
                "A home-office build in matt white with natural veneer accents.",
            ],
        ],
        facts=[[["Zakres", "Scope"], ["Meble pokojowe i biurowe", "Living-room and office furniture"]]],
        imgs=["ig:CMMz9f8pBfR_0", "ig:CMcUWm3JZ5u_0", "ig:CMud0ZcJAaV_0", "ig:CMMz9f8pBfR_1", "ig:CMcUWm3JZ5u_1", "ig:CMcUWm3JZ5u_2"],
    ),
    dict(
        slug="sztukateria-szyk-studio",
        cats=["kuchnie"],
        title=["Kuchnia ze sztukaterią", "Kitchen with plaster mouldings"],
        lead=["Realizacja powstała we współpracy z Szyk Studio.", "Made in collaboration with Szyk Studio."],
        body=[["Jedna z naszych realizacji wykonanych we współpracy z Szyk Studio — klasyczne detale i jasna zabudowa."], ["One of our projects made with Szyk Studio — classic details and light cabinetry."]],
        facts=[[["Projekt", "Design"], ["Szyk Studio", "Szyk Studio"]]],
        video="C7PdV4HI11b",
        imgs=["ig:C7PdV4HI11b_0"],
    ),
]

# Extra media used by home/offer sections (not projects)
EXTRA = {
    "czeczot": ["ig:DYw5qO3DDg1_0", "ig:DYw5qO3DDg1_1", "ig:DYw5qO3DDg1_2", "ig:DYw5qO3DDg1_3"],
    "lakier": ["site:IMG_1832", "site:IMG_1845"],
    "viz": ["ig:Df14H5Asp76_0"],
    "fair": ["ig:DQR_9RCDARR_0", "ig:DaSu9qjs_Ea_0", "ig:Cyq_wLzraxo_0"],
    "kitchen_detail": ["ig:CMDQVWzpUdJ_1", "ig:CMDQVWzpUdJ_3", "ig:CMEc_bOpbn3_2"],
}
VIDEOS = ["De39uMhC5aW", "DfPSkgAide3", "C7PdV4HI11b", "Df14H5Asp76", "DQR_9RCDARR", "Cyq_wLzraxo"]
