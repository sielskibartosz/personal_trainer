// Teksty strony w dwóch językach.
// {price_one}, {price_pack}, {pack_per_session} itd. są automatycznie podmieniane na ceny z src/data/site.js
const translations = {
  pl: {
    navbar: {
      about: "O mnie",
      exercises: "Treningi",
      pricing: "Cennik",
      faq: "FAQ",
      contact: "Kontakt",
      title: "Bartosz Sielski",
      subtitle: "Trener personalny",
      cta: "Umów trening",
      menu: "Menu",
      language: "Język",
    },
    hero: {
      eyebrow: "Trener personalny Wrocław",
      title: "Bartosz Sielski – treningi personalne we Wrocławiu",
      lead: "Treningi dla osób, które chcą być sprawne, silne i czuć się dobrze na co dzień. Sport jako przyjemność, nie obowiązek.",
      ctaPrimary: "Pierwszy trening gratis",
      ctaSecondary: "Zobacz cennik",
      badge_1: "Pierwszy trening za 0 zł",
      badge_2: "Treningi w Twoim domu",
      badge_3: "Dla dzieci i dorosłych",
      badge_4: "Nadodrze · Ołbin · Śródmieście",
      imageAlt: "Sztanga na siłowni",
    },
    about: {
      title: "O mnie",
      hook: "Sprawność · Zdrowie · Sylwetka",
      photoAlt: "Bartosz Sielski – trener personalny",
      highlight_1: "Trenuję razem z Tobą",
      highlight_2: "Uczę techniki i prawidłowych wzorców ruchu",
      highlight_3: "Stawiam na zdrowie, sprawność i trwałe efekty",
      highlight_4: "Prowadzę również treningi w Twoim domu – zarówno dla dzieci w wieku szkolnym, jak i dorosłych",
      text: `Jestem trenerem personalnym we Wrocławiu – trenuję głównie na Nadodrzu, Ołbinie i w Śródmieściu. Prowadzę treningi budujące sprawność całego ciała, koordynację i siłę. Dla tych, którzy chcą czerpać radość z aktywności fizycznej.

Podczas zajęć nie tylko ćwiczymy — uczę także, jak samodzielnie planować treningi, rozumieć wzorce ruchowe i bezpiecznie korzystać z siłowni. Dzięki temu zyskasz pewność i wiedzę, by trenować skutecznie również na własną rękę.

Jeśli chcesz poprawić zdrowie, kondycję i sylwetkę — zapraszam! Organizuję również wyjazdy rowerowe i górskie, a czasem zamiast siłowni proponuję squasha lub ściankę wspinaczkową.`,
    },
    exercises: {
      title: "Czym się zajmujemy na treningach",
      text: "Każdy trening łączy kilka elementów. Kliknij, aby dowiedzieć się więcej.",
      more: "Dowiedz się więcej",
      stretching: "Rozciąganie",
      strength: "Siła",
      core: "Stabilizacja",
      cardio: "Wytrzymałość",
      short: {
        stretching: "Mobilność, regeneracja i zdrowa postawa – szczególnie przy pracy przy biurku.",
        strength: "Mocne mięśnie, kości i stawy oraz pewność ruchów na co dzień.",
        core: "Mięśnie głębokie, które chronią kręgosłup i poprawiają równowagę.",
        cardio: "Kondycja, serce i płuca – w formie, która sprawia przyjemność.",
      },
      other: "Inne elementy treningu",
    },
    back: "Wróć na stronę główną",
    categoryDescriptions: {
      default: "Wybierz kategorię ćwiczeń.",
      stretching: `Rozciąganie to stały element moich treningów. Pomaga rozluźnić napięte mięśnie, zmniejsza sztywność, wspiera regenerację i poprawia mobilność stawów.
Regularne rozciąganie zwiększa świadomość ciała i sprzyja utrzymaniu prawidłowej postawy.
Szczególnie polecam je osobom pracującym długo przy biurku — dla nich to jeden z najważniejszych elementów, który realnie poprawia komfort codziennego funkcjonowania.`,

      strength: `Trening siłowy wzmacnia mięśnie, kości i stawy, poprawia metabolizm i pomaga utrzymać zdrową masę ciała.
Silne, proporcjonalnie rozwinięte mięśnie zwiększają stabilność i pewność ruchów w życiu codziennym.
Dużą uwagę poświęcam pracy nóg — to one stanowią fundament całego ciała, wspierając równowagę, stabilność i komfort wykonywania prostych czynności, takich jak chodzenie, bieganie czy wchodzenie po schodach.
Podczas treningów pracujemy nad całym ciałem, aby unikać dysproporcji i zmniejszać ryzyko kontuzji.`,

      core: `Trening core, czyli mięśni głębokich brzucha i pleców, jest kluczowy dla stabilizacji całego ciała.
Silny core wspiera kręgosłup, poprawia równowagę i koordynację, a także zwiększa efektywność ćwiczeń wielostawowych, takich jak przysiady czy martwy ciąg.
Regularne ćwiczenia core ułatwiają wykonywanie codziennych ruchów i zmniejszają ryzyko kontuzji.
Polecam je również dzieciom i młodzieży, ponieważ wspierają rozwój prawidłowej postawy i koordynacji.
Na treningach korzystamy z gum oporowych, piłek fitness i innych akcesoriów, które świetnie angażują mięśnie głębokie.`,

      cardio: `Ćwiczenia takie jak bieganie, taniec, jazda na rowerze czy skakanka poprawiają wydolność serca i płuc, wspierają spalanie kalorii i podnoszą ogólną kondycję.
Wytrzymałość jest niezwykle ważna — wpływa na krążenie, odporność i energię na co dzień.
Stawiam na formy cardio, które sprawiają przyjemność — taniec, squash, górskie wyjścia czy po prostu dłuższy spacer to według mnie najlepsze i najzdrowsze rozwiązania.
Dla chętnych organizuję wyjazdy w góry, rowerowe lub inne aktywności, które mogą zastąpić bieganie na bieżni.`,
    },
    pricing: {
      title: "Cennik",
      intro: "Bez ukrytych opłat. Zacznij od darmowego treningu i zobacz, czy to dla Ciebie.",
      one: "Trening personalny",
      pack: "Pakiet 10 treningów",
      first: "Pierwszy trening",
      pair: "Trening w parze",
      kids: "Trening dla dzieci w wieku szkolnym w domu",
      free: "Gratis",
      popular: "Najlepsza cena",
      firstNote: "Poznajmy się – bez zobowiązań",
      oneNote: "Trening dopasowany do Ciebie",
      pairNote: "Trenuj z partnerem lub przyjacielem",
      packNote: "{pack_per_session} zł za trening – oszczędzasz {pack_savings} zł",
      cta: "Umów się",
    },
    faq: {
      title: "Najczęstsze pytania",
      items: [
        {
          q: "Ile kosztuje pierwszy trening?",
          a: "Pierwszy trening jest bezpłatny. To dobra okazja, żeby się poznać, porozmawiać o Twoich celach i sprawdzić, czy wspólne treningi są dla Ciebie.",
        },
        {
          q: "Gdzie odbywają się treningi?",
          a: "Trenuję we Wrocławiu – głównie na Nadodrzu, Ołbinie i w Śródmieściu. Zajęcia prowadzę na siłowni albo u Ciebie w domu, a czasem w plenerze: na rowerze, w górach, na squashu czy ściance wspinaczkowej.",
        },
        {
          q: "Czy muszę mieć doświadczenie na siłowni?",
          a: "Nie. Uczę techniki i prawidłowych wzorców ruchu od podstaw, a także tego, jak samodzielnie planować trening i bezpiecznie korzystać z siłowni.",
        },
        {
          q: "Czy prowadzisz treningi w domu?",
          a: "Tak. Prowadzę treningi w domu podopiecznego – zarówno dla dorosłych, jak i dla dzieci w wieku szkolnym.",
        },
        {
          q: "Czy mogę trenować w parze?",
          a: "Tak, prowadzę treningi w parze – to świetny sposób na wspólną motywację. Cena treningu w parze to {price_pair} zł.",
        },
        {
          q: "Czy opłaca się kupić pakiet?",
          a: "Pakiet 10 treningów kosztuje {price_pack} zł, czyli {pack_per_session} zł za trening zamiast {price_one} zł. Oszczędzasz {pack_savings} zł.",
        },
        {
          q: "Jak się umówić na trening?",
          a: "Zadzwoń lub napisz maila – dane kontaktowe znajdziesz poniżej. Ustalimy termin, miejsce i Twoje cele.",
        },
      ],
    },
    contact: {
      title: "Kontakt",
      area: "Wrocław – Nadodrze, Ołbin, Śródmieście",
      areaLabel: "Obszar",
      lead: "Umów się na pierwszy, darmowy trening. Zadzwoń lub napisz – odpowiem najszybciej, jak to możliwe.",
      phone: "Telefon",
      email: "Email",
      call: "Zadzwoń",
      write: "Napisz",
    },
    footer: {
      rights: "Wszelkie prawa zastrzeżone.",
      tagline: "Trener personalny Wrocław · Nadodrze · Ołbin · Śródmieście",
    },
    notFound: {
      title: "Nie znaleziono strony",
      text: "Ta strona nie istnieje albo została przeniesiona.",
    },
    seo: {
      homeTitle: "Trener personalny Wrocław – Nadodrze, Ołbin, Śródmieście | Bartosz Sielski",
      homeDescription:
        "Trener personalny we Wrocławiu (Nadodrze, Ołbin, Śródmieście). Siła, sprawność, zdrowie i sylwetka. Pierwszy trening gratis, treningi w parze i w domu – także dla dzieci.",
      categoryTitle: "{category} – trener personalny Wrocław | Bartosz Sielski",
      stretching:
        "Rozciąganie z trenerem personalnym we Wrocławiu: mobilność, regeneracja i prawidłowa postawa – szczególnie dla osób pracujących przy biurku. Pierwszy trening gratis.",
      strength:
        "Trening siłowy z trenerem personalnym we Wrocławiu: mocne mięśnie, kości i stawy, lepszy metabolizm i mniejsze ryzyko kontuzji. Pierwszy trening gratis.",
      core:
        "Trening core i stabilizacji we Wrocławiu: silne mięśnie głębokie, zdrowy kręgosłup, równowaga i koordynacja – dla dorosłych i dzieci. Pierwszy trening gratis.",
      cardio:
        "Trening wytrzymałościowy we Wrocławiu, który sprawia przyjemność: kondycja, zdrowe serce i więcej energii. Rower, góry, squash. Pierwszy trening gratis.",
    },
  },

  en: {
    navbar: {
      about: "About",
      exercises: "Training",
      pricing: "Pricing",
      faq: "FAQ",
      contact: "Contact",
      title: "Bartosz Sielski",
      subtitle: "Personal trainer",
      cta: "Book a session",
      menu: "Menu",
      language: "Language",
    },
    hero: {
      eyebrow: "Personal trainer Wrocław",
      title: "Bartosz Sielski – personal training in Wrocław",
      lead: "Training for people who want to be fit, strong and feel good every day. Sport as a pleasure, not a chore.",
      ctaPrimary: "First session free",
      ctaSecondary: "See pricing",
      badge_1: "First session for free",
      badge_2: "Training at your home",
      badge_3: "For kids and adults",
      badge_4: "Nadodrze · Ołbin · Śródmieście",
      imageAlt: "Barbell in the gym",
    },
    about: {
      title: "About Me",
      hook: "Fitness · Health · Performance",
      photoAlt: "Bartosz Sielski – personal trainer",
      highlight_1: "I train together with you",
      highlight_2: "I teach proper movement patterns and technique",
      highlight_3: "I focus on health, long-term progress, and sustainable results",
      highlight_4: "I also offer home training sessions for both school-age children and adults",
      text: `I'm a personal trainer in Wrocław, working mainly in Nadodrze, Ołbin and Śródmieście. I provide training focused on developing overall fitness, coordination, and strength. For those who want to enjoy being physically active.

During sessions, we do more than just exercise — I teach you how to plan your own workouts, understand movement patterns, and use the gym safely. This gives you the confidence and knowledge to train effectively on your own.

If you want to improve your health, fitness, and physique — I’d be happy to help! I also organize cycling and mountain trips, and sometimes offer squash or climbing wall sessions instead of traditional gym workouts.`,
    },
    exercises: {
      title: "What we work on",
      text: "Every session combines several elements. Click to learn more.",
      more: "Learn more",
      stretching: "Stretching",
      strength: "Strength",
      core: "Core",
      cardio: "Endurance",
      short: {
        stretching: "Mobility, recovery and healthy posture – especially for desk workers.",
        strength: "Strong muscles, bones and joints, and confident everyday movement.",
        core: "Deep muscles that protect your spine and improve balance.",
        cardio: "Fitness, heart and lungs – in a form you actually enjoy.",
      },
      other: "Other training elements",
    },
    back: "Back to home page",
    categoryDescriptions: {
      default: "Choose an exercise category.",
      stretching: `Stretching is an essential part of every training session. It helps release muscle tension, reduces stiffness, supports recovery, and improves mobility.
Regular stretching increases body awareness and promotes healthy posture.
I pay particular attention to clients who spend long hours at a desk — for them, stretching is one of the most important elements supporting both health and everyday comfort.`,

      strength: `Strength training during my sessions targets the entire body. Balanced muscle development improves posture, reduces injury risk, and increases confidence in daily movement.
Regular strength work supports metabolism, joint health, and healthy body weight.
I pay special attention to leg strength — strong legs support the whole body, improve balance and stability, and make everyday tasks like walking, running, or climbing stairs much easier.`,

      core: `Core training, targeting the deep muscles of the abdomen and back, is crucial for overall stability.
A strong core supports the spine, improves balance and coordination, and boosts performance in compound exercises such as squats or deadlifts.
Core exercises make everyday movement easier and safer.
They are also highly recommended for children and teenagers, as they support proper posture, stabilization, and motor coordination.
During sessions, we use resistance bands, fitness balls, and various accessories that effectively activate deep muscles.`,

      cardio: `Exercises like running, dancing, cycling, or skipping improve cardiovascular capacity, help burn calories, and boost overall endurance.
Endurance is essential for better energy, improved circulation, and overall well-being.
I promote enjoyable forms of cardio — dance, squash, mountain hikes, or longer walks are, in my opinion, the most effective and pleasant ways to stay active.
For those interested, I organize mountain trips, cycling tours, and other activities that can successfully replace treadmill running.`,
    },
    pricing: {
      title: "Pricing",
      intro: "No hidden fees. Start with a free session and see if it's right for you.",
      one: "Personal training",
      pack: "10-session package",
      first: "First session",
      pair: "Training for two",
      kids: "Training for school-age kids at home",
      free: "Free",
      popular: "Best value",
      firstNote: "Let's meet – no commitment",
      oneNote: "A session tailored to you",
      pairNote: "Train with a partner or a friend",
      packNote: "{pack_per_session} PLN per session – you save {pack_savings} PLN",
      cta: "Book now",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "How much is the first session?",
          a: "The first session is free. It's a great chance to get to know each other, talk about your goals and see if training together suits you.",
        },
        {
          q: "Where do the sessions take place?",
          a: "I train in Wrocław – mainly in Nadodrze, Ołbin and Śródmieście. Sessions take place at the gym or at your home, and sometimes outdoors: cycling, in the mountains, squash or a climbing wall.",
        },
        {
          q: "Do I need gym experience?",
          a: "No. I teach technique and proper movement patterns from scratch, as well as how to plan your own workouts and use the gym safely.",
        },
        {
          q: "Do you offer training at home?",
          a: "Yes. I run sessions at the client's home – for both adults and school-age children.",
        },
        {
          q: "Can I train with a partner?",
          a: "Yes, I offer training for two – a great way to motivate each other. A session for two costs {price_pair} PLN.",
        },
        {
          q: "Is the package worth it?",
          a: "The 10-session package costs {price_pack} PLN, which is {pack_per_session} PLN per session instead of {price_one} PLN. You save {pack_savings} PLN.",
        },
        {
          q: "How do I book a session?",
          a: "Call or send an email – contact details are below. We'll agree on the time, place and your goals.",
        },
      ],
    },
    contact: {
      title: "Contact",
      area: "Wrocław – Nadodrze, Ołbin, Śródmieście",
      areaLabel: "Area",
      lead: "Book your first, free session. Call or write – I'll get back to you as soon as possible.",
      phone: "Phone",
      email: "Email",
      call: "Call",
      write: "Write",
    },
    footer: {
      rights: "All rights reserved.",
      tagline: "Personal trainer Wrocław · Nadodrze · Ołbin · Śródmieście",
    },
    notFound: {
      title: "Page not found",
      text: "This page doesn't exist or has been moved.",
    },
    seo: {
      homeTitle: "Personal trainer Wrocław – Nadodrze, Ołbin, Śródmieście | Bartosz Sielski",
      homeDescription:
        "Personal trainer in Wrocław (Nadodrze, Ołbin, Śródmieście): strength, fitness, health and physique. First session free, training for two and at home – also for kids.",
      categoryTitle: "{category} – personal trainer Wrocław | Bartosz Sielski",
      stretching: "Stretching in personal training: mobility, recovery and healthy posture – especially for desk workers.",
      strength: "Strength training with a personal trainer: strong muscles, bones and joints, better metabolism.",
      core: "Core and stability training: strong deep muscles, a healthy spine, balance and coordination.",
      cardio: "Endurance training you'll enjoy: fitness, a healthy heart and more energy.",
    },
  },
};

export default translations;
