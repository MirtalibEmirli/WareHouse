const __t = (() => {
    const D = {
        az: {
            selDate: 'Tarix seçin',
            numberAuto: '[auto]',
            selGoodsReceive: 'Mal qəbulu seçin',
            search: 'Axtar',
            selStatus: 'Status seçin',
            selWarehouse: 'Anbar seçin',
            selProduct: 'Məhsul seçin',
            vReturnDate: 'Qaytarma tarixi tələb olunur.',
            vGoodsReceive: 'Mal qəbulu tələb olunur.',
            vStatus: 'Status tələb olunur.',
            vMovement: 'Müsbət və sıfırdan fərqli rəqəm olmalıdır',
            colNumber: 'Nömrə',
            colReturnDate: 'Qaytarma tarixi',
            colGoodsReceive: 'Mal qəbulu',
            colStatus: 'Status',
            colCreatedAt: 'Yaradılma tarixi (UTC)',
            colWarehouse: 'Anbar',
            colProduct: 'Məhsul',
            colMovement: 'Hərəkət',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            tbPrintPDF: 'PDF çap et',
            titleAdd: 'Alış qaytarması əlavə et',
            titleEdit: 'Alış qaytarmasını redaktə et',
            titleDelete: 'Alış qaytarması silinsin?',
            saveSuccess: 'Uğurla saxlanıldı',
            saveFailed: 'Saxlama uğursuz oldu',
            updateSuccess: 'Uğurla yeniləndi',
            updateFailed: 'Yeniləmə uğursuz oldu',
            deleteSuccess: 'Uğurla silindi',
            deleteFailed: 'Silmə uğursuz oldu',
            formWillClose: 'Form bağlanacaq...',
            checkData: 'Məlumatlarınızı yoxlayın.',
            tryAgain: 'Yenidən cəhd et',
            errorOccurred: 'Xəta baş verdi',
            pleaseTryAgain: 'Zəhmət olmasa yenidən cəhd edin.',
            ok: 'OK'
        },
        en: {
            selDate: 'Select Date',
            numberAuto: '[auto]',
            selGoodsReceive: 'Select Goods Receive',
            search: 'Search',
            selStatus: 'Select Status',
            selWarehouse: 'Select a Warehouse',
            selProduct: 'Select a Product',
            vReturnDate: 'Return date is required.',
            vGoodsReceive: 'Goods Receive is required.',
            vStatus: 'Status is required.',
            vMovement: 'Must be a positive number and not zero',
            colNumber: 'Number',
            colReturnDate: 'Return Date',
            colGoodsReceive: 'Goods Receive',
            colStatus: 'Status',
            colCreatedAt: 'Created At UTC',
            colWarehouse: 'Warehouse',
            colProduct: 'Product',
            colMovement: 'Movement',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            tbPrintPDF: 'Print PDF',
            titleAdd: 'Add Purchase Return',
            titleEdit: 'Edit Purchase Return',
            titleDelete: 'Delete Purchase Return?',
            saveSuccess: 'Save Successful',
            saveFailed: 'Save Failed',
            updateSuccess: 'Update Successful',
            updateFailed: 'Update Failed',
            deleteSuccess: 'Delete Successful',
            deleteFailed: 'Delete Failed',
            formWillClose: 'Form will be closed...',
            checkData: 'Please check your data.',
            tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred',
            pleaseTryAgain: 'Please try again.',
            ok: 'OK'
        },
        ru: {
            selDate: 'Выберите дату',
            numberAuto: '[auto]',
            selGoodsReceive: 'Выберите приёмку товаров',
            search: 'Поиск',
            selStatus: 'Выберите статус',
            selWarehouse: 'Выберите склад',
            selProduct: 'Выберите товар',
            vReturnDate: 'Дата возврата обязательна.',
            vGoodsReceive: 'Приёмка товаров обязательна.',
            vStatus: 'Статус обязателен.',
            vMovement: 'Должно быть положительное число, не равное нулю',
            colNumber: 'Номер',
            colReturnDate: 'Дата возврата',
            colGoodsReceive: 'Приёмка товаров',
            colStatus: 'Статус',
            colCreatedAt: 'Создано (UTC)',
            colWarehouse: 'Склад',
            colProduct: 'Товар',
            colMovement: 'Движение',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            tbPrintPDF: 'Печать PDF',
            titleAdd: 'Добавить возврат закупки',
            titleEdit: 'Редактировать возврат закупки',
            titleDelete: 'Удалить возврат закупки?',
            saveSuccess: 'Успешно сохранено',
            saveFailed: 'Ошибка сохранения',
            updateSuccess: 'Успешно обновлено',
            updateFailed: 'Ошибка обновления',
            deleteSuccess: 'Успешно удалено',
            deleteFailed: 'Ошибка удаления',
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
            goodsReceiveListLookupData: [],
            purchaseReturnStatusListLookupData: [],
            secondaryData: [],
            productListLookupData: [],
            warehouseListLookupData: [],
            mainTitle: null,
            id: '',
            number: '',
            returnDate: '',
            description: '',
            goodsReceiveId: null,
            status: null,
            errors: {
                returnDate: '',
                goodsReceiveId: '',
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
        const returnDateRef = Vue.ref(null);
        const goodsReceiveIdRef = Vue.ref(null);
        const statusRef = Vue.ref(null);
        const numberRef = Vue.ref(null);

        const validateForm = function () {
            state.errors.returnDate = '';
            state.errors.goodsReceiveId = '';
            state.errors.status = '';

            let isValid = true;

            if (!state.returnDate) {
                state.errors.returnDate = __t('vReturnDate');
                isValid = false;
            }
            if (!state.goodsReceiveId) {
                state.errors.goodsReceiveId = __t('vGoodsReceive');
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
            state.returnDate = '';
            state.description = '';
            state.goodsReceiveId = null;
            state.status = null;
            state.errors = {
                returnDate: '',
                goodsReceiveId: '',
                status: '',
                description: ''
            };
            state.secondaryData = [];
        };

        const returnDatePicker = {
            obj: null,
            create: () => {
                returnDatePicker.obj = new ej.calendars.DatePicker({
                    placeholder: __t('selDate'),
                    format: 'yyyy-MM-dd',
                    value: state.returnDate ? new Date(state.returnDate) : null,
                    change: (e) => {
                        state.returnDate = e.value;
                    }
                });
                returnDatePicker.obj.appendTo(returnDateRef.value);
            },
            refresh: () => {
                if (returnDatePicker.obj) {
                    returnDatePicker.obj.value = state.returnDate ? new Date(state.returnDate) : null;
                }
            }
        };

        Vue.watch(
            () => state.returnDate,
            (newVal, oldVal) => {
                returnDatePicker.refresh();
                state.errors.returnDate = '';
            }
        );

        const numberText = {
            obj: null,
            create: () => {
                numberText.obj = new ej.inputs.TextBox({
                    placeholder: __t('numberAuto'),
                });
                numberText.obj.appendTo(numberRef.value);
            }
        };

        const goodsReceiveListLookup = {
            obj: null,
            create: () => {
                if (state.goodsReceiveListLookupData && Array.isArray(state.goodsReceiveListLookupData)) {
                    goodsReceiveListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.goodsReceiveListLookupData,
                        fields: { value: 'id', text: 'number' },
                        placeholder: __t('selGoodsReceive'),
                        filterBarPlaceholder: __t('search'),
                        sortOrder: 'Ascending',
                        allowFiltering: true,
                        filtering: (e) => {
                            e.preventDefaultAction = true;
                            let query = new ej.data.Query();
                            if (e.text !== '') {
                                query = query.where('number', 'startsWith', e.text, true);
                            }
                            e.updateData(state.goodsReceiveListLookupData, query);
                        },
                        change: (e) => {
                            state.goodsReceiveId = e.value;
                        }
                    });
                    goodsReceiveListLookup.obj.appendTo(goodsReceiveIdRef.value);
                }
            },
            refresh: () => {
                if (goodsReceiveListLookup.obj) {
                    goodsReceiveListLookup.obj.value = state.goodsReceiveId
                }
            },
        };

        Vue.watch(
            () => state.goodsReceiveId,
            (newVal, oldVal) => {
                goodsReceiveListLookup.refresh();
                state.errors.goodsReceiveId = '';
            }
        );

        const purchaseReturnStatusListLookup = {
            obj: null,
            create: () => {
                if (state.purchaseReturnStatusListLookupData && Array.isArray(state.purchaseReturnStatusListLookupData)) {
                    purchaseReturnStatusListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.purchaseReturnStatusListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selStatus'),
                        allowFiltering: false,
                        change: (e) => {
                            state.status = e.value;
                        }
                    });
                    purchaseReturnStatusListLookup.obj.appendTo(statusRef.value);
                }
            },
            refresh: () => {
                if (purchaseReturnStatusListLookup.obj) {
                    purchaseReturnStatusListLookup.obj.value = state.status
                }
            },
        };

        Vue.watch(
            () => state.status,
            (newVal, oldVal) => {
                purchaseReturnStatusListLookup.refresh();
                state.errors.status = '';
            }
        );

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/PurchaseReturn/GetPurchaseReturnList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (returnDate, description, status, goodsReceiveId, createdById) => {
                try {
                    const response = await AxiosManager.post('/PurchaseReturn/CreatePurchaseReturn', {
                        returnDate, description, status, goodsReceiveId, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, returnDate, description, status, goodsReceiveId, updatedById) => {
                try {
                    const response = await AxiosManager.post('/PurchaseReturn/UpdatePurchaseReturn', {
                        id, returnDate, description, status, goodsReceiveId, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/PurchaseReturn/DeletePurchaseReturn', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getGoodsReceiveListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/GoodsReceive/GetGoodsReceiveList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getPurchaseReturnStatusListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/PurchaseReturn/GetPurchaseReturnStatusList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getSecondaryData: async (moduleId) => {
                try {
                    const response = await AxiosManager.get('/InventoryTransaction/PurchaseReturnGetInvenTransList?moduleId=' + moduleId, {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createSecondaryData: async (moduleId, warehouseId, productId, movement, createdById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/PurchaseReturnCreateInvenTrans', {
                        moduleId, warehouseId, productId, movement, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateSecondaryData: async (id, warehouseId, productId, movement, updatedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/PurchaseReturnUpdateInvenTrans', {
                        id, warehouseId, productId, movement, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteSecondaryData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/PurchaseReturnDeleteInvenTrans', {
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
                    returnDate: new Date(item.returnDate),
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
            populateGoodsReceiveListLookupData: async () => {
                const response = await services.getGoodsReceiveListLookupData();
                state.goodsReceiveListLookupData = response?.data?.content?.data;
            },
            populatePurchaseReturnStatusListLookupData: async () => {
                const response = await services.getPurchaseReturnStatusListLookupData();
                state.purchaseReturnStatusListLookupData = response?.data?.content?.data;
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
            populateSecondaryData: async (purchaseReturnId) => {
                try {
                    const response = await services.getSecondaryData(purchaseReturnId);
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
                state.errors.returnDate = '';
                state.errors.goodsReceiveId = '';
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
                        ? await services.createMainData(state.returnDate, state.description, state.status, state.goodsReceiveId, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.returnDate, state.description, state.status, state.goodsReceiveId, StorageManager.getUserId());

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
                await SecurityManager.authorizePage(['PurchaseReturns']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);

                mainModal.create();
                mainModalRef.value?.addEventListener('hidden.bs.modal', methods.onMainModalHidden);
                await methods.populateGoodsReceiveListLookupData();
                await methods.populatePurchaseReturnStatusListLookupData();
                numberText.create();
                returnDatePicker.create();
                goodsReceiveListLookup.create();
                purchaseReturnStatusListLookup.create();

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
                        { field: 'returnDate', headerText: __t('colReturnDate'), width: 150, format: 'yyyy-MM-dd' },
                        { field: 'goodsReceiveNumber', headerText: __t('colGoodsReceive'), width: 150, minWidth: 150 },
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
                        { text: __t('tbPrintPDF'), tooltipText: __t('tbPrintPDF'), id: 'PrintPDFCustom' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'PrintPDFCustom'], false);
                        mainGrid.obj.autoFitColumns(['number', 'returnDate', 'goodsReceiveNumber', 'statusName', 'createdAtUtc']);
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
                                state.returnDate = selectedRecord.returnDate ? new Date(selectedRecord.returnDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.goodsReceiveId = selectedRecord.goodsReceiveId ?? '';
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
                                state.returnDate = selectedRecord.returnDate ? new Date(selectedRecord.returnDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.goodsReceiveId = selectedRecord.goodsReceiveId ?? '';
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
                                window.open('/PurchaseReturns/PurchaseReturnPdf?id=' + (selectedRecord.id ?? ''), '_blank');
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
                            field: 'id', isPrimaryKey: true, headerText: 'Id', visible:
                                false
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
                                }, __t('vMovement')]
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
                                const response = await services.updateSecondaryData(args.data.id, args.data.warehouseId, args.data.productId, args.data.movement, StorageManager.getUserId());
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
            returnDateRef,
            goodsReceiveIdRef,
            statusRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');