//读表数据
const powerBillingPeriods = [
    {
        billingPeriodDate: "2026-12-18",
        totalBillingPaid: 435,
        tier: 3,
        meters: [
            {
                meterId: "1号表",
                currentReading: [9530],
                peopleCount: 1.5
            },
            {
                meterId: "2号表",
                currentReading: [11193],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [10029, 8724],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [8284],
                peopleCount: 2
            },
        ]
    },

    {
        billingPeriodDate: "2026-11-20",
        totalBillingPaid: 331.7,
        tier: 3,
        meters: [
            {
                meterId: "1号表",
                currentReading: [9475],
                peopleCount: 1.5
            },
            {
                meterId: "2号表",
                currentReading: [11145],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9924, 8720],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [8221],
                peopleCount: 2
            },
        ]
    },


    {
        billingPeriodDate: "2026-10-14",
        totalBillingPaid: 264.2,
        tier: 2,
        meters: [
            {
                meterId: "1号表",
                currentReading: [9427],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [11082],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9812, 8713],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [8152],
                peopleCount: 2
            },
        ]
    },



    {
        billingPeriodDate: "2026-09-17",
        totalBillingPaid: 310.4,
        tier: 2,
        meters: [
            {
                meterId: "1号表",
                currentReading: [9390],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [11037],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9720, 8704],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [8090],
                peopleCount: 2
            },
        ]
    },
    {
        billingPeriodDate: "2026-08-14",
        totalBillingPaid: 423,
        tier: 2,
        meters: [
            {
                meterId: "1号表",
                currentReading: [9298],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10984],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9579, 8692],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [8000],
                peopleCount: 2
            },
        ]
    },
    {
        billingPeriodDate: "2026-07-06",
        totalBillingPaid: 249.1,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [9022],
                peopleCount: 1.5
            },
            {
                meterId: "2号表",
                currentReading: [10848],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9365, 8676],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7845],
                peopleCount: 2
            },
        ]
    },
    {
        billingPeriodDate: "2026-06-07",
        totalBillingPaid: 199.1,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8945],
                peopleCount: 1.5
            },
            {
                meterId: "2号表",
                currentReading: [10800],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9275, 8667],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7784],
                peopleCount: 1
            },
        ]
    },

    {
        billingPeriodDate: "2026-05-08",
        totalBillingPaid: 241.3,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8859],
                peopleCount: 1.5
            },
            {
                meterId: "2号表",
                currentReading: [10762],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9198, 8644],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7776],
                peopleCount: 1
            },
        ]
    },

    {
        billingPeriodDate: "2026-04-25",
        totalBillingPaid: 269.4,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8841],
                peopleCount: 1.5
            },
            {
                meterId: "2号表",
                currentReading: [10742],
                peopleCount: 1.5
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9164, 8641],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7756],
                peopleCount: 1
            },
        ]
    },

    {
        billingPeriodDate: "2026-03-11",
        totalBillingPaid: 241,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8762],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10683],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [9042, 8632],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7663],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2026-02-12",
        totalBillingPaid: 295,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8718],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10658],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [8953, 8624],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7606],
                peopleCount: 1
            },
        ]
    },

    {
        billingPeriodDate: "2026-01-04",
        totalBillingPaid: 744.6,
        tier: 3,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8640],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10603],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [8808, 8619],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7525],
                peopleCount: 1
            },
        ]
    },


    {
        billingPeriodDate: "2025-11-25",
        totalBillingPaid: 415,
        tier: 3,
        meters: [
                    {
                        meterId: "1号表",
                        currentReading: [8567],
                        peopleCount: 1
                    },
                    {
                        meterId: "2号表",
                        currentReading: [10562],
                        peopleCount: 2
                    },
                    {
                        meterId: "3号表+5号表",
                        currentReading: [8679, 8617],
                        peopleCount: 1
                    },
                    {
                        meterId: "4号表",
                        currentReading: [7449],
                        peopleCount: 1
                    },
                ]
    },
    {
        billingPeriodDate: "2025-10-21",
        totalBillingPaid: 663.9,
        tier: 3,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8520],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10523],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [8593, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7382],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-09-08",
        totalBillingPaid: 1023.70,
        tier: 3,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8372],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10410],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [8407, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [7092],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-08-13",
        totalBillingPaid: 683.10,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8269],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10240],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [8258, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [6586],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-07-18",
        totalBillingPaid: 453,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [8148.6],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10127.6],
                peopleCount: 2
            },
            {
                meterId: "3号表+5号表",
                currentReading: [8101.7, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [6070.6],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-06-05",
        totalBillingPaid: 499,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [7995.4],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [10008.2],
                peopleCount: 3
            },
            {
                meterId: "3号表+5号表",
                currentReading: [7904.9, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [5337.5],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-04-24",
        totalBillingPaid: 264.4,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [7918.1],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [9930.3],
                peopleCount: 3
            },
            {
                meterId: "3号表+5号表",
                currentReading: [7796.9, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [5174.9],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-03-30",
        totalBillingPaid: 295.8,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [7887.0],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [9895.0],
                peopleCount: 3
            },
            {
                meterId: "3号表+5号表",
                currentReading: [7739.9, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [5128.2],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-02-08",
        totalBillingPaid: 444.5,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [7794.6],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [9803.2],
                peopleCount: 3
            },
            {
                meterId: "3号表+5号表",
                currentReading: [7581.2, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [4954.9],
                peopleCount: 1
            },
        ]
    },
    {
        billingPeriodDate: "2025-01-14",
        totalBillingPaid: 672.2,
        tier: 1,
        meters: [
            {
                meterId: "1号表",
                currentReading: [7759.2],
                peopleCount: 1
            },
            {
                meterId: "2号表",
                currentReading: [9773.2],
                peopleCount: 3
            },
            {
                meterId: "3号表+5号表",
                currentReading: [7466.4, 8617],
                peopleCount: 1
            },
            {
                meterId: "4号表",
                currentReading: [4806.1],
                peopleCount: 1
            },
        ]
    }];

const meterAliasMap = {
    "1号表": "小韩家",
    "2号表": "羊阿姨",
    "3号表+5号表": "成哥家",
    "4号表": "何哥家"
};