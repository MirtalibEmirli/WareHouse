const __t = (() => {
    const D = {
        az: {
            phName: 'Ad daxil edin',
            phJobTitle: 'Vəzifə daxil edin',
            phPhone: 'Telefon nömrəsi daxil edin',
            phEmail: 'E-poçt ünvanı daxil edin',
            selCustomer: 'Müştəri seçin',
            vName: 'Ad tələb olunur.',
            vJobTitle: 'Vəzifə tələb olunur.',
            vPhone: 'Telefon nömrəsi tələb olunur.',
            vEmail: 'E-poçt ünvanı tələb olunur.',
            vCustomer: 'Müştəri tələb olunur.',
            titleAdd: 'Müştəri əlaqəsi əlavə et',
            titleEdit: 'Müştəri əlaqəsini redaktə et',
            titleDelete: 'Müştəri əlaqəsini sil?',
            colNumber: 'Nömrə',
            colName: 'Ad',
            colCustomer: 'Müştəri',
            colJobTitle: 'Vəzifə',
            colPhone: 'Telefon',
            colEmail: 'E-poçt',
            colCreatedAt: 'Yaradılma tarixi (UTC)',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            swSaveSuccess: 'Uğurla saxlanıldı',
            swDeleteSuccess: 'Uğurla silindi',
            swFormClosed: 'Form bağlanacaq...',
            swSaveFailed: 'Saxlama uğursuz oldu',
            swDeleteFailed: 'Silinmə uğursuz oldu',
            swCheckData: 'Məlumatlarınızı yoxlayın.',
            swTryAgain: 'Yenidən cəhd edin',
            swErrorOccurred: 'Xəta baş verdi',
            swTryAgainText: 'Zəhmət olmasa yenidən cəhd edin.',
            swOk: 'OK'
        },
        en: {
            phName: 'Enter Name',
            phJobTitle: 'Enter Job Title',
            phPhone: 'Enter Phone Number',
            phEmail: 'Enter Email Address',
            selCustomer: 'Select a Customer',
            vName: 'Name is required.',
            vJobTitle: 'Job Title is required.',
            vPhone: 'Phone number is required.',
            vEmail: 'Email address is required.',
            vCustomer: 'Customer is required.',
            titleAdd: 'Add Customer Contact',
            titleEdit: 'Edit Customer Contact',
            titleDelete: 'Delete Customer Contact?',
            colNumber: 'Number',
            colName: 'Name',
            colCustomer: 'Customer',
            colJobTitle: 'Job Title',
            colPhone: 'Phone',
            colEmail: 'Email',
            colCreatedAt: 'Created At UTC',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            swSaveSuccess: 'Save Successful',
            swDeleteSuccess: 'Delete Successful',
            swFormClosed: 'Form will be closed...',
            swSaveFailed: 'Save Failed',
            swDeleteFailed: 'Delete Failed',
            swCheckData: 'Please check your data.',
            swTryAgain: 'Try Again',
            swErrorOccurred: 'An Error Occurred',
            swTryAgainText: 'Please try again.',
            swOk: 'OK'
        },
        ru: {
            phName: 'Введите имя',
            phJobTitle: 'Введите должность',
            phPhone: 'Введите номер телефона',
            phEmail: 'Введите адрес электронной почты',
            selCustomer: 'Выберите клиента',
            vName: 'Имя обязательно.',
            vJobTitle: 'Должность обязательна.',
            vPhone: 'Номер телефона обязателен.',
            vEmail: 'Адрес электронной почты обязателен.',
            vCustomer: 'Клиент обязателен.',
            titleAdd: 'Добавить контакт клиента',
            titleEdit: 'Редактировать контакт клиента',
            titleDelete: 'Удалить контакт клиента?',
            colNumber: 'Номер',
            colName: 'Имя',
            colCustomer: 'Клиент',
            colJobTitle: 'Должность',
            colPhone: 'Телефон',
            colEmail: 'Эл. почта',
            colCreatedAt: 'Создано (UTC)',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            swSaveSuccess: 'Успешно сохранено',
            swDeleteSuccess: 'Успешно удалено',
            swFormClosed: 'Форма будет закрыта...',
            swSaveFailed: 'Сохранение не удалось',
            swDeleteFailed: 'Удаление не удалось',
            swCheckData: 'Пожалуйста, проверьте свои данные.',
            swTryAgain: 'Повторить попытку',
            swErrorOccurred: 'Произошла ошибка',
            swTryAgainText: 'Пожалуйста, попробуйте снова.',
            swOk: 'OK'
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
            customerListLookupData: [],
            mainTitle: null,
            id: '',
            name: '',
            jobTitle: '',
            phoneNumber: '',
            emailAddress: '',
            description: '',
            customerId: null,
            errors: {
                name: '',
                jobTitle: '',
                phoneNumber: '',
                emailAddress: '',
                customerId: ''
            },
            isSubmitting: false
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const nameRef = Vue.ref(null);
        const numberRef = Vue.ref(null);
        const jobTitleRef = Vue.ref(null);
        const phoneNumberRef = Vue.ref(null);
        const emailAddressRef = Vue.ref(null);
        const customerIdRef = Vue.ref(null);

        const validateForm = function () {
            state.errors.name = '';
            state.errors.jobTitle = '';
            state.errors.phoneNumber = '';
            state.errors.emailAddress = '';
            state.errors.customerId = '';

            let isValid = true;

            if (!state.name) {
                state.errors.name = __t('vName');
                isValid = false;
            }
            if (!state.jobTitle) {
                state.errors.jobTitle = __t('vJobTitle');
                isValid = false;
            }
            if (!state.phoneNumber) {
                state.errors.phoneNumber = __t('vPhone');
                isValid = false;
            }
            if (!state.emailAddress) {
                state.errors.emailAddress = __t('vEmail');
                isValid = false;
            }
            if (!state.customerId) {
                state.errors.customerId = __t('vCustomer');
                isValid = false;
            }

            return isValid;
        };

        const resetFormState = () => {
            state.id = '';
            state.name = '';
            state.number = '';
            state.jobTitle = '';
            state.phoneNumber = '';
            state.emailAddress = '';
            state.description = '';
            state.customerId = null;
            state.errors = {
                name: '',
                jobTitle: '',
                phoneNumber: '',
                emailAddress: '',
                customerId: ''
            };
        };

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/CustomerContact/GetCustomerContactList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (name, jobTitle, phoneNumber, emailAddress, description, customerId, createdById) => {
                try {
                    const response = await AxiosManager.post('/CustomerContact/CreateCustomerContact', {
                        name, jobTitle, phoneNumber, emailAddress, description, customerId, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, name, jobTitle, phoneNumber, emailAddress, description, customerId, updatedById) => {
                try {
                    const response = await AxiosManager.post('/CustomerContact/UpdateCustomerContact', {
                        id, name, jobTitle, phoneNumber, emailAddress, description, customerId, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/CustomerContact/DeleteCustomerContact', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getCustomerListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/Customer/GetCustomerList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            }
        };

        const methods = {
            populateCustomerListLookupData: async () => {
                const response = await services.getCustomerListLookupData();
                state.customerListLookupData = response?.data?.content?.data;
            },
            populateMainData: async () => {
                const response = await services.getMainData();
                state.mainData = response?.data?.content?.data.map(item => ({
                    ...item,
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
            },
        };

        const nameText = {
            obj: null,
            create: () => {
                nameText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phName')
                });
                nameText.obj.appendTo(nameRef.value);
            },
            refresh: () => {
                if (nameText.obj) {
                    nameText.obj.value = state.name;
                }
            }
        };


        const numberText = {
            obj: null,
            create: () => {
                numberText.obj = new ej.inputs.TextBox({
                    placeholder: '[auto]',
                    readonly: true
                });
                numberText.obj.appendTo(numberRef.value);
            },
            refresh: () => {
                if (numberText.obj) {
                    numberText.obj.value = state.number;
                }
            }
        };

        const jobTitleText = {
            obj: null,
            create: () => {
                jobTitleText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phJobTitle')
                });
                jobTitleText.obj.appendTo(jobTitleRef.value);
            },
            refresh: () => {
                if (jobTitleText.obj) {
                    jobTitleText.obj.value = state.jobTitle;
                }
            }
        };

        const phoneNumberText = {
            obj: null,
            create: () => {
                phoneNumberText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phPhone')
                });
                phoneNumberText.obj.appendTo(phoneNumberRef.value);
            },
            refresh: () => {
                if (phoneNumberText.obj) {
                    phoneNumberText.obj.value = state.phoneNumber;
                }
            }
        };

        const emailAddressText = {
            obj: null,
            create: () => {
                emailAddressText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phEmail')
                });
                emailAddressText.obj.appendTo(emailAddressRef.value);
            },
            refresh: () => {
                if (emailAddressText.obj) {
                    emailAddressText.obj.value = state.emailAddress;
                }
            }
        };

        const customerListLookup = {
            obj: null,
            create: () => {
                if (state.customerListLookupData && Array.isArray(state.customerListLookupData)) {
                    customerListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.customerListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selCustomer'),
                        change: (e) => {
                            state.customerId = e.value;
                        }
                    });
                    customerListLookup.obj.appendTo(customerIdRef.value);
                } else {
                    console.error('Customer list lookup data is not available or invalid.');
                }
            },
            refresh: () => {
                if (customerListLookup.obj) {
                    customerListLookup.obj.value = state.customerId;
                }
            }
        };

        Vue.watch(
            () => state.name,
            (newVal, oldVal) => {
                state.errors.name = '';
                nameText.refresh();
            }
        );

        Vue.watch(
            () => state.jobTitle,
            (newVal, oldVal) => {
                state.errors.jobTitle = '';
                jobTitleText.refresh();
            }
        );

        Vue.watch(
            () => state.phoneNumber,
            (newVal, oldVal) => {
                state.errors.phoneNumber = '';
                phoneNumberText.refresh();
            }
        );

        Vue.watch(
            () => state.emailAddress,
            (newVal, oldVal) => {
                state.errors.emailAddress = '';
                emailAddressText.refresh();
            }
        );

        Vue.watch(
            () => state.customerId,
            (newVal, oldVal) => {
                state.errors.customerId = '';
                customerListLookup.refresh();
            }
        );

        const handler = {
            handleSubmit: async function () {
                try {
                    state.isSubmitting = true;
                    await new Promise(resolve => setTimeout(resolve, 300));

                    if (!validateForm()) {
                        return;
                    }

                    const response = state.id === ''
                        ? await services.createMainData(state.name, state.jobTitle, state.phoneNumber, state.emailAddress, state.description, state.customerId, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.name, state.jobTitle, state.phoneNumber, state.emailAddress, state.description, state.customerId, StorageManager.getUserId());

                    if (response.data.code === 200) {
                        await methods.populateMainData();
                        mainGrid.refresh();

                        if (!state.deleteMode) {
                            state.mainTitle = __t('titleEdit');
                            state.id = response?.data?.content?.data.id ?? '';
                            state.number = response?.data?.content?.data.number ?? '';
                            state.name = response?.data?.content?.data.name ?? '';
                            state.jobTitle = response?.data?.content?.data.jobTitle ?? '';
                            state.phoneNumber = response?.data?.content?.data.phoneNumber ?? '';
                            state.emailAddress = response?.data?.content?.data.emailAddress ?? '';
                            state.description = response?.data?.content?.data.description ?? '';
                            state.customerId = response?.data?.content?.data.customerId ?? '';

                            Swal.fire({
                                icon: 'success',
                                title: state.deleteMode ? __t('swDeleteSuccess') : __t('swSaveSuccess'),
                                text: __t('swFormClosed'),
                                timer: 2000,
                                showConfirmButton: false
                            });
                            setTimeout(() => {
                                mainModal.obj.hide();
                            }, 2000);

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
                        text: error.response?.data?.message ?? __t('swTryAgainText'),
                        confirmButtonText: __t('swOk')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            }
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['CustomerContacts']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                await methods.populateCustomerListLookupData();
                customerListLookup.create();
                nameText.create();
                numberText.create();
                jobTitleText.create();
                phoneNumberText.create();
                emailAddressText.create();

                mainModal.create();
                mainModalRef.value?.addEventListener('hidden.bs.modal', () => {
                    resetFormState();
                });

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        Vue.onUnmounted(() => {
            mainModalRef.value?.removeEventListener('hidden.bs.modal', resetFormState);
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
                        columns: ['customerName']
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
                        { field: 'number', headerText: __t('colNumber'), width: 150, minWidth: 150 },
                        { field: 'name', headerText: __t('colName'), width: 200, minWidth: 200 },
                        { field: 'customerName', headerText: __t('colCustomer'), width: 150, minWidth: 150 },
                        { field: 'jobTitle', headerText: __t('colJobTitle'), width: 150, minWidth: 150 },
                        { field: 'phoneNumber', headerText: __t('colPhone'), width: 150, minWidth: 150 },
                        { field: 'emailAddress', headerText: __t('colEmail'), width: 150, minWidth: 150 },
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
                        mainGrid.obj.autoFitColumns(['name', 'customerName', 'jobTitle', 'phoneNumber', 'emailAddress', 'createdAtUtc']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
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
                    toolbarClick: async (args) => {
                        if (args.item.id === 'MainGrid_excelexport') {
                            mainGrid.obj.excelExport();
                        }

                        if (args.item.id === 'AddCustom') {
                            state.deleteMode = false;
                            state.mainTitle = __t('titleAdd');
                            resetFormState();
                            mainModal.obj.show();
                        }

                        if (args.item.id === 'EditCustom') {
                            state.deleteMode = false;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = __t('titleEdit');
                                state.id = selectedRecord.id ?? '';
                                state.number = selectedRecord.number ?? '';
                                state.name = selectedRecord.name ?? '';
                                state.jobTitle = selectedRecord.jobTitle ?? '';
                                state.phoneNumber = selectedRecord.phoneNumber ?? '';
                                state.emailAddress = selectedRecord.emailAddress ?? '';
                                state.description = selectedRecord.description ?? '';
                                state.customerId = selectedRecord.customerId ?? '';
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
                                state.name = selectedRecord.name ?? '';
                                state.jobTitle = selectedRecord.jobTitle ?? '';
                                state.phoneNumber = selectedRecord.phoneNumber ?? '';
                                state.emailAddress = selectedRecord.emailAddress ?? '';
                                state.description = selectedRecord.description ?? '';
                                state.customerId = selectedRecord.customerId ?? '';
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

        return {
            mainGridRef,
            mainModalRef,
            nameRef,
            numberRef,
            jobTitleRef,
            phoneNumberRef,
            emailAddressRef,
            customerIdRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');