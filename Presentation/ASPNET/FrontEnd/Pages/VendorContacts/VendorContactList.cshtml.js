const __t = (() => {
    const D = {
        az: {
            phEnterName: 'Ad daxil edin',
            phEnterJobTitle: 'Vəzifə daxil edin',
            phEnterPhone: 'Telefon nömrəsi daxil edin',
            phEnterEmail: 'E-poçt ünvanı daxil edin',
            selVendor: 'Təchizatçı seçin',
            vName: 'Ad tələb olunur.',
            vJobTitle: 'Vəzifə tələb olunur.',
            vPhone: 'Telefon nömrəsi tələb olunur.',
            vEmail: 'E-poçt ünvanı tələb olunur.',
            vVendor: 'Təchizatçı tələb olunur.',
            titleAdd: 'Təchizatçı əlaqəsi əlavə et',
            titleEdit: 'Təchizatçı əlaqəsini redaktə et',
            titleDelete: 'Təchizatçı əlaqəsini sil?',
            colNumber: 'Nömrə',
            colName: 'Ad',
            colVendor: 'Təchizatçı',
            colJobTitle: 'Vəzifə',
            colPhone: 'Telefon',
            colEmail: 'E-poçt',
            colCreatedAt: 'Yaradılma tarixi (UTC)',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            saveSuccess: 'Uğurla saxlanıldı',
            deleteSuccess: 'Uğurla silindi',
            formClosed: 'Form bağlanacaq...',
            saveFailed: 'Saxlama uğursuz oldu',
            deleteFailed: 'Silmə uğursuz oldu',
            checkData: 'Məlumatlarınızı yoxlayın.',
            tryAgain: 'Yenidən cəhd et',
            errorOccurred: 'Xəta baş verdi',
            tryAgainText: 'Zəhmət olmasa yenidən cəhd edin.',
            ok: 'OK'
        },
        en: {
            phEnterName: 'Enter Name',
            phEnterJobTitle: 'Enter Job Title',
            phEnterPhone: 'Enter Phone Number',
            phEnterEmail: 'Enter Email Address',
            selVendor: 'Select a Vendor',
            vName: 'Name is required.',
            vJobTitle: 'Job Title is required.',
            vPhone: 'Phone number is required.',
            vEmail: 'Email address is required.',
            vVendor: 'Vendor is required.',
            titleAdd: 'Add Vendor Contact',
            titleEdit: 'Edit Vendor Contact',
            titleDelete: 'Delete Vendor Contact?',
            colNumber: 'Number',
            colName: 'Name',
            colVendor: 'Vendor',
            colJobTitle: 'Job Title',
            colPhone: 'Phone',
            colEmail: 'Email',
            colCreatedAt: 'Created At UTC',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            saveSuccess: 'Save Successful',
            deleteSuccess: 'Delete Successful',
            formClosed: 'Form will be closed...',
            saveFailed: 'Save Failed',
            deleteFailed: 'Delete Failed',
            checkData: 'Please check your data.',
            tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred',
            tryAgainText: 'Please try again.',
            ok: 'OK'
        },
        ru: {
            phEnterName: 'Введите имя',
            phEnterJobTitle: 'Введите должность',
            phEnterPhone: 'Введите номер телефона',
            phEnterEmail: 'Введите адрес эл. почты',
            selVendor: 'Выберите поставщика',
            vName: 'Имя обязательно.',
            vJobTitle: 'Должность обязательна.',
            vPhone: 'Номер телефона обязателен.',
            vEmail: 'Адрес эл. почты обязателен.',
            vVendor: 'Поставщик обязателен.',
            titleAdd: 'Добавить контакт поставщика',
            titleEdit: 'Редактировать контакт поставщика',
            titleDelete: 'Удалить контакт поставщика?',
            colNumber: 'Номер',
            colName: 'Имя',
            colVendor: 'Поставщик',
            colJobTitle: 'Должность',
            colPhone: 'Телефон',
            colEmail: 'Эл. почта',
            colCreatedAt: 'Создано (UTC)',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            saveSuccess: 'Успешно сохранено',
            deleteSuccess: 'Успешно удалено',
            formClosed: 'Форма будет закрыта...',
            saveFailed: 'Сохранение не удалось',
            deleteFailed: 'Удаление не удалось',
            checkData: 'Пожалуйста, проверьте данные.',
            tryAgain: 'Попробовать снова',
            errorOccurred: 'Произошла ошибка',
            tryAgainText: 'Пожалуйста, попробуйте снова.',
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
            vendorListLookupData: [],
            mainTitle: null,
            id: '',
            name: '',
            jobTitle: '',
            phoneNumber: '',
            emailAddress: '',
            description: '',
            vendorId: null,
            errors: {
                name: '',
                jobTitle: '',
                phoneNumber: '',
                emailAddress: '',
                vendorId: ''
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
        const vendorIdRef = Vue.ref(null);

        const validateForm = function () {
            state.errors.name = '';
            state.errors.jobTitle = '';
            state.errors.phoneNumber = '';
            state.errors.emailAddress = '';
            state.errors.vendorId = '';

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
            if (!state.vendorId) {
                state.errors.vendorId = __t('vVendor');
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
            state.vendorId = null;
            state.errors = {
                name: '',
                jobTitle: '',
                phoneNumber: '',
                emailAddress: '',
                vendorId: ''
            };
        };

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/VendorContact/GetVendorContactList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (name, jobTitle, phoneNumber, emailAddress, description, vendorId, createdById) => {
                try {
                    const response = await AxiosManager.post('/VendorContact/CreateVendorContact', {
                        name, jobTitle, phoneNumber, emailAddress, description, vendorId, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, name, jobTitle, phoneNumber, emailAddress, description, vendorId, updatedById) => {
                try {
                    const response = await AxiosManager.post('/VendorContact/UpdateVendorContact', {
                        id, name, jobTitle, phoneNumber, emailAddress, description, vendorId, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/VendorContact/DeleteVendorContact', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getVendorListLookupData: async () => {
                try {
                    const response = await AxiosManager.get('/Vendor/GetVendorList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            }
        };

        const methods = {
            populateVendorListLookupData: async () => {
                const response = await services.getVendorListLookupData();
                state.vendorListLookupData = response?.data?.content?.data;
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
                    placeholder: __t('phEnterName')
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
                    placeholder: __t('phEnterJobTitle')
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
                    placeholder: __t('phEnterPhone')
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
                    placeholder: __t('phEnterEmail')
                });
                emailAddressText.obj.appendTo(emailAddressRef.value);
            },
            refresh: () => {
                if (emailAddressText.obj) {
                    emailAddressText.obj.value = state.emailAddress;
                }
            }
        };

        const vendorListLookup = {
            obj: null,
            create: () => {
                if (state.vendorListLookupData && Array.isArray(state.vendorListLookupData)) {
                    vendorListLookup.obj = new ej.dropdowns.DropDownList({
                        dataSource: state.vendorListLookupData,
                        fields: { value: 'id', text: 'name' },
                        placeholder: __t('selVendor'),
                        change: (e) => {
                            state.vendorId = e.value;
                        }
                    });
                    vendorListLookup.obj.appendTo(vendorIdRef.value);
                } else {
                    console.error('Vendor list lookup data is not available or invalid.');
                }
            },
            refresh: () => {
                if (vendorListLookup.obj) {
                    vendorListLookup.obj.value = state.vendorId;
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
            () => state.vendorId,
            (newVal, oldVal) => {
                state.errors.vendorId = '';
                vendorListLookup.refresh();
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
                        ? await services.createMainData(state.name, state.jobTitle, state.phoneNumber, state.emailAddress, state.description, state.vendorId, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.name, state.jobTitle, state.phoneNumber, state.emailAddress, state.description, state.vendorId, StorageManager.getUserId());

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
                            state.vendorId = response?.data?.content?.data.vendorId ?? '';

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
                                icon: 'success',
                                title: __t('deleteSuccess'),
                                text: __t('formClosed'),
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
                        text: error.response?.data?.message ?? __t('tryAgainText'),
                        confirmButtonText: __t('ok')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            }
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['VendorContacts']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                await methods.populateVendorListLookupData();
                vendorListLookup.create();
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
                        columns: ['vendorName']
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
                        { field: 'vendorName', headerText: __t('colVendor'), width: 150, minWidth: 150 },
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
                        mainGrid.obj.autoFitColumns(['name', 'vendorName', 'jobTitle', 'phoneNumber', 'emailAddress', 'createdAtUtc']);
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
                                state.vendorId = selectedRecord.vendorId ?? '';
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
                                state.vendorId = selectedRecord.vendorId ?? '';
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
            vendorIdRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');