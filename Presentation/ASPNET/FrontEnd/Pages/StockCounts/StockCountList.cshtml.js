const __t = (() => {
    const D = {
        az: {
            vCountDate: 'Sayım tarixi tələb olunur.',
            vWarehouse: 'Anbar tələb olunur.',
            vStatus: 'Status tələb olunur.',
            selDate: 'Tarix seçin',
            selWarehouse: 'Anbar seçin',
            selStatus: 'Status seçin',
            phAuto: '[avtomatik]',
            selProduct: 'Məhsul seçin',
            vNonNegative: 'Mənfi olmayan rəqəm olmalıdır',
            titleAdd: 'Anbar sayımı əlavə et',
            titleEdit: 'Anbar sayımını redaktə et',
            titleDelete: 'Anbar sayımını silmək?',
            colId: 'Id',
            colNumber: 'Nömrə',
            colCountDate: 'Sayım tarixi',
            colWarehouse: 'Anbar',
            colStatus: 'Status',
            colCreatedAt: 'Yaradılma tarixi (UTC)',
            colProduct: 'Məhsul',
            colSystemStock: 'Sistem ehtiyatı',
            colCounted: 'Sayılmış',
            colAdjustment: 'Düzəliş',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            tbPrintPdf: 'PDF çap et',
            saveSuccess: 'Uğurla saxlanıldı',
            updateSuccess: 'Uğurla yeniləndi',
            deleteSuccess: 'Uğurla silindi',
            formWillClose: 'Form bağlanacaq...',
            saveFailed: 'Saxlama uğursuz oldu',
            updateFailed: 'Yeniləmə uğursuz oldu',
            deleteFailed: 'Silmə uğursuz oldu',
            checkData: 'Məlumatlarınızı yoxlayın.',
            tryAgain: 'Yenidən cəhd et',
            errorOccurred: 'Xəta baş verdi',
            pleaseTryAgain: 'Zəhmət olmasa yenidən cəhd edin.',
            ok: 'OK'
        },
        en: {
            vCountDate: 'Count date is required.',
            vWarehouse: 'Warehouse is required.',
            vStatus: 'Status is required.',
            selDate: 'Select Date',
            selWarehouse: 'Select Warehouse',
            selStatus: 'Select Status',
            phAuto: '[auto]',
            selProduct: 'Select a Product',
            vNonNegative: 'Must be a non-negative number',
            titleAdd: 'Add Stock Count',
            titleEdit: 'Edit Stock Count',
            titleDelete: 'Delete Stock Count?',
            colId: 'Id',
            colNumber: 'Number',
            colCountDate: 'Count Date',
            colWarehouse: 'Warehouse',
            colStatus: 'Status',
            colCreatedAt: 'Created At UTC',
            colProduct: 'Product',
            colSystemStock: 'System Stock',
            colCounted: 'Counted',
            colAdjustment: 'Adjustment',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            tbPrintPdf: 'Print PDF',
            saveSuccess: 'Save Successful',
            updateSuccess: 'Update Successful',
            deleteSuccess: 'Delete Successful',
            formWillClose: 'Form will be closed...',
            saveFailed: 'Save Failed',
            updateFailed: 'Update Failed',
            deleteFailed: 'Delete Failed',
            checkData: 'Please check your data.',
            tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred',
            pleaseTryAgain: 'Please try again.',
            ok: 'OK'
        },
        ru: {
            vCountDate: 'Дата инвентаризации обязательна.',
            vWarehouse: 'Склад обязателен.',
            vStatus: 'Статус обязателен.',
            selDate: 'Выберите дату',
            selWarehouse: 'Выберите склад',
            selStatus: 'Выберите статус',
            phAuto: '[авто]',
            selProduct: 'Выберите товар',
            vNonNegative: 'Должно быть неотрицательное число',
            titleAdd: 'Добавить инвентаризацию',
            titleEdit: 'Редактировать инвентаризацию',
            titleDelete: 'Удалить инвентаризацию?',
            colId: 'Id',
            colNumber: 'Номер',
            colCountDate: 'Дата инвентаризации',
            colWarehouse: 'Склад',
            colStatus: 'Статус',
            colCreatedAt: 'Создано (UTC)',
            colProduct: 'Товар',
            colSystemStock: 'Системный остаток',
            colCounted: 'Подсчитано',
            colAdjustment: 'Корректировка',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            tbPrintPdf: 'Печать PDF',
            saveSuccess: 'Успешно сохранено',
            updateSuccess: 'Успешно обновлено',
            deleteSuccess: 'Успешно удалено',
            formWillClose: 'Форма будет закрыта...',
            saveFailed: 'Ошибка сохранения',
            updateFailed: 'Ошибка обновления',
            deleteFailed: 'Ошибка удаления',
            checkData: 'Проверьте ваши данные.',
            tryAgain: 'Повторить',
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
            warehouseListLookupData: [],
            stockCountStatusListLookupData: [],
            secondaryData: [],
            productListLookupData: [],
            mainTitle: null,
            id: '',
            number: '',
            countDate: '',
            description: '',
            warehouseId: null,
            status: null,
            errors: {
                countDate: '',
                warehouseId: '',
                status: ''
            },
            showComplexDiv: false,
            isSubmitting: false,
            totalMovementFormatted: '0.00'
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const secondaryGridRef = Vue.ref(null);
        const countDateRef = Vue.ref(null);
        const warehouseIdRef = Vue.ref(null);
        const statusRef = Vue.ref(null);
        const numberRef = Vue.ref(null);

        const validateForm = function () {
            state.errors.countDate = '';
            state.errors.warehouseId = '';
            state.errors.status = '';

            let isValid = true;

            if (!state.countDate) {
                state.errors.countDate = __t('vCountDate');
                isValid = false;
            }
            if (!state.warehouseId) {
                state.errors.warehouseId = __t('vWarehouse');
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
            state.countDate = '';
            state.description = '';
            state.warehouseId = null;
            state.status = null;
            state.errors = {
                countDate: '',
                warehouseId: '',
                status: ''
            };
            state.secondaryData = [];
        };

        const countDatePicker = {
            obj: null,
            create: () => {
                countDatePicker.obj = new ej.calendars.DatePicker({
                    placeholder: __t('selDate'),
                    format: 'yyyy-MM-dd',
                    value: state.countDate ? new Date(state.countDate) : null,
                    change: (e) => {
                        state.countDate = e.value;
                    }
                });
                countDatePicker.obj.appendTo(countDateRef.value);
            },
            refresh: () => {
                if (countDatePicker.obj) {
                    countDatePicker.obj.value = state.countDate ? new Date(state.countDate) : null;
                }
            }
        };

        Vue.watch(
            () => state.countDate,
            (newVal, oldVal) => {
                countDatePicker.refresh();
                state.errors.countDate = '';
            }
        );

        const warehouseListLookup = {
            obj: null,
            create: () => {
                if (state.warehouseListLookupData && Array.isArray(state.warehouseListLookupData)) {
                    warehouseListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.warehouseListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selWarehouse'),
                        allowFiltering: true,
                        filtering: (e) => {
                            e.preventDefaultAction = true;
                            let query = new ej.data.Query();
                            if (e.text !== '') {
                                query = query.where('name', 'startsWith', e.text, true);
                            }
                            e.updateData(state.warehouseListLookupData, query);
                        },
                        change: (e) => {
                            state.warehouseId = e.value;
                        }
                    });
                    warehouseListLookup.obj.appendTo(warehouseIdRef.value);
                }
            },
            refresh: () => {
                if (warehouseListLookup.obj) {
                    warehouseListLookup.obj.value = state.warehouseId;
                }
            }
        };

        Vue.watch(
            () => state.warehouseId,
            (newVal, oldVal) => {
                warehouseListLookup.refresh();
                state.errors.warehouseId = '';
            }
        );

        const statusListLookup = {
            obj: null,
            create: () => {
                if (state.stockCountStatusListLookupData && Array.isArray(state.stockCountStatusListLookupData)) {
                    statusListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.stockCountStatusListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selStatus'),
                        allowFiltering: false,
                        change: (e) => {
                            state.status = e.value;
                        }
                    });
                    statusListLookup.obj.appendTo(statusRef.value);
                }
            },
            refresh: () => {
                if (statusListLookup.obj) {
                    statusListLookup.obj.value = state.status;
                }
            }
        };

        Vue.watch(
            () => state.status,
            (newVal, oldVal) => {
                statusListLookup.refresh();
                state.errors.status = '';
            }
        );

        const numberText = {
            obj: null,
            create: () => {
                numberText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phAuto'),
                });
                numberText.obj.appendTo(numberRef.value);
            }
        };

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/StockCount/GetStockCountList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (countDate, description, status, warehouseId, createdById) => {
                try {
                    const response = await AxiosManager.post('/StockCount/CreateStockCount', {
                        countDate, description, status, warehouseId, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, countDate, description, status, warehouseId, updatedById) => {
                try {
                    const response = await AxiosManager.post('/StockCount/UpdateStockCount', {
                        id, countDate, description, status, warehouseId, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/StockCount/DeleteStockCount', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getWarehouseListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/Warehouse/GetWarehouseList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getStockCountStatusListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/StockCount/GetStockCountStatusList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getSecondaryData: async (moduleId) => {
                try {
                    const response = await AxiosManager.get('/InventoryTransaction/StockCountGetInvenTransList?moduleId=' + moduleId, {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createSecondaryData: async (moduleId, productId, qtySCCount, createdById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/StockCountCreateInvenTrans', {
                        moduleId, productId, qtySCCount, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateSecondaryData: async (id, productId, qtySCCount, updatedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/StockCountUpdateInvenTrans', {
                        id, productId, qtySCCount, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteSecondaryData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/StockCountDeleteInvenTrans', {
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
                    countDate: new Date(item.countDate),
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
            populateWarehouseListLookupData: async () => {
                const response = await services.getWarehouseListLookupData();
                state.warehouseListLookupData = response?.data?.content?.data.filter(warehouse => warehouse.systemWarehouse === false) || [];
            },
            populateStockCountStatusListLookupData: async () => {
                const response = await services.getStockCountStatusListLookupData();
                state.stockCountStatusListLookupData = response?.data?.content?.data;
            },
            populateSecondaryData: async (stockCountId) => {
                try {
                    const response = await services.getSecondaryData(stockCountId);
                    state.secondaryData = response?.data?.content?.data.map(item => ({
                        ...item,
                        createdAtUtc: new Date(item.createdAtUtc)
                    }));
                    methods.refreshSummary();
                } catch (error) {
                    state.secondaryData = [];
                }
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
            refreshSummary: () => {
                const totalMovement = state.secondaryData.reduce((sum, record) => sum + (record.qtySCDelta ?? 0), 0);
                state.totalMovementFormatted = NumberFormatManager.formatToLocale(totalMovement);
            },
            submitMainData: async () => {
                const isValid = validateForm();
                if (!isValid) {
                    return { isValid, response: null };
                }

                try {
                    const response = state.id === ''
                        ? await services.createMainData(state.countDate, state.description, state.status, state.warehouseId, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.countDate, state.description, state.status, state.warehouseId, StorageManager.getUserId());

                    return { isValid, response };
                } catch (error) {
                    return { isValid, response: null };
                }
            },
            onMainModalHidden: () => {
                resetFormState();
                state.errors.countDate = '';
                state.errors.warehouseId = '';
                state.errors.status = '';
                state.showComplexDiv = false;
            }
        };

        const handler = {
            handleSubmit: async function () {
                try {
                    state.isSubmitting = true;
                    await new Promise(resolve => setTimeout(resolve, 300));

                    const { isValid, response } = await methods.submitMainData();

                    if (!isValid) {
                        return;
                    }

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
                await SecurityManager.authorizePage(['StockCounts']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);

                mainModal.create();
                mainModalRef.value?.addEventListener('hidden.bs.modal', methods.onMainModalHidden);

                await methods.populateWarehouseListLookupData();
                warehouseListLookup.create();
                await methods.populateStockCountStatusListLookupData();
                statusListLookup.create();
                countDatePicker.create();
                numberText.create();

                await methods.populateProductListLookupData();
                await secondaryGrid.create(state.secondaryData);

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
                        { field: 'countDate', headerText: __t('colCountDate'), width: 150, format: 'yyyy-MM-dd' },
                        { field: 'warehouseName', headerText: __t('colWarehouse'), width: 150, minWidth: 150 },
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
                        mainGrid.obj.autoFitColumns(['number', 'countDate', 'warehouseName', 'statusName', 'createdAtUtc']);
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
                                state.countDate = selectedRecord.countDate ? new Date(selectedRecord.countDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.warehouseId = selectedRecord.warehouseId ?? '';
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
                                state.countDate = selectedRecord.countDate ? new Date(selectedRecord.countDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.warehouseId = selectedRecord.warehouseId ?? '';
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
                                window.open('/StockCounts/StockCountPdf?id=' + (selectedRecord.id ?? ''), '_blank');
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
                                    productElem = document.createElement('input');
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
                                        fields: { value: 'id', text: 'name' },
                                        value: args.rowData.productId,
                                        change: function (e) {
                                            if (qtySCCountObj) {
                                                qtySCCountObj.value = 1;
                                            }
                                        },
                                        placeholder: __t('selProduct'),
                                        floatLabelType: 'Never'
                                    });

                                    productObj.appendTo(productElem);
                                }
                            }
                        },
                        { field: 'qtySCSys', headerText: __t('colSystemStock'), width: 100, allowEditing: false, type: 'number', format: 'N2', textAlign: 'Right'},
                        {
                            field: 'qtySCCount',
                            headerText: __t('colCounted'),
                            width: 200,
                            validationRules: {
                                required: true,
                                custom: [(args) => {
                                    return args['value'] >= 0;
                                }, __t('vNonNegative')]
                            },
                            type: 'number', format: 'N2', textAlign: 'Right',
                            edit: {
                                create: () => {
                                    qtySCCountElem = document.createElement('input');
                                    return qtySCCountElem;
                                },
                                read: () => {
                                    return qtySCCountObj.value;
                                },
                                destroy: function () {
                                    qtySCCountObj.destroy();
                                },
                                write: function (args) {
                                    qtySCCountObj = new ej.inputs.NumericTextBox({
                                        value: args.rowData.qtySCCount ?? 0,
                                    });
                                    qtySCCountObj.appendTo(qtySCCountElem);
                                }
                            }
                        },
                        { field: 'qtySCDelta', headerText: __t('colAdjustment'), width: 100, allowEditing: false, type: 'number', format: '+0.00;-0.00;0.00', textAlign: 'Right' },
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
                            secondaryGrid.obj.toolbarModule.enableItems(['SecondaryGrid_edit'], true);
                        } else {
                            secondaryGrid.obj.toolbarModule.enableItems(['SecondaryGrid_edit'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (secondaryGrid.obj.getSelectedRecords().length == 1) {
                            secondaryGrid.obj.toolbarModule.enableItems(['SecondaryGrid_edit'], true);
                        } else {
                            secondaryGrid.obj.toolbarModule.enableItems(['SecondaryGrid_edit'], false);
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
                                const response = await services.createSecondaryData(state.id, args.data.productId, args.data.qtySCCount, StorageManager.getUserId());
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
                                const response = await services.updateSecondaryData(args.data.id, args.data.productId, args.data.qtySCCount, StorageManager.getUserId());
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
            countDateRef,
            warehouseIdRef,
            statusRef,
            numberRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');