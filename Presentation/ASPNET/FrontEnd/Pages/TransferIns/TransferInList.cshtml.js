const __t = (() => {
    const D = {
        az: {
            selDate: 'Tarix seçin',
            selTransferOut: 'Çıxan köçürmə seçin',
            search: 'Axtar',
            selStatus: 'Status seçin',
            selProduct: 'Məhsul seçin',
            vReceiveDate: 'Qəbul tarixi tələb olunur.',
            vTransferOut: 'Çıxan köçürmə tələb olunur.',
            vStatus: 'Status tələb olunur.',
            vMovementPositive: 'Müsbət rəqəm olmalı və sıfır olmamalıdır',
            titleAdd: 'Daxil olan köçürmə əlavə et',
            titleEdit: 'Daxil olan köçürməni redaktə et',
            titleDelete: 'Daxil olan köçürmə silinsin?',
            colNumber: 'Nömrə',
            colReceiveDate: 'Qəbul tarixi',
            colTransferOut: 'Çıxan köçürmə',
            colStatus: 'Status',
            colCreatedAt: 'Yaradılma tarixi (UTC)',
            colProduct: 'Məhsul',
            colMovement: 'Hərəkət',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            tbPrintPdf: 'PDF çap et',
            saveSuccess: 'Uğurla saxlanıldı',
            saveFailed: 'Saxlama uğursuz oldu',
            deleteSuccess: 'Uğurla silindi',
            deleteFailed: 'Silinmə uğursuz oldu',
            updateSuccess: 'Uğurla yeniləndi',
            updateFailed: 'Yenilənmə uğursuz oldu',
            formWillClose: 'Form bağlanacaq...',
            checkData: 'Məlumatlarınızı yoxlayın.',
            tryAgain: 'Yenidən cəhd edin',
            errorOccurred: 'Xəta baş verdi',
            pleaseTryAgain: 'Zəhmət olmasa yenidən cəhd edin.',
            ok: 'OK'
        },
        en: {
            selDate: 'Select Date',
            selTransferOut: 'Select Transfer Out',
            search: 'Search',
            selStatus: 'Select Status',
            selProduct: 'Select Product',
            vReceiveDate: 'Receive date is required.',
            vTransferOut: 'Transfer Out is required.',
            vStatus: 'Status is required.',
            vMovementPositive: 'Must be a positive number and not zero',
            titleAdd: 'Add Transfer In',
            titleEdit: 'Edit Transfer In',
            titleDelete: 'Delete Transfer In?',
            colNumber: 'Number',
            colReceiveDate: 'Receive Date',
            colTransferOut: 'Transfer Out',
            colStatus: 'Status',
            colCreatedAt: 'Created At UTC',
            colProduct: 'Product',
            colMovement: 'Movement',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            tbPrintPdf: 'Print PDF',
            saveSuccess: 'Save Successful',
            saveFailed: 'Save Failed',
            deleteSuccess: 'Delete Successful',
            deleteFailed: 'Delete Failed',
            updateSuccess: 'Update Successful',
            updateFailed: 'Update Failed',
            formWillClose: 'Form will be closed...',
            checkData: 'Please check your data.',
            tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred',
            pleaseTryAgain: 'Please try again.',
            ok: 'OK'
        },
        ru: {
            selDate: 'Выберите дату',
            selTransferOut: 'Выберите исходящее перемещение',
            search: 'Поиск',
            selStatus: 'Выберите статус',
            selProduct: 'Выберите товар',
            vReceiveDate: 'Дата получения обязательна.',
            vTransferOut: 'Исходящее перемещение обязательно.',
            vStatus: 'Статус обязателен.',
            vMovementPositive: 'Должно быть положительным числом и не ноль',
            titleAdd: 'Добавить входящее перемещение',
            titleEdit: 'Редактировать входящее перемещение',
            titleDelete: 'Удалить входящее перемещение?',
            colNumber: 'Номер',
            colReceiveDate: 'Дата получения',
            colTransferOut: 'Исходящее перемещение',
            colStatus: 'Статус',
            colCreatedAt: 'Создано (UTC)',
            colProduct: 'Товар',
            colMovement: 'Движение',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            tbPrintPdf: 'Печать PDF',
            saveSuccess: 'Успешно сохранено',
            saveFailed: 'Ошибка сохранения',
            deleteSuccess: 'Успешно удалено',
            deleteFailed: 'Ошибка удаления',
            updateSuccess: 'Успешно обновлено',
            updateFailed: 'Ошибка обновления',
            formWillClose: 'Форма будет закрыта...',
            checkData: 'Проверьте ваши данные.',
            tryAgain: 'Попробовать снова',
            errorOccurred: 'Произошла ошибка',
            pleaseTryAgain: 'Пожалуйста, попробуйте снова.',
            ok: 'OK'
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
            transferOutListLookupData: [],
            transferInStatusListLookupData: [],
            secondaryData: [],
            productListLookupData: [],
            mainTitle: null,
            id: '',
            number: '',
            transferReceiveDate: '',
            description: '',
            transferOutId: null,
            status: null,
            errors: {
                transferReceiveDate: '',
                transferOutId: '',
                status: '',
                description: ''
            },
            showComplexDiv: false,
            isSubmitting: false,
            totalMovementFormatted: '0.00'
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const secondaryGridRef = Vue.ref(null);
        const transferReceiveDateRef = Vue.ref(null);
        const transferOutIdRef = Vue.ref(null);
        const statusRef = Vue.ref(null);
        const numberRef = Vue.ref(null);

        const validateForm = function () {
            state.errors.transferReceiveDate = '';
            state.errors.transferOutId = '';
            state.errors.status = '';

            let isValid = true;

            if (!state.transferReceiveDate) {
                state.errors.transferReceiveDate = __t('vReceiveDate');
                isValid = false;
            }
            if (!state.transferOutId) {
                state.errors.transferOutId = __t('vTransferOut');
                isValid = false;
            }
            if (!state.status) {
                state.errors.status = __t('vStatus');
                isValid = false;
            }

            return isValid;
        };

        const resetFormState = () => {
            state.id = '';
            state.number = '';
            state.transferReceiveDate = '';
            state.description = '';
            state.transferOutId = null;
            state.status = null;
            state.errors = {
                transferReceiveDate: '',
                transferOutId: '',
                status: '',
                description: ''
            };
            state.secondaryData = [];
        };

        const transferReceiveDatePicker = {
            obj: null,
            create: () => {
                transferReceiveDatePicker.obj = new ej.calendars.DatePicker({
                    placeholder: __t('selDate'),
                    format: 'yyyy-MM-dd',
                    value: state.transferReceiveDate ? new Date(state.transferReceiveDate) : null,
                    change: (e) => {
                        state.transferReceiveDate = e.value;
                    }
                });
                transferReceiveDatePicker.obj.appendTo(transferReceiveDateRef.value);
            },
            refresh: () => {
                if (transferReceiveDatePicker.obj) {
                    transferReceiveDatePicker.obj.value = state.transferReceiveDate ? new Date(state.transferReceiveDate) : null;
                }
            }
        };

        Vue.watch(
            () => state.transferReceiveDate,
            (newVal, oldVal) => {
                transferReceiveDatePicker.refresh();
                state.errors.transferReceiveDate = '';
            }
        );

        const numberText = {
            obj: null,
            create: () => {
                numberText.obj = new ej.inputs.TextBox({
                    placeholder: '[auto]',
                });
                numberText.obj.appendTo(numberRef.value);
            }
        };

        const transferOutListLookup = {
            obj: null,
            create: () => {
                if (state.transferOutListLookupData && Array.isArray(state.transferOutListLookupData)) {
                    transferOutListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.transferOutListLookupData,
                        fields: { value: 'id', text: 'number' },
                        placeholder: __t('selTransferOut'),
                        filterBarPlaceholder: __t('search'),
                        sortOrder: 'Ascending',
                        allowFiltering: true,
                        filtering: (e) => {
                            e.preventDefaultAction = true;
                            let query = new ej.data.Query();
                            if (e.text !== '') {
                                query = query.where('number', 'startsWith', e.text, true);
                            }
                            e.updateData(state.transferOutListLookupData, query);
                        },
                        change: (e) => {
                            state.transferOutId = e.value;
                        }
                    });
                    transferOutListLookup.obj.appendTo(transferOutIdRef.value);
                }
            },
            refresh: () => {
                if (transferOutListLookup.obj) {
                    transferOutListLookup.obj.value = state.transferOutId
                }
            },
        };

        Vue.watch(
            () => state.transferOutId,
            (newVal, oldVal) => {
                transferOutListLookup.refresh();
                state.errors.transferOutId = '';
            }
        );

        const transferInStatusListLookup = {
            obj: null,
            create: () => {
                if (state.transferInStatusListLookupData && Array.isArray(state.transferInStatusListLookupData)) {
                    transferInStatusListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.transferInStatusListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selStatus'),
                        allowFiltering: false,
                        change: (e) => {
                            state.status = e.value;
                        }
                    });
                    transferInStatusListLookup.obj.appendTo(statusRef.value);
                }
            },
            refresh: () => {
                if (transferInStatusListLookup.obj) {
                    transferInStatusListLookup.obj.value = state.status
                }
            },
        };

        Vue.watch(
            () => state.status,
            (newVal, oldVal) => {
                transferInStatusListLookup.refresh();
                state.errors.status = '';
            }
        );

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/TransferIn/GetTransferInList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (transferReceiveDate, description, status, transferOutId, createdById) => {
                try {
                    const response = await AxiosManager.post('/TransferIn/CreateTransferIn', {
                        transferReceiveDate, description, status, transferOutId, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, transferReceiveDate, description, status, transferOutId, updatedById) => {
                try {
                    const response = await AxiosManager.post('/TransferIn/UpdateTransferIn', {
                        id, transferReceiveDate, description, status, transferOutId, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/TransferIn/DeleteTransferIn', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getTransferOutListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/TransferOut/GetTransferOutList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getTransferInStatusListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/TransferIn/GetTransferInStatusList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getSecondaryData: async (moduleId) => {
                try {
                    const response = await AxiosManager.get('/InventoryTransaction/TransferInGetInvenTransList?moduleId=' + moduleId, {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createSecondaryData: async (moduleId, productId, movement, createdById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/TransferInCreateInvenTrans', {
                        moduleId, productId, movement, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateSecondaryData: async (id, productId, movement, updatedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/TransferInUpdateInvenTrans', {
                        id, productId, movement, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteSecondaryData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/TransferInDeleteInvenTrans', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getProductListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/Product/GetProductList', {});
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
                    transferReceiveDate: new Date(item.transferReceiveDate),
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
            populateTransferOutListLookupData: async () => {
                const response = await services.getTransferOutListLookupData();
                state.transferOutListLookupData = response?.data?.content?.data;
            },
            populateTransferInStatusListLookupData: async () => {
                const response = await services.getTransferInStatusListLookupData();
                state.transferInStatusListLookupData = response?.data?.content?.data;
            },
            populateProductListLookupData: async () => {
                const response = await services.getProductListLookupData();
                state.productListLookupData = response?.data?.content?.data
                    .filter(product => product.physical === true)
                    .map(product => ({
                        ...product,
                        numberName: `${product.number} - ${product.name}`
                    })) || [];
            },
            populateSecondaryData: async (transferInId) => {
                try {
                    const response = await services.getSecondaryData(transferInId);
                    state.secondaryData = response?.data?.content?.data.map(item => ({
                        ...item,
                        createdAtUtc: new Date(item.createdAtUtc)
                    }));
                    methods.refreshSummary();
                } catch (error) {
                    state.secondaryData = [];
                }
            },
            refreshSummary: () => {
                const totalMovement = state.secondaryData.reduce((sum, record) => sum + (record.movement ?? 0), 0);
                state.totalMovementFormatted = NumberFormatManager.formatToLocale(totalMovement);
            },
            onMainModalHidden: () => {
                state.errors.transferReceiveDate = '';
                state.errors.transferOutId = '';
                state.errors.status = '';
            }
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
                        ? await services.createMainData(state.transferReceiveDate, state.description, state.status, state.transferOutId, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.transferReceiveDate, state.description, state.status, state.transferOutId, StorageManager.getUserId());

                    if (response.data.code === 200) {
                        await methods.populateMainData();
                        mainGrid.refresh();

                        if (!state.deleteMode) {
                            state.mainTitle = __t('titleEdit');
                            state.id = response?.data?.content?.data.id ?? '';
                            state.number = response?.data?.content?.data.number ?? '';
                            await methods.populateSecondaryData(state.id);
                            secondaryGrid.refresh();
                            state.showComplexDiv = true;

                            Swal.fire({
                                icon: 'success',
                                title: __t('saveSuccess'),
                                timer: 2000,
                                showConfirmButton: false
                            });

                        } else {
                            Swal.fire({
                                icon: 'success',
                                title: __t('deleteSuccess'),
                                text: __t('formWillClose'),
                                timer: 2000,
                                showConfirmButton: false
                            });
                            setTimeout(() => {
                                mainModal.obj.hide();
                                resetFormState();
                            }, 2000);
                        }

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
                        text: error.response?.data?.message ?? __t('pleaseTryAgain'),
                        confirmButtonText: __t('ok')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            },
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['TransferIns']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);

                mainModal.create();
                mainModalRef.value?.addEventListener('hidden.bs.modal', methods.onMainModalHidden);
                await methods.populateTransferOutListLookupData();
                await methods.populateTransferInStatusListLookupData();
                numberText.create();
                transferReceiveDatePicker.create();
                transferOutListLookup.create();
                transferInStatusListLookup.create();

                await secondaryGrid.create(state.secondaryData);
                await methods.populateProductListLookupData();

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        Vue.onUnmounted(() => {
            mainModalRef.value?.removeEventListener('hidden.bs.modal', methods.onMainModalHidden);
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
                        { field: 'number', headerText: __t('colNumber'), width: 150, minWidth: 150 },
                        { field: 'transferReceiveDate', headerText: __t('colReceiveDate'), width: 150, format: 'yyyy-MM-dd' },
                        { field: 'transferOutNumber', headerText: __t('colTransferOut'), width: 150, minWidth: 150 },
                        { field: 'statusName', headerText: __t('colStatus'), width: 150, minWidth: 150 },
                        { field: 'createdAtUtc', headerText: __t('colCreatedAt'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                        { text: __t('tbAdd'), tooltipText: __t('tbAdd'), prefixIcon: 'e-add', id: 'AddCustom' },
                        { text: __t('tbEdit'), tooltipText: __t('tbEdit'), prefixIcon: 'e-edit', id: 'EditCustom' },
                        { text: __t('tbDelete'), tooltipText: __t('tbDelete'), prefixIcon: 'e-delete', id: 'DeleteCustom' },
                        { type: 'Separator' },
                        { text: __t('tbPrintPdf'), tooltipText: __t('tbPrintPdf'), id: 'PrintPDFCustom' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], false);
                        mainGrid.obj.autoFitColumns(['number', 'transferReceiveDate', 'transferOutNumber', 'statusName', 'createdAtUtc']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], false);
                        }
                    },
                    rowSelecting: () => {
                        if (mainGrid.obj.getSelectedRecords().length) {
                            mainGrid.obj.clearSelection();
                        }
                    },
                    toolbarClick: async (args) => {
                        if (args.item.id === 'MainGrid_excelexport') {
                            mainGrid.obj.excelExport();
                        }

                        if (args.item.id === 'AddCustom') {
                            state.deleteMode = false;
                            state.mainTitle = __t('titleAdd');
                            resetFormState();
                            state.showComplexDiv = false;
                            mainModal.obj.show();
                        }

                        if (args.item.id === 'EditCustom') {
                            state.deleteMode = false;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = __t('titleEdit');
                                state.id = selectedRecord.id ?? '';
                                state.number = selectedRecord.number ?? '';
                                state.transferReceiveDate = selectedRecord.transferReceiveDate ? new Date(selectedRecord.transferReceiveDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.transferOutId = selectedRecord.transferOutId ?? '';
                                state.status = String(selectedRecord.status ?? '');
                                await methods.populateSecondaryData(selectedRecord.id);
                                secondaryGrid.refresh();
                                state.showComplexDiv = true;
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'DeleteCustom') {
                            state.deleteMode = true;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = __t('titleDelete');
                                state.id = selectedRecord.id ?? '';
                                state.number = selectedRecord.number ?? '';
                                state.transferReceiveDate = selectedRecord.transferReceiveDate ? new Date(selectedRecord.transferReceiveDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.transferOutId = selectedRecord.transferOutId ?? '';
                                state.status = String(selectedRecord.status ?? '');
                                await methods.populateSecondaryData(selectedRecord.id);
                                secondaryGrid.refresh();
                                state.showComplexDiv = false;
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'PrintPDFCustom') {
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                window.open('/TransferIns/TransferInPdf?id=' + (selectedRecord.id ?? ''), '_blank');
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

        const secondaryGrid = {
            obj: null,
            create: async (dataSource) => {
                secondaryGrid.obj = new ej.grids.Grid({
                    height: 400,
                    dataSource: dataSource,
                    editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, showDeleteConfirmDialog: true, mode: 'Normal', allowEditOnDblClick: true },
                    allowFiltering: false,
                    allowSorting: true,
                    allowSelection: true,
                    allowGrouping: false,
                    allowTextWrap: true,
                    allowResizing: true,
                    allowPaging: false,
                    allowExcelExport: true,
                    filterSettings: { type: 'CheckBox' },
                    sortSettings: { columns: [{ field: 'productName', direction: 'Descending' }] },
                    pageSettings: { currentPage: 1, pageSize: 50, pageSizes: ["10", "20", "50", "100", "200", "All"] },
                    selectionSettings: { persistSelection: true, type: 'Single' },
                    autoFit: false,
                    showColumnMenu: false,
                    gridLines: 'Horizontal',
                    columns: [
                        { type: 'checkbox', width: 60 },
                        {
                            field: 'id', isPrimaryKey: true, headerText: 'Id', visible: false
                        },
                        {
                            field: 'productId',
                            headerText: __t('colProduct'),
                            width: 250,
                            validationRules: { required: true },
                            disableHtmlEncode: false,
                            valueAccessor: (field, data, column) => {
                                const product = state.productListLookupData.find(item => item.id === data[field]);
                                return product ? `${product.numberName}` : '';
                            },
                            editType: 'dropdownedit',
                            edit: {
                                create: () => {
                                    const productElem = document.createElement('input');
                                    return productElem;
                                },
                                read: () => {
                                    return productObj.value;
                                },
                                destroy: function () {
                                    productObj.destroy();
                                },
                                write: function (args) {
                                    productObj = new ej.dropdowns.DropDownList({
                                        dataSource: state.productListLookupData,
                                        fields: { value: 'id', text: 'numberName' },
                                        value: args.rowData.productId,
                                        change: function (e) {
                                            if (movementObj) {
                                                movementObj.value = 1;
                                            }
                                        },
                                        placeholder: __t('selProduct'),
                                        floatLabelType: 'Never'
                                    });
                                    productObj.appendTo(args.element);
                                }
                            }
                        },
                        {
                            field: 'movement',
                            headerText: __t('colMovement'),
                            width: 200,
                            validationRules: {
                                required: true,
                                custom: [(args) => {
                                    return args['value'] > 0;
                                }, __t('vMovementPositive')]
                            },
                            type: 'number', format: 'N2', textAlign: 'Right',
                            edit: {
                                create: () => {
                                    const movementElem = document.createElement('input');
                                    return movementElem;
                                },
                                read: () => {
                                    return movementObj.value;
                                },
                                destroy: function () {
                                    movementObj.destroy();
                                },
                                write: function (args) {
                                    movementObj = new ej.inputs.NumericTextBox({
                                        value: args.rowData.movement ?? 0,
                                    });
                                    movementObj.appendTo(args.element);
                                }
                            }
                        },
                    ],
                    toolbar: [
                        'ExcelExport',
                        { type: 'Separator' },
                        'Add', 'Edit', 'Delete', 'Update', 'Cancel',
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () { },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (secondaryGrid.obj.getSelectedRecords().length == 1) {
                            secondaryGrid.obj.toolbarModule.enableItems(['Edit'], true);
                        } else {
                            secondaryGrid.obj.toolbarModule.enableItems(['Edit'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (secondaryGrid.obj.getSelectedRecords().length == 1) {
                            secondaryGrid.obj.toolbarModule.enableItems(['Edit'], true);
                        } else {
                            secondaryGrid.obj.toolbarModule.enableItems(['Edit'], false);
                        }
                    },
                    rowSelecting: () => {
                        if (secondaryGrid.obj.getSelectedRecords().length) {
                            secondaryGrid.obj.clearSelection();
                        }
                    },
                    toolbarClick: (args) => {
                        if (args.item.id === 'SecondaryGrid_excelexport') {
                            secondaryGrid.obj.excelExport();
                        }
                    },
                    actionComplete: async (args) => {
                        if (args.requestType === 'save' && args.action === 'add') {
                            try {
                                const response = await services.createSecondaryData(state.id, args.data.productId, args.data.movement, StorageManager.getUserId());
                                await methods.populateSecondaryData(state.id);
                                secondaryGrid.refresh();
                                if (response.data.code === 200) {
                                    Swal.fire({
                                        icon: 'success',
                                        title: __t('saveSuccess'),
                                        timer: 2000,
                                        showConfirmButton: false
                                    });
                                } else {
                                    Swal.fire({
                                        icon: 'error',
                                        title: __t('saveFailed'),
                                        text: response.data.message ?? __t('checkData'),
                                        confirmButtonText: __t('tryAgain')
                                    });
                                }
                            } catch (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: __t('errorOccurred'),
                                    text: error.response?.data?.message ?? __t('pleaseTryAgain'),
                                    confirmButtonText: __t('ok')
                                });
                            }
                        }
                        if (args.requestType === 'save' && args.action === 'edit') {
                            try {
                                const response = await services.updateSecondaryData(args.data.id, args.data.productId, args.data.movement, StorageManager.getUserId());
                                await methods.populateSecondaryData(state.id);
                                secondaryGrid.refresh();
                                if (response.data.code === 200) {
                                    Swal.fire({
                                        icon: 'success',
                                        title: __t('updateSuccess'),
                                        timer: 2000,
                                        showConfirmButton: false
                                    });
                                } else {
                                    Swal.fire({
                                        icon: 'error',
                                        title: __t('updateFailed'),
                                        text: response.data.message ?? __t('checkData'),
                                        confirmButtonText: __t('tryAgain')
                                    });
                                }
                            } catch (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: __t('errorOccurred'),
                                    text: error.response?.data?.message ?? __t('pleaseTryAgain'),
                                    confirmButtonText: __t('ok')
                                });
                            }
                        }
                        if (args.requestType === 'delete') {
                            try {
                                const response = await services.deleteSecondaryData(args.data[0].id, StorageManager.getUserId());
                                await methods.populateSecondaryData(state.id);
                                secondaryGrid.refresh();
                                if (response.data.code === 200) {
                                    Swal.fire({
                                        icon: 'success',
                                        title: __t('deleteSuccess'),
                                        timer: 2000,
                                        showConfirmButton: false
                                    });
                                } else {
                                    Swal.fire({
                                        icon: 'error',
                                        title: __t('deleteFailed'),
                                        text: response.data.message ?? __t('checkData'),
                                        confirmButtonText: __t('tryAgain')
                                    });
                                }
                            } catch (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: __t('errorOccurred'),
                                    text: error.response?.data?.message ?? __t('pleaseTryAgain'),
                                    confirmButtonText: __t('ok')
                                });
                            }
                        }
                        methods.refreshSummary();
                    }
                });
                secondaryGrid.obj.appendTo(secondaryGridRef.value);

            },
            refresh: () => {
                secondaryGrid.obj.setProperties({ dataSource: state.secondaryData });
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

        return {
            mainGridRef,
            mainModalRef,
            secondaryGridRef,
            numberRef,
            transferReceiveDateRef,
            transferOutIdRef,
            statusRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');