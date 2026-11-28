// ============================================================================
// 高铁列车运行时刻表独立数据文件 (train_timetables.js)
// 数据来源：中国铁路 12306 列车时刻表查询
// 新增车次时只需向 window.TRAIN_TIMETABLES 数组追加车次对象即可自动加载至地图与“车次信息”列表
// ============================================================================

window.TRAIN_TIMETABLES = [
    {
        code: 'G1',
        trainNo: '24000000G10L',
        trainType: '复兴号高速动车组',
        lineIds: ['jinghu'],
        minYear: 2011,
        lineName: '京沪高速铁路',
        origin: '北京南',
        destination: '上海虹桥',
        depTime: '06:30',
        arrTime: '11:24',
        durationText: '04:54',
        stops: [
            { seq: 1, station: '北京南站',   shortName: '北京南',   arr: null,    dep: '06:30', dwellMin: 0 },
            { seq: 2, station: '沧州西站',   shortName: '沧州西',   arr: '07:18', dep: '07:20', dwellMin: 2 },
            { seq: 3, station: '德州东站',   shortName: '德州东',   arr: '07:45', dep: '07:47', dwellMin: 2 },
            { seq: 4, station: '曲阜东站',   shortName: '曲阜东',   arr: '08:34', dep: '08:36', dwellMin: 2 },
            { seq: 5, station: '南京南站',   shortName: '南京南',   arr: '10:13', dep: '10:15', dwellMin: 2 },
            { seq: 6, station: '苏州北站',   shortName: '苏州北',   arr: '10:59', dep: '11:01', dwellMin: 2 },
            { seq: 7, station: '上海虹桥站', shortName: '上海虹桥', arr: '11:24', dep: null,    dwellMin: 0 }
        ]
    }
];
