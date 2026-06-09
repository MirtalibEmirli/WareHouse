const __t = (() => {
    const D = {
        az: {
            selDate: 'Tarix seçin',
            auto: '[avtomatik]',
            selSalesOrder: 'Satış sifarişi seçin',
            search: 'Axtar',
            selStatus: 'Status seçin',
            selWarehouse: 'Anbar seçin',
            selProduct: 'Məhsul seçin',
            mustPositive: 'Müsbət rəqəm olmalıdır və sıfır olmamalıdır',
            vDeliveryDate: 'Çatdırılma tarixi tələb olunur.',
            vSalesOrder: 'Satış sifarişi tələb olunur.',
            vStatus: 'Status tələb olunur.',
            titleAdd: 'Çatdırılma sifarişi əlavə et',
            titleEdit: 'Çatdırılma sifarişini redaktə et',
            titleDelete: 'Çatdırılma sifarişini silmək?',
            colNumber: 'Nömrə',
            colDeliveryDate: 'Çatdırılma tarixi',
            colSalesOrder: 'Satış sifarişi',
            colStatus: 'Status',
            colCreatedAt: 'Yaradılma tarixi (UTC)',
            colWarehouse: 'Anbar',
            colProduct: 'Məhsul',
            colMovement: 'Hərəkət',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            tbPrintPDF: 'PDF çap et',
            saveSuccess: 'Uğurla saxlanıldı',
            deleteSuccess: 'Uğurla silindi',
            updateSuccess: 'Uğurla yeniləndi',
            formWillClose: 'Form bağlanacaq...',
            saveFailed: 'Saxlama uğursuz oldu',
            deleteFailed: 'Silmə uğursuz oldu',
            updateFailed: 'Yeniləmə uğursuz oldu',
            checkData: 'Zəhmət olmasa məlumatlarınızı yoxlayın.',
            tryAgain: 'Yenidən cəhd edin',
            errorOccurred: 'Xəta baş verdi',
            pleaseTryAgain: 'Zəhmət olmasa yenidən cəhd edin.',
            ok: 'OK'
        },
        en: {
            selDate: 'Select Date',
            auto: '[auto]',
            selSalesOrder: 'Select Sales Order',
            search: 'Search',
            selStatus: 'Select Status',
            selWarehouse: 'Select a Warehouse',
            selProduct: 'Select a Product',
            mustPositive: 'Must be a positive number and not zero',
            vDeliveryDate: 'Delivery date is required.',
            vSalesOrder: 'Sales Order is required.',
            vStatus: 'Status is required.',
            titleAdd: 'Add Delivery Order',
            titleEdit: 'Edit Delivery Order',
            titleDelete: 'Delete Delivery Order?',
            colNumber: 'Number',
            colDeliveryDate: 'Delivery Date',
            colSalesOrder: 'Sales Order',
            colStatus: 'Status',
            colCreatedAt: 'Created At UTC',
            colWarehouse: 'Warehouse',
            colProduct: 'Product',
            colMovement: 'Movement',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            tbPrintPDF: 'Print PDF',
            saveSuccess: 'Save Successful',
            deleteSuccess: 'Delete Successful',
            updateSuccess: 'Update Successful',
            formWillClose: 'Form will be closed...',
            saveFailed: 'Save Failed',
            deleteFailed: 'Delete Failed',
            updateFailed: 'Update Failed',
            checkData: 'Please check your data.',
            tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred',
            pleaseTryAgain: 'Please try again.',
            ok: 'OK'
        },
        ru: {
            selDate: 'Выберите дату',
            auto: '[авто]',
            selSalesOrder: 'Выберите заказ на продажу',
            search: 'Поиск',
            selStatus: 'Выберите статус',
            selWarehouse: 'Выберите склад',
            selProduct: 'Выберите товар',
            mustPositive: 'Должно быть положительное число и не ноль',
            vDeliveryDate: 'Дата доставки обязательна.',
            vSalesOrder: 'Заказ на продажу обязателен.',
            vStatus: 'Статус обязателен.',
            titleAdd: 'Добавить заказ на доставку',
            titleEdit: 'Редактировать заказ на доставку',
            titleDelete: 'Удалить заказ на доставку?',
            colNumber: 'Номер',
            colDeliveryDate: 'Дата доставки',
            colSalesOrder: 'Заказ на продажу',
            colStatus: 'Статус',
            colCreatedAt: 'Создано (UTC)',
            colWarehouse: 'Склад',
            colProduct: 'Товар',
            colMovement: 'Движение',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            tbPrintPDF: 'Печать PDF',
            saveSuccess: 'Успешно сохранено',
            deleteSuccess: 'Успешно удалено',
            updateSuccess: 'Успешно обновлено',
            formWillClose: 'Форма будет закрыта...',
            saveFailed: 'Сохранение не удалось',
            deleteFailed: 'Удаление не удалось',
            updateFailed: 'Обновление не удалось',
            checkData: 'Пожалуйста, проверьте ваши данные.',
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
            salesOrderListLookupData: [],
            statusListLookupData: [],
            secondaryData: [],
            productListLookupData: [],
            warehouseListLookupData: [],
            mainTitle: null,
            id: '',
            number: '',
            deliveryDate: '',
            description: '',
            salesOrderId: null,
            status: null,
            errors: {
                deliveryDate: '',
                salesOrderId: '',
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
        const deliveryDateRef = Vue.ref(null);
        const salesOrderIdRef = Vue.ref(null);
        const statusRef = Vue.ref(null);
        const numberRef = Vue.ref(null);


        const validateForm = function () {
            state.errors.deliveryDate = '';
            state.errors.salesOrderId = '';
            state.errors.status = '';

            let isValid = true;

            if (!state.deliveryDate) {
                state.errors.deliveryDate = __t('vDeliveryDate');
                isValid = false;
            }
            if (!state.salesOrderId) {
                state.errors.salesOrderId = __t('vSalesOrder');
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
            state.deliveryDate = '';
            state.description = '';
            state.salesOrderId = null;
            state.status = null;
            state.errors = {
                deliveryDate: '',
                salesOrderId: '',
                status: '',
                description: ''
            };
            state.secondaryData = [];
        };

        const orderDatePicker = {
            obj: null,
            create: () => {
                orderDatePicker.obj = new ej.calendars.DatePicker({
                    placeholder: __t('selDate'),
                    format: 'yyyy-MM-dd',
                    value: state.deliveryDate ? new Date(state.deliveryDate) : null,
                    change: (e) => {
                        state.deliveryDate = e.value;
                    }
                });
                orderDatePicker.obj.appendTo(deliveryDateRef.value);
            },
            refresh: () => {
                if (orderDatePicker.obj) {
                    orderDatePicker.obj.value = state.deliveryDate ? new Date(state.deliveryDate) : null;
                }
            }
        };

        Vue.watch(
            () => state.deliveryDate,
            (newVal, oldVal) => {
                orderDatePicker.refresh();
                state.errors.deliveryDate = '';
            }
        );

        const numberText = {
            obj: null,
            create: () => {
                numberText.obj = new ej.inputs.TextBox({
                    placeholder: __t('auto'),
                });
                numberText.obj.appendTo(numberRef.value);
            }
        };

        const salesOrderListLookup = {
            obj: null,
            create: () => {
                if (state.salesOrderListLookupData && Array.isArray(state.salesOrderListLookupData)) {
                    salesOrderListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.salesOrderListLookupData,
                        fields: { value: 'id', text: 'number' },
                        placeholder: __t('selSalesOrder'),
                        filterBarPlaceholder: __t('search'),
                        sortOrder: 'Ascending',
                        allowFiltering: true,
                        filtering: (e) => {
                            e.preventDefaultAction = true;
                            let query = new ej.data.Query();
                            if (e.text !== '') {
                                query = query.where('number', 'startsWith', e.text, true);
                            }
                            e.updateData(state.salesOrderListLookupData, query);
                        },
                        change: (e) => {
                            state.salesOrderId = e.value;
                        }
                    });
                    salesOrderListLookup.obj.appendTo(salesOrderIdRef.value);
                }
            },

            refresh: () => {
                if (salesOrderListLookup.obj) {
                    salesOrderListLookup.obj.value = state.salesOrderId
                }
            },
        };

        Vue.watch(
            () => state.salesOrderId,
            (newVal, oldVal) => {
                salesOrderListLookup.refresh();
                state.errors.salesOrderId = '';
            }
        );

        const statusListLookup = {
            obj: null,
            create: () => {
                if (state.statusListLookupData && Array.isArray(state.statusListLookupData)) {
                    statusListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.statusListLookupData,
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
                    statusListLookup.obj.value = state.status
                }
            },
        };

        Vue.watch(
            () => state.status,
            (newVal, oldVal) => {
                statusListLookup.refresh();
                state.errors.status = '';
            }
        );

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/DeliveryOrder/GetDeliveryOrderList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (deliveryDate, description, status, salesOrderId, createdById) => {
                try {
                    const response = await AxiosManager.post('/DeliveryOrder/CreateDeliveryOrder', {
                        deliveryDate, description, status, salesOrderId, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, deliveryDate, description, status, salesOrderId, updatedById) => {
                try {
                    const response = await AxiosManager.post('/DeliveryOrder/UpdateDeliveryOrder', {
                        id, deliveryDate, description, status, salesOrderId, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/DeliveryOrder/DeleteDeliveryOrder', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getSalesOrderListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/SalesOrder/GetSalesOrderList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getDeliveryOrderStatusListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/DeliveryOrder/GetDeliveryOrderStatusList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getSecondaryData: async (moduleId) => {
                try {
                    const response = await AxiosManager.get('/InventoryTransaction/DeliveryOrderGetInvenTransList?moduleId=' + moduleId, {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createSecondaryData: async (moduleId, warehouseId, productId, movement, createdById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/DeliveryOrderCreateInvenTrans', {
                        moduleId, warehouseId, productId, movement, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateSecondaryData: async (id, warehouseId, productId, movement, updatedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/DeliveryOrderUpdateInvenTrans', {
                        id, warehouseId, productId, movement, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteSecondaryData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/InventoryTransaction/DeliveryOrderDeleteInvenTrans', {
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
                    deliveryDate: new Date(item.deliveryDate),
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
            populateSalesOrderListLookupData: async () => {
                const response = await services.getSalesOrderListLookupData();
                state.salesOrderListLookupData = response?.data?.content?.data;
            },
            populateDeliveryOrderStatusListLookupData: async () => {
                const response = await services.getDeliveryOrderStatusListLookupData();
                state.statusListLookupData = response?.data?.content?.data;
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
            populateSecondaryData: async (deliveryOrderId) => {
                try {
                    const response = await services.getSecondaryData(deliveryOrderId);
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
                state.errors.deliveryDate = '';
                state.errors.salesOrderId = '';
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
                        ? await services.createMainData(state.deliveryDate, state.description, state.status, state.salesOrderId, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.deliveryDate, state.description, state.status, state.salesOrderId, StorageManager.getUserId());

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
                await SecurityManager.authorizePage(['DeliveryOrders']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);

                mainModal.create();
                mainModalRef.value?.addEventListener('hidden.bs.modal', methods.onMainModalHidden());
                await methods.populateSalesOrderListLookupData();
                await methods.populateDeliveryOrderStatusListLookupData();
                numberText.create();
                orderDatePicker.create();
                salesOrderListLookup.create();
                statusListLookup.create();

                await secondaryGrid.create(state.secondaryData);
                await methods.populateProductListLookupData();
                await methods.populateWarehouseListLookupData();

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        Vue.onUnmounted(() => {
            mainModalRef.value?.removeEventListener('hidden.bs.modal', methods.onMainModalHidden());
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
                        { field: 'deliveryDate', headerText: __t('colDeliveryDate'), width: 150, format: 'yyyy-MM-dd' },
                        { field: 'salesOrderNumber', headerText: __t('colSalesOrder'), width: 150, minWidth: 150 },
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
                        mainGrid.obj.autoFitColumns(['number', 'deliveryDate', 'salesOrderNumber', 'statusName', 'createdAtUtc']);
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
                                state.deliveryDate = selectedRecord.deliveryDate ? new Date(selectedRecord.deliveryDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.salesOrderId = selectedRecord.salesOrderId ?? '';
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
                                state.deliveryDate = selectedRecord.deliveryDate ? new Date(selectedRecord.deliveryDate) : null;
                                state.description = selectedRecord.description ?? '';
                                state.salesOrderId = selectedRecord.salesOrderId ?? '';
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
                                window.open('/DeliveryOrders/DeliveryOrderPdf?id=' + (selectedRecord.id ?? ''), '_blank');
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
                                }, __t('mustPositive')]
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
            deliveryDateRef,
            salesOrderIdRef,
            statusRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');