const __t = (() => {
    const D = {
        az: {
            phFirstName: 'Ad daxil edin',
            phLastName: 'Soyad daxil edin',
            phEmail: 'E-poçt daxil edin',
            vFirstName: 'Ad tələb olunur.',
            vLastName: 'Soyad tələb olunur.',
            vEmail: 'E-poçt tələb olunur.',
            vEmailValid: 'Düzgün e-poçt ünvanı daxil edin.',
            vPassword: 'Parol tələb olunur.',
            vConfirmPassword: 'Parolun təsdiqi tələb olunur.',
            vPasswordMatch: 'Parol və təsdiq parolu uyğun olmalıdır.',
            vNewPassword: 'Yeni parol tələb olunur.',
            vNewPasswordLen: 'Yeni parol ən azı 6 simvol olmalıdır.',
            colFirstName: 'Ad',
            colLastName: 'Soyad',
            colEmail: 'E-poçt',
            colEmailConfirmed: 'E-poçt təsdiqlənib',
            colIsBlocked: 'Bloklanıb',
            colIsDeleted: 'Silinib',
            colCreatedAt: 'Yaradılma tarixi',
            colRole: 'Rol',
            colAccessGranted: 'Giriş verilib',
            tbAdd: 'Əlavə et',
            tbEdit: 'Redaktə et',
            tbDelete: 'Sil',
            tbChangePassword: 'Parolu dəyişdir',
            tbChangeRole: 'Rolu dəyişdir',
            titleAdd: 'İstifadəçi əlavə et',
            titleEdit: 'İstifadəçini redaktə et',
            titleDelete: 'İstifadəçi silinsin?',
            titleChangePassword: 'Parolu dəyişdir',
            titleChangeRoles: 'Rolları dəyişdir',
            swDeleteSuccess: 'Uğurla silindi',
            swSaveSuccess: 'Uğurla saxlanıldı',
            swFormClosed: 'Form bağlanacaq...',
            swDeleteFailed: 'Silinmə uğursuz oldu',
            swSaveFailed: 'Saxlanma uğursuz oldu',
            swCheckData: 'Məlumatlarınızı yoxlayın.',
            swTryAgain: 'Yenidən cəhd edin',
            swErrorOccurred: 'Xəta baş verdi',
            swTryAgainText: 'Yenidən cəhd edin.',
            swOk: 'OK',
            swPasswordUpdated: 'Parol yeniləndi.'
        },
        en: {
            phFirstName: 'Enter First Name',
            phLastName: 'Enter Last Name',
            phEmail: 'Enter Email',
            vFirstName: 'First Name is required.',
            vLastName: 'Last Name is required.',
            vEmail: 'Email is required.',
            vEmailValid: 'Please enter a valid email address.',
            vPassword: 'Password is required.',
            vConfirmPassword: 'Confirm Password is required.',
            vPasswordMatch: 'Password and Confirm Password must match.',
            vNewPassword: 'New Password is required.',
            vNewPasswordLen: 'New Password must be at least 6 characters.',
            colFirstName: 'First Name',
            colLastName: 'Last Name',
            colEmail: 'Email',
            colEmailConfirmed: 'Email Confirmed',
            colIsBlocked: 'Is Blocked',
            colIsDeleted: 'Is Deleted',
            colCreatedAt: 'Created At',
            colRole: 'Role',
            colAccessGranted: 'Access Granted',
            tbAdd: 'Add',
            tbEdit: 'Edit',
            tbDelete: 'Delete',
            tbChangePassword: 'Change Password',
            tbChangeRole: 'Change Role',
            titleAdd: 'Add User',
            titleEdit: 'Edit User',
            titleDelete: 'Delete User?',
            titleChangePassword: 'Change Password',
            titleChangeRoles: 'Change Roles',
            swDeleteSuccess: 'Delete Successful',
            swSaveSuccess: 'Save Successful',
            swFormClosed: 'Form will be closed...',
            swDeleteFailed: 'Delete Failed',
            swSaveFailed: 'Save Failed',
            swCheckData: 'Please check your data.',
            swTryAgain: 'Try Again',
            swErrorOccurred: 'An Error Occurred',
            swTryAgainText: 'Please try again.',
            swOk: 'OK',
            swPasswordUpdated: 'Password has been updated.'
        },
        ru: {
            phFirstName: 'Введите имя',
            phLastName: 'Введите фамилию',
            phEmail: 'Введите эл. почту',
            vFirstName: 'Имя обязательно.',
            vLastName: 'Фамилия обязательна.',
            vEmail: 'Эл. почта обязательна.',
            vEmailValid: 'Введите корректный адрес эл. почты.',
            vPassword: 'Пароль обязателен.',
            vConfirmPassword: 'Подтверждение пароля обязательно.',
            vPasswordMatch: 'Пароль и подтверждение должны совпадать.',
            vNewPassword: 'Новый пароль обязателен.',
            vNewPasswordLen: 'Новый пароль должен содержать не менее 6 символов.',
            colFirstName: 'Имя',
            colLastName: 'Фамилия',
            colEmail: 'Эл. почта',
            colEmailConfirmed: 'Эл. почта подтверждена',
            colIsBlocked: 'Заблокирован',
            colIsDeleted: 'Удалён',
            colCreatedAt: 'Дата создания',
            colRole: 'Роль',
            colAccessGranted: 'Доступ предоставлен',
            tbAdd: 'Добавить',
            tbEdit: 'Редактировать',
            tbDelete: 'Удалить',
            tbChangePassword: 'Изменить пароль',
            tbChangeRole: 'Изменить роль',
            titleAdd: 'Добавить пользователя',
            titleEdit: 'Редактировать пользователя',
            titleDelete: 'Удалить пользователя?',
            titleChangePassword: 'Изменить пароль',
            titleChangeRoles: 'Изменить роли',
            swDeleteSuccess: 'Успешно удалено',
            swSaveSuccess: 'Успешно сохранено',
            swFormClosed: 'Форма будет закрыта...',
            swDeleteFailed: 'Ошибка удаления',
            swSaveFailed: 'Ошибка сохранения',
            swCheckData: 'Проверьте ваши данные.',
            swTryAgain: 'Повторить',
            swErrorOccurred: 'Произошла ошибка',
            swTryAgainText: 'Пожалуйста, повторите попытку.',
            swOk: 'OK',
            swPasswordUpdated: 'Пароль обновлён.'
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
            secondaryData: [],
            deleteMode: false,
            mainTitle: null,
            changePasswordTitle: null,
            changeRoleTitle: null,
            id: '',
            firstName: '',
            lastName: '',
            email: '',
            emailConfirmed: false,
            isBlocked: false,
            isDeleted: false,
            password: '',
            confirmPassword: '',
            newPassword: '',
            userId: '',
            errors: {
                firstName: '',
                lastName: '',
                email: '',
                password: '',
                confirmPassword: '',
                newPassword: '',
            },
            isSubmitting: false,
            isChangePasswordSubmitting: false,
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const changePasswordModalRef = Vue.ref(null);
        const changeRoleModalRef = Vue.ref(null);
        const secondaryGridRef = Vue.ref(null);
        const firstNameRef = Vue.ref(null);
        const lastNameRef = Vue.ref(null);
        const emailRef = Vue.ref(null);

        const firstNameText = {
            obj: null,
            create: () => {
                firstNameText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phFirstName'),
                });
                firstNameText.obj.appendTo(firstNameRef.value);
            },
            refresh: () => {
                if (firstNameText.obj) {
                    firstNameText.obj.value = state.firstName;
                }
            }
        };

        const lastNameText = {
            obj: null,
            create: () => {
                lastNameText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phLastName'),
                });
                lastNameText.obj.appendTo(lastNameRef.value);
            },
            refresh: () => {
                if (lastNameText.obj) {
                    lastNameText.obj.value = state.lastName;
                }
            }
        };

        const emailText = {
            obj: null,
            create: () => {
                emailText.obj = new ej.inputs.TextBox({
                    placeholder: __t('phEmail'),
                });
                emailText.obj.appendTo(emailRef.value);
            },
            refresh: () => {
                if (emailText.obj) {
                    emailText.obj.value = state.email;
                }
            }
        };

        Vue.watch(
            () => state.firstName,
            (newVal, oldVal) => {
                state.errors.firstName = '';
                firstNameText.refresh();
            }
        );

        Vue.watch(
            () => state.lastName,
            (newVal, oldVal) => {
                state.errors.lastName = '';
                lastNameText.refresh();
            }
        );

        Vue.watch(
            () => state.email,
            (newVal, oldVal) => {
                state.errors.email = '';
                emailText.refresh();
            }
        );

        const validateForm = function () {
            state.errors.firstName = '';
            state.errors.lastName = '';
            state.errors.email = '';
            state.errors.password = '';
            state.errors.confirmPassword = '';

            let isValid = true;

            if (!state.firstName) {
                state.errors.firstName = __t('vFirstName');
                isValid = false;
            }
            if (!state.lastName) {
                state.errors.lastName = __t('vLastName');
                isValid = false;
            }
            if (!state.email) {
                state.errors.email = __t('vEmail');
                isValid = false;
            } else if (!/\S+@\S+\.\S+/.test(state.email)) {
                state.errors.email = __t('vEmailValid');
                isValid = false;
            }
            if (state.id === '') {
                if (!state.password) {
                    state.errors.password = __t('vPassword');
                    isValid = false;
                }
                if (!state.confirmPassword) {
                    state.errors.confirmPassword = __t('vConfirmPassword');
                    isValid = false;
                }
                if (state.password && state.confirmPassword && state.password !== state.confirmPassword) {
                    state.errors.confirmPassword = __t('vPasswordMatch');
                    isValid = false;
                }
            }

            return isValid;
        };

        const validateChangePasswordForm = function () {
            state.errors.newPassword = '';

            let isValid = true;

            if (!state.newPassword) {
                state.errors.newPassword = __t('vNewPassword');
                isValid = false;
            } else if (state.newPassword.length < 6) {
                state.errors.newPassword = __t('vNewPasswordLen');
                isValid = false;
            }

            return isValid;
        };

        const resetFormState = () => {
            state.id = '';
            state.firstName = '';
            state.lastName = '';
            state.email = '';
            state.emailConfirmed = false;
            state.isBlocked = false;
            state.isDeleted = false;
            state.password = '';
            state.confirmPassword = '';
            state.errors = {
                firstName: '',
                lastName: '',
                email: '',
                password: '',
                confirmPassword: '',
            };
        };

        const resetChangePasswordFormState = () => {
            state.newPassword = '';
            state.errors = {
                newPassword: '',
            };
        };

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/Security/GetUserList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (firstName, lastName, email, emailConfirmed, isBlocked, isDeleted, password, confirmPassword, createdById) => {
                try {
                    const response = await AxiosManager.post('/Security/CreateUser', {
                        firstName, lastName, email, emailConfirmed, isBlocked, isDeleted, password, confirmPassword, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (userId, firstName, lastName, emailConfirmed, isBlocked, isDeleted, updatedById) => {
                try {
                    const response = await AxiosManager.post('/Security/UpdateUser', {
                        userId, firstName, lastName, emailConfirmed, isBlocked, isDeleted, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (userId, deletedById) => {
                try {
                    const response = await AxiosManager.post('/Security/DeleteUser', {
                        userId, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updatePasswordData: async (userId, newPassword) => {
                try {
                    const response = await AxiosManager.post('/Security/UpdatePasswordUser', {
                        userId, newPassword
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getRolesData: async () => {
                try {
                    const response = await AxiosManager.get('/Security/GetRoleList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getUserRolesData: async (userId) => {
                try {
                    if (!userId || userId.trim() === "") {
                        return null;
                    }
                    const response = await AxiosManager.post('/Security/GetUserRoles', { userId });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateUserRoleData: async (userId, roleName, accessGranted) => {
                try {
                    const response = await AxiosManager.post('/Security/UpdateUserRole', { userId, roleName, accessGranted });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
        };

        const methods = {
            populateMainData: async () => {
                try {
                    const response = await services.getMainData();
                    state.mainData = response?.data?.content?.data.map(item => ({
                        ...item,
                        createdAt: new Date(item.createdAt)
                    }));
                } catch (error) {
                    console.error("Error populating main data:", error);
                    state.mainData = [];
                }
            },
            populateSecondaryData: async (userId) => {
                try {
                    const rolesResponse = await services.getRolesData();
                    const roles = rolesResponse?.data?.content?.data ?? [];
                    const userRolesResponse = await services.getUserRolesData(userId);
                    const userRoles = userRolesResponse?.data?.content?.data ?? [];
                    const result = roles.length === 0
                        ? []
                        : roles.map(role => ({
                            roleName: role.name,
                            accessGranted: userRoles.includes(role.name)
                        }));

                    state.secondaryData = result;
                } catch (error) {
                    console.error("Error populating secondary data:", error);
                    state.secondaryData = [];
                }
            },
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
                        ? await services.createMainData(state.firstName, state.lastName, state.email, state.emailConfirmed, state.isBlocked, state.isDeleted, state.password, state.confirmPassword, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.firstName, state.lastName, state.emailConfirmed, state.isBlocked, state.isDeleted, StorageManager.getUserId());

                    if (response.data.code === 200) {
                        await methods.populateMainData();
                        mainGrid.refresh();

                        if (!state.deleteMode) {
                            state.mainTitle = state.id === '' ? __t('titleAdd') : __t('titleEdit');
                            state.id = response?.data?.content?.data.userId ?? '';
                            state.firstName = response?.data?.content?.data.firstName ?? '';
                            state.lastName = response?.data?.content?.data.lastName ?? '';
                            state.email = response?.data?.content?.data.email ?? '';
                            state.emailConfirmed = response?.data?.content?.data.emailConfirmed ?? false;
                            state.isBlocked = response?.data?.content?.data.isBlocked ?? false;
                            state.isDeleted = response?.data?.content?.data.isDeleted ?? false;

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
            },
            handleChangePassword: async function () {
                try {
                    state.isChangePasswordSubmitting = true;
                    await new Promise(resolve => setTimeout(resolve, 300));

                    if (!validateChangePasswordForm()) {
                        return;
                    }

                    const response = await services.updatePasswordData(state.userId, state.newPassword);

                    if (response.data.code === 200) {
                        Swal.fire({
                            icon: 'success',
                            title: __t('swSaveSuccess'),
                            text: __t('swPasswordUpdated'),
                            timer: 2000,
                            showConfirmButton: false
                        });
                        setTimeout(() => {
                            changePasswordModal.obj.hide();
                            resetChangePasswordFormState();
                        }, 2000);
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
                        text: error.response?.data?.message ?? __t('swTryAgainText'),
                        confirmButtonText: __t('swOk')
                    });
                } finally {
                    state.isChangePasswordSubmitting = false;
                }
            }
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['Users']);
                await SecurityManager.validateToken();

                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                await secondaryGrid.create(state.secondaryData);

                firstNameText.create();
                lastNameText.create();
                emailText.create();

                mainModal.create();
                changePasswordModal.create();
                changeRoleModal.create();

                mainModalRef.value?.addEventListener('hidden.bs.modal', () => {
                    resetFormState();
                });
                changePasswordModalRef.value?.addEventListener('hidden.bs.modal', () => {
                    resetChangePasswordFormState();
                });

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        Vue.onUnmounted(() => {
            mainModalRef.value?.removeEventListener('hidden.bs.modal', resetFormState);
            changePasswordModalRef.value?.removeEventListener('hidden.bs.modal', resetChangePasswordFormState);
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
                    sortSettings: { columns: [{ field: 'createdAt', direction: 'Descending' }] },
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
                        { field: 'firstName', headerText: __t('colFirstName'), width: 150, minWidth: 150 },
                        { field: 'lastName', headerText: __t('colLastName'), width: 150, minWidth: 150 },
                        { field: 'email', headerText: __t('colEmail'), width: 150, minWidth: 150 },
                        { field: 'emailConfirmed', headerText: __t('colEmailConfirmed'), textAlign: 'Center', width: 150, minWidth: 150, type: 'boolean', displayAsCheckBox: true },
                        { field: 'isBlocked', headerText: __t('colIsBlocked'), textAlign: 'Center', width: 150, minWidth: 150, type: 'boolean', displayAsCheckBox: true },
                        { field: 'isDeleted', headerText: __t('colIsDeleted'), textAlign: 'Center', width: 150, minWidth: 150, type: 'boolean', displayAsCheckBox: true },
                        { field: 'createdAt', headerText: __t('colCreatedAt'), width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                        { text: __t('tbAdd'), tooltipText: __t('tbAdd'), prefixIcon: 'e-add', id: 'AddCustom' },
                        { text: __t('tbEdit'), tooltipText: __t('tbEdit'), prefixIcon: 'e-edit', id: 'EditCustom' },
                        { text: __t('tbDelete'), tooltipText: __t('tbDelete'), prefixIcon: 'e-delete', id: 'DeleteCustom' },
                        { type: 'Separator' },
                        { text: __t('tbChangePassword'), tooltipText: __t('tbChangePassword'), id: 'ChangePasswordCustom' },
                        { text: __t('tbChangeRole'), tooltipText: __t('tbChangeRole'), id: 'ChangeRoleCustom' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'ChangePasswordCustom', 'ChangeRoleCustom'], false);
                        mainGrid.obj.autoFitColumns(['firstName', 'lastName', 'email', 'emailConfirmed', 'isBlocked', 'isDeleted', 'createdAt']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'ChangePasswordCustom', 'ChangeRoleCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'ChangePasswordCustom', 'ChangeRoleCustom'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length == 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'ChangePasswordCustom', 'ChangeRoleCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom', 'ChangePasswordCustom', 'ChangeRoleCustom'], false);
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
                                state.firstName = selectedRecord.firstName ?? '';
                                state.lastName = selectedRecord.lastName ?? '';
                                state.email = selectedRecord.email ?? '';
                                state.emailConfirmed = selectedRecord.emailConfirmed ?? false;
                                state.isBlocked = selectedRecord.isBlocked ?? false;
                                state.isDeleted = selectedRecord.isDeleted ?? false;
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'DeleteCustom') {
                            state.deleteMode = true;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = __t('titleDelete');
                                state.id = selectedRecord.id ?? '';
                                state.firstName = selectedRecord.firstName ?? '';
                                state.lastName = selectedRecord.lastName ?? '';
                                state.email = selectedRecord.email ?? '';
                                state.emailConfirmed = selectedRecord.emailConfirmed ?? false;
                                state.isBlocked = selectedRecord.isBlocked ?? false;
                                state.isDeleted = selectedRecord.isDeleted ?? false;
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'ChangePasswordCustom') {
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.changePasswordTitle = __t('titleChangePassword');
                                state.userId = selectedRecord.id ?? '';
                                changePasswordModal.obj.show();
                            }
                        }

                        if (args.item.id === 'ChangeRoleCustom') {
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.changeRoleTitle = __t('titleChangeRoles');
                                state.userId = selectedRecord.id ?? '';
                                await methods.populateSecondaryData(state.userId);
                                secondaryGrid.refresh();
                                changeRoleModal.obj.show();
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
                    editSettings: { allowEditing: true, allowAdding: false, allowDeleting: false, showDeleteConfirmDialog: true, mode: 'Normal', allowEditOnDblClick: true },
                    allowFiltering: false,
                    allowSorting: true,
                    allowSelection: true,
                    allowGrouping: false,
                    allowTextWrap: true,
                    allowResizing: true,
                    allowPaging: false,
                    allowExcelExport: true,
                    filterSettings: { type: 'CheckBox' },
                    sortSettings: { columns: [{ field: 'roleName', direction: 'Descending' }] },
                    pageSettings: { currentPage: 1, pageSize: 50, pageSizes: ["10", "20", "50", "100", "200", "All"] },
                    selectionSettings: { persistSelection: true, type: 'Single' },
                    autoFit: true,
                    showColumnMenu: false,
                    gridLines: 'Horizontal',
                    columns: [
                        { type: 'checkbox', width: 60 },
                        {
                            field: 'id', isPrimaryKey: true, headerText: 'Id', visible: false
                        },
                        { field: 'roleName', headerText: __t('colRole'), allowEditing: false, width: 200, minWidth: 200 },
                        { field: 'accessGranted', headerText: __t('colAccessGranted'), textAlign: 'Center', width: 150, minWidth: 150, editType: 'booleanedit', displayAsCheckBox: true, type: 'boolean', allowEditing: true },
                    ],
                    toolbar: [
                        'ExcelExport',
                        { type: 'Separator' },
                        'Edit', 'Update', 'Cancel',
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        secondaryGrid.obj.autoFitColumns(['roleName', 'accessGranted']);
                    },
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
                        if (args.requestType === 'save' && args.action === 'edit') {
                            try {
                                const roleName = args?.data?.roleName;
                                const accessGranted = args?.data?.accessGranted;
                                const response = await services.updateUserRoleData(state.userId, roleName, accessGranted);

                                if (response.data.code === 200) {
                                    await methods.populateSecondaryData(state.userId);
                                    secondaryGrid.refresh();
                                    secondaryGrid.obj.clearSelection();
                                    Swal.fire({
                                        icon: 'success',
                                        title: __t('swSaveSuccess'),
                                        timer: 1000,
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
                                    text: error.response?.data?.message ?? __t('swTryAgainText'),
                                    confirmButtonText: __t('swOk')
                                });
                            }
                        }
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

        const changePasswordModal = {
            obj: null,
            create: () => {
                changePasswordModal.obj = new bootstrap.Modal(changePasswordModalRef.value, {
                    backdrop: 'static',
                    keyboard: false
                });
            }
        };

        const changeRoleModal = {
            obj: null,
            create: () => {
                changeRoleModal.obj = new bootstrap.Modal(changeRoleModalRef.value, {
                    backdrop: 'static',
                    keyboard: false
                });
            }
        };

        return {
            mainGridRef,
            mainModalRef,
            changePasswordModalRef,
            changeRoleModalRef,
            secondaryGridRef,
            firstNameRef,
            lastNameRef,
            emailRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');