const COLORS_DEFAULT = ['#4d4bac', '#ff7e89'];
const CHARTS_THEME = {
    color: COLORS_DEFAULT,
    title: {
        textStyle: {
            fontFamily: 'Gotham-Book',
            fontSize: 14,
            fontWeight: 'normal',
            color: 'black'
        }
    },
    legend: {
        textStyle: {
            fontFamily: 'Gotham-Book',
            fontSize: 14,
            fontWeight: 'normal',
            color: 'black'
        }
    },
    tooltip: {
        textStyle: {
            fontFamily: 'Gotham-Book',
            fontSize: 14,
            fontWeight: 'normal',
            color: 'black'
        }
    },
    axisPointer: {
        label: {
            fontFamily: 'Gotham-Book',
            fontSize: 14,
            fontWeight: 'normal',
            color: 'black'
        }
    },
    categoryAxis: {
        axisLabel: {
            fontFamily: 'Gotham-Book',
            fontSize: 10,
            fontWeight: 'normal',
            color: 'black'
        }
    },
    valueAxis: {
        axisLabel: {
            fontFamily: 'Gotham-Book',
            fontSize: 14,
            fontWeight: 'regular',
            color: 'black'
        }
    },
    xAxis: {
        splitLine: {
            show: true,
            lineStyle: {
                color: '#ff7e89'
            }
        }
    },
    yAxis: {
        splitLine: {
            show: true
        }
    },
    series: {
        bar: {
            itemStyle: {
                color: null
            },
            barMaxWidth: 20
        }
    }
};

window.InitAutoComplete = (id, dotNetRef, options) => {

    const autoCompleteJS = new autoComplete({
        selector: "#" + id,
        placeHolder: options.placeHolder,
        data: {
            src: options.data || [],
        },
        resultItem: {
            highlight: true
        },
        events: {
            input: {
                selection: (event) => {
                    const value = event.detail.selection.value;
                    document.querySelector("#" + id).value = value;

                    dotNetRef.invokeMethodAsync("OnAutoCompleteSelected", value);
                }
            }
        }
    });

    //new autoComplete({
    //    selector: "#" + id,
    //    placeHolder: options.placeHolder,
    //    debounce: 300,
    //    data: {
    //        src: async (query) => {
    //            const response = await fetch(`/api/topics?q=${encodeURIComponent(query)}`);
    //            return await response.json();
    //        }
    //    },
    //    events: {
    //        input: {
    //            selection: (event) => {
    //                const value = event.detail.selection.value;
    //                document.querySelector("#" + id).value = value;
    //                dotNetRef.invokeMethodAsync("OnAutoCompleteSelected", value);
    //            }
    //        }
    //    }
    //});

    return true;
};

window.InitChoices = (selector, options) => {
    const element = document.querySelector(`#${selector}`);
    if (element) {
        new Choices(element, options || {});
    }
}

window.LoadResultsTestCharts = (data) => {
    echarts.registerTheme('theme', CHARTS_THEME);

    const charts = [];
    data = {
        chart1: {
            series: [
                { value: 7, name: 'Aciertos' },
                { value: 3, name: 'Fallos' },
                { value: 1, name: 'Sin respuesta' }
            ]
        }
    }

    const chart1Element = document.getElementById('chart1');
    if (chart1Element) {
        const chart1 = echarts.init(chart1Element, 'theme');
        const option1 = {
            grid: {
                top: 30,
                bottom: 40,
                left: 10,
                right: 10,
                containLabel: true
            },
            tooltip: {
                show: true,
                confine: true
            },
            legend: {
                show: false
            },
            series: {
                type: 'pie',
                data: data.chart1.series,
                radius: ['60%', '90%'],
                emphasis: {
                    itemStyle: {
                        
                    }
                },
                labelLine: {
                    show: false
                },
                itemStyle: {
                    borderRadius: 4,
                    borderColor: '#ffffff',
                    borderWidth: 2
                }
            },
            graphic: {
                elements: [
                    {
                        type: 'image',
                        style: {
                            image: './images/MAITestElements_icono_grafico.svg',   
                            width: 60
                        },
                        left: 'center',
                        top: '40%'
                    }
                ]
            },
            color: ["#14efb0", "#ed625a", "#878787"]
        };

        chart1.setOption(option1);
        charts.push(chart1);
    }

    window.addEventListener('resize', function () {
        charts.map(chart => chart.resize());
    });
}

window.LoadHistoryTestCharts = (data) => {
    echarts.registerTheme('theme', CHARTS_THEME);

    const charts = [];

    data.map(test => {
        const chartElement = document.getElementById(`chart${test.testID}`);
        if (chartElement) {
            const chart = echarts.init(chartElement, 'theme');
            const option = {
                grid: {
                    top: 30,
                    bottom: 40,
                    left: 10,
                    right: 10,
                    containLabel: true
                },
                tooltip: {
                    show: true,
                    confine: true
                },
                legend: {
                    show: false
                },
                series: {
                    type: 'pie',
                    data: [
                        { value: test.totalSuccess, name: 'Aciertos' },
                        { value: test.totalFailure, name: 'Fallos' },
                        { value: test.totalEmpty, name: 'Sin respuesta' }
                    ],
                    radius: ['60%', '90%'],
                    emphasis: {
                        itemStyle: {

                        }
                    },
                    labelLine: {
                        show: false
                    },
                    itemStyle: {
                        borderRadius: 4,
                        borderColor: '#ffffff',
                        borderWidth: 2
                    }
                },
                graphic: {
                    elements: [
                        {
                            type: 'image',
                            style: {
                                image: './images/MAITestElements_icono_grafico.svg',
                                width: 40
                            },
                            left: 'center',
                            top: '40%'
                        }
                    ]
                },
                color: ["#14efb0", "#ed625a", "#878787"]
            };

            chart.setOption(option);
            charts.push(chart);
        }
    })

    window.addEventListener('resize', function () {
        charts.map(chart => chart.resize());
    });
}

window.ToggleHistory = (id) => {
    const history = document.querySelector(`[data-history-id="${id}"]`);
    if (history.classList.contains('opened')) {
        history.classList.remove('opened');
    } else {
        history.classList.add('opened');
    }
};

window.LoadTopicStatsCharts = (data) => {
    echarts.registerTheme('theme', CHARTS_THEME);

    const charts = [];

    data.map(topic => {
        const chartElement = document.getElementById(`chart${topic.topicStatID}`);
        if (chartElement) {
            const chart = echarts.init(chartElement, 'theme');
            const option = {
                grid: {
                    top: 30,
                    bottom: 40,
                    left: 10,
                    right: 10,
                    containLabel: true
                },
                tooltip: {
                    show: true,
                    confine: true
                },
                legend: {
                    show: false
                },
                series: {
                    type: 'pie',
                    data: [
                        { value: topic.totalSuccessPercent, name: 'Correctas' },
                        { value: topic.totalFailurePercent, name: 'Incorrectas' },
                        { value: topic.totalEmptyPercent, name: 'Sin respuesta' }
                    ],
                    radius: ['60%', '90%'],
                    emphasis: {
                        itemStyle: {

                        }
                    },
                    labelLine: {
                        show: false
                    },
                    itemStyle: {
                        borderRadius: 4,
                        borderColor: '#ffffff',
                        borderWidth: 2
                    }
                },
                graphic: {
                    elements: [
                        {
                            type: 'image',
                            style: {
                                image: './images/MAITestElements_icono_grafico.svg',
                                width: 40
                            },
                            left: 'center',
                            top: '40%'
                        }
                    ]
                },
                color: ["#14efb0", "#ed625a", "#878787"]
            };

            chart.setOption(option);
            charts.push(chart);
        }
    })

    window.addEventListener('resize', function () {
        charts.map(chart => chart.resize());
    });
}