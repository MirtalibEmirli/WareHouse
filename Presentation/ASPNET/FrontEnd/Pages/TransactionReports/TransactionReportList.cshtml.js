const __t = (() => {
    const D = {
        az: {
            colWarehouse: 'Anbar',
            colProduct: 'Məhsul',
            colMovementDate: 'Hərəkət tarixi',
            colNumber: 'Nömrə',
            colMovement: 'Hərəkət',
            colTransType: 'Əməliyyat növü',
            colStock: 'Stok',
            colStatus: 'Status',
            colModule: 'Modul',
            colModuleCode: 'Modul kodu',
            colModuleNumber: 'Modul nömrəsi',
            colWarehouseFrom: 'Göndərən anbar',
            colWarehouseTo: 'Qəbul edən anbar',
            colCreatedAtUtc: 'Yaradılma (UTC)',
            stockCaption: 'Stok: ${Sum}'
        },
        en: {
            colWarehouse: 'Warehouse',
            colProduct: 'Product',
            colMovementDate: 'Movement Date',
            colNumber: 'Number',
            colMovement: 'Movement',
            colTransType: 'Trans Type',
            colStock: 'Stock',
            colStatus: 'Status',
            colModule: 'Module',
            colModuleCode: 'Module Code',
            colModuleNumber: 'Module Number',
            colWarehouseFrom: 'Warehouse From',
            colWarehouseTo: 'Warehouse To',
            colCreatedAtUtc: 'Created At UTC',
            stockCaption: 'Stock: ${Sum}'
        },
        ru: {
            colWarehouse: 'Склад',
            colProduct: 'Товар',
            colMovementDate: 'Дата движения',
            colNumber: 'Номер',
            colMovement: 'Движение',
            colTransType: 'Тип операции',
            colStock: 'Остаток',
            colStatus: 'Статус',
            colModule: 'Модуль',
            colModuleCode: 'Код модуля',
            colModuleNumber: 'Номер модуля',
            colWarehouseFrom: 'Склад-отправитель',
            colWarehouseTo: 'Склад-получатель',
            colCreatedAtUtc: 'Создано (UTC)',
            stockCaption: 'Остаток: ${Sum}'
        }
    };
    const lang = (window.i18n && i18n.lang) ? i18n.lang() : 'az';
    const dict = D[lang] || D.az;
    return (k) => (dict[k] !== undefined ? dict[k] : (D.az[k] !== undefined ? D.az[k] : k));
})();

const App = {
    setup() {
        const state = Vue.reactive({
            mainData: []
        });

        const mainGridRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/InventoryTransaction/GetInventoryTransactionList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
        };

        const methods = {
            populateMainData: async () => {
                const response = await services.getMainData();
                state.mainData = response?.data?.content?.data.map(item => ({
                    ...item,
                    createdAtUtc: new Date(item.createdAtUtc),
                    movementDate: new Date(item.movementDate)
                }));
            },
            onMainModalHidden: () => {
            }
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['TransactionReports']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        const mainGrid = {
            obj: null,
            create: async (dataSource) => {
                mainGrid.obj = new ej.grids.Grid({
                    height: '240px',
                    dataSource: dataSource,
                    allowFiltering: true,
                    allowSorting: true,
                    allowSelection: true,
                    allowGrouping: true,
                    groupSettings: {
                        columns: ['productName']
                    },
                    allowTextWrap: true,
                    allowResizing: true,
                    allowPaging: true,
                    allowExcelExport: true,
                    filterSettings: { type: 'CheckBox' },
                    sortSettings: { columns: [{ field: 'createdAtUtc', direction: 'Descending' }] },
                    pageSettings: { currentPage: 1, pageSize: 50, pageSizes: ["10", "20", "50", "100", "200", "All"] },
                    selectionSettings: { persistSelection: true, type: 'Single' },
                    autoFit: true,
                    showColumnMenu: true,
                    gridLines: 'Horizontal',
                    columns: [
                        { type: 'checkbox', width: 60 },
                        {
                            field: 'id', isPrimaryKey: true, headerText: 'Id', visible: false
                        },
                        { field: 'warehouseName', headerText: __t('colWarehouse'), width: 100 },
                        { field: 'productName', headerText: __t('colProduct'), width: 100 },
                        { field: 'movementDate', headerText: __t('colMovementDate'), width: 100, format: 'yyyy-MM-dd' },
                        { field: 'number', headerText: __t('colNumber'), width: 100 },
                        { field: 'movement', headerText: __t('colMovement'), width: 100, type: 'number', format: 'N2', textAlign: 'Right' },
                        { field: 'transTypeName', headerText: __t('colTransType'), width: 100 },
                        { field: 'stock', headerText: __t('colStock'), width: 150, type: 'number', format: '+0.00;-0.00;0.00', textAlign: 'Right' },
                        { field: 'statusName', headerText: __t('colStatus'), width: 100 },
                        { field: 'moduleName', headerText: __t('colModule'), width: 100 },
                        { field: 'moduleCode', headerText: __t('colModuleCode'), width: 100 },
                        { field: 'moduleNumber', headerText: __t('colModuleNumber'), width: 100 },
                        { field: 'warehouseFromName', headerText: __t('colWarehouseFrom'), width: 100 },
                        { field: 'warehouseToName', headerText: __t('colWarehouseTo'), width: 100 },
                        { field: 'createdAtUtc', headerText: __t('colCreatedAtUtc'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    aggregates: [
                        {
                            columns: [
                                {
                                    type: 'Sum',
                                    field: 'stock',
                                    groupCaptionTemplate: __t('stockCaption'),
                                    format: 'N2'
                                }
                            ]
                        }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.autoFitColumns(['warehouseName', 'productName', 'movementDate', 'number', 'movement', 'transTypeName', 'statusName', 'moduleName', 'moduleCode', 'moduleNumber', 'warehouseFromName', 'warehouseToName', 'createdAtUtc']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                        } else {
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                        } else {
                        }
                    },
                    rowSelecting: () => {
                        if (mainGrid.obj.getSelectedRecords().length) {
                            mainGrid.obj.clearSelection();
                        }
                    },
                    toolbarClick: (args) => {
                        if (args.item.id === 'MainGrid_excelexport') {
                            mainGrid.obj.excelExport();
                        }
                    }
                });

                mainGrid.obj.appendTo(mainGridRef.value);
            },
            refresh: () => {
                mainGrid.obj.setProperties({ dataSource: state.mainData });
            }
        };

        return {
            mainGridRef,
            state,
        };
    }
};

Vue.createApp(App).mount('#app');