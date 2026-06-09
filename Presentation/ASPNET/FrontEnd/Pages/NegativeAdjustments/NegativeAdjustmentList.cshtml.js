const __t = (() => {
    const D = {
        az: {
            selDate: 'Tarix seçin',
            selStatus: 'Status seçin',
            selWarehouse: 'Anbar seçin',
            selProduct: 'Məhsul seçin',
            vAdjustmentDate: 'Düzəliş tarixi tələb olunur.',
            vStatus: 'Status tələb olunur.',
            vMovementPositive: 'Müsbət rəqəm olmalı və sıfır olmamalıdır',
            titleAdd: 'Mənfi düzəliş əlavə et',
            titleEdit: 'Mənfi düzəlişi redaktə et',
            titleDelete: 'Mənfi düzəliş silinsin?',
            colNumber: 'Nömrə',
            colAdjustmentDate: 'Düzəliş tarixi',
            colStatus: 'Status',
            colCreatedAtUtc: 'Yaradılma tarixi (UTC)',
            colWarehouse: 'Anbar',
            colProduct: 'Məhsul',
            colMovement: 'Hərəkət',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            tbPrintPDF: 'PDF çap et',
            swSaveSuccess: 'Uğurla saxlanıldı',
            swSaveFailed: 'Saxlama uğursuz oldu',
            swUpdateSuccess: 'Uğurla yeniləndi',
            swUpdateFailed: 'Yeniləmə uğursuz oldu',
            swDeleteSuccess: 'Uğurla silindi',
            swDeleteFailed: 'Silmə uğursuz oldu',
            swFormClosed: 'Form bağlanacaq...',
            swCheckData: 'Məlumatlarınızı yoxlayın.',
            swTryAgain: 'Yenidən cəhd edin',
            swErrorOccurred: 'Xəta baş verdi',
            swPleaseTryAgain: 'Zəhmət olmasa yenidən cəhd edin.',
            swOK: 'OK'
        },
        en: {
            selDate: 'Select Date',
            selStatus: 'Select Status',
            selWarehouse: 'Select a Warehouse',
            selProduct: 'Select a Product',
            vAdjustmentDate: 'Adjustment date is required.',
            vStatus: 'Status is required.',
            vMovementPositive: 'Must be a positive number and not zero',
            titleAdd: 'Add Negative Adjustment',
            titleEdit: 'Edit Negative Adjustment',
            titleDelete: 'Delete Negative Adjustment?',
            colNumber: 'Number',
            colAdjustmentDate: 'Adjustment Date',
            colStatus: 'Status',
            colCreatedAtUtc: 'Created At UTC',
            colWarehouse: 'Warehouse',
            colProduct: 'Product',
            colMovement: 'Movement',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            tbPrintPDF: 'Print PDF',
            swSaveSuccess: 'Save Successful',
            swSaveFailed: 'Save Failed',
            swUpdateSuccess: 'Update Successful',
            swUpdateFailed: 'Update Failed',
            swDeleteSuccess: 'Delete Successful',
            swDeleteFailed: 'Delete Failed',
            swFormClosed: 'Form will be closed...',
            swCheckData: 'Please check your data.',
            swTryAgain: 'Try Again',
            swErrorOccurred: 'An Error Occurred',
            swPleaseTryAgain: 'Please try again.',
            swOK: 'OK'
        },
        ru: {
            selDate: 'Выберите дату',
            selStatus: 'Выберите статус',
            selWarehouse: 'Выберите склад',
            selProduct: 'Выберите товар',
            vAdjustmentDate: 'Дата корректировки обязательна.',
            vStatus: 'Статус обязателен.',
            vMovementPositive: 'Должно быть положительное число и не ноль',
            titleAdd: 'Добавить отрицательную корректировку',
            titleEdit: 'Редактировать отрицательную корректировку',
            titleDelete: 'Удалить отрицательную корректировку?',
            colNumber: 'Номер',
            colAdjustmentDate: 'Дата корректировки',
            colStatus: 'Статус',
            colCreatedAtUtc: 'Создано (UTC)',
            colWarehouse: 'Склад',
            colProduct: 'Товар',
            colMovement: 'Движение',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            tbPrintPDF: 'Печать PDF',
            swSaveSuccess: 'Успешно сохранено',
            swSaveFailed: 'Ошибка сохранения',
            swUpdateSuccess: 'Успешно обновлено',
            swUpdateFailed: 'Ошибка обновления',
            swDeleteSuccess: 'Успешно удалено',
            swDeleteFailed: 'Ошибка удаления',
            swFormClosed: 'Форма будет закрыта...',
            swCheckData: 'Проверьте ваши данные.',
            swTryAgain: 'Повторить',
            swErrorOccurred: 'Произошла ошибка',
            swPleaseTryAgain: 'Пожалуйста, попробуйте снова.',
            swOK: 'OK'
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
            negativeAdjustmentStatusListLookupData: [],
            secondaryData: [],
            productListLookupData: [],
            warehouseListLookupData: [],
            mainTitle: null,
            id: '',
            number: '',
            adjustmentDate: '',
            description: '',
            status: null,
            errors: {
                adjustmentDate: '',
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
        const adjustmentDateRef = Vue.ref(null);
        const statusRef = Vue.ref(null);
        const numberRef = Vue.ref(null);

        const validateForm = function () {
            state.errors.adjustmentDate = '';
            state.errors.status = '';

            let isValid = true;

            if (!state.adjustmentDate) {
                state.errors.adjustmentDate = __t('vAdjustmentDate');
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
            state.adjustmentDate = '';
            state.description = '';
            state.status = null;
            state.errors = {
                adjustmentDate: '',
                status: '',
                description: ''
            };
            state.secondaryData = [];
        };

        const adjustmentDatePicker = {
            obj: null,
            create: () => {
                adjustmentDatePicker.obj = new ej.calendars.DatePicker({
                    placeholder: __t('selDate'),
                    format: 'yyyy-MM-dd',
                    value: state.adjustmentDate ? new Date(state.adjustmentDate) : null,
                    change: (e) => {
                        state.adjustmentDate = e.value;
                    }
                });
                adjustmentDatePicker.obj.appendTo(adjustmentDateRef.value);
            },
            refresh: () => {
                if (adjustmentDatePicker.obj) {
                    adjustmentDatePicker.obj.value = state.adjustmentDate ? new Date(state.adjustmentDate) : null;
                }
            }
        };

        Vue.watch(
            () => state.adjustmentDate,
            (newVal, oldVal) => {
                adjustmentDatePicker.refresh();
                state.errors.adjustmentDate = '';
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

        const negativeAdjustmentStatusListLookup = {
            obj: null,
            create: () => {
                if (state.negativeAdjustmentStatusListLookupData && Array.isArray(state.negativeAdjustmentStatusListLookupData)) {
                    negativeAdjustmentStatusListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.negativeAdjustmentStatusListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selStatus'),
                        allowFiltering: false,
                        change: (e) => {
                            state.status = e.value;
                        }
                    });
                    negativeAdjustmentStatusListLookup.obj.appendTo(statusRef.value);
                }
            },
            refresh: () => {
                if (negativeAdjustmentStatusListLookup.obj) {
                    negativeAdjustmentStatusListLookup.obj.value = state.status
                }
            },
        };

        Vue.watch(
            () => state.status,
            (newVal, oldVal) => {
                negativeAdjustmentStatusListLookup.refresh();
                state.errors.status = '';
            }
        );

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/NegativeAdjustment/GetNegativeAdjustmentList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (adjustmentDate, description, status, createdById) => {
                try {
                    const response = await AxiosManager.post('/NegativeAdjustment/CreateNegativeAdjustment', {
                        adjustmentDate, description, status, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, adjustmentDate, description, status, updatedById) => {
                try {
                    const response = await AxiosManager.post('/NegativeAdjustment/UpdateNegativeAdjustment', {
                        id, adjustmentDate, description, status, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/NegativeAdjustment/DeleteNegativeAdjustment', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getNegativeAdjustmentStatusListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/NegativeAdjustment/GetNegativeAdjustmentStatusList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getSecondaryData: async (moduleId) => {
                try {
                    const response = await AxiosManager.get('/InventoryTransaction/NegativeAdjustmentGetInvenTransList?moduleId=' + moduleId, {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createSecondaryData: async (moduleId, warehouseId, productId, movement, createdById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/NegativeAdjustmentCreateInvenTrans', {
                        moduleId, warehouseId, productId, movement, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateSecondaryData: async (id, warehouseId, productId, movement, updatedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/NegativeAdjustmentUpdateInvenTrans', {
                        id, warehouseId, productId, movement, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteSecondaryData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/NegativeAdjustmentDeleteInvenTrans', {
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
            getWarehouseListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/Warehouse/GetWarehouseList', {});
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
                    adjustmentDate: new Date(item.adjustmentDate),
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
            populateNegativeAdjustmentStatusListLookupData: async () => {
                const response = await services.getNegativeAdjustmentStatusListLookupData();
                state.negativeAdjustmentStatusListLookupData = response?.data?.content?.data;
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
            populateWarehouseListLookupData: async () => {
                const response = await services.getWarehouseListLookupData();
                state.warehouseListLookupData = response?.data?.content?.data.filter(warehouse => warehouse.systemWarehouse === false) || [];
            },
            populateSecondaryData: async (negativeAdjustmentId) => {
                try {
                    const response = await services.getSecondaryData(negativeAdjustmentId);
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
                state.errors.adjustmentDate = '';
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
                        ? await services.createMainData(state.adjustmentDate, state.description, state.status, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.adjustmentDate, state.description, state.status, StorageManager.getUserId());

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
                                title: __t('swSaveSuccess'),
                                timer: 2000,
                                showConfirmButton: false
                            });

                        } else {
                            Swal.fire({
                                icon: 'success',
                                title: __t('swDeleteSuccess'),
                                text: __t('swFormClosed'),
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
                            title: state.deleteMode ? __t('swDeleteFailed') : __t('swSaveFailed'),
                            text: response.data.message ?? __t('swCheckData'),
                            confirmButtonText: __t('swTryAgain')
                        });
                    }

                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: __t('swErrorOccurred'),
                        text: error.response?.data?.message ?? __t('swPleaseTryAgain'),
                        confirmButtonText: __t('swOK')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            },
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['NegativeAdjustments']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);

                mainModal.create();
                mainModalRef.value?.addEventListener('hidden.bs.modal', methods.onMainModalHidden);
                await methods.populateNegativeAdjustmentStatusListLookupData();
                numberText.create();
                adjustmentDatePicker.create();
                negativeAdjustmentStatusListLookup.create();

                await secondaryGrid.create(state.secondaryData);
                await methods.populateProductListLookupData();
                await methods.populateWarehouseListLookupData();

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
                        { field: 'adjustmentDate', headerText: __t('colAdjustmentDate'), width: 150, format: 'yyyy-MM-dd' },
                        { field: 'statusName', headerText: __t('colStatus'), width: 150, minWidth: 150 },
                        { field: 'createdAtUtc', headerText: __t('colCreatedAtUtc'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                        { text: __t('tbAdd'), tooltipText: __t('tbAdd'), prefixIcon: 'e-add', id: 'AddCustom' },
                        { text: __t('tbEdit'), tooltipText: __t('tbEdit'), prefixIcon: 'e-edit', id: 'EditCustom' },
                        { text: __t('tbDelete'), tooltipText: __t('tbDelete'), prefixIcon: 'e-delete', id: 'DeleteCustom' },
                        { type: 'Separator' },
                        { text: __t('tbPrintPDF'), tooltipText: __t('tbPrintPDF'), id: 'PrintPDFCustom' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], false);
                        mainGrid.obj.autoFitColumns(['number', 'adjustmentDate', 'statusName', 'createdAtUtc']);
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
                                state.adjustmentDate = selectedRecord.adjustmentDate ? new Date(selectedRecord.adjustmentDate) : null;
                                state.description = selectedRecord.description ?? '';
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
                                state.adjustmentDate = selectedRecord.adjustmentDate ? new Date(selectedRecord.adjustmentDate) : null;
                                state.description = selectedRecord.description ?? '';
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
                                window.open('/NegativeAdjustments/NegativeAdjustmentPdf?id=' + (selectedRecord.id ?? ''), '_blank');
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
                    sortSettings: { columns: [{ field: 'warehouseName', direction: 'Descending' }] },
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
                            field: 'warehouseId',
                            headerText: __t('colWarehouse'),
                            width: 250,
                            validationRules: { required: true },
                            disableHtmlEncode: false,
                            valueAccessor: (field, data, column) => {
                                const warehouse = state.warehouseListLookupData.find(item => item.id === data[field]);
                                return warehouse ? `${warehouse.name}` : '';
                            },
                            editType: 'dropdownedit',
                            edit: {
                                create: () => {
                                    const warehouseElem = document.createElement('input');
                                    return warehouseElem;
                                },
                                read: () => {
                                    return warehouseObj.value;
                                },
                                destroy: function () {
                                    warehouseObj.destroy();
                                },
                                write: function (args) {
                                    warehouseObj = new ej.dropdowns.DropDownList({
                                        dataSource: state.warehouseListLookupData,
                                        fields: { value: 'id', text: 'name' },
                                        value: args.rowData.warehouseId,
                                        placeholder: __t('selWarehouse'),
                                        floatLabelType: 'Never'
                                    });
                                    warehouseObj.appendTo(args.element);
                                }
                            }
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
                                const response = await services.createSecondaryData(state.id, args.data.warehouseId, args.data.productId, args.data.movement, StorageManager.getUserId());
                                await methods.populateSecondaryData(state.id);
                                secondaryGrid.refresh();
                                if (response.data.code === 200) {
                                    Swal.fire({
                                        icon: 'success',
                                        title: __t('swSaveSuccess'),
                                        timer: 2000,
                                        showConfirmButton: false
                                    });
                                } else {
                                    Swal.fire({
                                        icon: 'error',
                                        title: __t('swSaveFailed'),
                                        text: response.data.message ?? __t('swCheckData'),
                                        confirmButtonText: __t('swTryAgain')
                                    });
                                }
                            } catch (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: __t('swErrorOccurred'),
                                    text: error.response?.data?.message ?? __t('swPleaseTryAgain'),
                                    confirmButtonText: __t('swOK')
                                });
                            }
                        }
                        if (args.requestType === 'save' && args.action === 'edit') {
                            try {
                                const response = await services.updateSecondaryData(args.data.id, args.data.warehouseId, args.data.productId, args.data.movement, StorageManager.getUserId());
                                await methods.populateSecondaryData(state.id);
                                secondaryGrid.refresh();
                                if (response.data.code === 200) {
                                    Swal.fire({
                                        icon: 'success',
                                        title: __t('swUpdateSuccess'),
                                        timer: 2000,
                                        showConfirmButton: false
                                    });
                                } else {
                                    Swal.fire({
                                        icon: 'error',
                                        title: __t('swUpdateFailed'),
                                        text: response.data.message ?? __t('swCheckData'),
                                        confirmButtonText: __t('swTryAgain')
                                    });
                                }
                            } catch (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: __t('swErrorOccurred'),
                                    text: error.response?.data?.message ?? __t('swPleaseTryAgain'),
                                    confirmButtonText: __t('swOK')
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
                                        title: __t('swDeleteSuccess'),
                                        timer: 2000,
                                        showConfirmButton: false
                                    });
                                } else {
                                    Swal.fire({
                                        icon: 'error',
                                        title: __t('swDeleteFailed'),
                                        text: response.data.message ?? __t('swCheckData'),
                                        confirmButtonText: __t('swTryAgain')
                                    });
                                }
                            } catch (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: __t('swErrorOccurred'),
                                    text: error.response?.data?.message ?? __t('swPleaseTryAgain'),
                                    confirmButtonText: __t('swOK')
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
            adjustmentDateRef,
            statusRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');