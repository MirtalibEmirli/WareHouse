const __t = (() => {
    const D = {
        az: {
            colCustomer: 'Müştəri',
            colSalesOrder: 'Satış sifarişi',
            colProductNumber: 'Məhsul nömrəsi',
            colProductName: 'Məhsul adı',
            colUnitPrice: 'Vahid qiyməti',
            colQuantity: 'Miqdar',
            colTotal: 'Cəm',
            colCreatedAtUtc: 'Yaradılma (UTC)',
            grpTotal: 'Cəm'
        },
        en: {
            colCustomer: 'Customer',
            colSalesOrder: 'SalesOrder',
            colProductNumber: 'Product Number',
            colProductName: 'Product Name',
            colUnitPrice: 'Unit Price',
            colQuantity: 'Quantity',
            colTotal: 'Total',
            colCreatedAtUtc: 'Created At UTC',
            grpTotal: 'Total'
        },
        ru: {
            colCustomer: 'Клиент',
            colSalesOrder: 'Заказ на продажу',
            colProductNumber: 'Номер товара',
            colProductName: 'Название товара',
            colUnitPrice: 'Цена за единицу',
            colQuantity: 'Количество',
            colTotal: 'Итого',
            colCreatedAtUtc: 'Создано (UTC)',
            grpTotal: 'Итого'
        }
    };
    const lang = (window.i18n && i18n.lang) ? i18n.lang() : 'az';
    const dict = D[lang] || D.az;
    return (k) => (dict[k] !== undefined ? dict[k] : (D.az[k] !== undefined ? D.az[k] : k));
})();

const App = {
    setup() {
        const state = Vue.reactive({
            mainData: [],
        });

        const mainGridRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/SalesOrderItem/GetSalesOrderItemList', {});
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
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
        };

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
                        columns: ['salesOrderNumber']
                    },
                    allowTextWrap: true,
                    allowResizing: true,
                    allowPaging: true,
                    allowExcelExport: true,
                    filterSettings: { type: 'CheckBox' },
                    sortSettings: { columns: [{ field: 'salesOrderNumber', direction: 'Descending' }] },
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
                        { field: 'customerName', headerText: __t('colCustomer'), width: 200, minWidth: 200 },
                        { field: 'salesOrderNumber', headerText: __t('colSalesOrder'), width: 200, minWidth: 200 },
                        { field: 'productNumber', headerText: __t('colProductNumber'), width: 200, minWidth: 200 },
                        { field: 'productName', headerText: __t('colProductName'), width: 200, minWidth: 200 },
                        { field: 'unitPrice', headerText: __t('colUnitPrice'), width: 150, minWidth: 150, format: 'N2' },
                        { field: 'quantity', headerText: __t('colQuantity'), width: 150, minWidth: 150 },
                        { field: 'total', headerText: __t('colTotal'), width: 150, minWidth: 150, format: 'N2' },
                        { field: 'createdAtUtc', headerText: __t('colCreatedAtUtc'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    aggregates: [
                        {
                            columns: [
                                {
                                    type: 'Sum',
                                    field: 'total',
                                    groupCaptionTemplate: __t('grpTotal') + ': ${Sum}',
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
                        mainGrid.obj.autoFitColumns(['customerName', 'salesOrderNumber', 'productNumber', 'productName', 'unitPrice', 'quantity', 'total', 'createdAtUtc']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => { },
                    rowDeselected: () => { },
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

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['SalesReports']);
                await SecurityManager.validateToken();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            mainGridRef,
            state,
        };
    }
};

Vue.createApp(App).mount('#app');