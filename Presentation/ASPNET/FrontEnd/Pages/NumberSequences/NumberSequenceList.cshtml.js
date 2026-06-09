const __t = (() => {
    const D = {
        az: {
            colEntityName: 'Entitet adı',
            colPrefix: 'Prefiks',
            colSuffix: 'Suffiks',
            colLastUsedCount: 'Son istifadə sayı',
            colCreatedAtUtc: 'Yaradılma tarixi (UTC)'
        },
        en: {
            colEntityName: 'Entity Name',
            colPrefix: 'Prefix',
            colSuffix: 'Suffix',
            colLastUsedCount: 'Last Used Count',
            colCreatedAtUtc: 'Created At UTC'
        },
        ru: {
            colEntityName: 'Имя сущности',
            colPrefix: 'Префикс',
            colSuffix: 'Суффикс',
            colLastUsedCount: 'Количество последних использований',
            colCreatedAtUtc: 'Дата создания (UTC)'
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
            deleteMode: false
        });

        const mainGridRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/NumberSequence/GetNumberSequenceList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
        };

        const methods = {
            populateMainData: async () => {
                const response = await services.getMainData();
                const formattedData = response?.data?.content?.data.map(item => ({
                    ...item,
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
                state.mainData = formattedData;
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
                        { field: 'entityName', headerText: __t('colEntityName'), width: 200, minWidth: 200 },
                        { field: 'prefix', headerText: __t('colPrefix'), width: 100, minWidth: 100 },
                        { field: 'suffix', headerText: __t('colSuffix'), width: 100, minWidth: 100 },
                        { field: 'lastUsedCount', headerText: __t('colLastUsedCount'), width: 100, minWidth: 100 },
                        { field: 'createdAtUtc', headerText: __t('colCreatedAtUtc'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.autoFitColumns(['entityName', 'prefix', 'suffix', 'lastUsedCount', 'createdAtUtc']);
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
                await SecurityManager.authorizePage(['NumberSequences']);
                await SecurityManager.validateToken();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            state,
            mainGridRef
        };
    }
};

Vue.createApp(App).mount('#app');