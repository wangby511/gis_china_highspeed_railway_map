// ============================================================================
// 高铁列车运行时刻表独立数据文件 (train_timetables.js)
// 数据来源：中国铁路 12306 官方时刻表查询（覆盖 G1–G100 全部在行车次）
// 包含 77 列实体运行交路（对应 88 个车次号，含 11 对跨线上下行变更车次），
// 其余 12 个车次号为当前全国铁路运行图留空号（详见 window.UNASSIGNED_TRAIN_CODES）。
// ============================================================================

window.UNASSIGNED_TRAIN_CODES = ["G34", "G36", "G57", "G59", "G60", "G61", "G62", "G63", "G64", "G67", "G90", "G91"];

window.TRAIN_TIMETABLES = [
  {
    "code": "G1",
    "codes": [
      "G1"
    ],
    "trainNo": "24000000G10L",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "06:30",
    "arrTime": "11:24",
    "arriveDayDiff": 0,
    "durationText": "04:54",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "06:30",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G1"
      },
      {
        "seq": 2,
        "station": "沧州西站",
        "shortName": "沧州西",
        "arr": "07:18",
        "dep": "07:20",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G1"
      },
      {
        "seq": 3,
        "station": "德州东站",
        "shortName": "德州东",
        "arr": "07:45",
        "dep": "07:47",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G1"
      },
      {
        "seq": 4,
        "station": "曲阜东站",
        "shortName": "曲阜东",
        "arr": "08:34",
        "dep": "08:36",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G1"
      },
      {
        "seq": 5,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "10:13",
        "dep": "10:15",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G1"
      },
      {
        "seq": 6,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "10:59",
        "dep": "11:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G1"
      },
      {
        "seq": 7,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "11:24",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G1"
      }
    ]
  },
  {
    "code": "G2",
    "codes": [
      "G2"
    ],
    "trainNo": "5l000000G250",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "06:43",
    "arrTime": "11:32",
    "arriveDayDiff": 0,
    "durationText": "04:49",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "06:43",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G2"
      },
      {
        "seq": 2,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "07:04",
        "dep": "07:06",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G2"
      },
      {
        "seq": 3,
        "station": "镇江南站",
        "shortName": "镇江南",
        "arr": "07:37",
        "dep": "07:39",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G2"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "07:58",
        "dep": "08:01",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G2"
      },
      {
        "seq": 5,
        "station": "蚌埠南站",
        "shortName": "蚌埠南",
        "arr": "08:40",
        "dep": "08:42",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G2"
      },
      {
        "seq": 6,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:06",
        "dep": "10:09",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G2"
      },
      {
        "seq": 7,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "11:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G2"
      }
    ]
  },
  {
    "code": "G3",
    "codes": [
      "G3"
    ],
    "trainNo": "24000000G320",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "huning"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        872
      ],
      [
        "huning",
        0,
        254,
        279
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁 · 沪宁城际",
    "origin": "北京南",
    "destination": "上海",
    "depTime": "06:52",
    "arrTime": "11:33",
    "arriveDayDiff": 0,
    "durationText": "04:41",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "06:52",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G3"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "07:23",
        "dep": "07:25",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G3"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "10:17",
        "dep": "10:19",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G3"
      },
      {
        "seq": 4,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "11:04",
        "dep": "11:06",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G3"
      },
      {
        "seq": 5,
        "station": "上海站",
        "shortName": "上海",
        "arr": "11:33",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G3"
      }
    ]
  },
  {
    "code": "G4",
    "codes": [
      "G4"
    ],
    "trainNo": "55000000G400",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "huning",
      "jinghu"
    ],
    "routeSlices": [
      [
        "huning",
        0,
        279,
        254
      ],
      [
        "jinghu",
        0,
        872,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "沪宁城际 · 京沪高铁",
    "origin": "上海",
    "destination": "北京南",
    "depTime": "07:00",
    "arrTime": "11:37",
    "arriveDayDiff": 0,
    "durationText": "04:37",
    "stops": [
      {
        "seq": 1,
        "station": "上海站",
        "shortName": "上海",
        "arr": null,
        "dep": "07:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G4"
      },
      {
        "seq": 2,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "07:40",
        "dep": "07:42",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G4"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "08:11",
        "dep": "08:13",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G4"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:10",
        "dep": "10:13",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G4"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "11:37",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G4"
      }
    ]
  },
  {
    "code": "G5",
    "codes": [
      "G5"
    ],
    "trainNo": "24000000G520",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "beijing_bjn_spur",
      "jinghu",
      "huning"
    ],
    "routeSlices": [
      [
        "beijing_bjn_spur",
        0,
        0,
        40
      ],
      [
        "jinghu",
        0,
        0,
        872
      ],
      [
        "huning",
        0,
        254,
        279
      ]
    ],
    "minYear": 2015,
    "lineName": "京沪高铁 · 沪宁城际",
    "origin": "北京",
    "destination": "上海",
    "depTime": "07:40",
    "arrTime": "12:32",
    "arriveDayDiff": 0,
    "durationText": "04:52",
    "stops": [
      {
        "seq": 1,
        "station": "北京站",
        "shortName": "北京",
        "arr": null,
        "dep": "07:40",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G5"
      },
      {
        "seq": 2,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "07:54",
        "dep": "07:59",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G5"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "09:22",
        "dep": "09:26",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G5"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "11:23",
        "dep": "11:25",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G5"
      },
      {
        "seq": 5,
        "station": "上海站",
        "shortName": "上海",
        "arr": "12:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G5"
      }
    ]
  },
  {
    "code": "G6",
    "codes": [
      "G6"
    ],
    "trainNo": "5k000000G600",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        858,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "昆山南",
    "destination": "北京南",
    "depTime": "07:08",
    "arrTime": "11:41",
    "arriveDayDiff": 0,
    "durationText": "04:33",
    "stops": [
      {
        "seq": 1,
        "station": "昆山南站",
        "shortName": "昆山南",
        "arr": null,
        "dep": "07:08",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G6"
      },
      {
        "seq": 2,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "07:19",
        "dep": "07:24",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G6"
      },
      {
        "seq": 3,
        "station": "无锡东站",
        "shortName": "无锡东",
        "arr": "07:34",
        "dep": "07:36",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G6"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "08:15",
        "dep": "08:17",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G6"
      },
      {
        "seq": 5,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:15",
        "dep": "10:17",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G6"
      },
      {
        "seq": 6,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "11:41",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G6"
      }
    ]
  },
  {
    "code": "G7",
    "codes": [
      "G7"
    ],
    "trainNo": "24000000G710",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "09:00",
    "arrTime": "13:37",
    "arriveDayDiff": 0,
    "durationText": "04:37",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "09:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G7"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:22",
        "dep": "10:25",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G7"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "12:24",
        "dep": "12:26",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G7"
      },
      {
        "seq": 4,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "13:11",
        "dep": "13:13",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G7"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "13:37",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G7"
      }
    ]
  },
  {
    "code": "G8",
    "codes": [
      "G8"
    ],
    "trainNo": "5l000000G802",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "08:00",
    "arrTime": "12:26",
    "arriveDayDiff": 0,
    "durationText": "04:26",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "08:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G8"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "09:00",
        "dep": "09:02",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G8"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:59",
        "dep": "11:02",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G8"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "12:26",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G8"
      }
    ]
  },
  {
    "code": "G9",
    "codes": [
      "G9"
    ],
    "trainNo": "24000000G907",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "10:00",
    "arrTime": "14:35",
    "arriveDayDiff": 0,
    "durationText": "04:35",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "10:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G9"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "11:23",
        "dep": "11:26",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G9"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "13:24",
        "dep": "13:26",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G9"
      },
      {
        "seq": 4,
        "station": "无锡东站",
        "shortName": "无锡东",
        "arr": "14:05",
        "dep": "14:07",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G9"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "14:35",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G9"
      }
    ]
  },
  {
    "code": "G10",
    "codes": [
      "G10"
    ],
    "trainNo": "5l00000G1010",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "09:00",
    "arrTime": "13:26",
    "arriveDayDiff": 0,
    "durationText": "04:26",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "09:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G10"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "09:59",
        "dep": "10:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G10"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "12:00",
        "dep": "12:02",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G10"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "13:26",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G10"
      }
    ]
  },
  {
    "code": "G11",
    "codes": [
      "G11"
    ],
    "trainNo": "2400000G110Q",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "10:03",
    "arrTime": "14:39",
    "arriveDayDiff": 0,
    "durationText": "04:36",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "10:03",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G11"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "11:26",
        "dep": "11:30",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G11"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "13:28",
        "dep": "13:31",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G11"
      },
      {
        "seq": 4,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "14:00",
        "dep": "14:02",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G11"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "14:39",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G11"
      }
    ]
  },
  {
    "code": "G12",
    "codes": [
      "G12"
    ],
    "trainNo": "5l00000G1250",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "10:00",
    "arrTime": "14:24",
    "arriveDayDiff": 0,
    "durationText": "04:24",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "10:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G12"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "10:59",
        "dep": "11:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G12"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "12:58",
        "dep": "13:00",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G12"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "14:24",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G12"
      }
    ]
  },
  {
    "code": "G13",
    "codes": [
      "G13"
    ],
    "trainNo": "2400000G130E",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "16:00",
    "arrTime": "20:28",
    "arriveDayDiff": 0,
    "durationText": "04:28",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "16:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G13"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "17:22",
        "dep": "17:24",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G13"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "19:24",
        "dep": "19:26",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G13"
      },
      {
        "seq": 4,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "20:28",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G13"
      }
    ]
  },
  {
    "code": "G14",
    "codes": [
      "G14"
    ],
    "trainNo": "5l00000G1450",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "11:00",
    "arrTime": "15:31",
    "arriveDayDiff": 0,
    "durationText": "04:31",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "11:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G14"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "12:02",
        "dep": "12:04",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G14"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "14:02",
        "dep": "14:04",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G14"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "15:31",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G14"
      }
    ]
  },
  {
    "code": "G15",
    "codes": [
      "G15"
    ],
    "trainNo": "2400000G1520",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "12:00",
    "arrTime": "16:38",
    "arriveDayDiff": 0,
    "durationText": "04:38",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "12:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G15"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "12:32",
        "dep": "12:34",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G15"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "13:31",
        "dep": "13:34",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G15"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "15:33",
        "dep": "15:36",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G15"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "16:38",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G15"
      }
    ]
  },
  {
    "code": "G16",
    "codes": [
      "G16"
    ],
    "trainNo": "5500000G1610",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "huning",
      "jinghu"
    ],
    "routeSlices": [
      [
        "huning",
        0,
        279,
        254
      ],
      [
        "jinghu",
        0,
        872,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "沪宁城际 · 京沪高铁",
    "origin": "上海",
    "destination": "北京南",
    "depTime": "11:53",
    "arrTime": "16:34",
    "arriveDayDiff": 0,
    "durationText": "04:41",
    "stops": [
      {
        "seq": 1,
        "station": "上海站",
        "shortName": "上海",
        "arr": null,
        "dep": "11:53",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G16"
      },
      {
        "seq": 2,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "12:37",
        "dep": "12:39",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G16"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "13:08",
        "dep": "13:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G16"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "15:08",
        "dep": "15:11",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G16"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "16:34",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G16"
      }
    ]
  },
  {
    "code": "G17",
    "codes": [
      "G17"
    ],
    "trainNo": "2400000G1700",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "huning"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        872
      ],
      [
        "huning",
        0,
        254,
        279
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁 · 沪宁城际",
    "origin": "北京南",
    "destination": "上海",
    "depTime": "13:00",
    "arrTime": "17:35",
    "arriveDayDiff": 0,
    "durationText": "04:35",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "13:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G17"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "13:31",
        "dep": "13:33",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G17"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "14:30",
        "dep": "14:32",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G17"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "16:30",
        "dep": "16:32",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G17"
      },
      {
        "seq": 5,
        "station": "上海站",
        "shortName": "上海",
        "arr": "17:35",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G17"
      }
    ]
  },
  {
    "code": "G18",
    "codes": [
      "G18"
    ],
    "trainNo": "5500000G1802",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "huning",
      "jinghu"
    ],
    "routeSlices": [
      [
        "huning",
        0,
        279,
        254
      ],
      [
        "jinghu",
        0,
        872,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "沪宁城际 · 京沪高铁",
    "origin": "上海",
    "destination": "北京南",
    "depTime": "12:55",
    "arrTime": "17:37",
    "arriveDayDiff": 0,
    "durationText": "04:42",
    "stops": [
      {
        "seq": 1,
        "station": "上海站",
        "shortName": "上海",
        "arr": null,
        "dep": "12:55",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G18"
      },
      {
        "seq": 2,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "13:20",
        "dep": "13:22",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G18"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "14:07",
        "dep": "14:09",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G18"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "16:08",
        "dep": "16:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G18"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "17:37",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G18"
      }
    ]
  },
  {
    "code": "G19",
    "codes": [
      "G19"
    ],
    "trainNo": "2400000G190T",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "14:00",
    "arrTime": "18:32",
    "arriveDayDiff": 0,
    "durationText": "04:32",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "14:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G19"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "15:23",
        "dep": "15:25",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G19"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "17:22",
        "dep": "17:24",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G19"
      },
      {
        "seq": 4,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "18:08",
        "dep": "18:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G19"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "18:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G19"
      }
    ]
  },
  {
    "code": "G20",
    "codes": [
      "G20"
    ],
    "trainNo": "5l00000G2052",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "14:00",
    "arrTime": "18:36",
    "arriveDayDiff": 0,
    "durationText": "04:36",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "14:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G20"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "15:00",
        "dep": "15:02",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G20"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "16:11",
        "dep": "16:13",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G20"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "17:09",
        "dep": "17:12",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G20"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "18:36",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G20"
      }
    ]
  },
  {
    "code": "G21",
    "codes": [
      "G21"
    ],
    "trainNo": "2400000G210D",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "15:00",
    "arrTime": "19:34",
    "arriveDayDiff": 0,
    "durationText": "04:34",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "15:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G21"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "16:23",
        "dep": "16:25",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G21"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "18:24",
        "dep": "18:26",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G21"
      },
      {
        "seq": 4,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "18:56",
        "dep": "18:58",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G21"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "19:34",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G21"
      }
    ]
  },
  {
    "code": "G22",
    "codes": [
      "G22"
    ],
    "trainNo": "5l00000G2222",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "15:00",
    "arrTime": "19:33",
    "arriveDayDiff": 0,
    "durationText": "04:33",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "15:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G22"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "15:59",
        "dep": "16:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G22"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "17:59",
        "dep": "18:02",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G22"
      },
      {
        "seq": 4,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "18:59",
        "dep": "19:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G22"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "19:33",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G22"
      }
    ]
  },
  {
    "code": "G23",
    "codes": [
      "G23"
    ],
    "trainNo": "2400000G2307",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "11:00",
    "arrTime": "15:37",
    "arriveDayDiff": 0,
    "durationText": "04:37",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "11:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G23"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "12:22",
        "dep": "12:24",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G23"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "13:21",
        "dep": "13:23",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G23"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "14:31",
        "dep": "14:34",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G23"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "15:37",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G23"
      }
    ]
  },
  {
    "code": "G24",
    "codes": [
      "G24"
    ],
    "trainNo": "5l00000G2412",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "16:00",
    "arrTime": "20:35",
    "arriveDayDiff": 0,
    "durationText": "04:35",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "16:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G24"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "16:59",
        "dep": "17:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G24"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "18:09",
        "dep": "18:12",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G24"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "19:09",
        "dep": "19:12",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G24"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "20:35",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G24"
      }
    ]
  },
  {
    "code": "G25",
    "codes": [
      "G25"
    ],
    "trainNo": "2400000G2507",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "17:00",
    "arrTime": "21:18",
    "arriveDayDiff": 0,
    "durationText": "04:18",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "17:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G25"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:14",
        "dep": "20:16",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G25"
      },
      {
        "seq": 3,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "21:18",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G25"
      }
    ]
  },
  {
    "code": "G26",
    "codes": [
      "G26"
    ],
    "trainNo": "5l00000G2600",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "17:00",
    "arrTime": "21:32",
    "arriveDayDiff": 0,
    "durationText": "04:32",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "17:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G26"
      },
      {
        "seq": 2,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "17:21",
        "dep": "17:23",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G26"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "18:07",
        "dep": "18:10",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G26"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "20:07",
        "dep": "20:09",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G26"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "21:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G26"
      }
    ]
  },
  {
    "code": "G27",
    "codes": [
      "G27"
    ],
    "trainNo": "2400000G2720",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "17:04",
    "arrTime": "21:36",
    "arriveDayDiff": 0,
    "durationText": "04:32",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "17:04",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G27"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "18:27",
        "dep": "18:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G27"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:26",
        "dep": "20:28",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G27"
      },
      {
        "seq": 4,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "21:12",
        "dep": "21:14",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G27"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "21:36",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G27"
      }
    ]
  },
  {
    "code": "G28",
    "codes": [
      "G28"
    ],
    "trainNo": "5500000G2800",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "huning",
      "jinghu",
      "beijing_bjn_spur"
    ],
    "routeSlices": [
      [
        "huning",
        0,
        279,
        254
      ],
      [
        "jinghu",
        0,
        872,
        0
      ],
      [
        "beijing_bjn_spur",
        0,
        40,
        0
      ]
    ],
    "minYear": 2015,
    "lineName": "沪宁城际 · 京沪高铁",
    "origin": "上海",
    "destination": "北京",
    "depTime": "17:55",
    "arrTime": "23:01",
    "arriveDayDiff": 0,
    "durationText": "05:06",
    "stops": [
      {
        "seq": 1,
        "station": "上海站",
        "shortName": "上海",
        "arr": null,
        "dep": "17:55",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G28"
      },
      {
        "seq": 2,
        "station": "无锡东站",
        "shortName": "无锡东",
        "arr": "18:25",
        "dep": "18:27",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G28"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "19:06",
        "dep": "19:08",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G28"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "21:08",
        "dep": "21:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G28"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "22:37",
        "dep": "22:49",
        "dayDiff": 0,
        "dwellMin": 12,
        "legCode": "G28"
      },
      {
        "seq": 6,
        "station": "北京站",
        "shortName": "北京",
        "arr": "23:01",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G28"
      }
    ]
  },
  {
    "code": "G29",
    "codes": [
      "G29"
    ],
    "trainNo": "2400000G2930",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "huning"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        872
      ],
      [
        "huning",
        0,
        254,
        279
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁 · 沪宁城际",
    "origin": "北京南",
    "destination": "上海",
    "depTime": "18:00",
    "arrTime": "22:43",
    "arriveDayDiff": 0,
    "durationText": "04:43",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "18:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G29"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "18:31",
        "dep": "18:33",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G29"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "19:31",
        "dep": "19:34",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G29"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "21:33",
        "dep": "21:35",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G29"
      },
      {
        "seq": 5,
        "station": "上海站",
        "shortName": "上海",
        "arr": "22:43",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G29"
      }
    ]
  },
  {
    "code": "G30",
    "codes": [
      "G30"
    ],
    "trainNo": "5l00000G3000",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "18:52",
    "arrTime": "23:21",
    "arriveDayDiff": 0,
    "durationText": "04:29",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "18:52",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G30"
      },
      {
        "seq": 2,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "19:13",
        "dep": "19:15",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G30"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:00",
        "dep": "20:02",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G30"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "23:21",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G30"
      }
    ]
  },
  {
    "code": "G31",
    "codes": [
      "G31"
    ],
    "trainNo": "2400000G3130",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "18:04",
    "arrTime": "22:58",
    "arriveDayDiff": 0,
    "durationText": "04:54",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "18:04",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G31"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "18:35",
        "dep": "18:37",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G31"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "19:36",
        "dep": "19:38",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G31"
      },
      {
        "seq": 4,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "20:34",
        "dep": "20:36",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G31"
      },
      {
        "seq": 5,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "22:09",
        "dep": "22:11",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G31"
      },
      {
        "seq": 6,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "22:32",
        "dep": "22:34",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G31"
      },
      {
        "seq": 7,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "22:58",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G31"
      }
    ]
  },
  {
    "code": "G32",
    "codes": [
      "G32"
    ],
    "trainNo": "5l00000G3200",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "上海虹桥",
    "destination": "北京南",
    "depTime": "19:25",
    "arrTime": "23:49",
    "arriveDayDiff": 0,
    "durationText": "04:24",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "19:25",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G32"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:24",
        "dep": "20:27",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G32"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "22:24",
        "dep": "22:26",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G32"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "23:49",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G32"
      }
    ]
  },
  {
    "code": "G33",
    "codes": [
      "G33"
    ],
    "trainNo": "2400000G3340",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "huning"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        872
      ],
      [
        "huning",
        0,
        254,
        279
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁 · 沪宁城际",
    "origin": "北京南",
    "destination": "上海",
    "depTime": "19:00",
    "arrTime": "23:35",
    "arriveDayDiff": 0,
    "durationText": "04:35",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "19:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G33"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "22:14",
        "dep": "22:16",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G33"
      },
      {
        "seq": 3,
        "station": "无锡东站",
        "shortName": "无锡东",
        "arr": "22:55",
        "dep": "22:57",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G33"
      },
      {
        "seq": 4,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "23:08",
        "dep": "23:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G33"
      },
      {
        "seq": 5,
        "station": "上海站",
        "shortName": "上海",
        "arr": "23:35",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G33"
      }
    ]
  },
  {
    "code": "G35",
    "codes": [
      "G35"
    ],
    "trainNo": "2400000G3530",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "上海虹桥",
    "depTime": "19:24",
    "arrTime": "23:51",
    "arriveDayDiff": 0,
    "durationText": "04:27",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "19:24",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G35"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "20:47",
        "dep": "20:50",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G35"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "22:49",
        "dep": "22:51",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G35"
      },
      {
        "seq": 4,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "23:51",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G35"
      }
    ]
  },
  {
    "code": "G37",
    "codes": [
      "G37"
    ],
    "trainNo": "2400000G3730",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "huhang"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        915
      ],
      [
        "huhang",
        0,
        0,
        177
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁 · 沪杭高铁",
    "origin": "北京南",
    "destination": "杭州东",
    "depTime": "07:52",
    "arrTime": "13:31",
    "arriveDayDiff": 0,
    "durationText": "05:39",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "07:52",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G37"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "09:14",
        "dep": "09:18",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G37"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "11:15",
        "dep": "11:18",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G37"
      },
      {
        "seq": 4,
        "station": "镇江南站",
        "shortName": "镇江南",
        "arr": "11:36",
        "dep": "11:47",
        "dayDiff": 0,
        "dwellMin": 11,
        "legCode": "G37"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "12:35",
        "dep": "12:37",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G37"
      },
      {
        "seq": 6,
        "station": "嘉兴南站",
        "shortName": "嘉兴南",
        "arr": "13:04",
        "dep": "13:07",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G37"
      },
      {
        "seq": 7,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "13:31",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G37"
      }
    ]
  },
  {
    "code": "G38",
    "codes": [
      "G38"
    ],
    "trainNo": "5600000G3840",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "ninghang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "ninghang",
        0,
        227,
        0
      ],
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2013,
    "lineName": "宁杭高铁 · 京沪高铁",
    "origin": "杭州东",
    "destination": "北京南",
    "depTime": "07:47",
    "arrTime": "12:22",
    "arriveDayDiff": 0,
    "durationText": "04:35",
    "stops": [
      {
        "seq": 1,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": null,
        "dep": "07:47",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G38"
      },
      {
        "seq": 2,
        "station": "湖州站",
        "shortName": "湖州",
        "arr": "08:08",
        "dep": "08:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G38"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "08:56",
        "dep": "08:58",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G38"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:55",
        "dep": "10:58",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G38"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "12:22",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G38"
      }
    ]
  },
  {
    "code": "G39",
    "codes": [
      "G39"
    ],
    "trainNo": "2400000G390D",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "ninghang"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ],
      [
        "ninghang",
        0,
        1,
        227
      ]
    ],
    "minYear": 2013,
    "lineName": "京沪高铁 · 宁杭高铁",
    "origin": "北京南",
    "destination": "杭州东",
    "depTime": "07:56",
    "arrTime": "12:33",
    "arriveDayDiff": 0,
    "durationText": "04:37",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "07:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G39"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "09:18",
        "dep": "09:22",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G39"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "11:19",
        "dep": "11:23",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G39"
      },
      {
        "seq": 4,
        "station": "湖州站",
        "shortName": "湖州",
        "arr": "12:09",
        "dep": "12:11",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G39"
      },
      {
        "seq": 5,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "12:33",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G39"
      }
    ]
  },
  {
    "code": "G40",
    "codes": [
      "G40"
    ],
    "trainNo": "5600000G4002",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "ninghang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "ninghang",
        0,
        227,
        0
      ],
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2013,
    "lineName": "宁杭高铁 · 京沪高铁",
    "origin": "杭州东",
    "destination": "北京南",
    "depTime": "13:00",
    "arrTime": "17:41",
    "arriveDayDiff": 0,
    "durationText": "04:41",
    "stops": [
      {
        "seq": 1,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": null,
        "dep": "13:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G40"
      },
      {
        "seq": 2,
        "station": "湖州站",
        "shortName": "湖州",
        "arr": "13:21",
        "dep": "13:23",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G40"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "14:09",
        "dep": "14:13",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G40"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "16:12",
        "dep": "16:14",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G40"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "17:41",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G40"
      }
    ]
  },
  {
    "code": "G41",
    "codes": [
      "G41"
    ],
    "trainNo": "2400000G4130",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "ninghang",
      "hukun_2014",
      "jinwen"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ],
      [
        "ninghang",
        0,
        1,
        227
      ],
      [
        "hukun_2014",
        0,
        0,
        164
      ],
      [
        "jinwen",
        0,
        14,
        190
      ]
    ],
    "minYear": 2015,
    "lineName": "京沪高铁 · 宁杭高铁 · 新金温铁路",
    "origin": "北京南",
    "destination": "温州南",
    "depTime": "08:56",
    "arrTime": "15:30",
    "arriveDayDiff": 0,
    "durationText": "06:34",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "08:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G41"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:18",
        "dep": "10:21",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G41"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "12:20",
        "dep": "12:23",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G41"
      },
      {
        "seq": 4,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "13:24",
        "dep": "13:27",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G41"
      },
      {
        "seq": 5,
        "station": "金华南站",
        "shortName": "金华南",
        "arr": "14:16",
        "dep": "14:18",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G41"
      },
      {
        "seq": 6,
        "station": "丽水站",
        "shortName": "丽水",
        "arr": "14:52",
        "dep": "14:54",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G41"
      },
      {
        "seq": 7,
        "station": "温州南站",
        "shortName": "温州南",
        "arr": "15:30",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G41"
      }
    ]
  },
  {
    "code": "G42",
    "codes": [
      "G42"
    ],
    "trainNo": "5600000G4290",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "ninghang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "ninghang",
        0,
        227,
        0
      ],
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2013,
    "lineName": "宁杭高铁 · 京沪高铁",
    "origin": "杭州东",
    "destination": "北京南",
    "depTime": "13:56",
    "arrTime": "18:40",
    "arriveDayDiff": 0,
    "durationText": "04:44",
    "stops": [
      {
        "seq": 1,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": null,
        "dep": "13:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G42"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "14:59",
        "dep": "15:06",
        "dayDiff": 0,
        "dwellMin": 7,
        "legCode": "G42"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "16:15",
        "dep": "16:17",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G42"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "17:13",
        "dep": "17:16",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G42"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "18:40",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G42"
      }
    ]
  },
  {
    "code": "G43",
    "codes": [
      "G43"
    ],
    "trainNo": "2400000G4330",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "ninghang"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ],
      [
        "ninghang",
        0,
        1,
        227
      ]
    ],
    "minYear": 2013,
    "lineName": "京沪高铁 · 宁杭高铁",
    "origin": "北京南",
    "destination": "杭州东",
    "depTime": "09:03",
    "arrTime": "13:34",
    "arriveDayDiff": 0,
    "durationText": "04:31",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "09:03",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G43"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:25",
        "dep": "10:28",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G43"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "12:29",
        "dep": "12:32",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G43"
      },
      {
        "seq": 4,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "13:34",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G43"
      }
    ]
  },
  {
    "code": "G44",
    "codes": [
      "G44"
    ],
    "trainNo": "5600000G44C0",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "huhang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "huhang",
        0,
        177,
        0
      ],
      [
        "jinghu",
        0,
        915,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "沪杭高铁 · 京沪高铁",
    "origin": "杭州东",
    "destination": "北京南",
    "depTime": "13:58",
    "arrTime": "19:37",
    "arriveDayDiff": 0,
    "durationText": "05:39",
    "stops": [
      {
        "seq": 1,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": null,
        "dep": "13:58",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G44"
      },
      {
        "seq": 2,
        "station": "嘉兴南站",
        "shortName": "嘉兴南",
        "arr": "14:22",
        "dep": "14:25",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G44"
      },
      {
        "seq": 3,
        "station": "嘉善南站",
        "shortName": "嘉善南",
        "arr": "14:34",
        "dep": "14:36",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G44"
      },
      {
        "seq": 4,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "14:59",
        "dep": "15:04",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G44"
      },
      {
        "seq": 5,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "16:03",
        "dep": "16:05",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G44"
      },
      {
        "seq": 6,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "18:03",
        "dep": "18:06",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G44"
      },
      {
        "seq": 7,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "19:03",
        "dep": "19:05",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G44"
      },
      {
        "seq": 8,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "19:37",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G44"
      }
    ]
  },
  {
    "code": "G45",
    "codes": [
      "G45"
    ],
    "trainNo": "2400000G4520",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "ninghang",
      "hangyong"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ],
      [
        "ninghang",
        0,
        1,
        227
      ],
      [
        "hangyong",
        0,
        0,
        170
      ]
    ],
    "minYear": 2013,
    "lineName": "京沪高铁 · 宁杭高铁 · 杭甬高铁",
    "origin": "北京南",
    "destination": "宁波",
    "depTime": "09:56",
    "arrTime": "15:14",
    "arriveDayDiff": 0,
    "durationText": "05:18",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "09:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G45"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "11:19",
        "dep": "11:22",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G45"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "13:20",
        "dep": "13:22",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G45"
      },
      {
        "seq": 4,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "14:25",
        "dep": "14:27",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G45"
      },
      {
        "seq": 5,
        "station": "宁波站",
        "shortName": "宁波",
        "arr": "15:14",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G45"
      }
    ]
  },
  {
    "code": "G46",
    "codes": [
      "G46"
    ],
    "trainNo": "5j00000G4600",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinwen",
      "hukun_2014",
      "ninghang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinwen",
        0,
        190,
        14
      ],
      [
        "hukun_2014",
        0,
        164,
        0
      ],
      [
        "ninghang",
        0,
        227,
        0
      ],
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2015,
    "lineName": "新金温铁路 · 沪昆高铁 · 京沪高铁",
    "origin": "温州南",
    "destination": "北京南",
    "depTime": "15:56",
    "arrTime": "22:32",
    "arriveDayDiff": 0,
    "durationText": "06:36",
    "stops": [
      {
        "seq": 1,
        "station": "温州南站",
        "shortName": "温州南",
        "arr": null,
        "dep": "15:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G46"
      },
      {
        "seq": 2,
        "station": "丽水站",
        "shortName": "丽水",
        "arr": "16:30",
        "dep": "16:32",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G46"
      },
      {
        "seq": 3,
        "station": "金华南站",
        "shortName": "金华南",
        "arr": "17:06",
        "dep": "17:08",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G46"
      },
      {
        "seq": 4,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "17:58",
        "dep": "18:00",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G46"
      },
      {
        "seq": 5,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "19:01",
        "dep": "19:04",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G46"
      },
      {
        "seq": 6,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "21:04",
        "dep": "21:06",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G46"
      },
      {
        "seq": 7,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "22:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G46"
      }
    ]
  },
  {
    "code": "G47",
    "codes": [
      "G47"
    ],
    "trainNo": "2400000G4700",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "ninghang",
      "hehang_hh",
      "hanghuang"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ],
      [
        "ninghang",
        0,
        1,
        179
      ],
      [
        "hehang_hh",
        0,
        23,
        151
      ],
      [
        "hanghuang",
        0,
        144,
        206
      ]
    ],
    "minYear": 2022,
    "lineName": "京沪高铁 · 宁杭高铁 · 杭黄高铁",
    "origin": "北京南",
    "destination": "千岛湖",
    "depTime": "10:56",
    "arrTime": "17:05",
    "arriveDayDiff": 0,
    "durationText": "06:09",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "10:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G47"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "12:18",
        "dep": "12:20",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G47"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "13:17",
        "dep": "13:19",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G47"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "14:27",
        "dep": "14:32",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G47"
      },
      {
        "seq": 5,
        "station": "溧阳站",
        "shortName": "溧阳",
        "arr": "14:59",
        "dep": "15:01",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G47"
      },
      {
        "seq": 6,
        "station": "杭州西站",
        "shortName": "杭州西",
        "arr": "15:45",
        "dep": "15:48",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G47"
      },
      {
        "seq": 7,
        "station": "富阳西站",
        "shortName": "富阳西",
        "arr": "16:01",
        "dep": "16:06",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G47"
      },
      {
        "seq": 8,
        "station": "桐庐站",
        "shortName": "桐庐",
        "arr": "16:22",
        "dep": "16:35",
        "dayDiff": 0,
        "dwellMin": 13,
        "legCode": "G47"
      },
      {
        "seq": 9,
        "station": "建德站",
        "shortName": "建德",
        "arr": "16:50",
        "dep": "16:52",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G47"
      },
      {
        "seq": 10,
        "station": "千岛湖站",
        "shortName": "千岛湖",
        "arr": "17:05",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G47"
      }
    ]
  },
  {
    "code": "G48",
    "codes": [
      "G48"
    ],
    "trainNo": "5e00000G4800",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hangyong",
      "ninghang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hangyong",
        0,
        170,
        0
      ],
      [
        "ninghang",
        0,
        227,
        0
      ],
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2013,
    "lineName": "杭甬高铁 · 宁杭高铁 · 京沪高铁",
    "origin": "宁波",
    "destination": "北京南",
    "depTime": "16:05",
    "arrTime": "21:28",
    "arriveDayDiff": 0,
    "durationText": "05:23",
    "stops": [
      {
        "seq": 1,
        "station": "宁波站",
        "shortName": "宁波",
        "arr": null,
        "dep": "16:05",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G48"
      },
      {
        "seq": 2,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "16:52",
        "dep": "16:54",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G48"
      },
      {
        "seq": 3,
        "station": "溧阳站",
        "shortName": "溧阳",
        "arr": "17:34",
        "dep": "17:36",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G48"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "18:03",
        "dep": "18:06",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G48"
      },
      {
        "seq": 5,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "20:03",
        "dep": "20:05",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G48"
      },
      {
        "seq": 6,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "21:28",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G48"
      }
    ]
  },
  {
    "code": "G49",
    "codes": [
      "G49"
    ],
    "trainNo": "2400000G4900",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "ninghang"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ],
      [
        "ninghang",
        0,
        1,
        227
      ]
    ],
    "minYear": 2013,
    "lineName": "京沪高铁 · 宁杭高铁",
    "origin": "北京南",
    "destination": "杭州东",
    "depTime": "19:04",
    "arrTime": "23:21",
    "arriveDayDiff": 0,
    "durationText": "04:17",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "19:04",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G49"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "22:18",
        "dep": "22:20",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G49"
      },
      {
        "seq": 3,
        "station": "杭州东站",
        "shortName": "杭州东",
        "arr": "23:21",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G49"
      }
    ]
  },
  {
    "code": "G50",
    "codes": [
      "G50"
    ],
    "trainNo": "5600000G5000",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hanghuang",
      "hehang_hh",
      "ninghang",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hanghuang",
        0,
        206,
        144
      ],
      [
        "hehang_hh",
        0,
        151,
        23
      ],
      [
        "ninghang",
        0,
        179,
        0
      ],
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2022,
    "lineName": "杭黄高铁 · 合杭高铁 · 京沪高铁",
    "origin": "千岛湖",
    "destination": "北京南",
    "depTime": "17:53",
    "arrTime": "23:25",
    "arriveDayDiff": 0,
    "durationText": "05:32",
    "stops": [
      {
        "seq": 1,
        "station": "千岛湖站",
        "shortName": "千岛湖",
        "arr": null,
        "dep": "17:53",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G50"
      },
      {
        "seq": 2,
        "station": "建德站",
        "shortName": "建德",
        "arr": "18:05",
        "dep": "18:07",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G50"
      },
      {
        "seq": 3,
        "station": "桐庐站",
        "shortName": "桐庐",
        "arr": "18:21",
        "dep": "18:23",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G50"
      },
      {
        "seq": 4,
        "station": "富阳西站",
        "shortName": "富阳西",
        "arr": "18:39",
        "dep": "18:41",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G50"
      },
      {
        "seq": 5,
        "station": "杭州西站",
        "shortName": "杭州西",
        "arr": "18:54",
        "dep": "18:57",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G50"
      },
      {
        "seq": 6,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:02",
        "dep": "20:06",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G50"
      },
      {
        "seq": 7,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "23:25",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G50"
      }
    ]
  },
  {
    "code": "G51",
    "codes": [
      "G51"
    ],
    "trainNo": "2400000G5110",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "hebeng",
      "shanghehang_sh",
      "hefu",
      "shanghehang_hh"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        583
      ],
      [
        "hebeng",
        0,
        0,
        84
      ],
      [
        "shanghehang_sh",
        0,
        326,
        349
      ],
      [
        "hefu",
        1,
        48,
        5
      ],
      [
        "hefu",
        0,
        1,
        74
      ],
      [
        "shanghehang_hh",
        0,
        75,
        137
      ]
    ],
    "minYear": 2020,
    "lineName": "京沪高铁 · 合蚌客专 · 合杭高铁 / 商合杭高铁",
    "origin": "北京南",
    "destination": "芜湖",
    "depTime": "12:56",
    "arrTime": "17:27",
    "arriveDayDiff": 0,
    "durationText": "04:31",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "12:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G51"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "13:27",
        "dep": "13:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G51"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "14:26",
        "dep": "14:28",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G51"
      },
      {
        "seq": 4,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": "16:37",
        "dep": "16:42",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G51"
      },
      {
        "seq": 5,
        "station": "巢湖东站",
        "shortName": "巢湖东",
        "arr": "17:03",
        "dep": "17:05",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G51"
      },
      {
        "seq": 6,
        "station": "芜湖站",
        "shortName": "芜湖",
        "arr": "17:27",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G51"
      }
    ]
  },
  {
    "code": "G52",
    "codes": [
      "G52"
    ],
    "trainNo": "5i00000G5200",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hefu",
      "shanghehang_sh",
      "hebeng",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hefu",
        1,
        5,
        48
      ],
      [
        "shanghehang_sh",
        0,
        349,
        326
      ],
      [
        "hebeng",
        0,
        84,
        0
      ],
      [
        "jinghu",
        0,
        583,
        0
      ]
    ],
    "minYear": 2019,
    "lineName": "合福高铁 · 京港高铁 / 商合杭高铁 · 京沪高铁",
    "origin": "合肥南",
    "destination": "北京南",
    "depTime": "07:18",
    "arrTime": "10:55",
    "arriveDayDiff": 0,
    "durationText": "03:37",
    "stops": [
      {
        "seq": 1,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": null,
        "dep": "07:18",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G52"
      },
      {
        "seq": 2,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "08:38",
        "dep": "08:40",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G52"
      },
      {
        "seq": 3,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "10:55",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G52"
      }
    ]
  },
  {
    "code": "G53",
    "codes": [
      "G53"
    ],
    "trainNo": "2400000G5310",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "hebeng",
      "shanghehang_sh",
      "hefu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        583
      ],
      [
        "hebeng",
        0,
        0,
        84
      ],
      [
        "shanghehang_sh",
        0,
        326,
        349
      ],
      [
        "hefu",
        1,
        48,
        5
      ]
    ],
    "minYear": 2019,
    "lineName": "京沪高铁 · 合蚌客专 · 合福高铁",
    "origin": "北京南",
    "destination": "合肥南",
    "depTime": "15:56",
    "arrTime": "19:32",
    "arriveDayDiff": 0,
    "durationText": "03:36",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "15:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G53"
      },
      {
        "seq": 2,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "17:18",
        "dep": "17:20",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G53"
      },
      {
        "seq": 3,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": "19:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G53"
      }
    ]
  },
  {
    "code": "G54",
    "codes": [
      "G54"
    ],
    "trainNo": "5i00000G5400",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hefu",
      "shanghehang_sh",
      "hebeng",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hefu",
        1,
        5,
        48
      ],
      [
        "shanghehang_sh",
        0,
        349,
        326
      ],
      [
        "hebeng",
        0,
        84,
        0
      ],
      [
        "jinghu",
        0,
        583,
        0
      ]
    ],
    "minYear": 2019,
    "lineName": "合福高铁 · 京港高铁 / 商合杭高铁 · 京沪高铁",
    "origin": "合肥南",
    "destination": "北京南",
    "depTime": "08:03",
    "arrTime": "11:45",
    "arriveDayDiff": 0,
    "durationText": "03:42",
    "stops": [
      {
        "seq": 1,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": null,
        "dep": "08:03",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G54"
      },
      {
        "seq": 2,
        "station": "蚌埠南站",
        "shortName": "蚌埠南",
        "arr": "08:53",
        "dep": "08:55",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G54"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "10:19",
        "dep": "10:21",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G54"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "11:45",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G54"
      }
    ]
  },
  {
    "code": "G55",
    "codes": [
      "G55"
    ],
    "trainNo": "2400000G550T",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "beijing_bjn_spur",
      "jinghu",
      "hebeng",
      "shanghehang_sh",
      "hefu"
    ],
    "routeSlices": [
      [
        "beijing_bjn_spur",
        0,
        0,
        40
      ],
      [
        "jinghu",
        0,
        0,
        583
      ],
      [
        "hebeng",
        0,
        0,
        84
      ],
      [
        "shanghehang_sh",
        0,
        326,
        349
      ],
      [
        "hefu",
        1,
        48,
        5
      ]
    ],
    "minYear": 2019,
    "lineName": "京沪高铁 · 合蚌客专 · 合福高铁",
    "origin": "北京",
    "destination": "合肥南",
    "depTime": "18:47",
    "arrTime": "22:57",
    "arriveDayDiff": 0,
    "durationText": "04:12",
    "stops": [
      {
        "seq": 1,
        "station": "北京站",
        "shortName": "北京",
        "arr": null,
        "dep": "18:47",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G55"
      },
      {
        "seq": 2,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "19:01",
        "dep": "19:08",
        "dayDiff": 0,
        "dwellMin": 7,
        "legCode": "G55"
      },
      {
        "seq": 3,
        "station": "枣庄站",
        "shortName": "枣庄",
        "arr": "21:10",
        "dep": "21:12",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G55"
      },
      {
        "seq": 4,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "21:30",
        "dep": "21:32",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G55"
      },
      {
        "seq": 5,
        "station": "蚌埠南站",
        "shortName": "蚌埠南",
        "arr": "22:05",
        "dep": "22:07",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G55"
      },
      {
        "seq": 6,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": "22:57",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G55"
      }
    ]
  },
  {
    "code": "G56",
    "codes": [
      "G56"
    ],
    "trainNo": "5i00000G5600",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hefu",
      "shanghehang_sh",
      "hebeng",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hefu",
        1,
        5,
        48
      ],
      [
        "shanghehang_sh",
        0,
        349,
        326
      ],
      [
        "hebeng",
        0,
        84,
        0
      ],
      [
        "jinghu",
        0,
        583,
        0
      ]
    ],
    "minYear": 2019,
    "lineName": "合福高铁 · 京港高铁 / 商合杭高铁 · 京沪高铁",
    "origin": "合肥南",
    "destination": "北京南",
    "depTime": "11:41",
    "arrTime": "15:27",
    "arriveDayDiff": 0,
    "durationText": "03:46",
    "stops": [
      {
        "seq": 1,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": null,
        "dep": "11:41",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G56"
      },
      {
        "seq": 2,
        "station": "蚌埠南站",
        "shortName": "蚌埠南",
        "arr": "12:31",
        "dep": "12:33",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G56"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "13:57",
        "dep": "14:00",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G56"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "15:27",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G56"
      }
    ]
  },
  {
    "code": "G58",
    "codes": [
      "G58"
    ],
    "trainNo": "5400000G5800",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "shanghehang_hh",
      "hefu",
      "shanghehang_sh",
      "hebeng",
      "jinghu"
    ],
    "routeSlices": [
      [
        "shanghehang_hh",
        0,
        137,
        71
      ],
      [
        "hefu",
        0,
        72,
        1
      ],
      [
        "hefu",
        1,
        5,
        48
      ],
      [
        "shanghehang_sh",
        0,
        349,
        326
      ],
      [
        "hebeng",
        0,
        84,
        0
      ],
      [
        "jinghu",
        0,
        583,
        0
      ]
    ],
    "minYear": 2020,
    "lineName": "合杭高铁 / 商合杭高铁 · 合福高铁 · 京沪高铁",
    "origin": "芜湖",
    "destination": "北京南",
    "depTime": "19:06",
    "arrTime": "23:35",
    "arriveDayDiff": 0,
    "durationText": "04:29",
    "stops": [
      {
        "seq": 1,
        "station": "芜湖站",
        "shortName": "芜湖",
        "arr": null,
        "dep": "19:06",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G58"
      },
      {
        "seq": 2,
        "station": "巢湖东站",
        "shortName": "巢湖东",
        "arr": "19:27",
        "dep": "19:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G58"
      },
      {
        "seq": 3,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": "19:52",
        "dep": "19:58",
        "dayDiff": 0,
        "dwellMin": 6,
        "legCode": "G58"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "22:08",
        "dep": "22:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G58"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "23:35",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G58"
      }
    ]
  },
  {
    "code": "G65",
    "codes": [
      "G65"
    ],
    "trainNo": "2400000G650Y",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        684
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "北京南",
    "destination": "南京南",
    "depTime": "19:50",
    "arrTime": "23:30",
    "arriveDayDiff": 0,
    "durationText": "03:40",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "19:50",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G65"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "20:21",
        "dep": "20:23",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G65"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "21:20",
        "dep": "21:22",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G65"
      },
      {
        "seq": 4,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "22:20",
        "dep": "22:22",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G65"
      },
      {
        "seq": 5,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "23:30",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G65"
      }
    ]
  },
  {
    "code": "G66",
    "codes": [
      "G66"
    ],
    "trainNo": "5l00000G6602",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        684,
        0
      ]
    ],
    "minYear": 2011,
    "lineName": "京沪高铁",
    "origin": "南京南",
    "destination": "北京南",
    "depTime": "07:18",
    "arrTime": "10:51",
    "arriveDayDiff": 0,
    "durationText": "03:33",
    "stops": [
      {
        "seq": 1,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": null,
        "dep": "07:18",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G66"
      },
      {
        "seq": 2,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "08:25",
        "dep": "08:28",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G66"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "09:24",
        "dep": "09:27",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G66"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "10:51",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G66"
      }
    ]
  },
  {
    "code": "G68",
    "codes": [
      "G68"
    ],
    "trainNo": "5f00000G6802",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "xuyan",
      "jinghu"
    ],
    "routeSlices": [
      [
        "xuyan",
        0,
        261,
        4
      ],
      [
        "jinghu",
        0,
        527,
        0
      ]
    ],
    "minYear": 2019,
    "lineName": "徐盐高铁 · 京沪高铁",
    "origin": "盐城",
    "destination": "北京南",
    "depTime": "12:28",
    "arrTime": "16:30",
    "arriveDayDiff": 0,
    "durationText": "04:02",
    "stops": [
      {
        "seq": 1,
        "station": "盐城站",
        "shortName": "盐城",
        "arr": null,
        "dep": "12:28",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G68"
      },
      {
        "seq": 2,
        "station": "宿迁站",
        "shortName": "宿迁",
        "arr": "13:24",
        "dep": "13:28",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G68"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "14:03",
        "dep": "14:07",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G68"
      },
      {
        "seq": 4,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "15:04",
        "dep": "15:07",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G68"
      },
      {
        "seq": 5,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "16:30",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G68"
      }
    ]
  },
  {
    "code": "G69",
    "codes": [
      "G69"
    ],
    "trainNo": "2400000G690O",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "shiji",
      "jiqing",
      "jiaoji"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        243
      ],
      [
        "shiji",
        0,
        167,
        175
      ],
      [
        "jiqing",
        1,
        3,
        8
      ],
      [
        "jiqing",
        0,
        13,
        276
      ],
      [
        "jiaoji",
        0,
        407,
        518
      ]
    ],
    "minYear": 2018,
    "lineName": "京沪高铁 · 石济客专 · 胶济客专",
    "origin": "北京南",
    "destination": "青岛",
    "depTime": "07:00",
    "arrTime": "10:38",
    "arriveDayDiff": 0,
    "durationText": "03:38",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "07:00",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G69"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "07:31",
        "dep": "07:33",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G69"
      },
      {
        "seq": 3,
        "station": "德州东站",
        "shortName": "德州东",
        "arr": "08:13",
        "dep": "08:15",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G69"
      },
      {
        "seq": 4,
        "station": "潍坊北站",
        "shortName": "潍坊北",
        "arr": "09:30",
        "dep": "09:32",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G69"
      },
      {
        "seq": 5,
        "station": "青岛站",
        "shortName": "青岛",
        "arr": "10:38",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G69"
      }
    ]
  },
  {
    "code": "G70",
    "codes": [
      "G70"
    ],
    "trainNo": "4900000G7000",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jiqing",
      "shiji",
      "jinghu"
    ],
    "routeSlices": [
      [
        "jiqing",
        0,
        363,
        13
      ],
      [
        "jiqing",
        1,
        8,
        3
      ],
      [
        "shiji",
        0,
        175,
        167
      ],
      [
        "jinghu",
        0,
        243,
        0
      ]
    ],
    "minYear": 2018,
    "lineName": "济青高铁 · 石济客专 · 京沪高铁",
    "origin": "青岛北",
    "destination": "北京南",
    "depTime": "07:54",
    "arrTime": "10:59",
    "arriveDayDiff": 0,
    "durationText": "03:05",
    "stops": [
      {
        "seq": 1,
        "station": "青岛北站",
        "shortName": "青岛北",
        "arr": null,
        "dep": "07:54",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G70"
      },
      {
        "seq": 2,
        "station": "潍坊北站",
        "shortName": "潍坊北",
        "arr": "08:39",
        "dep": "08:41",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G70"
      },
      {
        "seq": 3,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "10:59",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G70"
      }
    ]
  },
  {
    "code": "G71",
    "codes": [
      "G71"
    ],
    "trainNo": "2400000G7100",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "beijing_bjn_spur",
      "jinghu",
      "shiji",
      "jiqing",
      "qingrong"
    ],
    "routeSlices": [
      [
        "beijing_bjn_spur",
        0,
        0,
        40
      ],
      [
        "jinghu",
        0,
        0,
        243
      ],
      [
        "shiji",
        0,
        167,
        175
      ],
      [
        "jiqing",
        1,
        3,
        8
      ],
      [
        "jiqing",
        0,
        13,
        363
      ],
      [
        "qingrong",
        0,
        50,
        0
      ]
    ],
    "minYear": 2018,
    "lineName": "京沪高铁 · 石济客专 · 青荣城际",
    "origin": "北京",
    "destination": "青岛",
    "depTime": "14:44",
    "arrTime": "18:34",
    "arriveDayDiff": 0,
    "durationText": "03:50",
    "stops": [
      {
        "seq": 1,
        "station": "北京站",
        "shortName": "北京",
        "arr": null,
        "dep": "14:44",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G71"
      },
      {
        "seq": 2,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "14:58",
        "dep": "15:03",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G71"
      },
      {
        "seq": 3,
        "station": "济南东站",
        "shortName": "济南东",
        "arr": "16:41",
        "dep": "16:46",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G71"
      },
      {
        "seq": 4,
        "station": "青岛北站",
        "shortName": "青岛北",
        "arr": "18:10",
        "dep": "18:13",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G71"
      },
      {
        "seq": 5,
        "station": "青岛站",
        "shortName": "青岛",
        "arr": "18:34",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G71"
      }
    ]
  },
  {
    "code": "G72",
    "codes": [
      "G72"
    ],
    "trainNo": "4900000G7201",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jiaoji",
      "jiqing",
      "shiji",
      "jinghu"
    ],
    "routeSlices": [
      [
        "jiaoji",
        0,
        518,
        407
      ],
      [
        "jiqing",
        0,
        276,
        13
      ],
      [
        "jiqing",
        1,
        8,
        3
      ],
      [
        "shiji",
        0,
        175,
        167
      ],
      [
        "jinghu",
        0,
        243,
        0
      ]
    ],
    "minYear": 2018,
    "lineName": "胶济客专 · 济青高铁 · 京沪高铁",
    "origin": "青岛",
    "destination": "北京南",
    "depTime": "12:52",
    "arrTime": "16:21",
    "arriveDayDiff": 0,
    "durationText": "03:29",
    "stops": [
      {
        "seq": 1,
        "station": "青岛站",
        "shortName": "青岛",
        "arr": null,
        "dep": "12:52",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G72"
      },
      {
        "seq": 2,
        "station": "青岛北站",
        "shortName": "青岛北",
        "arr": "13:13",
        "dep": "13:18",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G72"
      },
      {
        "seq": 3,
        "station": "济南东站",
        "shortName": "济南东",
        "arr": "14:40",
        "dep": "14:42",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G72"
      },
      {
        "seq": 4,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "16:21",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G72"
      }
    ]
  },
  {
    "code": "G73",
    "codes": [
      "G73"
    ],
    "trainNo": "2400000G7310",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "shiji",
      "jiqing"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        243
      ],
      [
        "shiji",
        0,
        167,
        175
      ],
      [
        "jiqing",
        1,
        3,
        8
      ],
      [
        "jiqing",
        0,
        13,
        363
      ]
    ],
    "minYear": 2018,
    "lineName": "京沪高铁 · 石济客专 · 济青高铁",
    "origin": "北京南",
    "destination": "青岛北",
    "depTime": "17:56",
    "arrTime": "21:03",
    "arriveDayDiff": 0,
    "durationText": "03:07",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "17:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G73"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "18:27",
        "dep": "18:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G73"
      },
      {
        "seq": 3,
        "station": "青岛北站",
        "shortName": "青岛北",
        "arr": "21:03",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G73"
      }
    ]
  },
  {
    "code": "G74",
    "codes": [
      "G74"
    ],
    "trainNo": "4900000G7401",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jiaoji",
      "jiqing",
      "shiji",
      "jinghu"
    ],
    "routeSlices": [
      [
        "jiaoji",
        0,
        518,
        407
      ],
      [
        "jiqing",
        0,
        276,
        13
      ],
      [
        "jiqing",
        1,
        8,
        3
      ],
      [
        "shiji",
        0,
        175,
        167
      ],
      [
        "jinghu",
        0,
        243,
        0
      ]
    ],
    "minYear": 2018,
    "lineName": "胶济客专 · 济青高铁 · 京沪高铁",
    "origin": "青岛",
    "destination": "北京南",
    "depTime": "19:16",
    "arrTime": "22:28",
    "arriveDayDiff": 0,
    "durationText": "03:12",
    "stops": [
      {
        "seq": 1,
        "station": "青岛站",
        "shortName": "青岛",
        "arr": null,
        "dep": "19:16",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G74"
      },
      {
        "seq": 2,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "22:28",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G74"
      }
    ]
  },
  {
    "code": "G78/G75",
    "codes": [
      "G75",
      "G78"
    ],
    "trainNo": "4700000G7801",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "huangdong_spur",
      "jiaoji",
      "jinan_spur",
      "jinghu"
    ],
    "routeSlices": [
      [
        "huangdong_spur",
        0,
        0,
        37
      ],
      [
        "jiaoji",
        0,
        20,
        0
      ],
      [
        "jinan_spur",
        0,
        38,
        18
      ],
      [
        "jinan_spur",
        1,
        8,
        1
      ],
      [
        "jinghu",
        0,
        272,
        915
      ]
    ],
    "minYear": 2022,
    "lineName": "胶济客专 · 京沪高铁",
    "origin": "济南东",
    "destination": "上海虹桥",
    "depTime": "07:53",
    "arrTime": "11:38",
    "arriveDayDiff": 0,
    "durationText": "03:45",
    "stops": [
      {
        "seq": 1,
        "station": "济南东站",
        "shortName": "济南东",
        "arr": null,
        "dep": "07:53",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G78"
      },
      {
        "seq": 2,
        "station": "济南站",
        "shortName": "济南",
        "arr": "08:10",
        "dep": "08:15",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G75"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "10:21",
        "dep": "10:23",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G75"
      },
      {
        "seq": 4,
        "station": "无锡东站",
        "shortName": "无锡东",
        "arr": "11:02",
        "dep": "11:09",
        "dayDiff": 0,
        "dwellMin": 7,
        "legCode": "G75"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "11:38",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G75"
      }
    ]
  },
  {
    "code": "G76/G77",
    "codes": [
      "G76",
      "G77"
    ],
    "trainNo": "5l00000G7601",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "jinan_spur",
      "jiaoji",
      "huangdong_spur"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        259
      ],
      [
        "jinan_spur",
        0,
        1,
        38
      ],
      [
        "jiaoji",
        0,
        0,
        20
      ],
      [
        "huangdong_spur",
        0,
        37,
        0
      ]
    ],
    "minYear": 2022,
    "lineName": "京沪高铁 · 胶济客专",
    "origin": "上海虹桥",
    "destination": "济南东",
    "depTime": "20:15",
    "arrTime": "23:41",
    "arriveDayDiff": 0,
    "durationText": "03:26",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "20:15",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G76"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "21:15",
        "dep": "21:17",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G76"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "23:15",
        "dep": "23:18",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G77"
      },
      {
        "seq": 4,
        "station": "济南东站",
        "shortName": "济南东",
        "arr": "23:41",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G77"
      }
    ]
  },
  {
    "code": "G82/G79",
    "codes": [
      "G79",
      "G82"
    ],
    "trainNo": "3800000G8200",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "zhengxu",
      "jinghu"
    ],
    "routeSlices": [
      [
        "zhengxu",
        0,
        0,
        178
      ],
      [
        "jinghu",
        0,
        522,
        915
      ]
    ],
    "minYear": 2016,
    "lineName": "郑徐高铁 · 京沪高铁",
    "origin": "郑州东",
    "destination": "上海虹桥",
    "depTime": "14:40",
    "arrTime": "18:43",
    "arriveDayDiff": 0,
    "durationText": "04:03",
    "stops": [
      {
        "seq": 1,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": null,
        "dep": "14:40",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G82"
      },
      {
        "seq": 2,
        "station": "商丘站",
        "shortName": "商丘",
        "arr": "15:29",
        "dep": "15:31",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G82"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "16:17",
        "dep": "16:20",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G79"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "17:26",
        "dep": "17:28",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G79"
      },
      {
        "seq": 5,
        "station": "苏州北站",
        "shortName": "苏州北",
        "arr": "18:13",
        "dep": "18:19",
        "dayDiff": 0,
        "dwellMin": 6,
        "legCode": "G79"
      },
      {
        "seq": 6,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "18:43",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G79"
      }
    ]
  },
  {
    "code": "G80/G81",
    "codes": [
      "G80",
      "G81"
    ],
    "trainNo": "5l00000G8001",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "zhengxu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        522
      ],
      [
        "zhengxu",
        0,
        178,
        0
      ]
    ],
    "minYear": 2016,
    "lineName": "京沪高铁 · 郑徐高铁",
    "origin": "上海虹桥",
    "destination": "郑州东",
    "depTime": "14:04",
    "arrTime": "18:04",
    "arriveDayDiff": 0,
    "durationText": "04:00",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "14:04",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G80"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "15:05",
        "dep": "15:10",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G80"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "16:19",
        "dep": "16:21",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G81"
      },
      {
        "seq": 4,
        "station": "商丘站",
        "shortName": "商丘",
        "arr": "17:05",
        "dep": "17:07",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G81"
      },
      {
        "seq": 5,
        "station": "开封北站",
        "shortName": "开封北",
        "arr": "17:41",
        "dep": "17:43",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G81"
      },
      {
        "seq": 6,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": "18:04",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G81"
      }
    ]
  },
  {
    "code": "G86/G83",
    "codes": [
      "G83",
      "G86"
    ],
    "trainNo": "3800000G8600",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "zhengzhou_spur",
      "zhengxu",
      "jinghu"
    ],
    "routeSlices": [
      [
        "zhengzhou_spur",
        0,
        0,
        25
      ],
      [
        "zhengxu",
        0,
        0,
        178
      ],
      [
        "jinghu",
        0,
        522,
        915
      ]
    ],
    "minYear": 2016,
    "lineName": "郑徐高铁 · 京沪高铁",
    "origin": "郑州",
    "destination": "上海虹桥",
    "depTime": "08:25",
    "arrTime": "12:31",
    "arriveDayDiff": 0,
    "durationText": "04:06",
    "stops": [
      {
        "seq": 1,
        "station": "郑州站",
        "shortName": "郑州",
        "arr": null,
        "dep": "08:25",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G86"
      },
      {
        "seq": 2,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": "08:42",
        "dep": "08:46",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G86"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "10:17",
        "dep": "10:21",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G83"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "11:27",
        "dep": "11:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G83"
      },
      {
        "seq": 5,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "12:31",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G83"
      }
    ]
  },
  {
    "code": "G84/G85",
    "codes": [
      "G84",
      "G85"
    ],
    "trainNo": "5l00000G8401",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "zhengxu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        522
      ],
      [
        "zhengxu",
        0,
        178,
        0
      ]
    ],
    "minYear": 2016,
    "lineName": "京沪高铁 · 郑徐高铁",
    "origin": "上海虹桥",
    "destination": "郑州东",
    "depTime": "19:05",
    "arrTime": "22:54",
    "arriveDayDiff": 0,
    "durationText": "03:49",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "19:05",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G84"
      },
      {
        "seq": 2,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "19:40",
        "dep": "19:42",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G84"
      },
      {
        "seq": 3,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:12",
        "dep": "20:15",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G84"
      },
      {
        "seq": 4,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "21:21",
        "dep": "21:25",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G85"
      },
      {
        "seq": 5,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": "22:54",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G85"
      }
    ]
  },
  {
    "code": "G87",
    "codes": [
      "G87"
    ],
    "trainNo": "2400000G870D",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "hebeng",
      "shanghehang_sh",
      "hefu"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        0,
        583
      ],
      [
        "hebeng",
        0,
        0,
        84
      ],
      [
        "shanghehang_sh",
        0,
        326,
        349
      ],
      [
        "hefu",
        1,
        48,
        5
      ],
      [
        "hefu",
        0,
        1,
        121
      ],
      [
        "hefu",
        2,
        0,
        331
      ],
      [
        "hefu",
        3,
        0,
        118
      ]
    ],
    "minYear": 2019,
    "lineName": "京沪高铁 · 合蚌客专 · 合福高铁",
    "origin": "北京南",
    "destination": "福州",
    "depTime": "06:56",
    "arrTime": "14:47",
    "arriveDayDiff": 0,
    "durationText": "07:51",
    "stops": [
      {
        "seq": 1,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": null,
        "dep": "06:56",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G87"
      },
      {
        "seq": 2,
        "station": "天津南站",
        "shortName": "天津南",
        "arr": "07:27",
        "dep": "07:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G87"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "08:27",
        "dep": "08:30",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G87"
      },
      {
        "seq": 4,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "09:27",
        "dep": "09:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G87"
      },
      {
        "seq": 5,
        "station": "蚌埠南站",
        "shortName": "蚌埠南",
        "arr": "10:03",
        "dep": "10:05",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G87"
      },
      {
        "seq": 6,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": "10:54",
        "dep": "10:59",
        "dayDiff": 0,
        "dwellMin": 5,
        "legCode": "G87"
      },
      {
        "seq": 7,
        "station": "黄山北站",
        "shortName": "黄山北",
        "arr": "12:13",
        "dep": "12:17",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G87"
      },
      {
        "seq": 8,
        "station": "婺源站",
        "shortName": "婺源",
        "arr": "12:38",
        "dep": "12:40",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G87"
      },
      {
        "seq": 9,
        "station": "上饶站",
        "shortName": "上饶",
        "arr": "13:04",
        "dep": "13:08",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G87"
      },
      {
        "seq": 10,
        "station": "南平市站",
        "shortName": "南平市",
        "arr": "13:37",
        "dep": "13:39",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G87"
      },
      {
        "seq": 11,
        "station": "延平站",
        "shortName": "延平",
        "arr": "14:06",
        "dep": "14:08",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G87"
      },
      {
        "seq": 12,
        "station": "福州站",
        "shortName": "福州",
        "arr": "14:47",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G87"
      }
    ]
  },
  {
    "code": "G88",
    "codes": [
      "G88"
    ],
    "trainNo": "5800000G8800",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hefu",
      "shanghehang_sh",
      "hebeng",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hefu",
        3,
        118,
        0
      ],
      [
        "hefu",
        2,
        331,
        0
      ],
      [
        "hefu",
        0,
        121,
        1
      ],
      [
        "hefu",
        1,
        5,
        48
      ],
      [
        "shanghehang_sh",
        0,
        349,
        326
      ],
      [
        "hebeng",
        0,
        84,
        0
      ],
      [
        "jinghu",
        0,
        583,
        0
      ]
    ],
    "minYear": 2019,
    "lineName": "合福高铁 · 京港高铁 / 商合杭高铁 · 京沪高铁",
    "origin": "福州",
    "destination": "北京南",
    "depTime": "15:06",
    "arrTime": "22:41",
    "arriveDayDiff": 0,
    "durationText": "07:35",
    "stops": [
      {
        "seq": 1,
        "station": "福州站",
        "shortName": "福州",
        "arr": null,
        "dep": "15:06",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G88"
      },
      {
        "seq": 2,
        "station": "延平站",
        "shortName": "延平",
        "arr": "15:40",
        "dep": "15:42",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G88"
      },
      {
        "seq": 3,
        "station": "南平市站",
        "shortName": "南平市",
        "arr": "16:08",
        "dep": "16:10",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G88"
      },
      {
        "seq": 4,
        "station": "上饶站",
        "shortName": "上饶",
        "arr": "16:41",
        "dep": "16:44",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G88"
      },
      {
        "seq": 5,
        "station": "婺源站",
        "shortName": "婺源",
        "arr": "17:07",
        "dep": "17:09",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G88"
      },
      {
        "seq": 6,
        "station": "黄山北站",
        "shortName": "黄山北",
        "arr": "17:33",
        "dep": "17:36",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G88"
      },
      {
        "seq": 7,
        "station": "合肥南站",
        "shortName": "合肥南",
        "arr": "18:51",
        "dep": "18:55",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G88"
      },
      {
        "seq": 8,
        "station": "蚌埠南站",
        "shortName": "蚌埠南",
        "arr": "19:45",
        "dep": "19:47",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G88"
      },
      {
        "seq": 9,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "21:11",
        "dep": "21:14",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G88"
      },
      {
        "seq": 10,
        "station": "北京南站",
        "shortName": "北京南",
        "arr": "22:41",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G88"
      }
    ]
  },
  {
    "code": "G92/G89",
    "codes": [
      "G89",
      "G92"
    ],
    "trainNo": "4f00000G9200",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "zhengxi",
      "zhengzhou_spur",
      "zhengxu",
      "jinghu"
    ],
    "routeSlices": [
      [
        "zhengxi",
        0,
        342,
        45
      ],
      [
        "zhengxi",
        1,
        33,
        0
      ],
      [
        "zhengzhou_spur",
        0,
        0,
        25
      ],
      [
        "zhengxu",
        0,
        0,
        178
      ],
      [
        "jinghu",
        0,
        522,
        915
      ]
    ],
    "minYear": 2016,
    "lineName": "郑西高铁 · 郑徐高铁 · 京沪高铁",
    "origin": "西安北",
    "destination": "上海虹桥",
    "depTime": "08:51",
    "arrTime": "14:43",
    "arriveDayDiff": 0,
    "durationText": "05:52",
    "stops": [
      {
        "seq": 1,
        "station": "西安北站",
        "shortName": "西安北",
        "arr": null,
        "dep": "08:51",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G92"
      },
      {
        "seq": 2,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": "10:40",
        "dep": "10:46",
        "dayDiff": 0,
        "dwellMin": 6,
        "legCode": "G92"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "12:17",
        "dep": "12:25",
        "dayDiff": 0,
        "dwellMin": 8,
        "legCode": "G89"
      },
      {
        "seq": 4,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "13:32",
        "dep": "13:35",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G89"
      },
      {
        "seq": 5,
        "station": "常州北站",
        "shortName": "常州北",
        "arr": "14:04",
        "dep": "14:06",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G89"
      },
      {
        "seq": 6,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "14:43",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G89"
      }
    ]
  },
  {
    "code": "G96/G93",
    "codes": [
      "G93",
      "G96"
    ],
    "trainNo": "4f00000G9601",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "zhengxi",
      "zhengzhou_spur",
      "zhengxu",
      "jinghu"
    ],
    "routeSlices": [
      [
        "zhengxi",
        0,
        342,
        45
      ],
      [
        "zhengxi",
        1,
        33,
        0
      ],
      [
        "zhengzhou_spur",
        0,
        0,
        25
      ],
      [
        "zhengxu",
        0,
        0,
        178
      ],
      [
        "jinghu",
        0,
        522,
        915
      ]
    ],
    "minYear": 2016,
    "lineName": "郑西高铁 · 郑徐高铁 · 京沪高铁",
    "origin": "西安北",
    "destination": "上海虹桥",
    "depTime": "15:32",
    "arrTime": "21:22",
    "arriveDayDiff": 0,
    "durationText": "05:50",
    "stops": [
      {
        "seq": 1,
        "station": "西安北站",
        "shortName": "西安北",
        "arr": null,
        "dep": "15:32",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G96"
      },
      {
        "seq": 2,
        "station": "三门峡南站",
        "shortName": "三门峡南",
        "arr": "16:21",
        "dep": "16:24",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G96"
      },
      {
        "seq": 3,
        "station": "洛阳龙门站",
        "shortName": "洛阳龙门",
        "arr": "16:55",
        "dep": "16:57",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G96"
      },
      {
        "seq": 4,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": "17:35",
        "dep": "17:39",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G96"
      },
      {
        "seq": 5,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "19:10",
        "dep": "19:12",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G93"
      },
      {
        "seq": 6,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "20:19",
        "dep": "20:21",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G93"
      },
      {
        "seq": 7,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "21:22",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G93"
      }
    ]
  },
  {
    "code": "G94/G95",
    "codes": [
      "G94",
      "G95"
    ],
    "trainNo": "5l00000G9401",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "zhengxu",
      "zhengzhou_spur",
      "zhengxi"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        522
      ],
      [
        "zhengxu",
        0,
        178,
        0
      ],
      [
        "zhengzhou_spur",
        0,
        25,
        0
      ],
      [
        "zhengxi",
        1,
        0,
        33
      ],
      [
        "zhengxi",
        0,
        45,
        342
      ]
    ],
    "minYear": 2016,
    "lineName": "京沪高铁 · 郑徐高铁 · 郑西高铁",
    "origin": "上海虹桥",
    "destination": "西安北",
    "depTime": "08:55",
    "arrTime": "14:34",
    "arriveDayDiff": 0,
    "durationText": "05:39",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "08:55",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G94"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "09:54",
        "dep": "09:56",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G94"
      },
      {
        "seq": 3,
        "station": "徐州东站",
        "shortName": "徐州东",
        "arr": "11:02",
        "dep": "11:06",
        "dayDiff": 0,
        "dwellMin": 4,
        "legCode": "G95"
      },
      {
        "seq": 4,
        "station": "郑州东站",
        "shortName": "郑州东",
        "arr": "12:37",
        "dep": "12:40",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G95"
      },
      {
        "seq": 5,
        "station": "渭南北站",
        "shortName": "渭南北",
        "arr": "14:15",
        "dep": "14:17",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G95"
      },
      {
        "seq": 6,
        "station": "西安北站",
        "shortName": "西安北",
        "arr": "14:34",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G95"
      }
    ]
  },
  {
    "code": "G100/G97",
    "codes": [
      "G97",
      "G100"
    ],
    "trainNo": "5l0000G10000",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "jinghu",
      "jinxi_spur",
      "jinbao",
      "jinqin",
      "qinshen",
      "hada"
    ],
    "routeSlices": [
      [
        "jinghu",
        0,
        915,
        97
      ],
      [
        "jinxi_spur",
        1,
        17,
        5
      ],
      [
        "jinbao",
        0,
        9,
        0
      ],
      [
        "jinqin",
        0,
        0,
        229
      ],
      [
        "qinshen",
        0,
        0,
        364
      ],
      [
        "hada",
        0,
        260,
        129
      ]
    ],
    "minYear": 2015,
    "lineName": "京沪高铁 · 津保铁路 · 哈大高铁",
    "origin": "上海虹桥",
    "destination": "长春西",
    "depTime": "10:04",
    "arrTime": "19:07",
    "arriveDayDiff": 0,
    "durationText": "09:03",
    "stops": [
      {
        "seq": 1,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": null,
        "dep": "10:04",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G100"
      },
      {
        "seq": 2,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "11:03",
        "dep": "11:05",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G100"
      },
      {
        "seq": 3,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "13:02",
        "dep": "13:04",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G100"
      },
      {
        "seq": 4,
        "station": "天津西站",
        "shortName": "天津西",
        "arr": "14:09",
        "dep": "14:12",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G97"
      },
      {
        "seq": 5,
        "station": "唐山站",
        "shortName": "唐山",
        "arr": "14:49",
        "dep": "14:51",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G97"
      },
      {
        "seq": 6,
        "station": "秦皇岛站",
        "shortName": "秦皇岛",
        "arr": "15:28",
        "dep": "15:31",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G97"
      },
      {
        "seq": 7,
        "station": "葫芦岛北站",
        "shortName": "葫芦岛北",
        "arr": "16:26",
        "dep": "16:28",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G97"
      },
      {
        "seq": 8,
        "station": "沈阳北站",
        "shortName": "沈阳北",
        "arr": "17:59",
        "dep": "18:02",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G97"
      },
      {
        "seq": 9,
        "station": "长春西站",
        "shortName": "长春西",
        "arr": "19:07",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G97"
      }
    ]
  },
  {
    "code": "G98/G99",
    "codes": [
      "G98",
      "G99"
    ],
    "trainNo": "1g00000G9800",
    "trainType": "复兴号/和谐号高速动车组",
    "lineIds": [
      "hada",
      "qinshen",
      "jinqin",
      "jinbao",
      "jinxi_spur",
      "jinghu"
    ],
    "routeSlices": [
      [
        "hada",
        0,
        129,
        262
      ],
      [
        "qinshen",
        0,
        362,
        0
      ],
      [
        "jinqin",
        0,
        229,
        0
      ],
      [
        "jinbao",
        0,
        0,
        9
      ],
      [
        "jinxi_spur",
        1,
        5,
        17
      ],
      [
        "jinghu",
        0,
        97,
        915
      ]
    ],
    "minYear": 2015,
    "lineName": "哈大高铁 · 秦沈客专 · 京沪高铁",
    "origin": "长春西",
    "destination": "上海虹桥",
    "depTime": "11:10",
    "arrTime": "20:32",
    "arriveDayDiff": 0,
    "durationText": "09:22",
    "stops": [
      {
        "seq": 1,
        "station": "长春西站",
        "shortName": "长春西",
        "arr": null,
        "dep": "11:10",
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G98"
      },
      {
        "seq": 2,
        "station": "四平东站",
        "shortName": "四平东",
        "arr": "11:36",
        "dep": "11:38",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G98"
      },
      {
        "seq": 3,
        "station": "铁岭西站",
        "shortName": "铁岭西",
        "arr": "12:09",
        "dep": "12:11",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G98"
      },
      {
        "seq": 4,
        "station": "沈阳北站",
        "shortName": "沈阳北",
        "arr": "12:28",
        "dep": "12:31",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G98"
      },
      {
        "seq": 5,
        "station": "盘锦北站",
        "shortName": "盘锦北",
        "arr": "13:27",
        "dep": "13:29",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G98"
      },
      {
        "seq": 6,
        "station": "锦州南站",
        "shortName": "锦州南",
        "arr": "13:53",
        "dep": "13:55",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G98"
      },
      {
        "seq": 7,
        "station": "秦皇岛站",
        "shortName": "秦皇岛",
        "arr": "15:01",
        "dep": "15:04",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G98"
      },
      {
        "seq": 8,
        "station": "唐山站",
        "shortName": "唐山",
        "arr": "15:42",
        "dep": "15:44",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G98"
      },
      {
        "seq": 9,
        "station": "天津西站",
        "shortName": "天津西",
        "arr": "16:19",
        "dep": "16:22",
        "dayDiff": 0,
        "dwellMin": 3,
        "legCode": "G99"
      },
      {
        "seq": 10,
        "station": "济南西站",
        "shortName": "济南西",
        "arr": "17:26",
        "dep": "17:28",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G99"
      },
      {
        "seq": 11,
        "station": "南京南站",
        "shortName": "南京南",
        "arr": "19:28",
        "dep": "19:30",
        "dayDiff": 0,
        "dwellMin": 2,
        "legCode": "G99"
      },
      {
        "seq": 12,
        "station": "上海虹桥站",
        "shortName": "上海虹桥",
        "arr": "20:32",
        "dep": null,
        "dayDiff": 0,
        "dwellMin": 0,
        "legCode": "G99"
      }
    ]
  }
];
