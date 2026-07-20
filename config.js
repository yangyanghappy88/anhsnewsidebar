"use strict";

const CONFIG = {

    /* sys */

    title: "ANHS OS",
    subtitle: "Advanced Nurturing High School",

    version: "3.6",
    build: "2026",

    class: "D",
    language: "English",

    bootDelay: 150,

    messages: {
        copied: "Copied!"
    },

    status: {
        academy: "ONLINE",
        registry: "CONNECTED",
        network: "SECURE",
        rankings: "LIVE",
        evaluation: "ACTIVE",
        command: "ACTIVE"
    },

    /* links */

    links: {
        registry:
            "https://www.chess.com/clubs/members/the-anhs-protocol-cote?sort=12",

        join:
            "https://www.chess.com/club/the-anhs-protocol-cote/join?utm_campaign=club_invite_link&utm_source=chesscom&utm_medium=copy",

        announcements:
            "https://www.chess.com/club/the-anhs-protocol-cote/announcements",

        forum:
            "https://www.chess.com/clubs/forum/the-anhs-protocol-cote",

        feedback:
            "https://www.chess.com/clubs/forum/view/member-feedback-3",

        advertising:
            "https://www.chess.com/clubs/forum/view/official-advertising-forum-22-1",

        events:
            "https://www.chess.com/clubs/events/the-anhs-protocol-cote",

        rewards:
            "https://www.chess.com/club/anhs-protocol-giveaway"
    },

    /* embeds */

    embeds: {
        registry:
            "https://yangyanghappy88.github.io/anhsmember/",

        birthdays:
            "https://yangyanghappy88.github.io/anhsbirthdayfinal1/"
    },

    /* nav */

    navigation: [
        {
            id: "home",
            title: "Home"
        },
        {
            id: "registry",
            title: "Registry"
        },
        {
            id: "birthday",
            title: "Birthdays"
        },
        {
            id: "command",
            title: "Command"
        },
        {
            id: "rules",
            title: "Rules"
        },
        {
            id: "tbx",
            title: "TBX"
        }
    ],

    /* chars */
        characters: [
        {
            id: "ayanokoji",
            name: "Kiyotaka Ayanokoji",
            role: "System Core",
            image: "assets/ayanokoji.webp",
            quote: "People are nothing more than tools.",
            oaa: 100
        },
        {
            id: "horikita",
            name: "Suzune Horikita",
            role: "Academy Administration",
            image: "assets/horikita.webp",
            quote: "Growth begins when you challenge yourself.",
            oaa: 94
        },
        {
            id: "kushida",
            name: "Kikyo Kushida",
            role: "Student Network",
            image: "assets/kushida.webp",
            quote: "Everyone has another side.",
            oaa: 91
        }
    ],

    /* stats */

    stats: [
        {
            label: "Academy Status",
            value: "ACTIVE",
            color: "green"
        },
        {
            label: "Network",
            value: "SECURE",
            color: "gold"
        },
        {
            label: "Registry",
            value: "CONNECTED",
            color: "green"
        },
        {
            label: "Version",
            value: "v3.6",
            color: "blue"
        }
    ],

    /* oaa */

    oaa: [
        {
            name: "Academic Ability",
            score: 96
        },
        {
            name: "Adaptability",
            score: 98
        },
        {
            name: "Strategy",
            score: 100
        },
        {
            name: "Leadership",
            score: 88
        },
        {
            name: "Communication",
            score: 90
        },
        {
            name: "Discipline",
            score: 95
        }
    ],

    /* dirs */

    directives: [
        "Respect every member.",
        "Fair play is mandatory.",
        "English is the academy language.",
        "Compete with honor.",
        "Help strengthen the academy.",
        "Friendly banter is welcome.",
        "Avoid hostility and accusations.",
        "Consult an administrator before official announcements.",
        "Warnings are progressive before stronger action.",
        "Rules may evolve with academy feedback.",
        "Maintain a safe and welcoming environment."
    ],

    /* dp */

    discipline: [
        {
            level: "1st Offence",
            action: "Warning",
            color: "gold"
        },
        {
            level: "2nd Offence",
            action: "Mute",
            color: "blue"
        },
        {
            level: "3rd Offence",
            action: "Ban",
            color: "primary"
        }
    ],

    /* boot */
        bootLog: [
        "Establishing secure connection...",
        "Academy Network ............ ONLINE",
        "Student Registry ........... CONNECTED",
        "OAA Rankings ............... SYNCHRONIZED",
        "White Room Archive ......... RESTRICTED",
        "Chairman Authentication .... VERIFIED",
        "Class Point Database ....... UPDATED",
        "Special Examination ........ ACTIVE",
        "Security Clearance ......... LEVEL II",
        "User Status ................ STUDENT",
        "Merit Evaluation ........... READY",
        "Awaiting Next Special Exam..."
    ],

    /* ticker */

    ticker: [
        "ACADEMY STATUS ONLINE",
        "OAA RANKINGS UPDATED",
        "SPECIAL EXAMINATION ACTIVE",
        "REGISTRY SYNCHRONIZED",
        "CLASS D SYSTEM ONLINE",
        "WELCOME TO ANHS OS",
        "BUILD v3.6",
        "ACADEMY LINK STABLE"
    ],

    /* registry */

    registry: [
        {
            title: "School Registry",
            subtitle: "Official Enrollment Database",
            description:
                "Access academy records, student profiles, OAA rankings, enrollment verification and secure registry services."
        },
        {
            title: "Academy Command",
            subtitle: "Authorized System Modules",
            description:
                "Open administration, forums, feedback, academy events and reward systems."
        }
    ],

    /* tbx */

    tbx: {

        headline: [
            "🥄 CHOBANI PP;298 ▲2",
            "🥣 MORINAGA BIFIDUS PP;168 ▲1",
            "🥛 ALOE YOGURT PP;178 ▲1",
            "🇫🇷 DANONE PP;188",
            "🍑 OIKOS PP;198 ▲3",
            "🇯🇵 MEIJI BULGARIA PP;188 ▼2",
            "🇮🇸 SKYR PP;328 ▲5",
            "🫐 SIGGI'S PP;398",
            "🐄 FAGE PP;458 ▲4",
            "🍓 ACTIVIA PP;178 ▲1",
            "🥖 BREAD INDEX +3.8%",
            "🧈 DAIRY INDEX +4.1%",
            "🍡 MOCHI INDEX +2.6%"
        ],

        yogurt: [
            { name: "CHOBANI Greek", price: 298 },
            { name: "MORINAGA Bifidus", price: 168 },
            { name: "MORINAGA Aloe", price: 178 },
            { name: "YOPLAIT Original", price: 168 },
            { name: "DANONE Natural", price: 188 },
            { name: "MEIJI Bulgaria", price: 188 },
            { name: "OIKOS Triple Zero", price: 198 },
            { name: "SKYR Vanilla", price: 328 },
            { name: "SIGGI'S Mixed Berry", price: 398 },
            { name: "FAGE Greek", price: 458 },
            { name: "NOOSA Honey", price: 448 },
            { name: "NANCY'S Organic", price: 598 },
            { name: "EHRMANN Protein", price: 278 },
            { name: "BROWN COW Maple", price: 348 },
            { name: "STONYFIELD Vanilla", price: 548 },
            { name: "ICELANDIC PROVISIONS", price: 428 },
            { name: "ACTIVIA Strawberry", price: 178 },
            { name: "LIBERTÉ Peach", price: 348 }
        ],

        dairy: [
            { name: "HOKKAIDO Whole Milk", price: 248 },
            { name: "HOKKAIDO Low Fat", price: 228 },
            { name: "HOKKAIDO Chocolate", price: 258 },
            { name: "Strawberry Milk", price: 268 },
            { name: "Banana Milk", price: 248 },
            { name: "Coffee Milk", price: 238 },
            { name: "HOKKAIDO Butter", price: 498 },
            { name: "Whipped Cream", price: 338 },
            { name: "Cream Cheese", price: 388 },
            { name: "Mozzarella", price: 428 },
            { name: "Cheddar", price: 398 },
            { name: "Fresh Cream", price: 458 },
            { name: "Custard Cream", price: 298 },
            { name: "Soft Serve Base", price: 328 },
            { name: "Condensed Milk", price: 278 },
            { name: "Evaporated Milk", price: 248 },
            { name: "Milk Powder", price: 348 }
        ],

        bread: [
            { name: "Shokupan", price: 320 },
            { name: "Hokkaido Milk Bread", price: 360 },
            { name: "Butter Croissant", price: 280 },
            { name: "French Baguette", price: 340 },
            { name: "Melon Pan", price: 220 },
            { name: "Anpan", price: 200 },
            { name: "Curry Bread", price: 260 },
            { name: "Sausage Roll", price: 290 },
            { name: "Garlic Bread", price: 240 },
            { name: "Cheese Bun", price: 250 },
            { name: "Sesame Bagel", price: 260 },
            { name: "Pretzel", price: 230 },
            { name: "Sugar Donut", price: 210 },
            { name: "Cream Puff", price: 250 },
            { name: "Tamago Sando", price: 390 },
            { name: "Strawberry Sando", price: 480 },
            { name: "Apple Pie", price: 420 }
        ],

        mochi: [
            { name: "Milk Mochi", price: 238 },
            { name: "Ichigo Daifuku", price: 298 },
            { name: "Red Bean Daifuku", price: 228 },
            { name: "Matcha Daifuku", price: 248 },
            { name: "Sakura Mochi", price: 288 },
            { name: "Mitarashi Dango", price: 220 },
            { name: "Kinako Dango", price: 210 },
            { name: "Warabi Mochi", price: 258 },
            { name: "Dorayaki", price: 248 },
            { name: "Taiyaki", price: 280 },
            { name: "Monaka", price: 268 },
            { name: "Matcha Yokan", price: 320 },
            { name: "Manju", price: 230 },
            { name: "Kusa Mochi", price: 248 },
            { name: "Honey Mochi", price: 268 },
            { name: "Coconut Mochi", price: 278 },
            { name: "Peach Mochi", price: 288 }
        ]

    }

};