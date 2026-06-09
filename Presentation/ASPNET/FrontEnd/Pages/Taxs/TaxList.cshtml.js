const __t = (() => {
    const D = {
        az: {
            colName: 'Ad', colPercentage: 'Faiz', colDescription: 'Təsvir', colCreatedAt: 'Yaradılma tarixi (UTC)',
            tbAdd: 'Əlavə et', tbEdit: 'Redaktə et', tbDelete: 'Sil',
            phName: 'Ad daxil edin', phPercentage: 'Faiz daxil edin',
            titleAdd: 'Vergi əlavə et', titleEdit: 'Vergini redaktə et', titleDelete: 'Vergi silinsin?',
            vName: 'Ad tələb olunur.', vPercentageReq: 'Faiz tələb olunur və rəqəm olmalıdır.', vPercentageRange: 'Faiz 0 ilə 100 arasında olmalıdır.',
            deleteSuccess: 'Uğurla silindi', saveSuccess: 'Uğurla saxlanıldı', formClosed: 'Form bağlanacaq...',
            deleteFailed: 'Silinmə uğursuz oldu', saveFailed: 'Saxlanılma uğursuz oldu', checkData: 'Məlumatlarınızı yoxlayın.', tryAgain: 'Yenidən cəhd et',
            errorOccurred: 'Xəta baş verdi', tryAgainText: 'Zəhmət olmasa yenidən cəhd edin.', ok: 'OK'
        },
        en: {
            colName: 'Name', colPercentage: 'Percentage', colDescription: 'Description', colCreatedAt: 'Created At UTC',
            tbAdd: 'Add', tbEdit: 'Edit', tbDelete: 'Delete',
            phName: 'Enter Name', phPercentage: 'Enter Percentage',
            titleAdd: 'Add Tax', titleEdit: 'Edit Tax', titleDelete: 'Delete Tax?',
            vName: 'Name is required.', vPercentageReq: 'Percentage is required and must be a number.', vPercentageRange: 'Percentage must be between 0 and 100.',
            deleteSuccess: 'Delete Successful', saveSuccess: 'Save Successful', formClosed: 'Form will be closed...',
            deleteFailed: 'Delete Failed', saveFailed: 'Save Failed', checkData: 'Please check your data.', tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred', tryAgainText: 'Please try again.', ok: 'OK'
        },
        ru: {
            colName: 'Имя', colPercentage: 'Процент', colDescription: 'Описание', colCreatedAt: 'Создано (UTC)',
            tbAdd: 'Добавить', tbEdit: 'Редактировать', tbDelete: 'Удалить',
            phName: 'Введите имя', phPercentage: 'Введите процент',
            titleAdd: 'Добавить налог', titleEdit: 'Редактировать налог', titleDelete: 'Удалить налог?',
            vName: 'Имя обязательно.', vPercentageReq: 'Процент обязателен и должен быть числом.', vPercentageRange: 'Процент должен быть от 0 до 100.',
            deleteSuccess: 'Успешно удалено', saveSuccess: 'Успешно сохранено', formClosed: 'Форма будет закрыта...',
            deleteFailed: 'Не удалось удалить', saveFailed: 'Не удалось сохранить', checkData: 'Проверьте ваши данные.', tryAgain: 'Попробовать снова',
            errorOccurred: 'Произошла ошибка', tryAgainText: 'Пожалуйста, попробуйте снова.', ok: 'OK'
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
            deleteMode: false,
            mainTitle: null,
            id: '',
            name: '',
            percentage: '',
            description: '',
            errors: {
                name: '',
                percentage: '',
                description: ''
            },
            isSubmitting: false,
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const nameRef = Vue.ref(null);
        const percentageRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/Tax/GetTaxList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (name, percentage, description, createdById) => {
                try {
                    const response = await AxiosManager.post('/Tax/CreateTax', {
                        name, percentage, description, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, name, percentage, description, updatedById) => {
                try {
                    const response = await AxiosManager.post('/Tax/UpdateTax', {
                        id, name, percentage, description, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/Tax/DeleteTax', {
                        id, deletedById
                    });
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
            }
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
                        { field: 'name', headerText: __t('colName'), width: 200, minWidth: 200 },
                        {
                            field: 'percentage',
                            headerText: __t('colPercentage'),
                            width: 100,
                            minWidth: 100,
                            format: 'N2'
                        },
                        { field: 'description', headerText: __t('colDescription'), width: 400, minWidth: 400 },
                        { field: 'createdAtUtc', headerText: __t('colCreatedAt'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                        { text: __t('tbAdd'), tooltipText: __t('tbAdd'), prefixIcon: 'e-add', id: 'AddCustom' },
                        { text: __t('tbEdit'), tooltipText: __t('tbEdit'), prefixIcon: 'e-edit', id: 'EditCustom' },
                        { text: __t('tbDelete'), tooltipText: __t('tbDelete'), prefixIcon: 'e-delete', id: 'DeleteCustom' },
                        { type: 'Separator' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
                        mainGrid.obj.autoFitColumns(['name', 'percentage', 'description', 'createdAtUtc']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length === 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length === 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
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

                        if (args.item.id === 'AddCustom') {
                            state.deleteMode = false;
                            state.mainTitle = __t('titleAdd');
                            state.id = '';
                            state.name = '';
                            state.percentage = '';
                            state.description = '';
                            mainModal.obj.show();
                        }

                        if (args.item.id === 'EditCustom') {
                            state.deleteMode = false;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = __t('titleEdit');
                                state.id = selectedRecord.id ?? '';
                                state.name = selectedRecord.name ?? '';
                                state.percentage = selectedRecord.percentage ?? '';
                                state.description = selectedRecord.description ?? '';
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'DeleteCustom') {
                            state.deleteMode = true;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = __t('titleDelete');
                                state.id = selectedRecord.id ?? '';
                                state.name = selectedRecord.name ?? '';
                                state.percentage = selectedRecord.percentage ?? '';
                                state.description = selectedRecord.description ?? '';
                                mainModal.obj.show();
                            }
                        }
                    }
                });

                mainGrid.obj.appendTo(mainGridRef.value);
            },
            refresh: () => {
                mainGrid.obj.setProperties({ dataSource: state.mainData });
            }
        };

        const mainModal = {
            obj: null,
            create: () => {
                mainModal.obj = new bootstrap.Modal(mainModalRef.value, {
                    backdrop: 'static',
                    keyboard: false
                });
            }
        };

        const nameText = {
            obj: null,
            create: () => {
                nameText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phName'),
                });
                nameText.obj.appendTo(nameRef.value);
            },
            refresh: () => {
                if (nameText.obj) {
                    nameText.obj.value = state.name;
                }
            }
        };

        const percentageText = {
            obj: null,
            create: () => {
                percentageText.obj = new ej.inputs.NumericTextBox({
                    placeholder: __t('phPercentage'),
                    format: 'n2',
                    min: 0,
                    max: 100,
                    step: 0.01,
                });
                percentageText.obj.appendTo(percentageRef.value);
            },
            refresh: () => {
                if (percentageText.obj) {
                    percentageText.obj.value = parseFloat(state.percentage);
                }
            }
        };

        const validateForm = function () {
            state.errors.name = '';
            state.errors.percentage = '';
            state.errors.description = '';

            let isValid = true;

            if (!state.name) {
                state.errors.name = __t('vName');
                isValid = false;
            }
            if (!state.percentage || isNaN(parseFloat(state.percentage))) {
                state.errors.percentage = __t('vPercentageReq');
                isValid = false;
            } else if (parseFloat(state.percentage) < 0 || parseFloat(state.percentage) > 100) {
                state.errors.percentage = __t('vPercentageRange');
                isValid = false;
            }

            return isValid;
        };

        const handler = {
            handleSubmit: async function () {
                try {
                    state.isSubmitting = true;
                    await new Promise(resolve => setTimeout(resolve, 300));

                    if (!validateForm()) {
                        return;
                    }

                    const response = state.id === ''
                        ? await services.createMainData(state.name, state.percentage, state.description, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.name, state.percentage, state.description, StorageManager.getUserId());

                    if (response.data.code === 200) {
                        await methods.populateMainData();
                        mainGrid.refresh();
                        Swal.fire({
                            icon: 'success',
                            title: state.deleteMode ? __t('deleteSuccess') : __t('saveSuccess'),
                            text: __t('formClosed'),
                            timer: 2000,
                            showConfirmButton: false
                        });
                        setTimeout(() => {
                            mainModal.obj.hide();
                        }, 2000);
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: state.deleteMode ? __t('deleteFailed') : __t('saveFailed'),
                            text: response.data.message ?? __t('checkData'),
                            confirmButtonText: __t('tryAgain')
                        });
                    }

                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: __t('errorOccurred'),
                        text: error.response?.data?.message ?? __t('tryAgainText'),
                        confirmButtonText: __t('ok')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            },
        };

        Vue.watch(
            () => state.name,
            (newVal, oldVal) => {
                state.errors.name = '';
                nameText.refresh();
            }
        );

        Vue.watch(
            () => state.percentage,
            (newVal, oldVal) => {
                state.errors.percentage = '';
                percentageText.refresh();
            }
        );

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['Taxs']);
                await SecurityManager.validateToken();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                nameText.create();
                percentageText.create();
                mainModal.create();
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            mainGridRef,
            mainModalRef,
            nameRef,
            percentageRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');