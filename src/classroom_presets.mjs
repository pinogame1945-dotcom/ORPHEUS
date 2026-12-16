export const CLASSROOM_THEME=Object.freeze({
  "id": "security-classroom",
  "version": "0.3",
  "titlePrefix": "ずんだもんの",
  "title": "情報セキュリティ教室",
  "width": 1280,
  "height": 720,
  "fps": 30,
  "transitionFrames": 22,
  "board": {
    "intro": [
      405,
      132,
      470,
      328
    ],
    "explain": [
      118,
      68,
      1044,
      552
    ]
  },
  "cast": {
    "intro": {
      "width": 376,
      "bottom": 566,
      "a": 65,
      "b": 839
    },
    "explain": {
      "width": 190,
      "bottom": 624,
      "a": 8,
      "b": 1082
    }
  },
  "caption": {
    "x": 24,
    "y": 630,
    "w": 1232,
    "h": 76
  },
  "fontPreset": "keifont",
  "sourceDisplay": "description-only"
});
export const DEMO_LESSON=Object.freeze({
  "episodeLabel": "#01",
  "episodeNumber": "第１回",
  "topic": "NIST CSF 2.0",
  "subtitle": "全体像をつかむ",
  "heading": "セキュリティを６つの機能で整理",
  "transitionScene": 2,
  "diagramScene": 3,
  "questions": [
    "何を守る？",
    "どう守る？",
    "誰が責任を持つ？"
  ],
  "govern": {
    "cue": 4,
    "english": "GOVERN",
    "label": "統治・方針と責任"
  },
  "cards": [
    [
      "IDENTIFY",
      "識別",
      "リスクの把握",
      "#d8e7f4",
      5,
      0,
      90,
      230
    ],
    [
      "PROTECT",
      "防御",
      "対策の実施",
      "#e4d9ef",
      5,
      0.43,
      375,
      230
    ],
    [
      "DETECT",
      "検知",
      "異常の発見",
      "#f4dfb8",
      6,
      0,
      660,
      230
    ],
    [
      "RESPOND",
      "対応",
      "被害の抑制",
      "#f4c8bd",
      6,
      0.43,
      230,
      360
    ],
    [
      "RECOVER",
      "復旧",
      "業務の回復",
      "#d5e6c8",
      7,
      0,
      520,
      360
    ]
  ],
  "summaryCue": 8,
  "summary": "６つの機能は相互に関係し、並行して取り組む",
  "sources": [
    "https://doi.org/10.6028/NIST.CSWP.29"
  ]
});
