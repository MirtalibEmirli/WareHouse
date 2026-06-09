const __t = (() => {
    const D = {
        az: {
            titleEdit: 'Profili redaktə et',
            titleChangePassword: 'Parolu dəyiş',
            titleChangeAvatar: 'Avatarı dəyiş',
            colId: 'Id',
            colFirstName: 'Ad',
            colLastName: 'Soyad',
            colCompanyName: 'Şirkət adı',
            tbEdit: 'Redaktə et',
            tbChangePassword: 'Parolu dəyiş',
            tbChangeAvatar: 'Avatarı dəyiş',
            vFirstName: 'Ad tələb olunur.',
            vLastName: 'Soyad tələb olunur.',
            vOldPassword: 'Köhnə parol tələb olunur.',
            vOldPasswordLen: 'Köhnə parol ən azı 6 simvol olmalıdır.',
            vNewPassword: 'Yeni parol tələb olunur.',
            vNewPasswordLen: 'Yeni parol ən azı 6 simvol olmalıdır.',
            vConfirmNewPassword: 'Yeni parolun təsdiqi tələb olunur.',
            vConfirmNewPasswordLen: 'Yeni parolun təsdiqi ən azı 6 simvol olmalıdır.',
            saveSuccess: 'Uğurla saxlanıldı',
            formClosed: 'Form bağlanacaq...',
            saveFailed: 'Saxlama uğursuz oldu',
            checkData: 'Məlumatlarınızı yoxlayın.',
            tryAgain: 'Yenidən cəhd edin',
            errorOccurred: 'Xəta baş verdi',
            tryAgainPlain: 'Yenidən cəhd edin.',
            ok: 'OK',
            uploadSuccess: 'Yükləmə uğurlu oldu',
            pageRefreshed: 'Səhifə yenilənəcək...',
            uploadFailed: 'Yükləmə uğursuz oldu',
            uploadError: 'Yükləmə zamanı xəta baş verdi.',
            unexpectedError: 'Gözlənilməz xəta baş verdi.',
            dropMessage: 'Yükləmək üçün şəkli bura sürükləyib buraxın'
        },
        en: {
            titleEdit: 'Edit MyProfile',
            titleChangePassword: 'Change Password',
            titleChangeAvatar: 'Change Avatar',
            colId: 'Id',
            colFirstName: 'First Name',
            colLastName: 'Last Name',
            colCompanyName: 'Company Name',
            tbEdit: 'Edit',
            tbChangePassword: 'Change Password',
            tbChangeAvatar: 'Change Avatar',
            vFirstName: 'First Name is required.',
            vLastName: 'Last Name is required.',
            vOldPassword: 'Old Password is required.',
            vOldPasswordLen: 'Old Password must be at least 6 characters.',
            vNewPassword: 'New Password is required.',
            vNewPasswordLen: 'New Password must be at least 6 characters.',
            vConfirmNewPassword: 'Confirm New Password is required.',
            vConfirmNewPasswordLen: 'Confirm New Password must be at least 6 characters.',
            saveSuccess: 'Save Successful',
            formClosed: 'Form will be closed...',
            saveFailed: 'Save Failed',
            checkData: 'Please check your data.',
            tryAgain: 'Try Again',
            errorOccurred: 'An Error Occurred',
            tryAgainPlain: 'Please try again.',
            ok: 'OK',
            uploadSuccess: 'Upload Successful',
            pageRefreshed: 'Page will be refreshed...',
            uploadFailed: 'Upload Failed',
            uploadError: 'An error occurred during upload.',
            unexpectedError: 'An unexpected error occurred.',
            dropMessage: 'Drag and drop an image here to upload'
        },
        ru: {
            titleEdit: 'Редактировать профиль',
            titleChangePassword: 'Изменить пароль',
            titleChangeAvatar: 'Изменить аватар',
            colId: 'Id',
            colFirstName: 'Имя',
            colLastName: 'Фамилия',
            colCompanyName: 'Название компании',
            tbEdit: 'Редактировать',
            tbChangePassword: 'Изменить пароль',
            tbChangeAvatar: 'Изменить аватар',
            vFirstName: 'Имя обязательно.',
            vLastName: 'Фамилия обязательна.',
            vOldPassword: 'Старый пароль обязателен.',
            vOldPasswordLen: 'Старый пароль должен содержать не менее 6 символов.',
            vNewPassword: 'Новый пароль обязателен.',
            vNewPasswordLen: 'Новый пароль должен содержать не менее 6 символов.',
            vConfirmNewPassword: 'Подтверждение нового пароля обязательно.',
            vConfirmNewPasswordLen: 'Подтверждение нового пароля должно содержать не менее 6 символов.',
            saveSuccess: 'Успешно сохранено',
            formClosed: 'Форма будет закрыта...',
            saveFailed: 'Ошибка сохранения',
            checkData: 'Пожалуйста, проверьте ваши данные.',
            tryAgain: 'Попробовать снова',
            errorOccurred: 'Произошла ошибка',
            tryAgainPlain: 'Пожалуйста, попробуйте снова.',
            ok: 'OK',
            uploadSuccess: 'Загрузка успешна',
            pageRefreshed: 'Страница будет обновлена...',
            uploadFailed: 'Ошибка загрузки',
            uploadError: 'Произошла ошибка во время загрузки.',
            unexpectedError: 'Произошла непредвиденная ошибка.',
            dropMessage: 'Перетащите изображение сюда для загрузки'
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
            userId: '',
            firstName: '',
            lastName: '',
            companyName: '',
            oldPassword: '',
            newPassword: '',
            confirmNewPassword: '',
            mainTitle: __t('titleEdit'),
            changePasswordTitle: __t('titleChangePassword'),
            changeAvatarTitle: __t('titleChangeAvatar'),
            errors: {
                firstName: '',
                lastName: '',
                oldPassword: '',
                newPassword: '',
                confirmNewPassword: ''
            },
            isSubmitting: false
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const changePasswordModalRef = Vue.ref(null);
        const changeAvatarModalRef = Vue.ref(null);
        const firstNameRef = Vue.ref(null);
        const lastNameRef = Vue.ref(null);
        const companyNameRef = Vue.ref(null);
        const oldPasswordRef = Vue.ref(null);
        const newPasswordRef = Vue.ref(null);
        const confirmNewPasswordRef = Vue.ref(null);
        const imageUploadRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/Security/GetMyProfileList?userId=' + StorageManager.getUserId(), {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (userId, firstName, lastName, companyName) => {
                try {
                    const response = await AxiosManager.post('/Security/UpdateMyProfile', {
                        userId, firstName, lastName, companyName
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updatePasswordData: async (userId, oldPassword, newPassword, confirmNewPassword) => {
                try {
                    const response = await AxiosManager.post('/Security/UpdateMyProfilePassword', {
                        userId, oldPassword, newPassword, confirmNewPassword
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            uploadImage: async (file) => {
                const formData = new FormData();
                formData.append('file', file);
                try {
                    const response = await AxiosManager.post('/FileImage/UploadImage', formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateAvatarData: async (userId, avatar) => {
                try {
                    const response = await AxiosManager.post('/Security/UpdateMyProfileAvatar', {
                        userId, avatar
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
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
                    sortSettings: { columns: [{ field: 'firstName', direction: 'Descending' }] },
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
                        { field: 'firstName', headerText: __t('colFirstName'), width: 200, minWidth: 200 },
                        { field: 'lastName', headerText: __t('colLastName'), width: 200, minWidth: 200 },
                        { field: 'companyName', headerText: __t('colCompanyName'), width: 400, minWidth: 400 },
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                        { text: __t('tbEdit'), tooltipText: __t('tbEdit'), prefixIcon: 'e-edit', id: 'EditCustom' },
                        { type: 'Separator' },
                        { text: __t('tbChangePassword'), tooltipText: __t('tbChangePassword'), id: 'ChangePasswordCustom' },
                        { text: __t('tbChangeAvatar'), tooltipText: __t('tbChangeAvatar'), id: 'ChangeAvatarCustom' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'ChangePasswordCustom', 'ChangeAvatarCustom'], false);
                        mainGrid.obj.autoFitColumns(['firstName', 'lastName', 'companyName']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length === 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'ChangePasswordCustom', 'ChangeAvatarCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'ChangePasswordCustom', 'ChangeAvatarCustom'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length === 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'ChangePasswordCustom', 'ChangeAvatarCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'ChangePasswordCustom', 'ChangeAvatarCustom'], false);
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

                        if (args.item.id === 'EditCustom') {
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.userId = selectedRecord.id ?? '';
                                state.firstName = selectedRecord.firstName ?? '';
                                state.lastName = selectedRecord.lastName ?? '';
                                state.companyName = selectedRecord.companyName ?? '';
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'ChangePasswordCustom') {
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.userId = selectedRecord.id ?? '';
                                changePasswordModal.obj.show();
                            }
                        }

                        if (args.item.id === 'ChangeAvatarCustom') {
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.userId = selectedRecord.id ?? '';
                                changeAvatarModal.obj.show();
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

        const handler = {
            handleSubmit: async () => {
                state.isSubmitting = true;
                await new Promise(resolve => setTimeout(resolve, 200));

                state.errors.firstName = '';
                state.errors.lastName = '';
                let isValid = true;

                // Validasi firstName
                if (!state.firstName) {
                    state.errors.firstName = __t('vFirstName');
                    isValid = false;
                }

                // Validasi lastName
                if (!state.lastName) {
                    state.errors.lastName = __t('vLastName');
                    isValid = false;
                }

                if (!isValid) {
                    state.isSubmitting = false;
                    return;
                }

                try {
                    const response = await services.updateMainData(state.userId, state.firstName, state.lastName, state.companyName);
                    if (response.data.code === 200) {
                        await methods.populateMainData();
                        mainGrid.refresh();
                        Swal.fire({
                            icon: 'success',
                            title: __t('saveSuccess'),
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
                            title: __t('saveFailed'),
                            text: response.data.message ?? __t('checkData'),
                            confirmButtonText: __t('tryAgain')
                        });
                    }
                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: __t('errorOccurred'),
                        text: error.response?.data?.message ?? __t('tryAgainPlain'),
                        confirmButtonText: __t('ok')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            },
            handleChangePassword: async () => {
                state.isSubmitting = true;
                await new Promise(resolve => setTimeout(resolve, 200));

                state.errors.oldPassword = '';
                state.errors.newPassword = '';
                state.errors.confirmNewPassword = '';
                let isValid = true;

                // old password validation
                if (!state.oldPassword) {
                    state.errors.oldPassword = __t('vOldPassword');
                    isValid = false;
                } else if (state.oldPassword.length < 6) {
                    state.errors.oldPassword = __t('vOldPasswordLen');
                    isValid = false;
                }

                // new password validation
                if (!state.newPassword) {
                    state.errors.newPassword = __t('vNewPassword');
                    isValid = false;
                } else if (state.newPassword.length < 6) {
                    state.errors.newPassword = __t('vNewPasswordLen');
                    isValid = false;
                }

                // confirm new password validation
                if (!state.confirmNewPassword) {
                    state.errors.confirmNewPassword = __t('vConfirmNewPassword');
                    isValid = false;
                } else if (state.confirmNewPassword.length < 6) {
                    state.errors.confirmNewPassword = __t('vConfirmNewPasswordLen');
                    isValid = false;
                }

                if (!isValid) {
                    state.isSubmitting = false;
                    return;
                }

                try {
                    const response = await services.updatePasswordData(state.userId, state.oldPassword, state.newPassword, state.confirmNewPassword);
                    if (response.data.code === 200) {
                        Swal.fire({
                            icon: 'success',
                            title: __t('saveSuccess'),
                            text: __t('formClosed'),
                            timer: 2000,
                            showConfirmButton: false
                        });
                        setTimeout(() => {
                            changePasswordModal.obj.hide();
                        }, 2000);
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
                        text: error.response?.data?.message ?? __t('tryAgainPlain'),
                        confirmButtonText: __t('ok')
                    });
                } finally {
                    state.isSubmitting = false;
                }
            },
            handleFileUpload: async (file) => {
                try {
                    const response = await services.uploadImage(file);
                    if (response.status === 200) {
                        const imageName = response?.data?.content?.imageName;
                        await services.updateAvatarData(state.userId, imageName);
                        StorageManager.saveAvatar(imageName);

                        Swal.fire({
                            icon: "success",
                            title: __t('uploadSuccess'),
                            text: __t('pageRefreshed'),
                            timer: 1000,
                            showConfirmButton: false
                        });

                        setTimeout(() => {
                            changeAvatarModal.obj.hide();
                            location.reload();
                        }, 1000);
                    } else {
                        Swal.fire({
                            icon: "error",
                            title: __t('uploadFailed'),
                            text: response.message ?? __t('uploadError')
                        });
                    }
                } catch (error) {
                    Swal.fire({
                        icon: "error",
                        title: __t('uploadFailed'),
                        text: __t('unexpectedError')
                    });
                }
            },
        };

        const methods = {
            populateMainData: async () => {
                const response = await services.getMainData();
                state.mainData = response?.data?.content?.data;
            },
        };

        Vue.onMounted(async () => {
            Dropzone.autoDiscover = false;
            try {
                await SecurityManager.authorizePage(['Profiles']);
                await SecurityManager.validateToken();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);

                mainModal.create();
                changePasswordModal.create();
                changeAvatarModal.create();

                initDropzone();

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        let dropzoneInitialized = false;
        const initDropzone = () => {
            if (!dropzoneInitialized && imageUploadRef.value) {
                dropzoneInitialized = true;
                const dropzoneInstance = new Dropzone(imageUploadRef.value, {
                    url: "api/FileImage/UploadImage",
                    paramName: "file",
                    maxFilesize: 5,
                    acceptedFiles: "image/*",
                    addRemoveLinks: true,
                    dictDefaultMessage: __t('dropMessage'),
                    autoProcessQueue: false,
                    init: function () {
                        this.on("addedfile", async function (file) {
                            await handler.handleFileUpload(file);
                        });
                    }
                });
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

        const changeAvatarModal = {
            obj: null,
            create: () => {
                changeAvatarModal.obj = new bootstrap.Modal(changeAvatarModalRef.value, {
                    backdrop: 'static',
                    keyboard: false
                });
            }
        };


        return {
            state,
            mainGridRef,
            mainModalRef,
            changePasswordModalRef,
            changeAvatarModalRef,
            firstNameRef,
            lastNameRef,
            companyNameRef,
            oldPasswordRef,
            newPasswordRef,
            confirmNewPasswordRef,
            imageUploadRef,
            handler
        };
    }
};

Vue.createApp(App).mount('#app');